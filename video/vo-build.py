"""Build the narrator track (Arabic edition): voiceover.json -> assets/audio/vo/*.wav, cues in audio-cues.json, TRANSCRIPT.md + .srt
Engine: edge-tts (Microsoft neural voice named in voiceover.json).  Run:  venv/bin/python -I vo-build.py [--no-tts]
"""
import json, os, subprocess, sys, math, time
HERE = os.path.dirname(os.path.abspath(__file__)); os.chdir(HERE)
FF = '/opt/homebrew/bin/ffmpeg'; FP = '/opt/homebrew/bin/ffprobe'; EDGE = os.path.join(HERE, 'venv/bin/edge-tts')
VO = json.load(open('voiceover.json')); voice = VO['voice']
OUT = 'assets/audio/vo'; os.makedirs(OUT, exist_ok=True)
TTS = '--no-tts' not in sys.argv
TRIM = 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.08,areverse'
def dur(p): return float(subprocess.check_output([FP, '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p]).decode().strip())
def trimmed(raw):
    t = raw + '.t.wav'; subprocess.check_call([FF, '-y', '-loglevel', 'error', '-i', raw, '-af', TRIM, t]); d = dur(t); os.remove(t); return d
def synth(text, rate, raw):
    for attempt in range(5):
        r = subprocess.run([EDGE, '--voice', voice, f'--rate={rate:+d}%', '--text', text, '--write-media', raw], capture_output=True, text=True)
        if r.returncode == 0 and os.path.exists(raw) and os.path.getsize(raw) > 2000: return
        time.sleep(2 + attempt * 2)
    raise SystemExit('edge-tts failed: ' + r.stderr[-400:])
rows = []
for i, L in enumerate(VO['lines']):
    say = L.get('say', L['text']); win = L['end'] - L['t']
    raw = f'{OUT}/_raw-{L["id"]}.mp3'; wav = f'{OUT}/{i+1:02d}-{L["id"]}.wav'
    if TTS:
        rate = L.get('rate', 0); synth(say, rate, raw); d = trimmed(raw)
        if d > win:
            rate = min(35, rate + math.ceil((d / win - 1) * 100) + 1); synth(say, rate, raw)
        subprocess.check_call([FF, '-y', '-loglevel', 'error', '-i', raw, '-af', TRIM + ',highpass=f=70,loudnorm=I=-16:TP=-1.5:LRA=9,aresample=48000', '-ac', '1', wav])
        os.remove(raw); L['_rate'] = rate
    d = dur(wav); L['_dur'] = round(d, 2); L['_wav'] = wav
    print(f'{i+1:02d} {L["t"]:7.1f} +{d:4.1f}s  win {win:4.1f}s  rate {L.get("_rate", "-")}  {"OVER" if d > win + 0.15 else ""}  {L["id"]}', flush=True)
    rows.append(L)
cues = [c for c in json.load(open('audio-cues.json')) if not str(c.get('clip', '')).startswith('vo-')]
for L in rows:
    cues.append({'clip': 'vo-' + L['id'], 'wav': L['_wav'], 'src': f'voiceover.json ({voice})', 'srcStart': 0, 'duration': L['_dur'], 'dstStart': L['t'], 'gainDb': VO.get('gainDb', 0), 'note': 'VO: ' + L['text']})
json.dump(cues, open('audio-cues.json', 'w'), indent=1, ensure_ascii=False)
def tc(s, srt=False):
    h = int(s // 3600); m = int(s % 3600 // 60); sec = s % 60
    return f'{h:02d}:{m:02d}:{sec:06.3f}'.replace('.', ',') if srt else f'{m:02d}:{sec:04.1f}'
oncam = json.load(open('oncamera.json'))
ev = [{'t': L['t'], 'e': L['t'] + L['_dur'], 'who': 'الراوي', 'txt': L['text']} for L in rows]
ev += [{'t': o['t'], 'e': o['end'], 'who': o['who'], 'txt': o['ar']} for o in oncam]
ev.sort(key=lambda x: x['t'])
with open('MRKOON_Evolution_2024-2027.srt', 'w') as f:
    for n, e in enumerate(ev, 1):
        who = '' if e['who'] == 'الراوي' else f'[{e["who"]}] '
        f.write(f'{n}\n{tc(e["t"], True)} --> {tc(e["e"], True)}\n{who}{e["txt"]}\n\n')
with open('TRANSCRIPT.md', 'w') as f:
    f.write('# مركون — رحلة التطور، 2024 ← 2027\n\nالنص الكامل · تعليق الراوي وكلام المتحدثين على الكاميرا · 5:55\n\n| الوقت | المتحدث | النص |\n|---|---|---|\n')
    for e in ev: f.write(f'| {tc(e["t"])} | {e["who"]} | {e["txt"]} |\n')
    f.write('\n## نص الراوي\n\n')
    for L in rows: f.write(f'**{tc(L["t"])}** {L["text"]}\n\n')
print('cues:', len(cues), 'events:', len(ev))
