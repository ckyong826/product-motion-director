import React from 'react';
import {AbsoluteFill, Composition, Img, Sequence, registerRoot, staticFile, useCurrentFrame} from 'remotion';
import film from '../film.json';
import {timeline} from './timing.mjs';

const cuts = timeline(film);
const {paper, ink, accent} = film;
const mono = {fontFamily: 'monospace', fontSize: 28, letterSpacing: 1, textTransform: 'uppercase'};
const row = {display:'flex', alignItems:'center', justifyContent:'space-between'};
const smooth = x => {
  const t = Math.max(0, Math.min(1, x));
  return t * t * (3 - 2 * t);
};

function Mark({size = 64}) {
  return <svg width={size} height={size} viewBox="0 0 64 64" fill="currentColor">
    {[0,1,2].map(i => <path key={i} transform={'translate(0 ' + (i * 18) + ')'}
      d="M0 14L32 0L64 14V26L32 12L0 26Z"/>)}
  </svg>;
}

// Original motion study. Replace demo and art with captures for a real product.
function Print({bend}) {
  const paths = Array.from({length: 46}, (_, i) => {
    const y = 292 + i * 14;
    const amp = bend * (0.95 - i / 75);
    return 'M-10 ' + y + ' C190 ' + (y + 195*amp) + ' 305 ' + (y - 345*amp) +
      ' 570 ' + (y - 68*amp) + ' S920 ' + (y + 154*amp) + ' 1220 ' + (y - 118*amp);
  });
  return <svg width="100%" height="100%" viewBox="0 0 1200 675" preserveAspectRatio="xMidYMid slice">
    <rect width="1200" height="675" fill={paper}/>
    <circle cx="816" cy={300 - 80*bend} r="165" fill={accent}/>
    {paths.map((d,i) => <path key={i} d={d + ' V900H-10Z'} fill={paper} stroke={ink} strokeWidth={6 + i/7}/>)}
  </svg>;
}

function Study({t}) {
  const bend = smooth((t - .15) / .6);
  return <AbsoluteFill style={{background:ink, padding:'56px 72px 72px', color:paper}}>
    <div style={{...row, marginBottom:46}}>
      <div style={{...row, gap:22, fontSize:60, fontWeight:700, letterSpacing:-3}}><Mark/>{film.brand}</div>
      <span style={mono}>Study 01 / Wave</span>
    </div>
    <div style={{display:'grid', gridTemplateColumns:'1fr 400px', flex:1, gap:60}}>
      <div style={{overflow:'hidden'}}><Print bend={bend}/></div>
      <div style={{display:'flex', flexDirection:'column', justifyContent:'center', gap:80}}>
        {[['Bend',bend],['Density',.72],['Weight',.45]].map(([name,value],i) =>
          <div key={name} style={{color: i ? paper : accent}}>
            <div style={{...row,...mono,marginBottom:32}}><span>{name}</span><span>{Math.round(value*100)}%</span></div>
            <div style={{height:4, background:'#595951'}}>
              <div style={{height:4, background:'currentColor', width:value*100+'%', position:'relative'}}>
                <div style={{width:26,height:26,borderRadius:'50%',background:'currentColor',position:'absolute',right:-13,top:-11}}/>
              </div>
            </div>
          </div>)}
      </div>
    </div>
  </AbsoluteFill>;
}

function Shot({cut}) {
  const t = useCurrentFrame() / (cut.frames - 1);
  if (cut.kind === 'demo') return <Study t={t}/>;
  if (cut.kind === 'art') return <AbsoluteFill style={{transform:'scale('+(1.12 - .12*smooth(t))+')'}}>
    <Print bend={1}/>
  </AbsoluteFill>;
  if (cut.kind === 'capture') {
    const [x,y] = cut.focus ?? [.5,.5];
    const scale = 1 + ((cut.zoom ?? 1) - 1) * smooth((t - .12) / .58);
    return <AbsoluteFill style={{background:ink, alignItems:'center',justifyContent:'center'}}>
      <Img src={staticFile(cut.file)} alt={cut.text} style={{maxWidth:'100%',maxHeight:'100%',
        transformOrigin:x*100+'% '+y*100+'%', transform:'scale('+scale+')'}}/>
    </AbsoluteFill>;
  }
  const close = cut.kind === 'close';
  return <AbsoluteFill style={{background: close ? accent : paper, color:ink, padding:'72px 92px', justifyContent:'space-between'}}>
    <div style={{...row,...mono}}>{film.brand === 'Offset' ? <Mark size={84}/> : <div style={{height:84}}/>}<span>{film.brand}</span></div>
    <div style={{fontWeight:700, lineHeight:1, fontSize:close ? 412 : 256, letterSpacing:close ? '-0.045em' : '-0.065em',
      transform:'translateY('+(1-smooth(t/.32))*85+'px)'}}>{cut.text}</div>
    <div style={{height:24,background:close ? ink : accent, width:(.08+.92*smooth(t/.66))*100+'%'}}/>
  </AbsoluteFill>;
}

function Film() {
  return <AbsoluteFill style={{fontFamily:'Arial, sans-serif',overflow:'hidden'}}>
    {cuts.map(cut => <Sequence key={cut.from} from={cut.from} durationInFrames={cut.frames} name={cut.text}>
      <Shot cut={cut}/>
    </Sequence>)}
  </AbsoluteFill>;
}

registerRoot(() => <Composition id="ProductFilm" component={Film} width={1920} height={1080}
  fps={film.fps} durationInFrames={cuts.at(-1).last + 1}/>);
