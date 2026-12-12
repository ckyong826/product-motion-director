# Product Motion Director

An agent skill for **Codex and Claude Code** that turns a software workflow into a short, editable product film. Start with a repository, a recording or a pair of screenshots. Pick the moment that proves the feature works, then build the edit around it.

## GoCode launch film

[![GoCode launch film preview. A pixel mascot introduces file selection, diff review and an approved edit.](media/gocode.gif)](https://raw.githubusercontent.com/ckyong826/product-motion-director/main/media/gocode.mp4)

**[Full film with sound](https://raw.githubusercontent.com/ckyong826/product-motion-director/main/media/gocode.mp4)** · 30 seconds · 1080p · 60 fps · [GoCode on GitHub](https://github.com/ckyong826/gocode)

The film follows one edit in [GoCode](https://github.com/ckyong826/gocode). Select `client.go`, review the change from one retry to three, then approve it. A scripted model response drove GoCode’s terminal UI and the test verified the file change. The film pairs those captures with a 3D version of the [pixel mascot](https://github.com/ckyong826/gocode/blob/fc16c79013fc34bc5f550e41c5af6515e0d1077c/internal/client/mascot.go) and an original electronic score. [GoCode credits](media/gocode-license.txt)

## Install

Run in the project where you want the skill.

```sh
npx skills add ckyong826/product-motion-director --skill product-motion-director
```

For Codex use `$product-motion-director`. For Claude Code use `/product-motion-director`. Try this brief.

> Make a 30-second launch film for this repository. Show one real workflow from input to result. Compare three openings, choose one, capture the interaction with demo data, then render and review a 16:9 MP4. Keep it readable with sound off. Include editable source.

For a smaller task, ask for a [storyboard](skills/product-motion-director/references/terminal-example.md) or a [frame-by-frame review](skills/product-motion-director/references/review.md).

## Render the Offset sample

![Offset motion study. A moving slider bends horizontal lines into waves beneath an orange sun.](media/offset.gif)

*Offset* is a fictional design tool. This silent 10-second study comes from the [included Remotion project](skills/product-motion-director/assets/remotion). The GIF is a reduced preview. The project renders a 1080p MP4 at 60 fps.

With Git, Node.js 22 or 24 and npm installed, run the following in a fresh directory. The first render may download a headless browser.

```sh
git clone https://github.com/ckyong826/product-motion-director.git
cd product-motion-director/skills/product-motion-director/assets/remotion
npm ci
npm run check
npm run render
```

Open `out/film.mp4`. For a faster pass, use `npm run preview`. To scrub the composition, run `npm start`.

**Use your own product.** Copy the starter to your project, put sanitized images in its `public/` directory and replace the demo scenes in `film.json`. The [capture example](skills/product-motion-director/references/production.md#replace-the-study) includes a complete shot list with focus coordinates and zoom. The starter checks timing and local filenames, then prints the first, middle and last frame of each shot.

## What the skill directs

| Stage | Decision |
| --- | --- |
| [Capture](skills/product-motion-director/references/capture.md) | Which interaction proves the claim? Which data can appear on screen? |
| [Creative direction](skills/product-motion-director/references/styles.md) | Which of five visual approaches fits this product and audience? |
| [Camera and type](skills/product-motion-director/references/shots.md) | Where should the eye land after each cut? |
| [Sound](skills/product-motion-director/references/sound.md) | Which moments need a cue, a beat or silence? |
| [Review](skills/product-motion-director/references/review.md) | Does the proof survive a phone-sized, muted playback? |

The [skill](skills/product-motion-director/SKILL.md) defaults to Remotion and includes guidance for existing HyperFrames projects. The bundled renderer supports titles, still captures and the Offset study. Continuous recordings, custom ratios and audio need composition edits. No external skill is required.

## Development

Run `node --test tests/timing.test.mjs` from the repository root. Tests use only Node.js. Keep raw captures, local credentials and generated outputs out of commits.

## Further reading

Explore [Video Shotcraft](https://github.com/Vincentwei1021/video-shotcraft) for shot ideas, [Remotion Skills](https://github.com/remotion-dev/skills) for implementation, [LottieFiles Motion Design Skill](https://github.com/LottieFiles/motion-design-skill) for motion critique, and [HyperFrames](https://github.com/heygen-com/hyperframes) or [Brag](https://github.com/latent-spaces/brag) for alternate workflows. Check the [Remotion license](https://www.remotion.dev/license) for your use case.
