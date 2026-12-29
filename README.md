<a href="https://htz.dev"><img src="https://htz.dev/favicon.svg" width="64" height="64" alt="htz"></a>

<pre>
.
├── <a href="wasm">wasm/</a>
├── <a href="components">components/</a>
├── <a href="content">content/</a>
├── <a href="data/apps.ts">apps.ts</a>
└── <a href="adding-an-app.md">adding-an-app.md</a>
</pre>

```sh
fnm use
pnpm install
pnpm dev
pnpm lint && pnpm build
```

<details>
<summary>commit</summary>

Run `prek install` or `pre-commit install` once. Messages follow
[Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/),
such as `fix(pond): smooth ripples`. A push to `main` publishes the site.

</details>

<details>
<summary>release an instrument</summary>

halo, over and llax live in the software repo, in `apps/halo-demo`, `apps/over` and
`apps/llax`. Start from a clean checkout of it, set up with `just halo-setup`, then run
this here:

```sh
sh scripts/pack-instrument.sh /path/to/software halo-demo
pnpm update @htz/halo-demo
pnpm build && pnpm start
```

For over, write `over` and `@htz/over`. llax works the same way. Open the instrument and
try Play, the knobs and the surface. Commit its file in `vendor/` and `pnpm-lock.yaml`
together.

</details>
