import assert from "node:assert/strict";
const host = process.argv[2] || "http://localhost:3100";
const origin = "https://systemaura.com.au";
const read = async (p) => {
  const r = await fetch(host + p, { redirect: "manual" });
  assert.equal(r.status, 200, p);
  return r.text();
};
const unique = (html, re) => Array.from(html.matchAll(re), (m) => m[1]);
const paths = unique(await read("/sitemap.xml"), /<loc>(.*?)<\/loc>/g).map(
  (url) => {
    assert(url.startsWith(origin + "/"));
    return url.slice(origin.length);
  },
);
assert(paths.length > 10);
assert((await read("/robots.txt")).includes(origin + "/sitemap.xml"));
const titles = new Set(),
  descriptions = new Set(),
  links = new Set(),
  fragments = [],
  pages = new Map();
for (const p of paths) {
  const h = await read(p);
  pages.set(p, h);
  assert.equal(unique(h, /<h1(.*?)>/g).length, 1, p);
  assert(
    h.includes('rel="canonical" href="' + origin + (p === "/" ? "" : p) + '"'),
    p,
  );
  assert(
    h.includes(
      'property="og:url" content="' + origin + (p === "/" ? "" : p) + '"',
    ),
    p,
  );
  assert(h.includes('property="og:image" content="' + origin + '/share"'), p);
  assert(h.includes('name="robots" content="index, follow"'), p);
  const [title] = unique(h, /<title>(.*?)<\/title>/g),
    [desc] = unique(h, /<meta name="description" content="(.*?)"/g);
  assert(title && desc && !titles.has(title) && !descriptions.has(desc), p);
  titles.add(title);
  descriptions.add(desc);
  const [json] = unique(
    h,
    /<script type="application\/ld\+json">(.*?)<\/script>/gs,
  );
  const graph = JSON.parse(json)["@graph"];
  for (const type of [
    "Organization",
    "WebSite",
    "WebPage",
    ...(p === "/" ? [] : ["BreadcrumbList"]),
    ...(/^\/(services|solutions)\//.test(p)
      ? ["Service"]
      : p.startsWith("/resources/")
        ? ["Article"]
        : []),
  ])
    assert(
      graph.some((n) => n["@type"] === type),
      p + " " + type,
    );
  for (const href of unique(h, /<a [^>]*?href="(.*?)"/g)) {
    if (!/^[#\/]/.test(href)) continue;
    const [target, hash] = href.split("#");
    links.add(target || p);
    if (hash) fragments.push([target || p, hash]);
  }
}
for (const p of links) assert(pages.has(p), p);
for (const p of paths) assert(links.has(p), p);
for (const [p, hash] of fragments)
  assert(pages.get(p).includes('id="' + hash + '"'), hash);
assert.equal((await fetch(host + "/services/unknown-page")).status, 404);
assert.equal(
  (await fetch(host + "/services/", { redirect: "manual" })).status,
  308,
);
assert.match(
  (await fetch(host + "/share")).headers.get("content-type"),
  /image\/png/,
);
console.log(
  paths.length,
  "canonical pages,",
  fragments.length,
  "fragment references checked",
);
