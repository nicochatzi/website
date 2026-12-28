export const applets = [
  {
    slug: "lissa",
    title: "lissa",
    description:
      "Draw a 3D Lissajous curve and hear the oscillators behind it.",
    publishedAt: "2026-11-20T10:37:30Z",
  },
  {
    slug: "flock",
    title: "flock",
    description:
      "Steer a flock of birds through a sample to shape a granular instrument.",
    publishedAt: "2026-11-20T11:00:59Z",
  },
  {
    slug: "pond",
    title: "pond",
    description:
      "Drop stones and drag wakes across a pond with three tuned pickups.",
    publishedAt: "2026-11-20T11:36:53Z",
  },
  {
    slug: "moons",
    title: "moons",
    description:
      "Shape a Lydian chord with the moving shadows of three orbiting moons.",
    publishedAt: "2026-11-20T12:57:08Z",
  },
  {
    slug: "chladni",
    title: "chladni",
    description:
      "Glide between notes and watch grains of sand trace Chladni figures on a vibrating plate.",
    publishedAt: "2026-11-20T14:30:19Z",
  },
  {
    slug: "vein",
    title: "vein",
    description:
      "Feed a branching network and hear its pulses arrive as paths grow and fade.",
    publishedAt: "2026-11-20T15:02:35Z",
  },
] as const;

// Standalone apps share the directory and RSS feed, but have their own HTML.
export const apps = [
  ...applets.map((app) => ({ ...app, url: `/apps/${app.slug}` })),
  {
    slug: "halo",
    title: "halo",
    description:
      "Play along with shifting chords, bass and plucked notes on a folding surface.",
    publishedAt: "2026-12-28T13:30:00Z",
    url: "/apps/halo/",
  },
];

export const appLinks = apps.map(({ slug, url }) => ({
  url,
  text: `${slug}.wasm`,
}));
