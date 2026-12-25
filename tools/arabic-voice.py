#!/usr/bin/env python3
"""Make the spoken Arabic of the game: sounds/arab.mp3s (all clips in one file) and sounds/arab.json (text -> [start, length]).

  node tools/arabic-texts.js > /tmp/texts.json      every Arabic text the game can say
  python3 tools/arabic-voice.py VOICE.onnx /tmp/texts.json

Needs ffmpeg, `pip install piper-tts`, and the Piper voice ar_JO-kareem-medium from huggingface.co/rhasspy/piper-voices.
The words are turned into sounds here, not by eSpeak, because eSpeak drops the endings (baabun becomes baab) and cannot read a lone syllable.
"""
import json, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor

A, I, U, AN, IN, UN, SH, SU, DAG = '\u064e', '\u0650', '\u064f', '\u064b', '\u064d', '\u064c', '\u0651', '\u0652', '\u0670'
CON = dict(zip('ءأإؤئبتثجحخدذرزسشصضطظعغفقكلمنهوي', ['ʔ'] * 5 + ['b', 't', 'θ', 'dʒ', 'ħ', 'χ', 'd', 'ð', 'r', 'z', 's', 'ʃ', 's̪', 'dˤ', 't̪', 'ð', 'ʕ', 'ɣ', 'f', 'q', 'k', 'l', 'm', 'n', 'h', 'w', 'j']))
HEAVY = 'صضطظ'
NAMES = dict(x.split() for x in 'ا أَلِفْ,ب بَاءْ,ت تَاءْ,ث ثَاءْ,ج جِيمْ,ح حَاءْ,خ خَاءْ,د دَالْ,ذ ذَالْ,ر رَاءْ,ز زَايْ,س سِينْ,ش شِينْ,ص صَادْ,ض ضَادْ,ط طَاءْ,ظ ظَاءْ,ع عَيْنْ,غ غَيْنْ,ف فَاءْ,ق قَافْ,ك كَافْ,ل لَامْ,م مِيمْ,ن نُونْ,و وَاوْ,ه هَاءْ,ي يَاءْ'.split(','))
NAMES['ة'] = 'تَاءْ مَرْبُوطَةٌ'
NUM = 'صِفْرٌ,وَاحِدٌ,اِثْنَانِ,ثَلَاثَةٌ,أَرْبَعَةٌ,خَمْسَةٌ,سِتَّةٌ,سَبْعَةٌ,ثَمَانِيَةٌ,تِسْعَةٌ,عَشَرَةٌ,أَحَدَ عَشَرَ,اِثْنَا عَشَرَ,ثَلَاثَةَ عَشَرَ,أَرْبَعَةَ عَشَرَ,خَمْسَةَ عَشَرَ,سِتَّةَ عَشَرَ,سَبْعَةَ عَشَرَ,ثَمَانِيَةَ عَشَرَ,تِسْعَةَ عَشَرَ,عِشْرُونَ'.split(',')
NUM = {**dict(enumerate(NUM)), **dict(zip(range(30, 101, 10), 'ثَلَاثُونَ,أَرْبَعُونَ,خَمْسُونَ,سِتُّونَ,سَبْعُونَ,ثَمَانُونَ,تِسْعُونَ,مِائَةٌ'.split(',')))}
KEEP = {'عَشَرَ'}  # these keep their last vowel at the end of a phrase


def word(w, joined, last):
    """One word with all its vowel signs -> list of sounds [consonant, heavy] / [vowel]. joined: the word before ends in a vowel."""
    w = re.sub('^([وبفك][' + A + I + '])الْ', r'\1لْ', w)      # wal-, bil-
    w = re.sub('^([وبفك][' + A + I + '])ال(?=.' + SH + ')', r'\1', w)      # wat-t
    w = w.replace('مِائَ', 'مِئَ')
    if last and w not in KEEP:
        w = re.sub('ة[' + A + I + U + IN + UN + AN + ']$', 'ه' + SU, w)
        w = re.sub('[' + A + I + U + IN + UN + ']$', SU, w)
    out, i, first = [], 0, True
    while i < len(w):
        c = w[i]
        m = ''
        while i + 1 < len(w) and '\u064b' <= w[i + 1] <= DAG:
            i += 1; m += w[i]
        nxt = w[i + 1] if i + 1 < len(w) else ''
        after = w[i + 2] if i + 2 < len(w) else ''
        prev = out[-1][0] if out else ''
        if c == 'آ':
            out += [['ʔ', 0], ['aː']]
        elif c in 'اى' and not first:
            if prev == 'a' and not out[-1][1:]: out[-1] = ['aː']
        elif c == 'ا':
            if m:
                out += [['ʔ', 0], [{A: 'a', I: 'i', U: 'u'}[m[0]]]]
            elif nxt == 'ل' and not joined: out += [['ʔ', 0], ['a']]
            elif nxt != 'ل' and not joined: out += [['ʔ', 0], ['i']]
            if nxt == 'ل':
                k = i + 3
                marks = ''
                while k < len(w) and '\u064b' <= w[k] <= DAG: marks += w[k]; k += 1
                if after not in '\u064e\u064f\u0650\u0652' and SH in marks: i += 1    # sun letter: the l is not said
        elif c == 'و' and not m and prev == 'u': out[-1] = ['uː']
        elif c == 'ي' and not m and prev == 'i': out[-1] = ['iː']
        else:
            s = 't' if c == 'ة' else CON[c]
            if c in 'وي' and m == SU and prev == 'a': s = {'و': 'u', 'ي': 'i'}[c]; out.append([s, 'glide']); i += 1; first = False; continue
            out.append([s, c in HEAVY])
            if SH in m: out.append([s, c in HEAVY])
            for v in m:
                if v in (A, I, U): out.append([{A: 'a', I: 'i', U: 'u'}[v]])
                if v in (AN, IN, UN): out += [[{AN: 'a', IN: 'i', UN: 'u'}[v]], ['n', 0]]
                if v == DAG: out[-1:] = [['aː']] if out[-1][0] == 'a' else [out[-1], ['aː']]
            if m in (AN, SH + AN, AN + SH) and nxt in 'اى': i += 1
        i += 1; first = False
    return out


vowel = lambda x: len(x) == 1


def stress(s):
    v = [i for i, x in enumerate(s) if vowel(x)]
    def weight(n):
        i = v[n]; end = v[n + 1] if n + 1 < len(v) else len(s) + 1
        return 2 if len(s[i][0]) > 1 or end - i > 2 else 1
    if not v: return -1
    k = len(v) - 1
    if k and not (len(s[v[k]][0]) > 1 and v[k] < len(s) - 1 or len(s) - v[k] > 2):    # not a very long last syllable
        k -= 1
        if weight(k) == 1 and k: k -= 1
    return v[k]


def sounds(t):
    out = []
    for part in re.split('[.،؟]', t):
        ws = part.split()
        flat = []
        for n, w in enumerate(ws):
            joined = bool(flat) and vowel(flat[-1][-1])
            s = word(w, joined, len(ws) > 1 and n == len(ws) - 1)
            if joined and w[0] == 'ا' and w[1:2] not in (A, I, U): flat[-1][-1] = [flat[-1][-1][0][0]]   # fii l- is said fil
            flat.append(s)
        if flat: out.append((flat, part))
    return out


def ipa(t):
    res = []
    for flat, _ in sounds(t):
        ws = []
        for s in flat:
            at, r = stress(s), ''
            for i, x in enumerate(s):
                r += ('ˈ' if i == at else '') + x[0]
                if x[0][0] == 'a' and i and vowel(x) and s[i - 1][1:] == [True]: r = r[:-len(x[0])] + 'a.' + x[0][1:]
            ws.append(r)
        res.append(' '.join(ws))
    return ', '.join(res) + ('?' if '؟' in t else '.')


def said(t):
    """What is spoken for a text on the screen: a letter by its name, a number by its word."""
    if t in NAMES: return NAMES[t]
    if re.fullmatch('[٠-٩]+', t):
        n = int(t)
        return NUM.get(n) or (NUM[n % 10] + ' وَ' + NUM[n // 10 * 10] if 20 < n < 100 else None)      # 25 is five and twenty
    return t if re.search('[\u064b-\u0652]', t) else None


def main(model, texts):
    import numpy as np
    from piper import PiperVoice
    from piper.config import SynthesisConfig
    import onnxruntime as ort
    v = PiperVoice.load(model)
    o = ort.SessionOptions(); o.intra_op_num_threads = 1     # four clips at a time, one core each
    v.session = ort.InferenceSession(model, o, providers=['CPUExecutionProvider'])
    todo = {}
    whole = json.load(open(texts))
    bare = lambda x: re.sub('[\u064b-\u0652\u0670]', '', x)
    full = {bare(x): x for x in whole if x != bare(x)}
    for t in whole:
        for p in [x.strip() for x in t.split('.')]:
            if ' ' in p and (re.search('[٠-٩]', p) or p not in full and not re.search('[\u064b-\u0652]', p)): continue    # only shown; the game says the pieces
            if not p or not re.search('[\u0621-\u064a٠-٩]', p): continue
            s = said(p) or full.get(p)
            if s: todo[p] = ipa(s)
            else: print('no voice for', p, file=sys.stderr)
    def clip(ph):
        short = len(ph) < 9
        raw = v.phoneme_ids_to_audio(v.phonemes_to_ids(list(ph)), SynthesisConfig(length_scale=1.45 if short else 1.3, noise_scale=.35, noise_w_scale=.2))
        a = np.asarray(raw, dtype=np.float32)
        # cut the silence, even out the loudness
        e = np.where(np.abs(a) > .02 * np.abs(a).max())[0]
        a = a[max(0, e[0] - 600):e[-1] + 1800]
        a = np.concatenate([a / np.abs(a).max() * .85, np.zeros(1500, np.float32)])
        r = subprocess.run(['ffmpeg', '-loglevel', 'error', '-f', 'f32le', '-ar', '22050', '-ac', '1', '-i', '-', '-map_metadata', '-1', '-write_xing', '0', '-id3v2_version', '0', '-b:a', '32k', '-f', 'mp3', '-'], input=a.tobytes(), capture_output=True, check=True)
        return r.stdout
    kinds = sorted(set(todo.values()))
    with ThreadPoolExecutor(4) as ex: made = dict(zip(kinds, ex.map(clip, kinds)))
    at, where, out = 0, {}, b''
    for ph in kinds: where[ph] = [len(out), len(made[ph])]; out += made[ph]
    open('sounds/arab.mp3s', 'wb').write(out)
    json.dump({t: where[ph] for t, ph in sorted(todo.items())}, open('sounds/arab.json', 'w'), ensure_ascii=False, separators=(',', ':'))
    print(len(todo), 'texts', len(kinds), 'clips', len(out), 'bytes')


if __name__ == '__main__': main(*sys.argv[1:])
