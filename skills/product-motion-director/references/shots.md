# Camera, type and motion

## Reusable shots

| Shot | When to use it | Construction | Exit |
|---|---|---|---|
| Anchored push | One small control explains a major change | Choose a source point. Scale around it while preserving enough of the parent panel to name the action. | Stop before the click. |
| Matched state cut | A toggle changes the view | Register both captures on the same row corner. Cut on release. | Hold the result while the viewer rescans that corner. |
| Cursor handoff | The next shot starts far from the last | End on the pointer. Begin the next crop with the target under that same screen coordinate. | Remove the pointer when it competes with text. |
| Proof pullback | A detail matters across a whole project | Start on one changed line. Ease out until neighboring lines establish context. | Hold both the line and its context. |
| Editorial cut | A short claim earns a beat of its own | Align the first letter with a product edge. Reveal the phrase in one or two groups. | Carry the shared edge into the next crop. |
| Comparison | The difference is spatial | Fix the scale. Align landmarks. Reveal the second state with a moving boundary or direct cut. | Pause with enough context to identify each state. |

For a point P in source pixels and desired screen position Q, use a top-left transform origin and translation Q − scale × P. Apply scale first, then translation. Clamp translation to keep unwanted borders out. If the crop cannot satisfy both constraints, adjust Q or use a deliberate matte.

## Motion pass

Start with one moving element. At 60 fps, try 6 frames of anticipation, 18–30 frames of travel, then 6–10 frames to settle. Scale durations with fps. Keep precise controls free of bounce. Overshoot suits a playful mark if it returns to a crisp baseline. Offset secondary motion by a few frames and finish it before the reading hold. Scrub backward to locate jumps in velocity.

## Typography

Give editorial copy a job the UI cannot do. Use short phrases, sentence case and the brand's type. Keep technical tokens intact. For changing numbers, use tabular figures. Load local, cleared fonts before rendering. Check the widest frame and the fallback font. Budget about one second plus a second per three words for a first cut, then test by reading it once at playback speed.

For vertical edits, compose the focal crop again. Reserve room for the destination's controls and captions. Inspect a phone-sized preview with platform overlays if available.
