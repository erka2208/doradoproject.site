// The release details are authoritative for direct YouTube Music links.
export function syncReleaseVideo(body, slug, detail = {}) {
  const { youtubeVideoId, videoPublished } = detail;
  const link = /<a\b[^>]*\bhref="https:\/\/music\.youtube\.com\/watch\?v=[^"\s]+"[^>]*>[\s\S]*?<\/a>/g;
  const published = Boolean(videoPublished);
  if ((published || youtubeVideoId) && !/^[A-Za-z0-9_-]{11}$/.test(youtubeVideoId || '')) {
    throw new Error(`Invalid YouTube video ID for ${slug}`);
  }
  if (!published) {
    if (!youtubeVideoId && [...body.matchAll(link)].length) {
      throw new Error(`YouTube Music link without central video ID for ${slug}`);
    }
    return body.replace(link, '');
  }
  const url = `https://music.youtube.com/watch?v=${youtubeVideoId}`;
  let found = false;
  const updated = body.replace(link, (anchor) => {
    if (found) throw new Error(`Duplicate YouTube Music links for ${slug}`);
    found = true;
    return anchor.replace(/href="[^"]*"/, `href="${url}"`);
  });
  if (found) return updated;
  const button = `          <a class="button button-secondary" href="${url}" target="_blank" rel="noopener noreferrer">Open in YouTube Music →</a>`;
  const detailLink = /([ \t]*<a class="release-detail-link")/;
  return detailLink.test(updated)
    ? updated.replace(detailLink, `${button}\n$1`)
    : `${updated.trimEnd()}\n${button}\n        `;
}
