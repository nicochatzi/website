# wasm

Each engine is one Zig file. The site uses the compiled modules in `public/`, so
build again after an edit. This needs Zig 0.17.1.

```sh
pnpm build:vein
pnpm test:vein
pnpm lint:zig
```

<details>
<summary>flock</summary>

[Reynolds’ Boids](https://www.red3d.com/cwr/boids/) play overlapping grains from the
recordings in `public/apps/flock-samples/`. After replacing one, run
`pnpm waveform:flock` with FFmpeg to draw its waveform again. Labels and CC0 credits
are in `components/flock/samples.ts`.

</details>

<details>
<summary>pond</summary>

A reflecting wave grid drives three modal percussion voices. Each crest excites a bank
of separately tuned, decaying modes, as in
[FoleyAutomatic](https://www.cs.ubc.ca/labs/lci/papers/docs2001/van-foleyautomatic.pdf).
The soft attack and changing overtones come from
[measurements of the Hang](https://acoustics.org/pressroom/httpdocs/155th/wessel.htm).

In alive mode the swimmer makes the wake. Every five to eight seconds the engine picks
a nearby voicing. Two pickups keep their pitches while the third moves, and recent
voicings are less likely to return. `pnpm test:harmony` checks walks from every
starting chord.

</details>

<details>
<summary>moons</summary>

A distant, wide light casts each moon’s shadow on the floor. Raising a moon narrows the
dark core and widens the soft edge. That edge controls the light strip and its twelve
harmonic bands.

Drag a moon to move its orbit, Alt-drag for height and Shift-drag for width. Drag the
background to turn the view.

The pad plays D Lydian over two and a half octaves: D2 and A2 in the bass, F♯3 for the
third, E4 and G♯4 for the ninth and raised fourth. Each note is a rounded spectral ramp
with a slowly drifting pulse, made from two reads of one band-limited table. The light
reshapes the tables before saturation and a moving four-pole low-pass filter. The
waveform and filter follow
[Roland’s Jupiter-6 manual](https://synthfool.com/docs/Roland/Roland_Jupiter6/Roland_Jupiter_6_Owners_Manual.pdf).

</details>

<details>
<summary>vein</summary>

Routes flow from a central source to the food across a jittered mesh. Used branches
thicken and get easier to cross, and unused ones fade. Pulses split at forks and excite
a damped resonator when they reach food. The tests check rerouting, pruning and travel
times.

</details>

<details>
<summary>room</summary>

Every applet has a loudness trim in `lib/instrumentOutput.ts`, then shares one hall. The
hall sends first reflections to opposite sides and spreads the tail through eight slowly
moving delay lines, with a low-mid decay of 4.8 seconds.

Dry and hall sound then pass a stereo-linked 2∶1 compressor and a limiter that looks 2 ms
ahead, both in `dynamics.zig`. The output adds 6 dB after the limiter, for a peak ceiling
near −7 dBFS. `pnpm test:room` checks the decay and dynamics.

</details>
