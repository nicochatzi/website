// Puts the files the site does not write by hand into public/: icons, link previews, the instruments and the sitemap.
import assert from "node:assert";
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { applets, apps, instruments } from "../data/apps.ts";
import siteConfig from "../data/siteConfig.ts";
import { getPublishedPosts } from "../lib/mdx.ts";
import { metaTags } from "../lib/metaTags.ts";

const identity = "node_modules/@htz/design/identity/export";
const icons = ["favicon.svg", "favicon.ico", "apple-touch-icon.png"];

for (const file of [...icons, "avatar.png"]) cpSync(`${identity}/htz/${file}`, `public/${file}`);

// Each instrument is built elsewhere: its package, and the class of its page shell.
const packages = {
  halo: { name: "@htz/halo-demo", shell: "demo" },
  over: { name: "@htz/over", shell: "over" },
  llax: { name: "@htz/llax", shell: "llax" },
};
// An instrument without a drawn preview would get one made from its title, like an applet.
const drawn = ["htz", ...instruments.map(({ slug }) => slug)].filter((name) =>
  existsSync(`${identity}/social/${name}.png`),
);

rmSync("public/social", { recursive: true, force: true });
for (const name of drawn) {
  cpSync(`${identity}/social/${name}.png`, `public/social/${name}.png`);
}
const titled = [
  ...instruments.filter(({ slug }) => !drawn.includes(slug)).map(({ slug, title }) => ({ file: slug, title })),
  ...applets.map(({ slug, title }) => ({ file: slug, title })),
  ...getPublishedPosts().map(({ frontMatter: { slug, title } }) => ({ file: slug, title })),
];
const names = [...drawn, ...titled.map(({ file }) => file)];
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

const escape = (text) => text.replaceAll("&", "&amp;").replaceAll('"', "&quot;");
for (const { slug, title, metaTitle, description, url } of instruments) {
  const out = `public/apps/${slug}`;
  rmSync(out, { recursive: true, force: true });
  cpSync(`node_modules/${packages[slug].name}/dist`, out, { recursive: true });
  // Until an instrument has its own icon in @htz/design, it wears the htz one.
  const drawing = existsSync(`${identity}/${slug}`) ? slug : "htz";
  for (const file of icons) cpSync(`${identity}/${drawing}/${file}`, `${out}/${file}`);

  // Its page gets the tags that depend on this site here.
  const tags = metaTags({ title, path: url, description, image: `/social/${slug}.png` }).map(
    (tag) => {
      const attributes = Object.entries(tag).map(([key, value]) => `${key}="${escape(value)}"`);
      return `<meta ${attributes.join(" ")}>`;
    },
  );
  const head = [
    `<link rel="canonical" href="${siteConfig.siteUrl}${url}">`,
    `<link rel="icon" href="${url}favicon.ico" sizes="32x32">`,
    `<link rel="icon" href="${url}favicon.svg" type="image/svg+xml">`,
    `<link rel="apple-touch-icon" href="${url}apple-touch-icon.png">`,
    ...tags,
  ];
  const page = readFileSync(`${out}/index.html`, "utf8");
  const plain = `<title>${slug}</title>`;
  const root = '<div id="root"></div>';
  assert.equal(page.split(plain).length, 2, `${slug}'s page needs exactly one title`);
  assert.equal(page.split(root).length, 2, `${slug}'s page needs exactly one empty root`);
  assert.doesNotMatch(
    page,
    /rel="(icon|canonical)"|og:/,
    `${slug} now has its own tags, so remove these`,
  );
  // For readers without scripts. Everyone else sees only the instrument.
  const opening = `<noscript><div class="${packages[slug].shell}">
        <header><h1>${title}</h1></header>
        <div style="display: grid; height: 100%; place-content: center; gap: var(--space-16); padding: var(--space-24); color: var(--ink); font: var(--type-16) / var(--lead-text) var(--face-mono)">
          <p>${description}</p>
          <p><a href="/apps">← all apps</a></p>
        </div>
      </div></noscript>`;
  writeFileSync(
    `${out}/index.html`,
    page
      .replace(
        plain,
        `<title>${siteConfig.siteName} · ${metaTitle}</title>\n    ${head.join("\n    ")}`,
      )
      .replace(root, `<div id="root">${opening}</div>`),
  );
}

// Old app names and tag pages stay out: the first redirect, the second only repeat links.
const paths = [
  "/",
  "/about",
  "/projects",
  "/apps",
  ...apps.map(({ url }) => url),
  "/posts",
  ...getPublishedPosts().map(({ frontMatter: { slug } }) => `/posts/${slug}`),
];
writeFileSync(
  "public/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((path) => `  <url><loc>${siteConfig.siteUrl}${path}</loc></url>`).join("\n")}
</urlset>
`,
);
