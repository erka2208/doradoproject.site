import { test } from 'node:test';
import { readFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import assert from 'node:assert/strict';
import { syncReleaseVideo } from './sync-release-video.mjs';

const slug = 'gravity-can-wait';
const oldId = 'lxjC1TPpxpc';
const currentId = 'D0eJCrV8uX0';
const presave = '<a class="button button-secondary" href="https://distrokid.com/hyperfollow/doradoproject/gravity-can-wait" target="_blank" rel="noopener noreferrer">Pre-save on Spotify →</a>';
const watch = '<a class="button button-secondary" href="/releases/gravity-can-wait.html#music-video">Watch the music video →</a>';
const music = (id) => `<a class="button button-secondary" href="https://music.youtube.com/watch?v=${id}" target="_blank" rel="noopener noreferrer">Open in YouTube Music →</a>`;
const discovery = '<a class="release-detail-link" href="releases/gravity-can-wait.html">Discover the track →</a>';
const card = `\n          ${presave}\n          ${watch}\n          ${music(oldId)}\n\n          ${discovery}\n        `;
const central = { youtubeVideoId: currentId, videoPublished: true };

test('regression: Gravity Can Wait changes only its stale music URL', () => {
  assert.notEqual(card, card.replace(oldId, currentId));
  assert.equal(syncReleaseVideo(card, slug, central), card.replace(oldId, currentId));
});
test('future replacements require only central metadata; repeated runs are stable', () => {
  const nextId = 'AbCdEf12345';
  const first = syncReleaseVideo(card, slug, central);
  const next = syncReleaseVideo(first, slug, { ...central, youtubeVideoId: nextId });
  assert.equal(next, card.replace(oldId, nextId));
  assert.equal(syncReleaseVideo(next, slug, { ...central, youtubeVideoId: nextId }), next);
});
test('already correct cards remain byte-identical', () => {
  const other = music('J5vYHzWxCGg');
  assert.equal(syncReleaseVideo(other, 'droge-woarst', { youtubeVideoId: 'J5vYHzWxCGg', videoPublished: true }), other);
});
test('a published video gains a missing Music link without losing other actions', () => {
  const without = card.replace(music(oldId), '');
  const result = syncReleaseVideo(without, slug, central);
  for (const action of [presave, watch, discovery, music(currentId)]) assert.ok(result.includes(action));
  assert.equal(syncReleaseVideo(result, slug, central), result);
});
test('an unpublished video has no direct YouTube Music link', () => {
  assert.equal(syncReleaseVideo(card, slug, { youtubeVideoId: currentId }), card.replace(music(oldId), ''));
  assert.equal(syncReleaseVideo(watch, 'twenty-one-days-in-scarlet', { youtubeVideoId: 'ZmcYJIB3-ow', videoOnly: true }), watch);
});
test('ordinary cards and external teaser links remain unchanged', () => {
  const other = presave + '<a href="https://youtu.be/EsRnV_bEIFw">Teaser</a>';
  assert.equal(syncReleaseVideo(other, 'other'), other);
});
test('invalid central IDs and missing source metadata fail closed', () => {
  assert.throws(() => syncReleaseVideo(card, slug, { youtubeVideoId: 'bad', videoPublished: true }), /Invalid/);
  assert.throws(() => syncReleaseVideo(card, slug), /without central/);
});
test('duplicate links are rejected rather than silently publishing duplicates', () => {
  assert.throws(() => syncReleaseVideo(card + music(oldId), slug, central), /Duplicate/);
});

test('generated Gravity homepage and release-page actions agree with real central data', async () => {
  const root = new URL('../', import.meta.url);
  const read = (file) => readFile(new URL(file, root), 'utf8');
  const [data, homepage, releasePage] = await Promise.all([
    read('data/release-details.json'), read('index.html'), read('releases/gravity-can-wait.html'),
  ]);
  const detail = JSON.parse(data)[slug];
  const id = detail.youtubeVideoId;
  assert.match(id, /^[A-Za-z0-9_-]{11}$/);
  const card = homepage.match(/<article class="release-card reveal" id="gravity-can-wait">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(card, 'Gravity Can Wait homepage card exists');
  const musicUrl = `https://music.youtube.com/watch?v=${id}`;
  if (detail.videoPublished) {
    assert.ok(card.includes(`href="${musicUrl}"`));
    assert.ok(releasePage.includes(`href="${musicUrl}"`));
  }
  assert.ok(releasePage.includes(`https://www.youtube-nocookie.com/embed/${id}`));
  assert.ok(releasePage.includes(`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`));
  for (const page of [card, releasePage]) assert.ok(page.includes(detail.hyperfollow));
  assert.ok(card.includes('/releases/gravity-can-wait.html#music-video'));
});
test('retired Gravity video ID does not appear elsewhere in tracked site files', () => {
  const result = spawnSync('git', ['grep', '-I', '-l', '-F', oldId, '--', '.', ':!scripts/sync-release-video.test.mjs'], {
    cwd: new URL('../', import.meta.url), encoding: 'utf8',
  });
  assert.ifError(result.error);
  assert.equal(result.status, 1, `Unexpected retired ID references or grep error: ${result.stdout}${result.stderr}`);
});
