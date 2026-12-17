// Approximate hardware needs for local models, December 2026.
// v  = smallest useful VRAM in GB (0 = no GPU needed)
// r  = system RAM in GB
// cpu = usable with no GPU at all (slower)
// nv = needs an NVIDIA GPU (CUDA)
// s  = size notes, Q4 quant for LLMs
// app = an app or runner: needs depend on the model you load
const APP = { app: true, s: "App: runs on any PC; needs depend on the model you load" };
const HUB = { app: true, s: "Hub listing: pick a size that fits your PC" };

export const HW = {
  // Uncensored
  "Dolphin 3.0": { v: 6, r: 8, cpu: true, s: "8B ≈ 5 GB" },
  "Hermes (Nous Research)": { v: 6, r: 8, cpu: true, s: "8B ≈ 5 GB · 70B ≈ 40 GB" },
  "Abliterated models": { v: 4, r: 8, cpu: true, s: "4B ≈ 3 GB · 8B ≈ 5 GB · 32B ≈ 20 GB" },
  "SillyTavern": APP,
  "Uncensored Champions": { v: 6, r: 16, cpu: true, s: "8B ≈ 5 GB · 24B ≈ 14 GB (fits 16 GB RAM on CPU)" },
  "Abliterated search": HUB,
  "Uncensored GGUF search": HUB,

  // Text
  "DeepSeek": { v: 6, r: 8, cpu: true, s: "R1 distill 7–8B ≈ 5 GB · full 671B is server-only" },
  "Qwen Chat": { v: 0, r: 8, cpu: true, s: "0.6–4B on CPU · 8B ≈ 5 GB · 32B ≈ 20 GB" },
  "Le Chat": { v: 6, r: 8, cpu: true, s: "Ministral 8B ≈ 5 GB · Small 24B ≈ 14 GB" },
  "Kimi": { v: 250, r: 256, s: "1T-param MoE: server class, use the free chat" },
  "GLM / Z.ai": { v: 6, r: 16, cpu: true, s: "GLM-4 9B ≈ 6 GB · Air MoE ≈ 60 GB+" },
  "Kimi K3": { v: 250, r: 256, s: "Huge MoE: server class, use the free chat" },
  "GLM-5.3": { v: 200, r: 256, s: "Large MoE: multi-GPU or 256 GB+ RAM" },
  "DeepSeek V4": { v: 400, r: 512, s: "Server class: use the API" },
  "Qwen 3.x family": { v: 0, r: 4, cpu: true, s: "0.6–4B on CPU · 8B ≈ 5 GB · 27B ≈ 17 GB" },
  "Qwen 35B-A3B": { v: 8, r: 32, cpu: true, s: "Q4 ≈ 21 GB · MoE: 8 GB GPU + 32 GB RAM, or Q3 ≈ 16 GB" },
  "Gemma 4": { v: 16, r: 32, cpu: true, s: "26B-A4B ≈ 16 GB (OK on CPU) · 31B ≈ 19 GB" },
  "gpt-oss": { v: 16, r: 16, cpu: true, s: "20B ≈ 13 GB · 120B ≈ 65 GB" },
  "MiMo": { v: 6, r: 16, s: "7B ≈ 5 GB · bigger V2 MoE is server class" },
  "Mistral open models": { v: 6, r: 8, cpu: true, s: "Ministral 8B ≈ 5 GB · Small 24B ≈ 14 GB" },
  "BitNet": { v: 0, r: 4, cpu: true, s: "2B 1-bit ≈ 0.5 GB, fast on CPU" },

  // Coding
  "Qwen3-Coder": { v: 8, r: 32, cpu: true, s: "30B-A3B ≈ 18 GB (splits GPU + RAM) · 480B server" },
  "Codestral": { v: 16, r: 16, s: "22B ≈ 13 GB" },
  "Continue": APP, "Cline": APP, "OpenCode": APP, "Kilo Code": APP, "Aider": APP, "OpenHands": APP, "Goose": APP,
  "Devstral": { v: 16, r: 32, s: "24B ≈ 14 GB: 16 GB card or 32 GB Mac" },
  "Tabby": { v: 4, r: 8, cpu: true, s: "1–3B code models ≈ 2–4 GB · 7B ≈ 6 GB" },

  // Image
  "FLUX.1 [schnell]": { v: 8, r: 16, s: "GGUF Q4 ≈ 7 GB · fp8 ≈ 12 GB" },
  "Chroma": { v: 8, r: 16, s: "GGUF Q4 ≈ 6 GB · fp8 ≈ 9 GB" },
  "Qwen-Image": { v: 12, r: 32, s: "GGUF Q4 ≈ 12 GB · fp8 ≈ 20 GB" },
  "Civitai models": { v: 4, r: 8, s: "SD 1.5 ≈ 4 GB · SDXL/Pony ≈ 6–8 GB · FLUX ≈ 8–12 GB" },
  "Z-Image Turbo": { v: 6, r: 16, s: "int4 ≈ 6 GB · bf16 ≈ 16 GB" },
  "HiDream": { v: 12, r: 16, s: "8B fp8 ≈ 10–12 GB" },
  "FLUX.2 [klein]": { v: 8, r: 16, s: "4B ≈ 8 GB" },
  "HunyuanImage 3.0": { v: 240, r: 192, nv: true, s: "80B MoE: multi-GPU (≈ 3 × 80 GB)" },
  "HF trending: text-to-image": HUB,
  "Fooocus": { v: 4, r: 8, s: "SDXL on 4 GB VRAM + 8 GB RAM" },
  "Forge WebUI": { v: 4, r: 8, s: "SD 1.5 ≈ 4 GB · SDXL ≈ 6 GB · FLUX NF4 ≈ 8 GB" },
  "InvokeAI": { v: 4, r: 8, s: "SD 1.5 ≈ 4 GB · SDXL ≈ 8 GB · FLUX ≈ 12 GB" },
  "SwarmUI": APP,
  "ComfyUI": APP,
  "Upscayl": { v: 2, r: 8, s: "Any Vulkan GPU (NVIDIA, AMD, Intel, Mac)" },

  // Video
  "Wan 2.2": { v: 8, r: 32, s: "5B ≈ 8 GB with offload · 14B ≈ 16–24 GB" },
  "LTX-2": { v: 16, r: 32, s: "Distilled fp8 ≈ 12–16 GB" },
  "HunyuanVideo 1.5": { v: 16, r: 32, s: "≈ 14 GB with offloading" },
  "Kandinsky": { v: 12, r: 32, s: "Lite ≈ 12 GB with offloading" },
  "FramePack": { v: 6, r: 16, nv: true, s: "6 GB laptop GPU (RTX 30/40/50)" },
  "WanGP": { v: 6, r: 16, nv: true, s: "Wan 1.3B/5B from ≈ 6 GB · 14B ≈ 12 GB" },

  // Audio
  "Whisper": { v: 0, r: 4, cpu: true, s: "tiny/base on CPU · turbo ≈ 6 GB · large-v3 ≈ 10 GB" },
  "Kokoro TTS": { v: 0, r: 2, cpu: true, s: "82M: real-time on CPU" },
  "Stable Audio Open": { v: 8, r: 16, s: "≈ 6–8 GB" },
  "Qwen3-TTS": { v: 4, r: 8, s: "0.6B ≈ 2–4 GB · 1.7B ≈ 6 GB" },
  "Chatterbox": { v: 4, r: 8, cpu: true, s: "≈ 4 GB; CPU works, slower" },
  "VibeVoice": { v: 8, r: 16, s: "1.5B ≈ 8 GB · 7B ≈ 18 GB" },
  "Higgs Audio": { v: 24, r: 32, s: "≈ 24 GB recommended" },
  "faster-whisper": { v: 0, r: 4, cpu: true, s: "small on CPU · large-v3 int8 ≈ 3–5 GB" },
  "whisper.cpp": { v: 0, r: 2, cpu: true, s: "Runs on CPU, Mac, even phones" },
  "Piper": { v: 0, r: 1, cpu: true, s: "Tiny, real-time on CPU / Raspberry Pi" },
  "F5-TTS": { v: 4, r: 8, s: "≈ 3–4 GB" },
  "GPT-SoVITS": { v: 4, r: 8, cpu: true, s: "≈ 4 GB to train · CPU OK for inference" },
  "RVC": { v: 4, r: 8, cpu: true, s: "≈ 4 GB to train · CPU OK for conversion" },
  "ACE-Step": { v: 8, r: 16, s: "≈ 8 GB with CPU offload" },
  "AudioCraft (MusicGen)": { v: 4, r: 8, s: "small ≈ 4 GB · medium ≈ 8 GB · large ≈ 16 GB" },

  // Tools & runners
  "Ollama": APP, "LM Studio": APP, "Pinokio": APP, "KoboldCpp": APP, "Open WebUI": APP, "llama.cpp": APP,
  "Jan": APP, "GPT4All": APP, "text-generation-webui": APP, "LocalAI": APP, "exo": APP,
  "vLLM": { v: 8, r: 16, nv: true, s: "NVIDIA GPU; model has to fit in VRAM" },

  // Research
  "Open Deep Research (HF)": APP, "Open Deep Research (LangChain)": APP, "deep-research": APP,
  "AnythingLLM": APP, "Vane (Perplexica)": APP,
  "MiniMax M2 series": { v: 128, r: 128, s: "230B MoE (10B active): ≈ 130 GB at 4-bit, big Mac or multi-GPU" },
  "Hy3 / Hy4": { v: 170, r: 192, s: "295B MoE: ≈ 170 GB at 4-bit, server class" },
  "LongCat-2.0": { v: 900, r: 1024, s: "1.6T MoE: data-centre only" },
  "ERNIE 4.5": { v: 0, r: 4, cpu: true, s: "0.3B on CPU · 21B-A3B ≈ 13 GB · 300B+: server" },
  "Seed-OSS-36B": { v: 24, r: 32, s: "36B ≈ 22 GB at 4-bit" },
  "Intern-S1": { v: 8, r: 16, s: "S1-mini (8B) ≈ 6 GB · S1-Pro (1T): server" },
  "CogVideoX": { v: 8, r: 32, s: "2B/5B ≈ 8–12 GB, less with CPU offload" },
  "Kolors": { v: 12, r: 16, s: "≈ 12 GB fp16 · 8 GB with offload" },
  "Gemma 4 Heretic": { v: 16, r: 32, s: "26B-A4B ≈ 16 GB · 31B ≈ 19 GB at 4-bit" },
  "Qwen3.8 27B Uncensored": { v: 16, r: 32, s: "IQ4_XS ≈ 15 GB (tight on 16 GB) · Q4_K_M ≈ 17 GB" },
  "Dolphin Mistral 24B Venice": { v: 16, r: 32, s: "24B ≈ 14 GB at 4-bit" },
  "NemoMix Unleashed 12B": { v: 8, r: 16, s: "12B ≈ 7.5 GB at 4-bit" },
  "Hemmingway-1 Unlocked": { v: 16, r: 32, s: "LoRA on a 27B base ≈ 16 GB at 4-bit" },
  "Heretic": { v: 8, r: 16, s: "Needs enough VRAM for the model you decensor" },
  "Chroma1-HD": { v: 12, r: 32, s: "8.9B: fp8 ≈ 12 GB · GGUF Q4 ≈ 6–8 GB" },
  "Z-Image NSFW Unlock Turbo": { v: 6, r: 16, s: "Same as Z-Image Turbo: int4 ≈ 6 GB" },
  "Lustify": { v: 6, r: 16, s: "SDXL: 6–8 GB" },
  "Juggernaut XL Ragnarok": { v: 6, r: 16, s: "SDXL: 6–8 GB" },
  "WAI-illustrious-SDXL": { v: 6, r: 16, s: "SDXL: 6–8 GB" },
  "Pony Diffusion V6 XL": { v: 6, r: 16, s: "SDXL: 6–8 GB" },
  "CosyVoice": { v: 6, r: 16, cpu: true, s: "0.5B ≈ 4–6 GB · CPU works, slower" },
};

export const GPUS = [
  { id: "any", label: "Any" },
  { id: "none", label: "No GPU" },
  { id: "nvidia", label: "NVIDIA" },
  { id: "amd", label: "AMD / Intel" },
  { id: "mac", label: "Apple Silicon" },
];
export const VRAMS = [4, 6, 8, 12, 16, 24, 48, 96];
export const RAMS = [8, 16, 32, 64, 128];

// Does model m fit this setup? hw = { gpu, vram, ram }
export function fits(m, { gpu, vram, ram }) {
  const h = HW[m.n];
  if (gpu === "any") return true;
  if (!h) return false;
  if (h.app) return true;
  if (h.r > ram) return false;
  if (gpu === "none") return !!h.cpu || h.v === 0;
  if (gpu === "mac") return !h.nv && (h.v === 0 || h.v <= ram * 0.7 || (h.cpu && h.r <= ram));
  if (gpu === "amd" && h.nv) return false;
  return h.v <= vram || (!!h.cpu && h.r <= ram);
}

export function hwBadge(m) {
  const h = HW[m.n];
  if (!h) return null;
  if (h.app) return "Any PC";
  if (h.v === 0) return "CPU OK";
  if (h.v > 96) return "Server";
  return `${h.v} GB+`;
}
