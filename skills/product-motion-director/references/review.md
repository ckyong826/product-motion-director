# Review the render

Review the encoded output at normal speed first. Write the one action you saw and the result. If they differ from the brief, revise the shot order or hold before adding explanation.

| Pass | Check | First repair |
|---|---|---|
| Muted, phone size | Can a new viewer follow the change and read the close once? | Recrop the source, shorten copy or extend the hold. |
| Cut boundaries | Inspect the frame before, on and after each cut. Watch for blank frames, layout shifts, repeated flashes or a jumping cursor. | Match positions and verify exclusive end frames. |
| Motion | Scrub start, midpoint and settle. Look for competing movement, clipped edges, shimmer or unreadable text. | Freeze the camera through the action. Reduce scale travel or recapture at higher resolution. |
| Audio | Play the export with sound and in mono. Check intelligibility, sync, peaks and end decay. | Move the cue to contact, duck the bed or lengthen its tail. |
| Integrity | Compare claims with the take log and scan for private data. Check every file in the handoff. | Remove unsupported claims and replace unsafe sources. |
| Delivery | Verify duration, dimensions, frame rate, codec and intended audio tracks. Decode the whole file. | Re-encode from the composition and repeat affected checks. |

With FFmpeg installed, inspect the master from the project directory.

```sh
ffprobe -v error -show_entries stream=codec_type,codec_name,width,height,r_frame_rate,nb_frames,duration -of json out/film.mp4
ffmpeg -v error -xerror -i out/film.mp4 -f null -
```

For each finding, log frame range, observed defect, change and recheck result. A useful note reads “Frames 320–352. Zoom hides the second row on mobile. Reduced 1.5× to 1.2×. Both rows now remain visible.” Report checks skipped for lack of a source or tool.
