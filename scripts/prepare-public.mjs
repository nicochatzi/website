// Puts the files that come from packages into public/: icons, link previews and halo.
import assert from "node:assert";
import { execFileSync } from "node:child_process";
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { applets, apps } from "../data/apps.ts";
import { getPublishedPosts } from "../lib/mdx.ts";
import { metaTags } from "../lib/metaTags.ts";

const identity = "node_modules/@htz/design/identity/export";
const icons = ["favicon.svg", "favicon.ico", "apple-touch-icon.png"];

for (const file of [...icons, "avatar.png"]) cpSync(`${identity}/htz/${file}`, `public/${file}`);

rmSync("public/social", { recursive: true, force: true });
for (const name of ["htz", "halo"]) {
  cpSync(`${identity}/social/${name}.png`, `public/social/${name}.png`);
}
const titled = [
  ...applets.map(({ slug, title }) => ({ file: slug, title })),
  ...getPublishedPosts().map(({ frontMatter: { slug, title } }) => ({ file: slug, title })),
];
const names = ["htz", "halo", ...titled.map(({ file }) => file)];
assert.equal(new Set(names).size, names.length, "Two pages would share a link preview image");
const folder = mkdtempSync(join(tmpdir(), "htz-social-"));
try {
  writeFileSync(join(folder, "social.json"), JSON.stringify(titled));
  execFileSync("node_modules/.bin/htz-export", [join(folder, "social.json"), "public/social"], {
    stdio: "inherit",
  });
} finally {
  rmSync(folder, { recursive: true });
}

const out = "public/apps/halo";
rmSync(out, { recursive: true, force: true });
cpSync("node_modules/@htz/halo-demo/dist", out, { recursive: true });
for (const file of icons) cpSync(`${identity}/halo/${file}`, `${out}/${file}`);

// halo is built elsewhere, so its page gets the tags that depend on this site here.
const halo = apps.find(({ slug }) => slug === "halo");
const escape = (text) => text.replaceAll("&", "&amp;").replaceAll('"', "&quot;");
const tags = metaTags({
  title: halo.title,
  path: halo.url,
  description: halo.description,
  image: "/social/halo.png",
}).map((tag) => {
  const attributes = Object.entries(tag).map(([key, value]) => `${key}="${escape(value)}"`);
  return `<meta ${attributes.join(" ")}>`;
});
const head = [
  `<link rel="icon" href="${halo.url}favicon.ico" sizes="32x32">`,
  `<link rel="icon" href="${halo.url}favicon.svg" type="image/svg+xml">`,
  `<link rel="apple-touch-icon" href="${halo.url}apple-touch-icon.png">`,
  ...tags,
];
const page = readFileSync(`${out}/index.html`, "utf8");
assert.equal(page.split("</title>").length, 2, "halo's page needs exactly one title");
assert.doesNotMatch(page, /rel="icon"|og:/, "halo now has its own tags, so remove these");
writeFileSync(
  `${out}/index.html`,
  page.replace("</title>", `</title>\n    ${head.join("\n    ")}`),
);
