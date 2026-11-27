'use strict';
const assert = require('assert');
const game = require('../data/frame-to-film');
assert(game.catalog.length >= 25, 'bağımsız film kataloğu yeterli olmalı');
assert.strictEqual(new Set(game.catalog.map(x => x.id)).size, game.catalog.length, 'film kimlikleri benzersiz olmalı');
for (const film of game.catalog) {
  assert(film.id && film.title && Number.isInteger(film.year), 'film kimliği, adı ve yılı zorunlu');
  assert(['easy','medium','hard'].includes(film.d), 'zorluk geçerli olmalı');
  assert(Array.isArray(film.categories) && film.categories.length, 'film kategorisi zorunlu');
}
assert.strictEqual(game.fold('ŞAŞKINlık!'), 'saskinlik');
(async () => {
  const result = await game.resolve(game.catalog[0]);
  if (!process.env.TMDB_API_KEY && !process.env.TMDB_READ_ACCESS_TOKEN) {
    assert.strictEqual(result.ok, false);
    assert.match(result.reason, /TMDB_API_KEY/);
  }
  console.log('frame-to-film-validation: OK');
})().catch(e => { console.error(e); process.exit(1); });
