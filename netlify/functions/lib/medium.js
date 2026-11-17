// Fetches a Medium RSS feed and turns it into a small JSON payload.
// Shared by the Netlify Function (production) and the Vite dev server.

export const MEDIUM_FEED_URL = "https://medium.com/feed/@petec0x0";

const decodeEntities = (s) =>
  s
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));

const stripTags = (html) => decodeEntities(html.replace(/<[^>]*>/g, "")).replace(/\s+/g, " ").trim();

const unwrap = (s = "") => s.replace(/^<!\[CDATA\[/, "").replace(/\]\]>$/, "").trim();

const tag = (xml, name) => {
  const m = xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`));
  return m ? unwrap(m[1]) : "";
};

const tagAll = (xml, name) =>
  [...xml.matchAll(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`, "g"))].map((m) => unwrap(m[1]));

function excerptFrom(html, max = 220) {
  // Prefer the subtitle (Medium renders it as the first h4), then the first paragraph.
  const sub = html.match(/<h4[^>]*>([\s\S]*?)<\/h4>/);
  const para = html.match(/<p[^>]*>([\s\S]*?)<\/p>/);
  const text = stripTags((sub && sub[1]) || (para && para[1]) || "");
  return text.length > max ? text.slice(0, max).replace(/\s+\S*$/, "") + "…" : text;
}

function readingMinutes(html) {
  const words = stripTags(html).split(" ").filter(Boolean).length;
  return Math.max(1, Math.round(words / 230));
}

export function parseFeed(xml, limit = 6) {
  return tagAll(xml, "item")
    .slice(0, limit)
    .map((item) => {
      const content = tag(item, "content:encoded");
      const image = content.match(/<img[^>]+src="([^"]+)"/);
      return {
        title: decodeEntities(tag(item, "title")),
        url: tag(item, "link").split("?")[0],
        published: new Date(tag(item, "pubDate")).toISOString(),
        tags: tagAll(item, "category").slice(0, 3),
        excerpt: excerptFrom(content),
        minutes: readingMinutes(content),
        image: image ? image[1] : null,
      };
    });
}

export async function getPosts() {
  const res = await fetch(MEDIUM_FEED_URL, {
    headers: { "User-Agent": "Mozilla/5.0 (portfolio feed reader)" },
  });
  if (!res.ok) throw new Error(`Medium responded ${res.status}`);
  return parseFeed(await res.text());
}
