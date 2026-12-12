// Run against the prerendered HTML so checks see the same links as a crawler without JS.
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { parse } from "ultrahtml";
import { querySelectorAll as find } from "ultrahtml/selector";

const origin = "https://www.abdullahbaig.dev";
const read = path => readFileSync("dist/" + path, "utf8");
const pages = new Map();
for (const file of readdirSync("dist", { recursive: true })) {
  if (/(^|\/)index\.html$/.test(file)) {
    pages.set("/" + file.replace(/index\.html$/, ""), parse(read(file)));
  }
}

const robots = read("robots.txt");
assert.match(robots, /^User-agent: \*$/mi);
assert.doesNotMatch(robots, /^Disallow:[ \t]*\//mi);
assert.ok(robots.includes("Sitemap: " + origin + "/sitemap.xml"), "Wrong sitemap in robots.txt");
assert.equal(find(parse(read("404.html")), 'meta[name=robots][content=noindex]').length, 1, "404 must be noindex");
const locations = find(parse(read("sitemap.xml")), "loc").map(node => node.children[0].value);
assert.deepEqual(locations.sort(), [...pages.keys()].map(path => origin + path).sort(), "Sitemap differs from built pages");

const titles = new Set();
const descriptions = new Set();
const reachable = new Set(["/"]);
// Iteration visits each newly linked page once, starting at the homepage.
for (const path of reachable) {
  const doc = pages.get(path);
  const url = origin + path;
  function one(selector) {
    const nodes = find(doc, selector);
    assert.equal(nodes.length, 1, path + " expected one " + selector);
    return nodes[0];
  }
  one("h1");
  const title = one("title").children[0]?.value.trim();
  const description = one("meta[name=description]").attributes.content?.trim();
  assert.ok(title && !titles.has(title), path + " missing or duplicate title");
  assert.ok(description && !descriptions.has(description), path + " missing or duplicate description");
  titles.add(title);
  descriptions.add(description);
  for (const tag of find(doc, "meta[name]")) {
    if (/^(robots|googlebot)$/i.test(tag.attributes.name)) {
      assert.doesNotMatch(tag.attributes.content, /\b(noindex|nofollow|none)\b/i, path + " blocks indexing or links");
    }
  }
  assert.equal(one("link[rel=canonical]").attributes.href, url);
  assert.equal(one('meta[property="og:url"]').attributes.content, url);
  const image = new URL(one('meta[property="og:image"]').attributes.content);
  assert.ok(image.origin === origin && existsSync("dist" + image.pathname), path + " missing share image");
  const graph = JSON.parse(one('script[type="application/ld+json"]').children[0].value);
  assert.ok(graph["@graph"].some(item => item.url === url && item["@type"] !== "Person"), path + " missing schema URL");

  for (const link of find(doc, "a[href]")) {
    const { origin: host, pathname, hash } = new URL(link.attributes.href, url);
    if (host !== origin) continue;
    if (statSync("dist" + pathname, { throwIfNoEntry: false })?.isFile()) continue;
    const target = pages.get(pathname);
    assert.ok(target, path + " links to missing or noncanonical page " + pathname);
    if (hash) {
      assert.ok(find(target, "[id]").some(node => node.attributes.id === decodeURIComponent(hash.slice(1))),
        path + " links to missing anchor " + pathname + hash);
    }
    reachable.add(pathname);
  }
}
assert.deepEqual(reachable, new Set(pages.keys()), "Pages unreachable from home");
console.log("SEO checks passed for " + pages.size + " linked, canonical pages.");
