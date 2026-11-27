'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const server = fs.readFileSync(path.join(root, 'server.js'), 'utf8');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const media = fs.readFileSync(path.join(root, 'data', 'media.js'), 'utf8');
const v13 = require('../data/v13-content');
const music = require('../data/music-expansion');

assert(server.includes("'nadir'"), 'Nadir must be registered');
assert(server.lastIndexOf('bank.EMOJI_BANK.push') < server.indexOf('const emojiTrailers'), 'Emoji minimum-length normalizer must run after all question additions');
assert(server.includes("gameId === 'nadir'"), 'Nadir question generation missing');
assert(server.includes("g === 'nadir'"), 'Nadir scoring missing');
assert(server.includes('scoreRarityAnswers'), 'AI-free rarity scoring missing');
assert(html.includes("['nadir', '🕵️', 'En Nadir Cevap'"), 'Nadir lobby card missing');
assert(html.includes("nadir: 'txt'"), 'Nadir must use free text input');
assert(html.includes('Kendi cevabını yaz'), 'Nadir free-text placeholder missing');
assert(html.includes('Kareden Filmi Bil'), 'Film game title missing');
assert(html.includes('class="merge-base"') && html.includes('class="merge-features"'), 'Single portrait face merge layers missing');
assert(html.includes('-webkit-mask-image:linear-gradient'), 'Feature masks missing');
assert(!html.includes('merge-seam') && !html.includes('class="left"'), 'Old half-face split UI remains');
assert(media.includes('Promise.all(terms.map'), 'Commons fallback should query in parallel');
assert(media.includes("iiprop: 'url|size'"), 'Film fallback should validate image dimensions');
assert(v13.FILMS.length >= 20, 'V13 film additions missing');
assert(v13.EMOJI.length >= 25, 'V13 emoji clues missing');
const emojiCount = s => (String(s).match(/\p{Extended_Pictographic}/gu) || []).length;
assert(v13.EMOJI.every(q => emojiCount(q.t) >= 5), 'Each new emoji clue needs at least five emoji');
assert(v13.SURVEYS.every(q => q.o.reduce((sum, x) => sum + x[1], 0) === 100), 'Nadir sample distributions must total 100');
assert(v13.WORDS.easy.length >= 10 && v13.CONNECTIONS.length >= 8 && v13.BLUFF.length >= 5 && v13.BIGGER.length >= 5 && v13.IMPOSTER.length >= 5, 'Other game content expansions missing');
assert(music.filter(x => x.artist === 'Manifest').length >= 25, 'Manifest catalog missing');
assert(music.filter(x => x.artist === 'Oğuzhan Koç').length >= 25, 'Oğuzhan Koç catalog missing');
console.log('V13 validation passed:', {
  nadirQuestions: v13.SURVEYS.length,
  newEmojiClues: v13.EMOJI.length,
  newFilms: v13.FILMS.length,
  manifestTracks: music.filter(x => x.artist === 'Manifest').length,
  oguzhanKocTracks: music.filter(x => x.artist === 'Oğuzhan Koç').length
});
