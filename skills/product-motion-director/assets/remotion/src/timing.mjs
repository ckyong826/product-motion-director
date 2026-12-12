export function timeline(plan) {
  const {fps, bpm, shots} = plan;
  if (!Number.isInteger(fps) || fps < 1 || !Number.isFinite(bpm) || bpm <= 0)
    throw Error('Use a positive integer fps and a positive bpm');
  if (!Array.isArray(shots) || !shots.length) throw Error('Add at least one shot');
  let beat = 0, start = 0;
  return shots.map((shot, index) => {
    const fail = message => { throw Error('Shot ' + (index + 1) + ' — ' + message); };
    if (!['title','demo','art','capture','close'].includes(shot?.kind)) fail('unknown kind');
    if (!Number.isFinite(shot.beats) || shot.beats <= 0) fail('invalid beats');
    if (typeof shot.text !== 'string' || !shot.text.trim()) fail('missing text');
    if (shot.kind === 'capture') {
      if (typeof shot.file !== 'string' || !/^[a-z0-9_-][a-z0-9_.-]*\.(png|jpe?g|webp)$/i.test(shot.file))
        fail('use an image filename in public/');
      if (shot.focus !== undefined && (!Array.isArray(shot.focus) || shot.focus.length !== 2 ||
          shot.focus.some(x => !Number.isFinite(x) || x < 0 || x > 1))) fail('focus must be [x,y] in 0..1');
      if (shot.zoom !== undefined && (!Number.isFinite(shot.zoom) || shot.zoom < 1)) fail('zoom must be at least 1');
    }
    const from = start;
    const firstBeat = beat;
    beat += shot.beats;
    // Round absolute cuts so fractional frames never accumulate across edits.
    start = Math.round(beat * 60 * fps / bpm);
    const frames = start - from;
    if (!Number.isSafeInteger(start) || frames < 2) fail('need at least two frames');
    return {...shot, from, frames, firstBeat, last: start - 1, mid: from + Math.floor(frames / 2)};
  });
}
