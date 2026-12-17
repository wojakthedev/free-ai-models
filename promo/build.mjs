// Injects real vault data into the video template -> video.html
import fs from "node:fs";
const {MODELS} = await import("file:///D:/Free Ai models/src/data.js");
const {fits} = await import("file:///D:/Free Ai models/src/hardware.js");
const get = n => { const m = MODELS.find(x => x.n === n); if (!m) throw new Error("missing model: " + n); return {n: m.n, by: m.by, acc: m.acc, unc: !!m.unc, cat: m.cat, lim: m.lim}; };
const cnt = c => MODELS.filter(m => m.cat === c).length;
const DATA = {
  total: MODELS.length,
  uncTotal: MODELS.filter(m => m.cat === "uncensored" || m.unc).length,
  fit: MODELS.filter(m => m.acc.includes("local") && fits(m, {gpu: "nvidia", vram: 8, ram: 16})).length,
  cats: [["Uncensored","uncensored",1],["Text","text"],["Image","image"],["Video","video"],["Audio","audio"],["Coding","coding"],["API keys","api"],["Tools","tools"],["Research","research"]]
    .map(([label,c,hot]) => ({label, n: cnt(c), hot: !!hot})),
  rows: [
    ["DeepSeek V4","Kimi K3","Gemma 4","GLM-5.3","Qwen 3.x family","gpt-oss","Qwen3-Coder","MiniMax M2 series"],
    ["FLUX.2 [klein]","Qwen-Image","Wan 2.2","Z-Image Turbo","LTX-2","HunyuanImage 3.0","Kling","Chroma1-HD"],
    ["Whisper","Kokoro TTS","Suno","Chatterbox","ACE-Step","Cline","Aider","VibeVoice"],
  ].map(r => r.map(get)),
  unc: ["Dolphin Mistral 24B Venice","Gemma 4 Heretic","Qwen3.8 27B Uncensored","NemoMix Unleashed 12B","Chroma1-HD","One AI API Key"].map(get)
    .map(m => ({...m, n: m.n})),
  api: ["Groq API","OpenRouter :free","Google AI Studio","Cloudflare Workers AI","GitHub Models","NVIDIA NIM"].map(get),
};
const tpl = fs.readFileSync(new URL("./video.template.html", import.meta.url), "utf8");
fs.writeFileSync(new URL("./video.html", import.meta.url), tpl.replace("__DATA__", JSON.stringify(DATA)).replaceAll("__TOTAL__", DATA.total));
console.log("built", {total: DATA.total, unc: DATA.uncTotal, fit: DATA.fit});
