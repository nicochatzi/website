// Checks what search engines read in out/. Run it after a build.
import assert from "node:assert";
import { existsSync, readFileSync } from "node:fs";
import siteConfig from "../data/siteConfig.ts";
import { publicPath } from "../lib/metaTags.ts";

for (const [address, path] of [
  ["/", "/"],
  ["/index.html", "/"],
  ["/about.html?from=x", "/about"],
  ["/apps/flock#play", "/apps/flock"],
  ["/apps/flock.html", "/apps/flock"],
]) {
  assert.equal(publicPath(address), path);
}

const urls = Array.from(
  readFileSync("out/sitemap.xml", "utf8").matchAll(/<loc>(.*?)<\/loc>/g),
  ([, url]) => url,
);
assert(urls.length > 0, "The sitemap is empty");
const seen = new Set();
for (const url of urls) {
  const path = url.slice(siteConfig.siteUrl.length);
  const file = path.endsWith("/") ? `out${path}index.html` : `out${path}.html`;
  assert(existsSync(file), `${url} is in the sitemap but not in the export`);
  const page = readFileSync(file, "utf8");
  const values = (pattern) => Array.from(page.matchAll(pattern), ([, value]) => value);
  assert.deepEqual(values(/<link rel="canonical" href="([^"]*)"/g), [url], `${file} canonical`);
  assert.deepEqual(values(/<meta property="og:url" content="([^"]*)"/g), [url], `${file} og:url`);
  for (const [name, found] of [
    ["title", values(/<title[^>]*>([^<]*)<\/title>/g)],
    ["description", values(/<meta name="description" content="([^"]*)"/g)],
  ]) {
    assert.equal(found.length, 1, `${file} needs one ${name}`);
    assert(!seen.has(found[0]), `${file} repeats the ${name} of another page`);
    seen.add(found[0]);
  }
}
console.log(`check-export: ${urls.length} pages`);
