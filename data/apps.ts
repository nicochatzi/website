export const applets = [
  {
    slug: "lissa",
    title: "lissa",
    metaTitle: "lissa, hear a 3D Lissajous curve",
    description:
      "Draw a 3D Lissajous curve and hear the oscillators behind it.",
    publishedAt: "2026-11-20T10:37:30Z",
  },
  {
    slug: "flock",
    title: "flock",
    metaTitle: "flock, a granular sampler played by birds",
    description:
      "Steer a flock of birds through a sample to shape a granular instrument.",
    publishedAt: "2026-11-20T11:00:59Z",
  },
  {
    slug: "pond",
    title: "pond",
    metaTitle: "pond, play water with three tuned pickups",
    description:
      "Drop stones and drag wakes across a pond with three tuned pickups.",
    publishedAt: "2026-11-20T11:36:53Z",
  },
  {
    slug: "moons",
    title: "moons",
    metaTitle: "moons, a chord shaped by orbiting shadows",
    description:
      "Shape a Lydian chord with the moving shadows of three orbiting moons.",
    publishedAt: "2026-11-20T12:57:08Z",
  },
  {
    slug: "chladni",
    title: "chladni",
    metaTitle: "chladni, play a vibrating Chladni plate",
    description:
      "Glide between notes and watch grains of sand trace Chladni figures on a vibrating plate.",
    publishedAt: "2026-11-20T14:30:19Z",
  },
  {
    slug: "vein",
    title: "vein",
    metaTitle: "vein, play a growing network",
    description:
      "Feed a branching network and hear its pulses arrive as paths grow and fade.",
    publishedAt: "2026-11-20T15:02:35Z",
  },
] as const;

// Standalone instruments have their own HTML.
export const instruments = [
  {
    slug: "halo",
    title: "halo",
    metaTitle: "halo, an instrument that plays itself",
    description:
      "Play along with shifting chords, bass and plucked notes on a folding surface.",
    publishedAt: "2026-12-28T13:30:00Z",
    url: "/apps/halo/",
  },
  {
    slug: "over",
    title: "over",
    metaTitle: "over, an instrument that remembers what it played",
    description:
      "Listen to a phrase that records itself and plays back worn copies, and shape how they fade.",
    publishedAt: "2026-12-29T13:00:00Z",
    url: "/apps/over/",
  },
  {
    slug: "llax",
    title: "llax",
    metaTitle: "llax, an instrument that turns parallax into sound",
    description:
      "Travel past layers of hills and towers, each one heard as a voice, and shape their pace and depth.",
    publishedAt: "2026-12-29T12:15:00Z",
    url: "/apps/llax/",
  },
];

export const appletPages = applets.map((app) => ({
  ...app,
  url: `/apps/${app.slug}`,
}));

export const apps = [...appletPages, ...instruments];
