import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {timeline} from '../skills/product-motion-director/assets/remotion/src/timing.mjs';

const example = JSON.parse(readFileSync(new URL('../skills/product-motion-director/assets/remotion/film.json', import.meta.url)));
const shot = {kind:'capture', beats:1, text:'Result', file:'result.png'};

test('the demo covers exactly ten seconds with no empty frames', () => {
  const cuts = timeline(example);
  assert.deepEqual(cuts.map(c => [c.from, c.last]), [[0,119],[120,359],[360,479],[480,599]]);
  assert.equal(cuts.at(-1).last + 1, 10 * example.fps);
});

test('fractional cuts stay within half a frame of absolute time', () => {
  const cuts = timeline({fps:24, bpm:137, shots:Array(200).fill({...shot, beats:1.25})});
  cuts.forEach(({from, mid, last}, i) => {
    assert.equal(from, i ? cuts[i-1].last + 1 : 0);
    assert.ok(from <= mid && mid <= last);
    assert.ok(Math.abs(last + 1 - (i+1)*1.25*24*60/137) <= .5);
  });
});

test('rejects impossible timings and missing shot types', () => {
  for (const patch of [{fps:0}, {bpm:-1}, {shots:[]}, {shots:[{...shot, beats:.001}]}, {shots:[{...shot,kind:'typo'}]}])
    assert.throws(() => timeline({...example, ...patch}));
});

test('captures require a local image and a valid camera', () => {
  for (const patch of [{file:'../secret.png'}, {file:'https://example.com/a.jpg'}, {zoom:.3}, {focus:[1.2,.5]}, {focus:[.5]}])
    assert.throws(() => timeline({...example, shots:[{...shot,...patch}]}), /Shot 1/);
  assert.doesNotThrow(() => timeline({...example, shots:[{...shot, focus:[0,1], zoom:1.4}]}));
});
