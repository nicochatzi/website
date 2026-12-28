# htz design language

How htz.dev and the htz plugins look. Read this before changing any interface.
Colours live in `htz.css`. This file and `htz.css` are identical in the website and software repos:
change them on the website, then copy them over.

## The idea

Ink, paper, signal. A quiet surface, one name in the signal colour, and something alive drawn in
thin lines. If a screen has a big mono name in sand, a drawing that moves with the sound, and
little else competing with them, it is htz.

## Colour

Use the variables. Never write a colour value outside `htz.css`.

| Variable | Use |
| --- | --- |
| `--well` | Deepest surface: code blocks, gaps between panels |
| `--ground` | Page background, plugin displays |
| `--panel`, `--raised` | Panels, then controls on them |
| `--line` | Thin separators, inactive tracks |
| `--ink`, `--muted` | Text, then secondary text and tree lines |
| `--signal` | You are here: the name, current page, focus, cursor |
| `--action` | You can use this: links and controls on the site |
| Nine hues | Data only: voice layers, modulation, syntax, channels |

- Dark is the default. `.light` is for the website; plugins are dark only.
- Signal is sand on dark and wine on light. Action is teal on dark and violet on light.
- Colour means something. If everything on a screen is coloured, mute the structure first.
- A hue keeps its meaning within a screen. Coral is for errors, clipping and recording.
- In a plugin, a layer's hue tints its badge, value arcs, display and keys together.
- Code: violet keywords, blue functions, moss strings, rose numbers, sky types, muted comments.

## Type

- JetBrains Mono for names, numbers and code, and for everything on the website.
- Figtree for labels and sentences inside plugins, where space is tight. Nothing under 11px.
- Product and page names are lowercase: `plaits`, `halo`, `projects`. Everything else is sentence case.
- No all-caps labels, small headings above headings, or marketing copy.

## Shape and structure

- Show structure with the file tree on the site and with surface steps in plugins.
- No drop shadows on boxes, gradient decoration, or cards inside cards.
- Corners are 4px, up to 6px on outer panels. Round means a knob, a badge or a toggle.
- One large live display per instrument or layer. It is also a control you can drag.

## Drawing and motion

- Draw with 1 to 2px lines. The active line is brighter and thicker; its neighbours fade.
- Things move because of sound, state or touch. Nothing loops for decoration.
- Displays show the real signal or parameters. If one is only schematic, say so in the code.

## Before you finish

1. Search your change for `#`, `rgb` and `oklch`: colours belong in `htz.css`.
2. Text reaches 4.5:1 against its surface.
3. Look at it: dark and light on the website, product size and 390px wide for plugins.
4. Reuse an existing component before adding one: `components/` on the website,
   `shared/ui/instrument/` in software.
