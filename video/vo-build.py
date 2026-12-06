"""Build the narrator track: voiceover.json -> assets/audio/vo/*.wav (+ cues in audio-cues.json, transcript .md/.srt).
Run with the TTS venv:  <venv>/bin/python -I vo-build.py [--no-tts]
"""
import json, os, subprocess, sys, re
HERE = os.path.dirname(os.path.abspath(__file__)); os.chdir(HERE)
FF = '/opt/homebrew/bin/ffmpeg'; FP = '/opt/homebrew/bin/ffprobe'
VO = json.load(open('voiceover.json'))
OUT = 'assets/audio/vo'; os.makedirs(OUT, exist_ok=True)
TTS = '--no-tts' not in sys.argv
if TTS:
    import numpy as np, soundfile as sf
    from mlx_audio.tts.utils import load_model
    model = load_model('mlx-community/Kokoro-82M-bf16')
voice = VO['voice']

def dur(p):
    return float(subprocess.check_output([FP, '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p]).decode().strip())

TRIM = 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.08,areverse'
def trimmed(raw):
    subprocess.check_call([FF, '-y', '-loglevel', 'error', '-i', raw, '-af', TRIM, raw + '.t.wav']); d = dur(raw + '.t.wav'); os.remove(raw + '.t.wav'); return d

def synth(text, speed, raw):
    audio = np.concatenate([r.audio for r in model.generate(text=text, voice=voice, speed=speed, lang_code=voice[0])])
    sf.write(raw, np.asarray(audio), 24000)
    return len(audio) / 24000

rows = []
for i, L in enumerate(VO['lines']):
    say = L.get('say', L['text']); win = L['end'] - L['t']
    raw = f'{OUT}/_raw-{L["id"]}.wav'; wav = f'{OUT}/{i+1:02d}-{L["id"]}.wav'
    if TTS:
        speed = L.get('speed', 1.0); d = synth(say, speed, raw); d = trimmed(raw)
        if d > win:  # fit to the window (measured without lead/tail silence), up to 1.2x
            speed = min(1.2, round(speed * d / win + 0.005, 2)); d = synth(say, speed, raw)
        # trim silence at both ends, denoise-free clean-up, normalise to -16 LUFS like the interview clips, 48 kHz mono
        subprocess.check_call([FF, '-y', '-loglevel', 'error', '-i', raw, '-af',
            TRIM + ',highpass=f=70,loudnorm=I=-16:TP=-1.5:LRA=9,aresample=48000', '-ac', '1', wav])
        os.remove(raw)
        L['_speed'] = speed
    d = dur(wav); L['_dur'] = round(d, 2); L['_wav'] = wav
    flag = 'OVER' if d > win + 0.15 else ''
    print(f'{i+1:02d} {L["t"]:7.1f} +{d:4.1f}s  win {win:4.1f}s  x{L.get("_speed", "-")}  {flag}  {L["id"]}')
    rows.append(L)

# ---- audio cues: replace all vo-* entries
cues = [c for c in json.load(open('audio-cues.json')) if not str(c.get('clip', '')).startswith('vo-')]
for L in rows:
    cues.append({'clip': 'vo-' + L['id'], 'wav': L['_wav'], 'src': 'voiceover.json (TTS narrator)', 'srcStart': 0,
                 'duration': L['_dur'], 'dstStart': L['t'], 'gainDb': VO.get('gainDb', 0), 'note': 'VO: ' + L['text']})
json.dump(cues, open('audio-cues.json', 'w'), indent=1, ensure_ascii=False)

# ---- transcript (narrator + on-camera speech, chronological)
def tc(s, srt=False):
    h = int(s // 3600); m = int(s % 3600 // 60); sec = s % 60
    return f'{h:02d}:{m:02d}:{sec:06.3f}'.replace('.', ',') if srt else f'{m:02d}:{sec:04.1f}'
oncam = json.load(open('oncamera.json'))
ev = [{'t': L['t'], 'e': L['t'] + L['_dur'], 'who': 'Narrator', 'txt': L['text']} for L in rows]
ev += [{'t': o['t'], 'e': o['end'], 'who': o['who'], 'txt': o['en'], 'ar': o.get('ar', '')} for o in oncam]
ev.sort(key=lambda x: x['t'])
with open('MRKOON_Evolution_2024-2027.srt', 'w') as f:
    for n, e in enumerate(ev, 1):
        who = '' if e['who'] == 'Narrator' else f'[{e["who"]}] '
        f.write(f'{n}\n{tc(e["t"], True)} --> {tc(e["e"], True)}\n{who}{e["txt"]}\n\n')
with open('TRANSCRIPT.md', 'w') as f:
    f.write('# MRKOON — The Evolution, 2024 → 2027\n\nTranscript · narrator voice-over and on-camera speech · 5:55\n\n')
    f.write('| Time | Who | Line |\n|---|---|---|\n')
    for e in ev:
        ar = f' <br>*{e["ar"]}*' if e.get('ar') else ''
        f.write(f'| {tc(e["t"])} | {e["who"]} | {e["txt"]}{ar} |\n')
    f.write('\n## Narrator script (plain)\n\n')
    for L in rows: f.write(f'**{tc(L["t"])}** {L["text"]}\n\n')
print('cues:', len(cues), 'events:', len(ev))
