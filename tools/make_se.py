# 効果音をプログラムで作る（自作なので自由に配布できる）。python3 tools/make_se.py
import numpy as np, wave, subprocess, os
SR = 44100
OUT = os.path.join(os.path.dirname(__file__), '..', 'public', 'se')
def t(sec): return np.arange(int(SR * sec)) / SR
def env(x, a=0.005, r=None):
    n = len(x); e = np.ones(n); na = max(1, int(a * SR)); e[:na] = np.linspace(0, 1, na)
    e *= np.exp(-np.arange(n) / SR / (r or (n / SR / 5))); return x * e
def tone(freq, sec, kind='sine'):
    tt = t(sec); f = freq(tt) if callable(freq) else np.full_like(tt, freq)
    ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) if kind == 'sine' else np.sign(np.sin(ph)) * 0.5 if kind == 'square' else 2 * (ph / (2 * np.pi) % 1) - 1
def at(buf, x, sec): i = int(sec * SR); buf[i:i + len(x)] += x[:len(buf) - i]; return buf
def noise(sec, seed=1): return np.random.default_rng(seed).uniform(-1, 1, int(SR * sec))
def lowpass(x, k):
    y = np.zeros_like(x); a = 0
    for i, v in enumerate(x): a += k * (v - a); y[i] = a
    return y
def save(name, x, peak=0.8):
    x = x / (np.abs(x).max() + 1e-9) * peak; d = (x * 32767).astype(np.int16)
    w = os.path.join(OUT, name + '.wav')
    with wave.open(w, 'wb') as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes(d.tobytes())
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', w, '-b:a', '96k', os.path.join(OUT, name + '.mp3')], check=True); os.remove(w)

# ぽん：アイテムが出る
save('pop', env(tone(lambda x: 900 * np.exp(-x * 18) + 380, 0.16), 0.002, 0.04))
# しゅっ：すべりこむ
n = noise(0.32); sw = np.sin(np.linspace(0, np.pi, len(n))) ** 2
save('whoosh', lowpass(n, 0.18) * sw, 0.6)
# キラーン：タイトルが決まる
b = np.zeros(int(SR * 1.2))
for i, fr in enumerate([1568, 2093, 2637, 3136, 4186]): b = at(b, env(tone(fr, 0.7), 0.003, 0.18) * 0.6, i * 0.05)
save('kira', b, 0.55)
# ジャーン：大きな発表
b = np.zeros(int(SR * 1.6))
for fr in [261.6, 329.6, 392, 523.3, 659.3]: b += env(tone(fr, 1.6, 'saw') * 0.3 + tone(fr * 2, 1.6) * 0.2, 0.004, 0.45)
b = lowpass(b, 0.25) + env(noise(1.6, 3), 0.001, 0.08) * 0.5
save('jan', b, 0.8)
# カチッ：カウントダウンの1秒ごと
save('tick', env(tone(2200, 0.05, 'square'), 0.001, 0.008) + env(noise(0.05, 5), 0.0005, 0.004) * 0.5, 0.6)
# ピンポーン：正解・お知らせ
b = np.zeros(int(SR * 1.3)); b = at(b, env(tone(1318.5, 0.9), 0.004, 0.3), 0); b = at(b, env(tone(1046.5, 1.0), 0.004, 0.35), 0.28)
save('pinpon', b, 0.6)
# ぽちっ：ボタンを押す
save('click', env(tone(lambda x: 1400 - x * 3000, 0.06), 0.001, 0.015) + env(noise(0.06, 7), 0.0005, 0.006) * 0.3, 0.6)
# チャリーン：値段
b = np.zeros(int(SR * 1.0))
for i, fr in enumerate([2637, 3520, 2637, 3520]): b = at(b, env(tone(fr, 0.6) + tone(fr * 2.76, 0.6) * 0.3, 0.002, 0.12), i * 0.07)
save('coin', b, 0.5)
# ぴょん：ふきだしが出る
save('pyon', env(tone(lambda x: 500 + x * 2600, 0.18), 0.003, 0.08), 0.6)
# ドン：強く出る
b = env(tone(lambda x: 140 * np.exp(-x * 6) + 45, 0.5), 0.001, 0.12) + env(lowpass(noise(0.5, 9), 0.08), 0.001, 0.05) * 1.5
save('don', b, 0.85)
print(sorted(os.listdir(OUT)))
