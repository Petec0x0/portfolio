# petec0x0.me

Personal site of Onyedikachi Udeh — security researcher & software engineer.

Built with Vite, React and Tailwind CSS v4. Deployed on Netlify.

## Develop

```bash
npm install
npm run dev
```

## Editing content

All text (bio, focus areas, experience, projects, education, links) lives in `src/content.js`.

## Medium posts

The Writing section loads the latest posts from the Medium RSS feed for `@petec0x0`:

- Production: a Netlify Function (`netlify/functions/medium.js`) fetches and parses the feed and is served at `/api/medium` (see `netlify.toml`). Responses are cached at Netlify's edge for an hour, so new posts show up without a redeploy.
- Development: `vite.config.js` serves `/api/medium` from the same parser.

To change the account, edit `MEDIUM_FEED_URL` in `netlify/functions/lib/medium.js` and `links.medium` in `src/content.js`.
