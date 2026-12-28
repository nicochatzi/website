The htz design language comes from the `@htz/design` package. Before changing anything visual, use the
`htz-design` skill if you have it, and read `node_modules/@htz/design/DESIGN.md` either way. Colours and
scales are variables in its `css/`; `styles/globals.css` makes them Tailwind classes. `pnpm lint` runs
`htz-check`, which fails on colours written anywhere else.

To change the design itself, open a pull request in https://github.com/nicochatzi/design, then update the
commit pinned in `package.json`. Do not copy its files here or edit them in `node_modules`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
