# doradoproject.site
Dorado Project

Webhook deployment test: 2026-09-13

## Website image rule

Photos must be optimized before they are committed to the website:

- Prefer WebP (or AVIF where appropriate) instead of full-size camera JPEGs.
- Resize to the dimensions the page actually needs; do not upload multi-megabyte originals for normal page use.
- As a default, use roughly 800–1200 px on the long edge for normal gallery/card images and up to about 1600 px for a genuine full-width hero image.
- Compress for a sensible balance between visual quality and file size; normally aim below about 200 KB per image when the photo allows it.
- Set explicit `width` and `height` attributes and use `loading="lazy"` for images below the fold.
- Keep the original source photo outside the public website if a larger master copy is still needed later.

## Mandatory page metadata

Every public HTML page must pass `node scripts/validate-pages.mjs` before it is published. This protects both conventional search visibility and previews in WhatsApp and social platforms.

Each page must contain:

- a unique `<title>` and meta description;
- an indexable robots directive;
- one absolute canonical URL;
- complete Open Graph and X/Twitter metadata;
- an absolute page-specific `og:image`, normally the release cover or the page's main image;
- useful alternative text for the preview image;
- valid JSON-LD that describes the visible page content;
- internal links from another crawlable page.

## New releases

Add or update a release card in `index.html` with a unique `id`, cover in `assets/`, accurate short description, genre and production status. Add a direct `https://open.spotify.com/track/...` button only when the correct track is live. Then run:

```sh
node scripts/build-releases.mjs
node scripts/build-releases.mjs --check
node scripts/validate-pages.mjs
```

The generator creates the individual release page, its permanent link from the homepage, MusicRecording/MusicComposition metadata and sitemap entry. Check the generated page's wording and language before publishing. Never claim a release date or streaming availability that has not been verified. Store a custom page title, detailed description or personal story in `data/release-details.json`, keyed by release slug (`pageTitle`, `description`, `storyTitle`, `story`). Do not edit generated release HTML directly: it gets overwritten. Commit the source changes together with all regenerated files, including `index.html` and `sitemap.xml`. CI rejects a missing generation step. For non-release pages, update `sitemap.xml` when adding or removing a page. Do not block search crawlers in `robots.txt`; visible page text must match metadata and structured data.

For a single's official music video, set `youtubeVideoId` in `data/release-details.json` and set `videoPublished` only when the direct YouTube Music link is verified. For a replacement, update that ID in the central data and run `node scripts/build-releases.mjs`; the homepage Music button and release-page player/links will use the same ID. Do not edit the generated URLs separately. CI checks generation and runs `node --test scripts/sync-release-video.test.mjs`.

## Albums and individual album tracks

Album data is maintained in `data/halloween-albums.json`. The release generator also invokes `scripts/build-albums.mjs`, which builds the homepage album cards, the dedicated `halloween.html` collection, permanent album pages, individual track pages and their sitemap entries. Halloween albums stay on their collection page; the homepage keeps a compact seasonal link. Append new general albums at the end of the data file and set `catalogueDate` to the date added to the site (YYYY-MM-DD). The homepage lists the newest additions first. Entries without a catalogue date appear first, with the last-added entries first when dates are equal or missing. The data file is the source of truth: do not hand-edit generated album HTML.

The data filename is historical: it also supports non-Halloween albums. Set `category` to a value such as `progressive-rock` for a concept album in the homepage Albums section; omitting it preserves the existing Halloween behaviour. Supply `genre`, `genreLabel`, `cardGenre`, `storyTitle`, `story` (an array of paragraphs), `pageTitle`, `metaDescription`, `status`, `statusNote` and `trackStatusNote` for the album. Tracks can provide `creativeDirection` instead of a Halloween scene template. Keep streaming URLs absent during production. Optional `duration` fields use ISO 8601 durations and must come from verified audio-file measurements, never prompt targets.

For a bespoke listening layout, set `pageTemplate` to a source file under `data/album-templates/`. Edit that template rather than the generated public album page. Its `{{ALBUM_STRUCTURED_DATA}}`, `{{ALBUM_PLAYER_TRACKS}}` and `{{ALBUM_TRACK_LINKS}}` markers are rendered from the central catalogue. Player tracks use the verified `audioUrl`, `songer` and measured `durationSeconds` fields. The generator still creates the album card, individual track pages, sitemap and search entries. Custom templates must include the same mandatory page metadata as all other public pages.

- Preserve the submitted album order and exact track/version titles.
- Every track needs a distinct, optimised artwork file, descriptive alternative text, a scene-specific description and an accurate story. Describe creative direction as such; do not claim that audio effects were verified without listening.
- Keep album and track Spotify URLs absent until the exact releases are confirmed live. Add a verified album URL in `album.spotify` and direct track URLs in `track.spotify`, then regenerate.
- Never invent release dates, ISRCs, popularity, reviews or licensing terms. Track artwork illustrates the scene and does not replace the submitted album cover.
- Public pages use crawlable HTML, permanent canonical URLs, Open Graph images, MusicAlbum/MusicRecording JSON-LD and breadcrumbs. Parts are separate recordings and link to one another.
- Use meaningful genre/theme terms naturally in the copy. Meta-keyword lists, repeated search terms and claims of guaranteed rankings or AI inclusion are not part of the workflow.
- Run the generation check and page validator before every publication. Validation checks unique titles/descriptions/canonicals, JSON syntax, sitemap membership, local links/images and incoming crawlable links for all public pages.

## Music search

The homepage search includes singles, albums and every individual album track. `scripts/build-releases.mjs` automatically regenerates `data/search-index.json` from the public pages, and `--check` verifies it. Regenerate and commit this index with new releases.

Direct Spotify links belong in the music page's JSON-LD `sameAs` field. Search generation rejects missing or mismatched Spotify links when the corresponding homepage card already has a valid direct track or album link. Fix the source metadata rather than editing the generated index. Run `node --test scripts/build-search.test.mjs` for the targeted regression checks; CI runs them too.
