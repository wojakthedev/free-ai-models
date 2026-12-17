// Original soundtrack for the promo, synthesized from scratch (no samples, royalty-free).
// Hits are timed to the scene cuts in video.template.html.  ->  music.wav
import fs from "node:fs";

const SR = 48000, DUR = 30, N = SR * DUR;
const L = new Float32Array(N), R = new Float32Array(N);
const SCENES = [0, 3.0, 6.4, 10.2, 13.8, 17.6, 21.8, 25.2];
const DROP = 3.0, BEAT = 0.5, OUTRO = 25.2;          // 120 bpm, beat drops when the logo scene starts
const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;

// [bass, pad notes] per bar (2s), A minor: Am F C G
const CH = [[45, [57, 60, 64]], [41, [53, 57, 60]], [48, [55, 60, 64]], [43, [55, 59, 62]]];
const chordAt = t => CH[((Math.floor((t - DROP) / 2) % 4) + 4) % 4];

// kick times (four on the floor between drop and outro)
const kicks = []; for (let t = DROP; t < OUTRO - 0.01; t += BEAT) kicks.push(t);
const duck = t => { let last = -9; for (const k of kicks) { if (k <= t) last = k; else break; } const d = t - last; return d < 0.3 ? 1 - 0.55 * Math.exp(-d / 0.09) : 1; };

function put(t0, len, fn, pan = 0, g = 1) {
  const s0 = Math.floor(t0 * SR), n = Math.floor(len * SR);
  const gl = g * Math.cos((pan + 1) * Math.PI / 4) * Math.SQRT2, gr = g * Math.sin((pan + 1) * Math.PI / 4) * Math.SQRT2;
  for (let i = 0; i < n && s0 + i < N; i++) { if (s0 + i < 0) continue; const v = fn(i / SR, t0 + i / SR); L[s0 + i] += v * gl; R[s0 + i] += v * gr; }
}

// ---- drums
function kick(t, g = 0.9, long = false) {
  let ph = 0;
  put(t, long ? 1.4 : 0.45, (x) => { const f = 42 + 90 * Math.exp(-x / 0.03); ph += 2 * Math.PI * f / SR; return Math.sin(ph) * Math.exp(-x / (long ? 0.45 : 0.16)) + (x < 0.004 ? rnd() * 0.3 : 0); }, 0, g);
}
function clap(t, g = 0.32) { let p = 0; put(t, 0.25, (x) => { const n = rnd(), h = n - p; p = n; const env = Math.exp(-x / 0.07) * (x < 0.02 ? 0.6 + 0.4 * Math.sin(x * 900) : 1); return h * env; }, 0, g); }
function hat(t, g = 0.09, open = false, pan = 0) { let p = 0; put(t, open ? 0.2 : 0.05, (x) => { const n = rnd(), h = n - p; p = n; return h * Math.exp(-x / (open ? 0.06 : 0.012)); }, pan, g); }
function tick(t, g = 0.12, f = 3200) { put(t, 0.03, (x) => Math.sin(2 * Math.PI * f * x) * Math.exp(-x / 0.004), 0.2, g); }

// ---- fx
function whoosh(tEnd, len = 0.6, g = 0.16) {   // filtered noise swell that peaks at tEnd
  let lp = 0;
  put(tEnd - len, len + 0.15, (x) => { const q = Math.min(1, x / len); const a = 0.02 + 0.5 * q * q; lp += a * (rnd() - lp); const env = x < len ? q * q : Math.exp(-(x - len) / 0.05); return lp * env; }, 0, g);
}
function impact(t, g = 0.5) { kick(t, g, true); let lp = 0; put(t, 0.9, (x) => { lp += 0.08 * (rnd() - lp); return lp * Math.exp(-x / 0.25); }, 0, g * 0.6); }

// ---- tonal
function saw(ph) { return 2 * (ph - Math.floor(ph + 0.5)); }
function bass(t, len, m, g = 0.32) { const f = mtof(m); put(t, len, (x, T) => { const e = Math.min(1, x / 0.01) * Math.exp(-x / 0.5); return (Math.sin(2 * Math.PI * f * x) + 0.25 * Math.sin(4 * Math.PI * f * x)) * e * duck(T); }, 0, g); }
function pad(t, len, notes, g = 0.05, cutoff = 0.06) {
  notes.forEach((m, j) => [-0.12, 0.12].forEach(det => {
    const f = mtof(m) * Math.pow(2, det / 12 / 4); let lp = 0, ph = Math.random();
    put(t, len + 0.4, (x, T) => { ph += f / SR; lp += cutoff * (saw(ph) - lp); const e = Math.min(1, x / 0.35) * (x > len ? Math.exp(-(x - len) / 0.25) : 1); return lp * e * duck(T); }, det > 0 ? 0.5 : -0.5, g);
  }));
}
function pluck(t, m, g = 0.06, pan = 0) { const f = mtof(m); put(t, 0.35, (x) => { const tri = 2 * Math.abs(2 * ((f * x) % 1) - 1) - 1; return tri * Math.exp(-x / 0.09); }, pan, g); }

// ================= arrangement =================
// Intro (hook): ticking vault clock, low drone, "Stop." boom at 1.65, riser into the drop
for (let t = 0.1; t < DROP - 0.1; t += BEAT) tick(t, 0.14, 2600);
pad(0, DROP, [45, 52, 57], 0.035, 0.03);
impact(1.65, 0.75);
whoosh(DROP, 1.1, 0.22);

// Main groove
for (const k of kicks) kick(k, 0.85);
for (let t = DROP + BEAT; t < OUTRO; t += 2 * BEAT) clap(t);
for (let t = DROP; t < OUTRO; t += BEAT / 2) hat(t, (Math.round((t - DROP) / (BEAT / 2)) % 2) ? 0.1 : 0.05, false, 0.3);
for (let t = DROP + BEAT / 2; t < OUTRO; t += BEAT) hat(t, 0.05, true, -0.3);
for (let bar = DROP; bar < OUTRO; bar += 2) {
  const [b, notes] = chordAt(bar + 0.01);
  pad(bar, Math.min(2, OUTRO - bar), notes);
  for (let k = 0; k < 8 && bar + k * 0.25 < OUTRO; k++) bass(bar + k * 0.25, 0.24, b + (k === 6 ? 12 : 0));
  // arp in 16ths, ping-pong
  const arp = [notes[0] + 12, notes[1] + 12, notes[2] + 12, notes[1] + 24];
  for (let k = 0; k < 16 && bar + k * 0.125 < OUTRO; k++) if (bar >= 6.4) pluck(bar + k * 0.125, arp[k % 4], 0.055, k % 2 ? 0.6 : -0.6);
}

// Scene cuts: whoosh into each wipe, small impact on the cut
SCENES.slice(2).forEach(s => { whoosh(s + 0.15, 0.45, 0.13); impact(s + 0.12, 0.25); });

// Hardware scene: UI clicks on the three pills
[1.5, 2.15, 2.8].forEach(c => { tick(17.6 + c, 0.35, 1800); tick(17.6 + c + 0.012, 0.2, 900); });
// Count-up blips in the stats scene
for (let i = 0; i < 9; i++) tick(6.4 + 0.6 + i * 0.08, 0.07, 2200 + i * 150);
// API scene: checkmark blips
for (let i = 0; i < 6; i++) pluck(21.8 + 0.7 + i * 0.13, 76 + [0, 3, 7, 10, 12, 15][i], 0.06, 0.3);

// Outro: beat stops, big hit, ringing Am chord, typing ticks, fade
impact(OUTRO + 0.12, 0.7);
pad(OUTRO, 4.2, [45, 57, 60, 64, 69], 0.045, 0.05);
for (let i = 0; i < 21; i++) tick(OUTRO + 0.6 + i * (1.15 / 21), 0.11, 3400 + (i % 3) * 300);
for (let k = 0; k < 12; k++) pluck(OUTRO + 0.5 + k * 0.25, [69, 72, 76, 81][k % 4], 0.04 * Math.exp(-k / 8), k % 2 ? 0.5 : -0.5);

// ---- stereo delay send (simple space), master fade, soft limiter
const dl = Math.floor(0.375 * SR), outL = new Float32Array(N), outR = new Float32Array(N);
for (let i = 0; i < N; i++) {
  const dL = i >= dl ? outR[i - dl] : 0, dR = i >= dl ? outL[i - dl] : 0;
  outL[i] = L[i] + 0.22 * dL; outR[i] = R[i] + 0.22 * dR;
}
let peak = 0; for (let i = 0; i < N; i++) peak = Math.max(peak, Math.abs(outL[i]), Math.abs(outR[i]));
const pre = 1.4 / peak;
const buf = Buffer.alloc(44 + N * 4);
buf.write("RIFF", 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write("WAVEfmt ", 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write("data", 36); buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N; i++) {
  const t = i / SR, fade = Math.min(1, t / 0.05) * (t > DUR - 1.6 ? Math.max(0, (DUR - t) / 1.6) : 1);
  const l = Math.tanh(outL[i] * pre) * 0.85 * fade, r = Math.tanh(outR[i] * pre) * 0.85 * fade;
  buf.writeInt16LE(Math.round(l * 32767), 44 + i * 4); buf.writeInt16LE(Math.round(r * 32767), 46 + i * 4);
}
fs.writeFileSync(new URL("./music.wav", import.meta.url), buf);
console.log("wrote music.wav");
