import { getPosts } from "./lib/medium.js";

export default async () => {
  try {
    const posts = await getPosts();
    return Response.json(
      { posts },
      {
        headers: {
          // Cache at Netlify's edge for an hour, serve stale for a day while refreshing.
          "Cache-Control": "public, max-age=300",
          "Netlify-CDN-Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
        },
      }
    );
  } catch (err) {
    return Response.json({ posts: [], error: String(err.message || err) }, { status: 502 });
  }
};

export const config = { path: "/api/medium" };
