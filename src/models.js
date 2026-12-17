// Models page: individual model names and every free way to use them.
// Researched December 2026. Links are searches where possible so they stay current.
import { MODELS } from "./data.js";
const hf = (q) => `https://huggingface.co/models?search=${encodeURIComponent(q)}`;
const or = (q) => `https://openrouter.ai/models?max_price=0&q=${encodeURIComponent(q)}`;
const nim = (q) => `https://build.nvidia.com/search?q=${encodeURIComponent(q)}`;

// ways: [kind, label, url-or-command]  kind = web | api | dl | cmd
const W = {
  qwen: ["web", "Qwen Chat", "https://chat.qwen.ai"],
  kimi: ["web", "kimi.com", "https://www.kimi.com"],
  zai: ["web", "Z.ai chat", "https://chat.z.ai"],
  ds: ["web", "DeepSeek chat", "https://chat.deepseek.com"],
  studio: ["web", "AI Studio", "https://aistudio.google.com"],
  studioApi: ["api", "Gemini API key", "https://aistudio.google.com/apikey"],
  lechat: ["web", "Le Chat", "https://chat.mistral.ai"],
  mistralApi: ["api", "Mistral free tier", "https://console.mistral.ai"],
  groq: ["api", "Groq", "https://console.groq.com/docs/models"],
  hfchat: ["web", "HuggingChat", "https://huggingface.co/chat"],
  minimax: ["web", "MiniMax Agent", "https://agent.minimax.io"],
  ollama: (tag) => ["cmd", "Ollama", `ollama run ${tag}`],
};

export const MTYPES = { text: "Text & Chat", coding: "Coding", uncensored: "Uncensored", image: "Image", video: "Video", audio: "Audio", api: "Free API providers", research: "Deep Research", tools: "Apps to run models" };

const DETAILED = [
  // ---- Qwen
  { n: "Qwen4-35B-A3B", by: "Alibaba", t: "text", size: "35B MoE · ~3B active", lic: "Apache 2.0", hot: true,
    d: "Newest Qwen (4 Dec 2026). Text, image and video input, 1M context. MoE, so it runs on a gaming PC with RAM offload.",
    w: [W.qwen, ["api", "OpenRouter", or("qwen4")], ["dl", "Hugging Face", hf("Qwen4-35B-A3B")], ["dl", "GGUF", hf("Qwen4-35B-A3B GGUF")]] },
  { n: "Qwen3.6-35B-A3B", by: "Alibaba", t: "text", size: "35B MoE · 3B active", lic: "Apache 2.0",
    d: "April 2026 agentic coder and all-rounder. Q3/Q4 GGUF runs on 8 GB VRAM + 32 GB RAM.",
    w: [W.qwen, ["api", "OpenRouter", or("qwen3.6")], ["dl", "GGUF (Unsloth)", "https://huggingface.co/unsloth/Qwen3.6-35B-A3B-GGUF"]] },
  { n: "Qwen3.8-27B", by: "Alibaba", t: "text", size: "27B dense", lic: "Apache 2.0",
    d: "Multimodal dense model. The go-to for a single 16–24 GB GPU.",
    w: [W.qwen, ["api", "OpenRouter", or("qwen3.8")], ["dl", "Hugging Face", "https://huggingface.co/Qwen/Qwen3.8-27B"], ["dl", "GGUF", hf("Qwen3.8-27B GGUF")]] },
  { n: "Qwen3.8-Flash", by: "Alibaba", t: "text", size: "MoE", lic: "Open weights",
    d: "Fast multimodal MoE and the preview of the Qwen4 architecture.",
    w: [W.qwen, ["dl", "Hugging Face", hf("Qwen3.8-Flash")]] },
  { n: "Qwen3.8-Max (2.4T-A95B)", by: "Alibaba", t: "text", size: "2.4T MoE · 95B active", lic: "Custom license",
    d: "Alibaba's flagship. Free to chat with on Qwen Chat; the open weights need a server cluster.",
    w: [W.qwen, ["dl", "Hugging Face", hf("Qwen3.8-2.4T")]] },

  // ---- Other open frontier
  { n: "Kimi K3", by: "Moonshot AI", t: "text", size: "MoE", lic: "Open weights", hot: true,
    d: "#1 open-weight model on several Nov 2026 leaderboards. Strong at agents and reasoning.",
    w: [W.kimi, ["api", "NVIDIA NIM", nim("kimi")], ["api", "OpenRouter", or("kimi")], ["dl", "Hugging Face", "https://huggingface.co/moonshotai"]] },
  { n: "GLM-5.3", by: "Z.ai", t: "text", size: "MoE", lic: "Open weights",
    d: "Close #2 open model for reasoning and code.",
    w: [W.zai, ["api", "OpenRouter", or("glm")], ["dl", "Hugging Face", "https://huggingface.co/zai-org"]] },
  { n: "DeepSeek V4 / V4.1 Flash", by: "DeepSeek", t: "text", size: "MoE", lic: "MIT",
    d: "Tops some benchmark tables, long context. Free chat app and free API lanes.",
    w: [W.ds, ["api", "OpenRouter", or("deepseek")], ["api", "NVIDIA NIM", nim("deepseek")], ["dl", "Hugging Face", "https://huggingface.co/deepseek-ai"]] },
  { n: "Gemma 4 31B", by: "Google", t: "text", size: "31B dense", lic: "Gemma license",
    d: "Google's open model for one GPU. Also free through the Gemini API.",
    w: [W.studio, W.studioApi, ["dl", "Hugging Face", hf("gemma-4-31b")]] },
  { n: "Gemma 4 26B-A4B", by: "Google", t: "text", size: "26B MoE · 4B active", lic: "Gemma license",
    d: "MoE Gemma that runs on laptops and 8 GB GPUs with offload.",
    w: [W.studio, ["dl", "Hugging Face", hf("gemma-4-26b")], ["dl", "GGUF", hf("gemma-4-26b GGUF")]] },
  { n: "gpt-oss-20b", by: "OpenAI", t: "text", size: "21B MoE · 3.6B active", lic: "Apache 2.0",
    d: "OpenAI's small open model. Runs on a 16 GB laptop.",
    w: [W.groq, ["api", "OpenRouter", or("gpt-oss")], W.ollama("gpt-oss:20b"), ["dl", "Hugging Face", "https://huggingface.co/openai/gpt-oss-20b"]] },
  { n: "gpt-oss-120b", by: "OpenAI", t: "text", size: "117B MoE · 5.1B active", lic: "Apache 2.0",
    d: "The bigger gpt-oss. Needs ~64 GB of RAM/VRAM locally, or use it free on Groq.",
    w: [W.groq, ["api", "OpenRouter", or("gpt-oss-120b")], W.ollama("gpt-oss:120b"), ["dl", "Hugging Face", "https://huggingface.co/openai/gpt-oss-120b"]] },
  { n: "MiniMax M2 series", by: "MiniMax", t: "text", size: "230B MoE · 10B active", lic: "MIT",
    d: "Built for coding and agents. Free agent app.",
    w: [W.minimax, ["api", "OpenRouter", or("minimax")], ["dl", "Hugging Face", "https://huggingface.co/MiniMaxAI"]] },
  { n: "MiMo V2", by: "Xiaomi", t: "text", size: "Various", lic: "Open weights",
    d: "Reasoning models close behind the open leaders.",
    w: [["api", "OpenRouter", or("mimo")], ["dl", "Hugging Face", "https://huggingface.co/XiaomiMiMo"]] },
  { n: "Hy3", by: "Tencent", t: "text", size: "295B MoE · 21B active", lic: "Apache 2.0",
    d: "Tencent's open LLM (formerly Hunyuan). Hy4-preview adds image and video understanding.",
    w: [["dl", "Hugging Face", "https://huggingface.co/tencent"]] },
  { n: "Seed-OSS-36B", by: "ByteDance Seed", t: "text", size: "36B dense", lic: "Apache 2.0",
    d: "Long context with a reasoning budget you can set.",
    w: [["dl", "Hugging Face", "https://huggingface.co/ByteDance-Seed"], ["dl", "GGUF", hf("Seed-OSS-36B GGUF")]] },
  { n: "ERNIE 4.5", by: "Baidu", t: "text", size: "0.3B – 424B", lic: "Apache 2.0",
    d: "Baidu's open family from tiny to huge.",
    w: [["dl", "Hugging Face", "https://huggingface.co/baidu"]] },
  { n: "LongCat-2.0", by: "Meituan", t: "text", size: "1.6T MoE", lic: "Open weights",
    d: "1M-token context, trained on Chinese chips. Server-class.",
    w: [["dl", "Hugging Face", "https://huggingface.co/meituan-longcat"]] },
  { n: "Mistral Small", by: "Mistral AI", t: "text", size: "24B dense", lic: "Apache 2.0",
    d: "Fast all-rounder that fits a 16 GB GPU at Q4.",
    w: [W.lechat, W.mistralApi, ["dl", "Hugging Face", hf("Mistral-Small")]] },
  { n: "Llama 4 Scout", by: "Meta", t: "text", size: "109B MoE · 17B active", lic: "Llama license",
    d: "Meta's long-context MoE. Free and very fast on Groq.",
    w: [W.groq, W.hfchat, ["dl", "Hugging Face", hf("Llama-4-Scout")]] },
  { n: "Gemini (Flash / Pro)", by: "Google", t: "text", size: "Closed", lic: "Free tier",
    d: "Not open weights, but the most generous free chat and API quota.",
    w: [W.studio, W.studioApi] },
  { n: "BitNet b1.58 2B", by: "Microsoft", t: "text", size: "2B · 1-bit", lic: "MIT",
    d: "Runs fast on a normal CPU with tiny memory.",
    w: [["dl", "GitHub", "https://github.com/microsoft/BitNet"]] },

  // ---- Coding
  { n: "Qwen3-Coder 30B-A3B", by: "Alibaba", t: "coding", size: "30B MoE · 3B active", lic: "Apache 2.0",
    d: "Local agentic coder that runs on a gaming GPU.",
    w: [W.qwen, ["api", "OpenRouter", or("qwen3-coder")], ["dl", "Hugging Face", hf("Qwen3-Coder-30B-A3B")]] },
  { n: "Qwen3-Coder 480B-A35B", by: "Alibaba", t: "coding", size: "480B MoE · 35B active", lic: "Apache 2.0",
    d: "The big Qwen coder. Use it free through APIs.",
    w: [W.qwen, ["api", "OpenRouter", or("qwen3-coder")], ["api", "NVIDIA NIM", nim("qwen3-coder")], ["dl", "Hugging Face", hf("Qwen3-Coder-480B")]] },
  { n: "Devstral Small 2", by: "Mistral AI", t: "coding", size: "24B dense", lic: "Apache 2.0",
    d: "The usual local pick for agentic coding with Cline, OpenCode or Aider.",
    w: [W.mistralApi, ["dl", "Hugging Face", hf("Devstral-Small")]] },
  { n: "Codestral", by: "Mistral AI", t: "coding", size: "22B", lic: "Free API (personal)",
    d: "Fill-in-the-middle code completion with a free IDE key.",
    w: [["api", "Codestral key", "https://console.mistral.ai/codestral"], ["dl", "Hugging Face", hf("Codestral")]] },

  // ---- Uncensored
  // Top 10 right now (Dec 2026)
  { n: "DeepSeek V4.1 Flash 1214 Uncensored", by: "OpenUncensored", t: "uncensored", size: "MoE · 1.05M context", lic: "MIT · open weights", unc: true, hot: true,
    d: "Uncensored build of DeepSeek's newest V4.1 Flash (14 Dec 2026). Free on OpenCode and on Experiential Labs' free API right now.",
    w: [["api", "Experiential Labs (free)", "https://platform.experientiallabs.ai/models/deepseek-v4.1-flash-1214-uncensored"], ["web", "OpenCode (free)", "https://opencode.ai/docs/zen/"], ["web", "Unrestrictable chat", "https://unrestrictable.ai/chat?model=deepseek-v4.1-flash-1214-abliterated"], ["dl", "Hugging Face", "https://huggingface.co/OpenUncensored/DeepSeek-V4.1-Flash-1214-Uncensored"], ["dl", "GGUF", "https://huggingface.co/AtomicChat/DeepSeek-V4.1-Flash-1214-Uncensored-GSQ-RCO-GGUF"]],
    page: {
      title: "DeepSeek V4.1 Flash 1214 Uncensored",
      badges: ["New", "Free", "Uncensored"],
      cta: ["Get the free API key", "https://platform.experientiallabs.ai/models/deepseek-v4.1-flash-1214-uncensored"],
      facts: [["Free on", "OpenCode + Experiential Labs"], ["Price now", "$0 (launch promo)"], ["Context", "1.05M (200K free in OpenCode)"], ["Released", "14 Dec 2026"]],
      about: [
        "DeepSeek shipped V4.1 Flash 1214 on 14 Dec 2026 as the update to the 1017 build. This is the uncensored version: OpenUncensored's build of the same weights with refusals removed. Text in, text out, with thinking on by default.",
        "Right now you can use it for free in two places: OpenCode, the open-source coding agent, and Experiential Labs, which serves it on an OpenAI-compatible API during a free launch window.",
      ],
      free: [
        { name: "OpenCode", badge: "Free", url: "https://opencode.ai/docs/zen/",
          text: "Free inside the OpenCode app for a limited time. Pick the free DeepSeek V4.1 Flash model in OpenCode Zen (model id deepseek-v4.1-flash-free). Free tier is capped at 200K context and 32K output, and only works inside OpenCode, not as a raw API.",
          cmd: "npm i -g opencode-ai && opencode" },
        { name: "Experiential Labs", badge: "Free API", url: "https://platform.experientiallabs.ai/models/deepseek-v4.1-flash-1214-uncensored",
          text: "$0 on the :free model id during the launch promo (announced 15 Dec, about 2 days, so it ends around 17 Dec 2026). Sign in with Google, GitHub or email. The promo asks for a payment method. Zero data retention on the free route.",
          base: "https://api.experientiallabs.ai/v1", model: "deepseek-v4.1-flash-1214-uncensored:free" },
        { name: "Unrestrictable", badge: "No account", url: "https://unrestrictable.ai/chat?model=deepseek-v4.1-flash-1214-abliterated",
          text: "Chat with the abliterated 1214 build in the browser. 5 free turns with no account, then 5 messages a day signed in." },
        { name: "Run it yourself", badge: "MIT", url: "https://huggingface.co/OpenUncensored/DeepSeek-V4.1-Flash-1214-Uncensored",
          text: "Open weights on Hugging Face, plus GGUF builds from AtomicChat. It's a very large MoE, so you need a lot of RAM or a multi-GPU rig." },
      ],
      steps: [
        ["Sign in", "Open Experiential Labs and sign in with Google, GitHub or email."],
        ["Make a key", "Go to Settings → API Keys and create a key. Save it as EXPLABS_API_KEY."],
        ["Call the :free model", "Use any OpenAI-compatible client with the base URL and model id below."],
      ],
      code: `curl https://api.experientiallabs.ai/v1/chat/completions \\
  -H "Authorization: Bearer $EXPLABS_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"model": "deepseek-v4.1-flash-1214-uncensored:free", "messages": [{"role": "user", "content": "Hello"}]}'`,
      limits: [
        "Experiential Labs promo: 200M input + 50M output tokens in total, 50M in / 10M out per day, 15M in / 3M out per hour.",
        "After the promo: $0.23 per 1M input, $0.022 per 1M cached input, $0.90 per 1M output.",
        "OpenCode free tier: 200K context, 32K output, only inside the OpenCode app.",
        "Free offers change fast. Check the provider before you rely on one.",
      ],
      faq: [
        ["Is it really free?", "Yes, for now. OpenCode has it free for a limited time, and Experiential Labs' :free model id costs $0 until the launch promo ends, around 17 Dec 2026."],
        ["How is it different from the 1017 build?", "1214 is DeepSeek's newer checkpoint from 14 Dec 2026. The 1017 uncensored build is still listed separately in the vault."],
        ["Uncensored or abliterated?", "Experiential Labs and Hugging Face serve OpenUncensored's uncensored build. Unrestrictable runs an abliterated version of the same 1214 model."],
        ["Can I run it locally?", "Yes, the weights are MIT-licensed with GGUF builds, but it is very large. Most people should use the free API."],
      ],
      checked: "16 Dec 2026",
    } },
  { n: "DeepSeek V4.1 Flash Uncensored", by: "DealignAI", t: "uncensored", size: "MoE · FP8 · 1.05M context", lic: "Hosted free", unc: true, hot: true,
    d: "DealignAI's uncensored FP8 build of DeepSeek V4.1 Flash for long chats and code. Free API on One AI API Key (100 requests + 3M tokens a day).",
    w: [["api", "One AI API Key (free)", "https://oneaiapikey.com/models/dealignai-deepseek-v4-1-flash-uncensored-fp8/"], ["web", "One AI chat", "https://oneaiapikey.com/chat?model=dealignai-deepseek-v4.1-flash-uncensored-fp8:free"]] },
  { n: "DeepSeek V3.2 Uncensored", by: "Unrestrictable", t: "uncensored", size: "164K context", lic: "Free tier", unc: true,
    d: "Uncensored DeepSeek V3.2. 10 free browser turns a day with no account, plus an OpenAI-compatible API (deepseek-v3.2-uncensored).",
    w: [["web", "Unrestrictable chat", "https://unrestrictable.ai/chat?model=deepseek-v3.2-uncensored"], ["api", "Unrestrictable API", "https://unrestrictable.ai"]] },
  { n: "free-ai (no key)", by: "APIsFreeLLM", t: "uncensored", size: "~35B · 32K context", lic: "Free, no key", unc: true, hot: true,
    d: "Uncensored chat API with no key and no sign-up: send any string as the key. 10,000 requests or 10M tokens a day per IP. Requests are logged, so keep it non-private.",
    w: [["api", "APIsFreeLLM", "https://apisfreellm.com/"]] },
  { n: "Nemotron 3 Ultra 550B Uncensored", by: "One AI API Key", t: "uncensored", size: "550B MoE · 55B active", lic: "Hosted free", unc: true,
    d: "NVIDIA's Nemotron 3 Ultra flagship, uncensored, on One AI API Key's free lane (nemotron-3-ultra-550b-a55b-uncensored:free). Reported down at times.",
    w: [["api", "One AI API Key (free)", "https://oneaiapikey.com/models/nemotron-3-ultra-550b-a55b-uncensored"]] },
  { n: "K2 Horizon 375B Uncensored", by: "One AI API Key", t: "uncensored", size: "375B MoE · 23B active", lic: "Hosted free", unc: true,
    d: "K2 Horizon 375B, uncensored, on One AI API Key's free lane (k2-horizon-375b-a23b-uncensored:free). Reported down at times.",
    w: [["api", "One AI API Key (free)", "https://oneaiapikey.com/models/k2-horizon-375b-a23b-uncensored"]] },
  { n: "Hemmingway Unlocked API", by: "Hemmingway", t: "uncensored", size: "27B · 262K context", lic: "Paid, from $5", unc: true,
    d: "Hosted uncensored 27B writing model on Qwen3.8-27B. OpenAI-compatible at wise.hemmingway.io/v1, model unlocked. Prepaid credit only.",
    w: [["api", "Hemmingway API", "https://hemmingway.io/blog/uncensored-llm-api/"]] },
  { n: "Huihui Qwen3.8 27B Abliterated", by: "huihui-ai", t: "uncensored", size: "27B dense", lic: "Open weights", unc: true,
    d: "Abliterated Qwen3.8 27B, good for uncensored coding chat. Hosted on Featherless (flat monthly plan).",
    w: [["api", "Featherless", "https://featherless.ai/models/huihui-ai/Huihui-Qwen3.8-27B-abliterated"], ["dl", "Hugging Face", hf("Huihui-Qwen3.8-27B-abliterated")]] },
  { n: "Qwen3.8 27B OBLITERATED", by: "OBLITERATUS", t: "uncensored", size: "27B dense", lic: "Open weights", unc: true,
    d: "Refusal-removed Qwen3.8 27B tuned as an unrestricted coding assistant. Hosted on Featherless.",
    w: [["api", "Featherless", "https://featherless.ai/models/OBLITERATUS/Qwen3.8-27B-OBLITERATED"], ["dl", "Hugging Face", hf("Qwen3.8-27B-OBLITERATED")]] },
  { n: "DeepSeek V4.1 Flash 1017 Uncensored", by: "Community", t: "uncensored", size: "MoE", lic: "Open weights", unc: true, hot: true,
    d: "Refusal-removed build of DeepSeek's 17 Oct 2026 V4.1 Flash checkpoint. Chat free, or run smaller builds in Ollama.",
    w: [["web", "Unrestrictable", "https://unrestrictable.ai"], ["api", "One AI API Key", "https://oneaiapikey.com"], ["dl", "Ollama builds", "https://ollama.com/eriktonon/deepseek-v4.1-flash-1017/tags"], ["dl", "Hugging Face", hf("deepseek-v4.1-flash uncensored")]] },
  { n: "GLM-5.3 Uncensored", by: "Community", t: "uncensored", size: "MoE", lic: "Hosted free", unc: true, hot: true,
    d: "Uncensored GLM-5.3, good for reasoning and code. Free API promo with a daily cap.",
    w: [["api", "One AI API Key (free)", "https://oneaiapikey.com/models/dealignai-glm-5-3-uncensored-fp8"], ["web", "Unrestrictable chat", "https://unrestrictable.ai/chat?model=glm-5.3-uncensored"], ["dl", "Hugging Face", hf("glm-5.3 uncensored")]] },
  { n: "Inkling 2 Mini Uncensored", by: "Community", t: "uncensored", lic: "Open weights", unc: true, hot: true,
    d: "Small uncensored model. Search Hugging Face for the latest build.",
    w: [["dl", "Hugging Face", hf("inkling 2 mini")]] },
  { n: "Qwen3.8-27B Abliterated", by: "Community", t: "uncensored", size: "27B dense", lic: "Open weights", unc: true, hot: true,
    d: "Qwen3.8 27B with refusals removed. Fits a 16–24 GB GPU, or use it free by API.",
    w: [["api", "Inferway (1.5M tok/day)", "https://inferway.ai/model/qwen3.8-27b-uncensored"], ["dl", "Hugging Face", hf("qwen3.8-27b abliterated")]] },
  { n: "Qwen3.8-Flash-Next Abliterated", by: "huihui-ai", t: "uncensored", size: "~177B MoE", lic: "Open weights", unc: true, hot: true,
    d: "Huihui's abliterated Qwen3.8-Flash-Next, with GGUF builds for llama.cpp.",
    w: [["dl", "Hugging Face", "https://huggingface.co/huihui-ai/Huihui-Qwen3.8-Flash-Next-abliterated"], ["dl", "GGUF", "https://huggingface.co/huihui-ai/Huihui-Qwen3.8-Flash-Next-abliterated-GGUF"]] },
  { n: "GLM-5.3 Flash Uncensored", by: "Community", t: "uncensored", size: "MoE", lic: "Open weights", unc: true, hot: true,
    d: "The smaller, faster GLM-5.3 Flash with refusals removed.",
    w: [["dl", "Hugging Face", hf("glm-5.3-flash uncensored")]] },
  { n: "Hy4 Flash Uncensored", by: "Community", t: "uncensored", size: "MoE", lic: "Open weights", unc: true, hot: true,
    d: "Tencent's Hy4 Flash with refusals removed.",
    w: [["dl", "Hugging Face", hf("hy4 flash")], ["api", "OrcaRouter API", "https://www.orcarouter.ai/models/orca/orcacyber-hy4-flash"]] },
  { n: "DeepSeek V4 Pro Qwen3.5 9B Heretic", by: "Community", t: "uncensored", size: "9B dense", lic: "Apache 2.0", unc: true, hot: true,
    d: "DeepSeek V4 Pro reasoning distilled into Qwen3.5 9B, decensored with Heretic. Runs on an 8 GB GPU.",
    w: [W.ollama("tranhuythang9999/deepseek-v4-pro-9b-heretic"), ["dl", "Hugging Face", hf("DeepSeek-V4-Pro-Qwen3.5-9B heretic")]] },
  { n: "Gemma 4 31B Heretic", by: "coder3101", t: "uncensored", size: "31B dense", lic: "Open weights", unc: true, hot: true,
    d: "Gemma 4 31B decensored with Heretic. Strong all-rounder for a 24 GB GPU.",
    w: [["dl", "Hugging Face", "https://huggingface.co/coder3101/gemma-4-31B-it-heretic"], ["dl", "GGUF builds", hf("gemma-4-31B heretic gguf")]] },
  { n: "Venice Uncensored 1.2", by: "Venice AI", t: "uncensored", size: "128K context", lic: "Free chat", unc: true, hot: true,
    d: "Venice's own uncensored model. Free to chat on venice.ai, no account needed.",
    w: [["web", "Venice AI", "https://venice.ai"], ["dl", "Hugging Face", hf("venice uncensored")]] },

  { n: "Gemma 4 Heretic", by: "Community", t: "uncensored", size: "26B / 31B", lic: "Open weights", unc: true,
    d: "Most-recommended local uncensored model of late 2026.",
    w: [["dl", "Hugging Face", hf("gemma-4 heretic")]] },
  { n: "Qwen3.8 27B Uncensored", by: "Community / Inferway", t: "uncensored", size: "27B dense", lic: "Open weights", unc: true,
    d: "Best uncensored all-rounder for 16–24 GB GPUs. Also hosted free by Inferway.",
    w: [["api", "Inferway (1.5M tok/day)", "https://inferway.ai/model/qwen3.8-27b-uncensored"], ["dl", "Hugging Face", hf("qwen3.8-27b uncensored")]] },
  { n: "DeepSeek V4.1 Flash Abliterated", by: "Unrestrictable", t: "uncensored", size: "MoE", lic: "Hosted", unc: true,
    d: "Refusal-removed DeepSeek, chat with no sign-up.",
    w: [["web", "Unrestrictable", "https://unrestrictable.ai"], ["api", "One AI API Key", "https://oneaiapikey.com"]] },
  { n: "Dolphin 3.0", by: "Cognitive Computations", t: "uncensored", size: "8B", lic: "Open weights", unc: true,
    d: "The classic uncensored assistant. One command in Ollama.",
    w: [W.ollama("dolphin3"), ["dl", "Hugging Face", hf("Dolphin3.0")]] },
  { n: "Dolphin Mistral 24B Venice", by: "Cognitive Computations", t: "uncensored", size: "24B dense", lic: "Apache 2.0", unc: true,
    d: "The weights behind Venice's uncensored model.",
    w: [["web", "Venice AI", "https://venice.ai"], ["dl", "Hugging Face", "https://huggingface.co/cognitivecomputations/Dolphin-Mistral-24B-Venice-Edition"]] },
  { n: "Gemma 4 31B Abliterated", by: "Community", t: "uncensored", size: "31B dense", lic: "Open weights", unc: true,
    d: "Try it in the browser on a free Hugging Face Space.",
    w: [["web", "HF Space", "https://huggingface.co/spaces/markpaulm/gemma-4-31B-it-abliterated"], ["dl", "Hugging Face", hf("gemma-4-31b abliterated")]] },
  { n: "NemoMix Unleashed 12B", by: "MarinaraSpaghetti", t: "uncensored", size: "12B", lic: "Open weights", unc: true,
    d: "Roleplay and stories. Fits an 8 GB GPU.",
    w: [["dl", "Hugging Face", "https://huggingface.co/MarinaraSpaghetti/NemoMix-Unleashed-12B"]] },
  { n: "Hermes 4", by: "Nous Research", t: "uncensored", size: "14B – 405B", lic: "Open weights", unc: true,
    d: "Steerable, low-refusal models for agents and creative writing.",
    w: [["api", "OpenRouter", or("hermes")], ["dl", "Hugging Face", "https://huggingface.co/NousResearch"]] },

  // ---- Image
  { n: "Z-Image Turbo", by: "Tongyi-MAI", t: "image", size: "6B", lic: "Apache 2.0", hot: true,
    d: "Top pick for consumer GPUs; int4 fits 6 GB VRAM.",
    w: [["dl", "Hugging Face", "https://huggingface.co/Tongyi-MAI"]] },
  { n: "FLUX.2 [klein]", by: "Black Forest Labs", t: "image", size: "4B", lic: "Apache 2.0",
    d: "Small, fast FLUX model.",
    w: [["dl", "Hugging Face", "https://huggingface.co/black-forest-labs"]] },
  { n: "FLUX.1 [schnell]", by: "Black Forest Labs", t: "image", size: "12B", lic: "Apache 2.0",
    d: "Fast, high-quality classic. Free demos on HF Spaces.",
    w: [["web", "HF Space", "https://huggingface.co/spaces/black-forest-labs/FLUX.1-schnell"], ["dl", "Hugging Face", "https://huggingface.co/black-forest-labs/FLUX.1-schnell"]] },
  { n: "Qwen-Image 2.1", by: "Alibaba", t: "image", size: "20B", lic: "Research license",
    d: "Generation and editing up to 2048 px with excellent text rendering.",
    w: [W.qwen, ["dl", "Hugging Face", hf("Qwen-Image")]] },
  { n: "HiDream-O1-Image", by: "HiDream.ai", t: "image", size: "8B", lic: "MIT",
    d: "Top of the open-weight image arena.",
    w: [["dl", "Hugging Face", "https://huggingface.co/HiDream-ai"]] },
  { n: "HunyuanImage 3.0", by: "Tencent", t: "image", size: "80B MoE", lic: "Tencent license",
    d: "The largest open image model. Big GPUs or cloud.",
    w: [["dl", "Hugging Face", hf("HunyuanImage-3.0")]] },
  { n: "Chroma1-HD", by: "lodestones", t: "image", size: "8.9B", lic: "Apache 2.0", unc: true,
    d: "FLUX-based base model trained without content filtering.",
    w: [["dl", "Hugging Face", "https://huggingface.co/lodestones/Chroma1-HD"]] },
  { n: "Kolors", by: "Kuaishou", t: "image", size: "SDXL-class", lic: "Open weights",
    d: "Photoreal, strong Chinese and English prompts.",
    w: [["dl", "Hugging Face", "https://huggingface.co/Kwai-Kolors"]] },
  { n: "Pony Diffusion V6 XL", by: "PurpleSmartAI", t: "image", size: "SDXL", lic: "Open weights", unc: true,
    d: "Versatile SDXL fine-tune for characters and styles.",
    w: [["dl", "Civitai", "https://civitai.com/models/257749"]] },

  // ---- Video
  { n: "Wan 2.2 (5B / 14B)", by: "Alibaba", t: "video", size: "5B · 14B MoE", lic: "Apache 2.0", hot: true,
    d: "Best all-round local video model. 5B fits 8 GB with offload.",
    w: [["web", "Wan.video", "https://wan.video"], ["dl", "Hugging Face", "https://huggingface.co/Wan-AI"]] },
  { n: "LTX-2", by: "Lightricks", t: "video", size: "~19B", lic: "Free under $10M ARR",
    d: "Native audio + video in one pass.",
    w: [["dl", "Hugging Face", "https://huggingface.co/Lightricks"]] },
  { n: "HunyuanVideo 1.5", by: "Tencent", t: "video", size: "8.3B", lic: "Tencent license",
    d: "Strong motion; ~14 GB VRAM with offload.",
    w: [["dl", "Hugging Face", hf("HunyuanVideo-1.5")]] },
  { n: "CogVideoX (2B / 5B)", by: "Zhipu", t: "video", size: "2B · 5B", lic: "Open weights",
    d: "Text and image to video on a gaming GPU.",
    w: [["dl", "GitHub", "https://github.com/THUDM/CogVideo"]] },
  { n: "Veo (Google Flow)", by: "Google", t: "video", size: "Closed", lic: "50 credits / day",
    d: "About five free Lite clips a day.",
    w: [["web", "Google Flow", "https://labs.google/flow"]] },
  { n: "Kling", by: "Kuaishou", t: "video", size: "Closed", lic: "Daily credits",
    d: "Realistic video with free daily credits.",
    w: [["web", "klingai.com", "https://klingai.com"]] },
  { n: "Hailuo", by: "MiniMax", t: "video", size: "Closed", lic: "Free credits",
    d: "Cinematic text and image to video.",
    w: [["web", "hailuoai.video", "https://hailuoai.video"]] },
  { n: "Seedance", by: "ByteDance", t: "video", size: "Closed", lic: "Daily credits",
    d: "ByteDance video model inside Dreamina.",
    w: [["web", "Dreamina", "https://dreamina.capcut.com"]] },

  // ---- Audio
  { n: "Whisper large-v3 / turbo", by: "OpenAI", t: "audio", size: "1.5B / 0.8B", lic: "MIT",
    d: "Speech-to-text in 90+ languages. Free on Groq.",
    w: [["api", "Groq", "https://console.groq.com/docs/speech-to-text"], ["dl", "GitHub", "https://github.com/openai/whisper"]] },
  { n: "Kokoro-82M", by: "hexgrad", t: "audio", size: "82M", lic: "Apache 2.0",
    d: "Tiny, natural text-to-speech. Runs on CPU.",
    w: [["web", "HF Space", "https://huggingface.co/spaces/hexgrad/Kokoro-TTS"], ["dl", "Hugging Face", "https://huggingface.co/hexgrad/Kokoro-82M"]] },
  { n: "Qwen3-TTS", by: "Alibaba", t: "audio", size: "Small", lic: "Apache 2.0",
    d: "Text-to-speech with 3-second voice cloning.",
    w: [["dl", "Hugging Face", hf("Qwen3-TTS")]] },
  { n: "CosyVoice", by: "Alibaba", t: "audio", size: "0.5B", lic: "Apache 2.0",
    d: "Multilingual TTS with zero-shot cloning.",
    w: [["dl", "GitHub", "https://github.com/FunAudioLLM/CosyVoice"]] },
  { n: "VibeVoice", by: "Microsoft", t: "audio", size: "1.5B / 7B", lic: "Research",
    d: "Long multi-speaker audio for podcasts.",
    w: [["dl", "Hugging Face", hf("VibeVoice")]] },
  { n: "F5-TTS", by: "SWivid", t: "audio", size: "336M", lic: "Open source",
    d: "Voice cloning from a few seconds.",
    w: [["dl", "GitHub", "https://github.com/SWivid/F5-TTS"]] },
  { n: "ACE-Step", by: "ACE Music", t: "audio", size: "3.5B", lic: "Apache 2.0",
    d: "Full songs with lyrics from a prompt.",
    w: [["dl", "GitHub", "https://github.com/ACE-Music/ACE-Step"]] },
  { n: "MusicGen", by: "Meta", t: "audio", size: "300M – 3.3B", lic: "CC BY-NC",
    d: "Music from text, part of AudioCraft.",
    w: [["dl", "GitHub", "https://github.com/facebookresearch/audiocraft"]] },
  { n: "Suno", by: "Suno", t: "audio", size: "Closed", lic: "Daily credits",
    d: "Songs with vocals; free daily credits.",
    w: [["web", "suno.com", "https://suno.com"]] },
];

// Every other vault entry (data.js), so the page covers the whole vault.
// Vault names that already have a detailed row above:
const SAME = {
  "Qwen 35B-A3B": "Qwen4-35B-A3B", "Gemini": "Gemini (Flash / Pro)", "DeepSeek V4": "DeepSeek V4 / V4.1 Flash",
  "Gemma 4": "Gemma 4 31B", "gpt-oss": "gpt-oss-20b", "MiMo": "MiMo V2", "Hy3 / Hy4": "Hy3", "BitNet": "BitNet b1.58 2B",
  "Qwen3-Coder": "Qwen3-Coder 30B-A3B", "Devstral": "Devstral Small 2", "Hermes (Nous Research)": "Hermes 4",
  "Unrestrictable": "DeepSeek V4.1 Flash Abliterated", "Qwen3.8 27B Uncensored (Inferway)": "Qwen3.8 27B Uncensored",
  "Gemma 4 31B Abliterated (Space)": "Gemma 4 31B Abliterated", "Dolphin Mistral 24B Venice": "Dolphin Mistral 24B Venice",
  "Qwen-Image": "Qwen-Image 2.1", "HiDream": "HiDream-O1-Image", "Wan 2.2": "Wan 2.2 (5B / 14B)", "CogVideoX": "CogVideoX (2B / 5B)",
  "Google Flow (Veo)": "Veo (Google Flow)", "Dreamina (Jimeng)": "Seedance", "Whisper": "Whisper large-v3 / turbo",
  "Kokoro TTS": "Kokoro-82M", "AudioCraft (MusicGen)": "MusicGen",
};
const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return u; } };
const isDownload = (u) => /huggingface\.co\/(?!chat|spaces|docs|blog)|github\.com\/(?!features|marketplace)|civitai\.com|ollama\.com\/library/.test(u);
const dlLabel = (u) => u.includes("huggingface.co") ? "Hugging Face" : u.includes("github.com") ? "GitHub" : u.includes("civitai.com") ? "Civitai" : u.includes("ollama.com") ? "Ollama" : host(u);

function waysFor(m) {
  const w = [];
  const cmd = /ollama run [\w.:-]+/.exec(m.lim);
  if (cmd) w.push(["cmd", "Ollama", cmd[0]]);
  if (m.cat === "api") w.push(["api", "Get free key", m.url]);
  else if (isDownload(m.url)) w.push(["dl", dlLabel(m.url), m.url]);
  else w.push([m.acc.includes("web") ? "web" : m.cat === "tools" || m.acc[0] === "local" ? "dl" : m.acc[0], m.cat === "tools" || (!m.acc.includes("web") && m.acc[0] === "local") ? "Get it free" : host(m.url), m.url]);
  if (m.acc.includes("api") && !w.some((x) => x[0] === "api"))
    w.push(m.n === "Gemini CLI" ? W.studioApi : m.acc.includes("local") ? ["api", "OpenRouter", or(m.n.split(/[ (/]/)[0])] : ["api", host(m.url) + " API", m.url]);
  if (m.acc.includes("local") && !w.some((x) => x[0] === "dl" || x[0] === "cmd") && !["tools", "coding", "research", "uncensored"].includes(m.cat))
    w.push(["dl", "Hugging Face", hf(m.n.replace(/\(.*?\)/g, "").trim())]);
  return w;
}

const have = new Set(DETAILED.map((m) => m.n));
const REST = MODELS.filter((m) => !have.has(m.n) && !have.has(SAME[m.n])).map((m) => ({
  n: m.n, by: m.by, t: m.cat, lic: m.lim, d: m.d, unc: m.unc, w: waysFor(m),
}));

export const LLMS = [...DETAILED, ...REST];
export const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// Old short links -> full-name pages
const SHORT = {
  "deepseek-v4-1-flash-1214-uncensored": "deepseek-1214", "deepseek-v4-1-flash-uncensored": "deepseek-flash",
  "deepseek-v3-2-uncensored": "deepseek-v3-2", "nemotron-3-ultra-550b-uncensored": "nemotron-ultra",
  "k2-horizon-375b-uncensored": "k2-horizon", "hemmingway-unlocked-api": "hemmingway-api",
  "huihui-qwen3-8-27b-abliterated": "huihui-qwen-27b", "qwen3-8-27b-obliterated": "qwen-27b-obliterated",
  "deepseek-v4-1-flash-1017-uncensored": "deepseek-1017", "inkling-2-mini-uncensored": "inkling-mini",
  "qwen3-8-27b-abliterated": "qwen-27b-abliterated", "qwen3-8-flash-next-abliterated": "qwen-flash-next",
  "glm-5-3-flash-uncensored": "glm-flash", "deepseek-v4-pro-qwen3-5-9b-heretic": "deepseek-pro-9b",
  "venice-uncensored-1-2": "venice", "qwen3-8-27b-uncensored": "qwen-27b-uncensored",
  "deepseek-v4-1-flash-abliterated": "deepseek-abliterated", "dolphin-mistral-24b-venice": "dolphin-venice",
  "gemma-4-31b-abliterated": "gemma4-abliterated", "nemomix-unleashed-12b": "nemomix",
  "z-image-nsfw-unlock-turbo": "z-image-unlock", "juggernaut-xl-ragnarok": "juggernaut-xl",
  "deepseek-v4-v4-1-flash": "deepseek-v4", "qwen3-8-max-2-4t-a95b": "qwen3-8-max", "qwen3-coder-480b-a35b": "qwen3-coder",
  "whisper-large-v3-turbo": "whisper", "open-deep-research-langchain": "open-deep-research-lc", "hf-trending-text-to-image": "hf-trending-image",
};
// Page links use the full model name; the old short links still redirect.
LLMS.forEach((m) => { m.long = slug(m.n); m.id = m.long; m.short = SHORT[m.long]; });
export const findModel = (k) => { k = (k || "").toLowerCase(); return LLMS.find((m) => m.id === k || m.short === k); };
// The model page for a vault card (data.js entry).
export const pageFor = (card) => findModel(slug(SAME[card.n] || card.n));
