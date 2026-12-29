<p align="center">
    <a href="https://github.com/nicochatzi/website/actions/workflows/deploy.yml"><img src="https://github.com/nicochatzi/website/actions/workflows/deploy.yml/badge.svg?branch=main" /></a>
</p>


## Local development

Use the Node.js version in `.nvmrc`. With fnm installed, run:

```sh
fnm install
fnm use
npm install --global pnpm@12.22.0
pnpm install --frozen-lockfile
pnpm dev
```

Run `pnpm lint` and `pnpm build` to check the site and export it to `out/`.
Run `pnpm start` to preview the export at `http://127.0.0.1:3000`.
Use `pnpm audit` and `pnpm audit signatures` to repeat the CI security checks.

### Git hooks

Run `prek install` or `pre-commit install` once per clone. Both install the
formatting and lint checks and the commit message hook. Biome checks staged
TypeScript files. Changes under `wasm/` trigger `pnpm lint:zig` for Zig sources.
Run `pnpm lint:fix` or `zig fmt wasm` to fix formatting, then stage the changes.

Use [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/),
for example `fix(pond): smooth ripples` or `feat!: change the audio API`.
Allowed types are `build`, `chore`, `ci`, `docs`, `feat`, `fix`, `perf`,
`refactor`, `revert`, `style`, and `test`. Separate the body with a blank line.
CI checks every new commit in pull requests and pushes to `main`, including
the final squash or merge message.

### Instruments

The home page and `/apps` group standalone instruments under `instruments/`
and smaller experiments under `applets/`. To make an applet, start with
[adding a little app](adding-an-app.md).

#### halo

[halo](https://htz.dev/apps/halo/) is a full-screen instrument. The
`apps/halo-demo` workspace in the software repository owns the UI, score and
audio engine. It starts audio on Play and handles its own mix. The site
serves its static package at `/apps/halo/`.

A normal site build uses the package pinned in `pnpm-lock.yaml`. To release a
new version, start with a clean software checkout with dependencies installed
and the Halo toolchain set up (`just halo-setup`). From the website root run

```sh
sh scripts/pack-instrument.sh /path/to/software halo-demo
pnpm update @htz/halo-demo
pnpm build
pnpm start
```

Open `/apps`, choose `halo` under `instruments/` and check playback, the four knobs and the
touch surface. Commit `vendor/halo-demo.tgz` and `pnpm-lock.yaml` together.
The package records the source revision in its version and in `NOTICES.txt`.
Both dev and production regenerate `public/apps/halo/` from the package.
`scripts/prepare-public.mjs` does this and adds the title, icons, search and link preview tags
to its page, with a short description for readers without scripts.

#### over

[over](https://htz.dev/apps/over/) records what it plays and plays back worn copies. It lives in
`apps/over` in the software repository and is released the same way, with `over` in place of
`halo-demo` and `@htz/over`. It has no icon of its own yet, so its page uses the htz icons and a
link preview made from its title.

#### Icons and link previews

`scripts/prepare-public.mjs` also copies the htz and halo icons from `@htz/design`
and makes a 1200 by 630 preview image in `public/social/` for every applet and
published post, from its title. It runs before `pnpm dev` and `pnpm build`, and Git
ignores what it makes. A title may only use characters that JetBrains Mono has;
otherwise the build stops and names the character.

#### Search

`metaTitle` and `metaDescription` set what a search result shows. They go in
`data/apps.ts` for an app and in the front matter for a post, about and projects.
`scripts/prepare-public.mjs` writes `sitemap.xml`. CI runs `scripts/check-export.mjs`
to check that every page in it exists, names itself as canonical and has its own
title and description.

#### Applets

After editing `wasm/lissa.zig`, run `pnpm build:lissa` with Zig 0.17.1
to refresh the module in `public/apps/`. The site build uses that compiled module.

Rebuild `wasm/flock.zig` with `pnpm build:flock`. The flock uses
[Reynolds’ Boids](https://www.red3d.com/cwr/boids/) and plays overlapping grains
from the recordings in `public/apps/flock-samples/`. Each recording has a matching
waveform image. Run `pnpm waveform:flock` with FFmpeg to regenerate the images
after replacing audio. The selector labels and CC0 recording credits live in
`components/flock/samples.ts`. Run `pnpm lint:zig` to check the Zig sources.

Rebuild pond with `pnpm build:pond`. Its reflecting wave grid
drives three modal percussion voices. Each crest excites a bank of separately
tuned, decaying modes, following the impact model in
[FoleyAutomatic](https://www.cs.ubc.ca/labs/lci/papers/docs2001/van-foleyautomatic.pdf).
The softer attack and changing overtone balance are inspired by
[measurements of the Hang](https://acoustics.org/pressroom/httpdocs/155th/wessel.htm).


In pond’s alive mode the swimmer supplies the wake. Every five to eight seconds,
the Zig engine picks a nearby voicing across roots and inversions. Two pickups
keep their exact pitches as the third moves. Recent voicings are less likely to
recur. Run `pnpm test:harmony` to check walks from every starting chord.

Rebuild moons with `pnpm build:moons`. A distant, extended light source casts each moon’s shadow onto the floor. Raising a moon narrows the dark core and widens the penumbra. A linear fade across this edge controls both the light strip and its twelve harmonic bands.
Drag a moon to move its orbit. Alt-drag vertically for height or Shift-drag horizontally for orbit width. The sliders also work with touch and keyboard. Drag the background to rotate the view. Run `pnpm test:moons` to check shadow coverage and
the synthesis levels.

The Moons stereo pad voices D Lydian across two and a half octaves. D2 and A2
anchor the bass, F♯3 supplies the major third, and E4 and G♯4 carry the ninth
and raised fourth. Each note has a rounded spectral ramp and a
slightly drifting pulse made from two phase-shifted reads of the same
band-limited table. The light reshapes the tables before per-voice saturation
and a gently moving four-pole low-pass filter. The waveform and filter choices
draw on [Roland’s Jupiter-6 manual](https://synthfool.com/docs/Roland/Roland_Jupiter6/Roland_Jupiter_6_Owners_Manual.pdf).

Vein routes flow from a central source to food points across a jittered mesh.
Used branches thicken and become easier to traverse, while unused branches
fade. Pulses split at forks and excite a damped resonator when they reach food.
Run `pnpm build:vein` after changing the Zig engine and `pnpm test:vein` to
check rerouting, pruning, and pulse travel times.

Each instrument has a loudness trim in `lib/instrumentOutput.ts` before the
shared effects. The hall in `wasm/room.zig` sends the first reflections to
opposite sides, then diffuses the tail through eight slowly moving delay lines.
Its low-mid decay target is 4.8 seconds. The dry signal and hall return feed
the same stereo-linked 2∶1 compressor and 2 ms lookahead limiter in
`wasm/dynamics.zig`. The shared output adds 6 dB after the limiter, bringing
the final sample peak ceiling to about −7 dBFS.
Rebuild the worklet’s Zig module with `pnpm build:room` and check the
reverb decay and dynamics with `pnpm test:room`.
