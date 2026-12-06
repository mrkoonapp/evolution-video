// helper for mux-audio.sh: prints INPUTS=(...) and FILTER='...' for ffmpeg from audio-cues.json
const fs = require('fs'); const dur = parseFloat(process.argv[2]);
const cues = JSON.parse(fs.readFileSync('audio-cues.json', 'utf8')).filter(c => c.dstStart != null);
const inputs = [], chains = [], mixIn = []; let n = 1; // input 0 = video
const g = c => `volume=${(c.gainDb || 0).toFixed(1)}dB`;
for (const c of cues) {
  const d = Math.round(c.dstStart * 1000), lab = `a${n}`;
  if (c.wav) {
    inputs.push('-i', c.wav);
    chains.push(`[${n}:a]aresample=48000,aformat=channel_layouts=stereo,${g(c)},adelay=${d}|${d}[${lab}]`); n++;
  } else if (c.synth === 'noise') {
    // rising brown-noise bed -30 dB -> -12 dB over 14 s + low drone, 4 white-noise ticks on phrase pops, hard stop at 14.0
    const ramp = `pow(10,(-30+18*min(t,14)/14)/20)`;
    chains.push(`anoisesrc=color=brown:sample_rate=48000:amplitude=0.6:seed=7:duration=${c.duration},volume='${ramp}':eval=frame[nb]`);
    chains.push(`aevalsrc='0.35*sin(2*PI*46*t)+0.2*sin(2*PI*92.5*t)+0.1*sin(2*PI*138*t)':s=48000:d=${c.duration},volume='${ramp}*0.9':eval=frame[nd]`);
    chains.push(`anoisesrc=color=white:sample_rate=48000:amplitude=0.7:seed=3:duration=${c.duration},volume='if(between(t,2.6,2.7)+between(t,6.0,6.09)+between(t,9.2,9.32)+between(t,11.6,11.78),0.6,0)':eval=frame[nt]`);
    chains.push(`[nb][nd][nt]amix=inputs=3:normalize=0,afade=t=out:st=${(c.duration - 0.12).toFixed(2)}:d=0.12,atrim=0:${c.duration},aformat=channel_layouts=stereo,${g(c)},adelay=${d}|${d}[${lab}]`);
  } else if (c.synth === 'ping') {
    chains.push(`aevalsrc='0.9*sin(2*PI*1760*t)*exp(-t*9)+0.5*sin(2*PI*2637*t)*exp(-t*7)':s=48000:d=${c.duration},aformat=channel_layouts=stereo,${g(c)},adelay=${d}|${d}[${lab}]`);
  } else if (c.synth === 'tick') {
    chains.push(`aevalsrc='0.9*sin(2*PI*1900*t)*exp(-mod(t,1)*70)*lt(mod(t,1),0.09)':s=48000:d=${c.duration},aformat=channel_layouts=stereo,${g(c)},adelay=${d}|${d}[${lab}]`);
  } else continue;
  mixIn.push(`[${lab}]`);
}
chains.push(`${mixIn.join('')}amix=inputs=${mixIn.length}:normalize=0:dropout_transition=0,alimiter=limit=0.95:level=false,apad,atrim=0:${dur.toFixed(3)}[mix]`);
const q = s => `'${s.replace(/'/g, `'\\''`)}'`;
console.log(`INPUTS=(${inputs.map(q).join(' ')})`);
console.log(`FILTER=${q(chains.join(';'))}`);
console.log(`echo "cues: ${cues.map(c => c.clip + '@' + c.dstStart).join(' ')}"`);
