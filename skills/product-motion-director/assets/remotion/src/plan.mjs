import {readFileSync, statSync} from 'node:fs';
import {timeline} from './timing.mjs';

const plan = JSON.parse(readFileSync(new URL('../film.json', import.meta.url), 'utf8'));
const cuts = timeline(plan);
for (const cut of cuts) {
  if (cut.file && cut.kind === 'capture' && !statSync(new URL('../public/' + cut.file, import.meta.url)).isFile())
    throw Error('Missing capture ' + cut.file);
}
console.table(cuts.map(({text, firstBeat, from, mid, last}) => ({text, firstBeat, from, mid, last})));
const length = cuts.at(-1).last + 1;
console.log(length + ' frames, ' + (length / plan.fps).toFixed(3) + ' seconds');
