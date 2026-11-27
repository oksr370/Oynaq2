'use strict';

// Kareden Filmi Bil — bağımsız, sıfırdan hazırlanmış film kataloğu ve görsel çözümleyici.
// Yalnızca TMDB'nin ilgili film kaydına bağlı backdrop görselleri kullanılır.
// Wikimedia/serbest metin araması, poster araması veya rastgele görsel yedeği yoktur.

const crypto = require('crypto');
const API_KEY = String(process.env.TMDB_API_KEY || process.env.TMDB_READ_ACCESS_TOKEN || '').trim();
const IS_BEARER = API_KEY.startsWith('eyJ');
const HEADERS = IS_BEARER ? { Authorization: `Bearer ${API_KEY}` } : {};
const cache = new Map();

const catalog = [
  { id:'ftf-001', title:'Inception', year:2010, region:'hollywood', categories:['Bilim Kurgu','Aksiyon'], d:'medium', pop:'high' },
  { id:'ftf-002', title:'The Dark Knight', year:2008, region:'hollywood', categories:['Aksiyon','Suç ve Polisiye'], d:'easy', pop:'high' },
  { id:'ftf-003', title:'Interstellar', year:2014, region:'hollywood', categories:['Bilim Kurgu','Dram'], d:'easy', pop:'high' },
  { id:'ftf-004', title:'The Matrix', year:1999, region:'hollywood', categories:['Bilim Kurgu','Aksiyon'], d:'medium', pop:'high' },
  { id:'ftf-005', title:'Titanic', year:1997, region:'hollywood', categories:['Dram','Romantik'], d:'easy', pop:'high' },
  { id:'ftf-006', title:'Jurassic Park', year:1993, region:'hollywood', categories:['Macera','Bilim Kurgu'], d:'easy', pop:'high' },
  { id:'ftf-007', title:'The Lord of the Rings: The Fellowship of the Ring', year:2001, region:'hollywood', categories:['Fantastik','Macera'], d:'medium', pop:'high' },
  { id:'ftf-008', title:'Pulp Fiction', year:1994, region:'hollywood', categories:['Suç ve Polisiye','Dram'], d:'hard', pop:'high' },
  { id:'ftf-009', title:'Gladiator', year:2000, region:'hollywood', categories:['Aksiyon','Dram'], d:'medium', pop:'high' },
  { id:'ftf-010', title:'The Shawshank Redemption', year:1994, region:'hollywood', categories:['Dram'], d:'hard', pop:'high' },
  { id:'ftf-011', title:'Parasite', year:2019, region:'hollywood', categories:['Gerilim','Dram'], d:'hard', pop:'high' },
  { id:'ftf-012', title:'Whiplash', year:2014, region:'hollywood', categories:['Dram','Müzik'], d:'hard', pop:'medium' },
  { id:'ftf-013', title:'The Grand Budapest Hotel', year:2014, region:'hollywood', categories:['Komedi','Macera'], d:'hard', pop:'medium' },
  { id:'ftf-014', title:'Mad Max: Fury Road', year:2015, region:'hollywood', categories:['Aksiyon','Macera'], d:'medium', pop:'high' },
  { id:'ftf-015', title:'Avatar', year:2009, region:'hollywood', categories:['Bilim Kurgu','Macera'], d:'easy', pop:'high' },
  { id:'ftf-016', title:'The Truman Show', year:1998, region:'hollywood', categories:['Dram','Komedi'], d:'medium', pop:'high' },
  { id:'ftf-017', title:'Spirited Away', year:2001, region:'hollywood', categories:['Animasyon','Fantastik'], d:'hard', pop:'high' },
  { id:'ftf-018', title:'Coco', year:2017, region:'hollywood', categories:['Animasyon','Dram'], d:'medium', pop:'high' },
  { id:'ftf-019', title:'The Godfather', year:1972, region:'hollywood', categories:['Suç ve Polisiye','Dram'], d:'hard', pop:'high' },
  { id:'ftf-020', title:'Joker', year:2019, region:'hollywood', categories:['Suç ve Polisiye','Dram'], d:'medium', pop:'high' },
  { id:'ftf-021', title:'Ayla', year:2017, region:'tr', categories:['Türk Sineması','Dram'], d:'easy', pop:'high' },
  { id:'ftf-022', title:'Aile Arasında', year:2017, region:'tr', categories:['Türk Sineması','Komedi'], d:'easy', pop:'high' },
  { id:'ftf-023', title:'Babam ve Oğlum', year:2005, region:'tr', categories:['Türk Sineması','Dram'], d:'medium', pop:'high' },
  { id:'ftf-024', title:'G.O.R.A.', year:2004, region:'tr', categories:['Türk Sineması','Komedi','Bilim Kurgu'], d:'medium', pop:'high' },
  { id:'ftf-025', title:'Kış Uykusu', year:2014, region:'tr', categories:['Türk Sineması','Dram'], d:'hard', pop:'medium' },
  { id:'ftf-026', title:'Miracle in Cell No. 7', year:2019, region:'tr', categories:['Türk Sineması','Dram'], d:'medium', pop:'high' },
  { id:'ftf-027', title:'Vizontele', year:2001, region:'tr', categories:['Türk Sineması','Komedi'], d:'medium', pop:'high' },
  { id:'ftf-028', title:'Ölümlü Dünya', year:2018, region:'tr', categories:['Türk Sineması','Komedi','Aksiyon'], d:'hard', pop:'medium' },
  { id:'ftf-029', title:'The Prestige', year:2006, region:'hollywood', categories:['Dram','Gerilim'], d:'hard', pop:'high' },
  { id:'ftf-030', title:'Dune', year:2021, region:'hollywood', categories:['Bilim Kurgu','Macera'], d:'medium', pop:'high' }
];

function fold(s) {
  return String(s || '').toLocaleLowerCase('tr-TR').normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}
function apiUrl(path, params = {}) {
  const u = new URL(`https://api.themoviedb.org/3${path}`);
  if (!IS_BEARER) u.searchParams.set('api_key', API_KEY);
  for (const [k,v] of Object.entries(params)) if (v !== undefined && v !== null && v !== '') u.searchParams.set(k, String(v));
  return u;
}
async function getJson(url) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8000);
  try {
    const response = await fetch(url, { headers: HEADERS, signal: ctrl.signal });
    if (!response.ok) throw new Error(`TMDB HTTP ${response.status}`);
    return await response.json();
  } finally { clearTimeout(timer); }
}
async function resolve(item, limit = 5) {
  if (!API_KEY) return { ok:false, reason:'TMDB_API_KEY ayarlanmamış. Bu oyun yalnızca doğrulanmış TMDB kareleriyle çalışır.' };
  const cached = cache.get(item.id);
  if (cached && cached.expires > Date.now()) return cached.value;
  try {
    const search = await getJson(apiUrl('/search/movie', { query:item.title, year:item.year, include_adult:false, language:'en-US' }));
    const exact = (search.results || []).filter(movie => {
      const sameTitle = fold(movie.title) === fold(item.title) || fold(movie.original_title) === fold(item.title);
      const sameYear = String(movie.release_date || '').slice(0,4) === String(item.year);
      return sameTitle && sameYear && Number(movie.id) > 0;
    });
    if (exact.length !== 1) {
      const value = { ok:false, reason: exact.length ? 'Aynı ad ve yılda birden fazla kayıt bulundu.' : 'Film adı ve yılı TMDB üzerinde birebir doğrulanamadı.' };
      cache.set(item.id, { value, expires:Date.now() + 30*60*1000 });
      return value;
    }
    const movie = exact[0];
    const images = await getJson(apiUrl(`/movie/${movie.id}/images`, { include_image_language:'en,null,xx' }));
    const frames = (images.backdrops || [])
      .filter(x => x.file_path && x.width >= 900 && x.height >= 500 && x.width / x.height >= 1.5)
      .sort((a,b) => (Number(b.vote_average)||0) - (Number(a.vote_average)||0))
      .map(x => `https://image.tmdb.org/t/p/w1280${x.file_path}`);
    const unique = [...new Set(frames)].slice(0, Math.max(1, Math.min(5, limit)));
    if (!unique.length) {
      const value = { ok:false, reason:'Bu filmin TMDB kaydında uygun yatay sahne karesi yok.' };
      cache.set(item.id, { value, expires:Date.now() + 30*60*1000 });
      return value;
    }
    const value = { ok:true, movieId:movie.id, title:item.title, year:item.year, frames:unique };
    cache.set(item.id, { value, expires:Date.now() + 12*60*60*1000 });
    return value;
  } catch (error) {
    return { ok:false, reason:String(error && error.message || 'TMDB isteği başarısız').slice(0,140) };
  }
}

module.exports = { catalog, resolve, fold };
