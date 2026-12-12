# From shot list to MP4

## Remotion

Use the project's existing composition when available. For a fresh edit copy [assets/remotion](../assets/remotion) to a writable project folder. Leave the installed skill unchanged. Exclude any previous node_modules and out folders. Use Node.js 22 or 24 with npm. From the copy, run:

```sh
npm ci
npm run check
npm run still -- --frame=240
npm run preview
npm run render
```

The first render can download a headless browser. Preview is half resolution. The master is `out/film.mp4`. Run `npm start` for Studio. Inspect [film.json](../assets/remotion/film.json) and [the composition](../assets/remotion/src/index.jsx) together. The included Offset animation is a fictional, silent timing study.

### Replace the study

Use short copy for title and close. Change brand and colors. Swap both demo and art for real sources. Example for two matching screenshots in the copy's public folder:

```json
{
  "fps": 60,
  "bpm": 120,
  "paper": "#f8f7f3",
  "ink": "#171915",
  "accent": "#84ed83",
  "brand": "Index",
  "shots": [
    {"kind":"title", "beats":4, "text":"Find it."},
    {"kind":"capture", "beats":6, "text":"Before", "file":"before.png"},
    {"kind":"capture", "beats":8, "text":"Filtered", "file":"after.png", "focus":[0.68,0.35], "zoom":1.04},
    {"kind":"close", "beats":4, "text":"Index"}
  ]
}
```

- The shot's text appears on title and close. In capture mode it labels the sequence. Use PNG, JPEG or WebP basenames without spaces. The starter centers each image at up to native size. Focus gives the normalized origin of the zoom within the image, measured from top left. Default zoom is 1. For a matched cut, align source dimensions and keep the second shot's initial scale equal to the first shot's ending scale.
- Edit the composition for brand-specific type, longer titles, new ratios, timed audio, continuous footage or a different camera path. Replace the study's Mark component for a branded logo. Use a video component supported by the installed version for continuous motion. Synchronize from the source timecode. Avoid animating a screenshot to imply a live interaction.
- The timing helper rounds cumulative beats and returns inclusive last frames for inspection. `npm run check` validates shot timing and capture paths. It cannot assess visual quality. Choose still frames inside the current duration. Sequences use local time. Keep movement deterministic and seekable.
- The repository ignores public assets to prevent accidental publication. When handing over a copy, explicitly include the cleared files and re-render from the delivered folder. Keep raw takes and credentials elsewhere.

## HyperFrames

For an existing HTML composition, use the project's pinned CLI and examples. Read its local help for current entry, preview, validation and render commands. Use the same cut list. Convert absolute frame boundaries to seconds only at the engine boundary. Set the stage to the delivery dimensions, resolve assets locally, and drive DOM, SVG or canvas from the composition clock. Seek to a middle frame twice and compare it before rendering. Check that font loading and asynchronous media do not alter the second result.

## Optional collaborators

When already available, use Video Shotcraft to explore camera ideas, Remotion Skills to check implementation, or the LottieFiles motion design skill to critique timing. For a repository launch with an existing HyperFrames workflow, Brag can supply positioning ideas. Choose only the parts needed for this brief. The starter works independently.
