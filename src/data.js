// Model data, last researched December 2026
export const CATS = {
  uncensored:"Uncensored", text:"Text & Chat", api:"Free APIs", coding:"Coding", image:"Image", video:"Video", audio:"Audio", research:"Deep Research", tools:"Run Locally"
};
export const ACCESS = { web:"Web app", api:"Free API", local:"Open weights" };

export const MODELS = [
  // ---- Uncensored
  {n:"Venice AI", by:"Venice", cat:"uncensored", acc:["web","api"], unc:true, d:"Private, uncensored chat and image generation in the browser. Free tier with daily limits.", lim:"Free daily prompts, no card", url:"https://venice.ai"},
  {n:"Dolphin 3.0", by:"Cognitive Computations", cat:"uncensored", acc:["local"], unc:true, d:"The classic uncensored assistant fine-tune. Runs on Ollama with one command.", lim:"Open weights · ollama run dolphin3", url:"https://ollama.com/library/dolphin3"},
  {n:"Hermes (Nous Research)", by:"Nous Research", cat:"uncensored", acc:["local","web"], unc:true, d:"Steerable, low-refusal models great for roleplay, agents and creative writing.", lim:"Open weights on Hugging Face", url:"https://huggingface.co/NousResearch"},
  {n:"Abliterated models", by:"huihui-ai", cat:"uncensored", acc:["local"], unc:true, d:"Refusal-removed versions of popular models (Qwen, Llama, Gemma…). GGUF builds available.", lim:"Open weights · Hugging Face", url:"https://huggingface.co/huihui-ai"},
  {n:"Perchance AI Chat", by:"Perchance", cat:"uncensored", acc:["web"], unc:true, d:"Character chat with no sign-up and very loose filters. Fully free.", lim:"Unlimited, no account", url:"https://perchance.org/ai-character-chat"},
  {n:"SillyTavern", by:"Open source", cat:"uncensored", acc:["local"], unc:true, d:"Power-user chat frontend. Plug in Ollama, KoboldCpp or any free API for characters and roleplay.", lim:"Free & open source", url:"https://sillytavernai.com"},

  // ---- Text & chat
  {n:"Gemini", by:"Google", cat:"text", acc:["web","api"], feat:true, d:"Top-tier chat with huge context, file uploads and search. Free API keys from AI Studio.", lim:"Free web + free API quota", url:"https://aistudio.google.com"},
  {n:"DeepSeek", by:"DeepSeek", cat:"text", acc:["web","api","local"], feat:true, d:"Strong reasoning and coding model. Free chat app; open weights on Hugging Face.", lim:"Free chat, open weights", url:"https://chat.deepseek.com"},
  {n:"Qwen Chat", by:"Alibaba", cat:"text", acc:["web","local"], d:"Qwen models with web search, image and video generation in one free app.", lim:"Free chat, open weights", url:"https://chat.qwen.ai"},
  {n:"Le Chat", by:"Mistral AI", cat:"text", acc:["web","api","local"], d:"Fast European assistant with free API experiment tier.", lim:"Free chat + free API tier", url:"https://chat.mistral.ai"},
  {n:"Kimi", by:"Moonshot AI", cat:"text", acc:["web","local"], d:"Long-context assistant built on the open-weight Kimi K2 family.", lim:"Free chat", url:"https://www.kimi.com"},
  {n:"GLM / Z.ai", by:"Zhipu", cat:"text", acc:["web","local"], d:"GLM models for chat, agents and coding, free in the browser.", lim:"Free chat, open weights", url:"https://chat.z.ai"},
  {n:"HuggingChat", by:"Hugging Face", cat:"text", acc:["web"], d:"Try many open models (Llama, Qwen, DeepSeek…) in one free chat UI.", lim:"Free with HF account", url:"https://huggingface.co/chat"},
  {n:"Cerebras Inference", by:"Cerebras", cat:"api", acc:["api"], d:"Extremely fast open models. Free tier vs trial credits varies by report; check the page.", lim:"Free tier / trial credits", url:"https://cloud.cerebras.ai"},

  // ---- Coding
  {n:"Gemini CLI", by:"Google", cat:"coding", acc:["api"], d:"Open-source coding agent in your terminal. The free Google sign-in ended June 2026; use it with a free AI Studio key.", lim:"Free with AI Studio API quota", url:"https://github.com/google-gemini/gemini-cli"},
  {n:"GitHub Copilot Free", by:"GitHub", cat:"coding", acc:["web"], d:"Autocomplete and chat inside VS Code at no cost.", lim:"Monthly free completions & chats", url:"https://github.com/features/copilot"},
  {n:"Qwen3-Coder", by:"Alibaba", cat:"coding", acc:["local","web"], d:"Open-weight agentic coding models. Small versions run on a gaming GPU.", lim:"Open weights", url:"https://huggingface.co/Qwen"},
  {n:"Codestral", by:"Mistral AI", cat:"coding", acc:["api","local"], d:"Code completion model with fill-in-the-middle; free API key for IDE use.", lim:"Free API for personal use", url:"https://mistral.ai/news/codestral"},
  {n:"Continue", by:"Open source", cat:"coding", acc:["local"], d:"Open-source Copilot alternative for VS Code / JetBrains. Connect Ollama or any free API.", lim:"Free & open source", url:"https://www.continue.dev"},
  {n:"Cline", by:"Open source", cat:"coding", acc:["local"], d:"Autonomous coding agent in VS Code. Bring a free OpenRouter or Gemini key.", lim:"Free & open source", url:"https://cline.bot"},

  // ---- Image
  {n:"Perchance AI Image", by:"Perchance", cat:"image", acc:["web"], unc:true, feat:false, d:"Unlimited free image generation, no sign-up, minimal filters.", lim:"Unlimited, no account", url:"https://perchance.org/ai-text-to-image-generator"},
  {n:"FLUX.1 [schnell]", by:"Black Forest Labs", cat:"image", acc:["local","web"], d:"Fast, high-quality open image model under Apache 2.0.", lim:"Open weights", url:"https://huggingface.co/black-forest-labs/FLUX.1-schnell"},
  {n:"Chroma", by:"lodestones", cat:"image", acc:["local"], unc:true, d:"Open, uncensored FLUX-based image model, Apache 2.0.", lim:"Open weights", url:"https://huggingface.co/lodestones"},
  {n:"Qwen-Image", by:"Alibaba", cat:"image", acc:["local","web"], d:"Qwen-Image 2.1: open image generation and editing up to 2048 px, with excellent text rendering. Research license (non-commercial).", lim:"Open weights", url:"https://huggingface.co/Qwen"},
  {n:"Civitai models", by:"Civitai", cat:"image", acc:["local"], unc:true, d:"The biggest library of community checkpoints and LoRAs (SDXL, Pony, Illustrious, FLUX).", lim:"Free downloads", url:"https://civitai.com/models"},
  {n:"Bing Image Creator", by:"Microsoft", cat:"image", acc:["web"], d:"Free image generation with a Microsoft account.", lim:"Free daily boosts", url:"https://www.bing.com/images/create"},
  {n:"Ideogram", by:"Ideogram", cat:"image", acc:["web"], d:"Great at typography, logos and posters. Free weekly credits.", lim:"Free credits", url:"https://ideogram.ai"},

  // ---- Video
  {n:"Wan 2.2", by:"Alibaba", cat:"video", acc:["local"], d:"Best all-round local video model, Apache 2.0. The 5B version fits an 8 GB GPU with offloading. ~5 s clips, no audio.", lim:"Open weights · Apache 2.0", url:"https://huggingface.co/Wan-AI"},
  {n:"LTX-2", by:"Lightricks", cat:"video", acc:["local","web"], d:"Open video model with native audio + video in one pass. Free commercial use under $10M ARR.", lim:"Open weights", url:"https://huggingface.co/Lightricks"},
  {n:"HunyuanVideo 1.5", by:"Tencent", cat:"video", acc:["local"], d:"Strong motion quality; runs in ~14 GB VRAM with offloading.", lim:"Open weights · Tencent license", url:"https://huggingface.co/tencent"},
  {n:"Kandinsky", by:"Kandinsky Lab", cat:"video", acc:["local"], d:"MIT-licensed open video and image models, newer versions add synced audio.", lim:"Open weights · MIT", url:"https://huggingface.co/kandinskylab"},
  {n:"Google Flow (Veo)", by:"Google", cat:"video", acc:["web"], d:"Veo video generation; free accounts get 50 credits a day (about five Lite clips).", lim:"50 free credits / day", url:"https://labs.google/flow"},
  {n:"Dreamina", by:"CapCut", cat:"video", acc:["web"], d:"Image and video generation with a daily free credit refresh.", lim:"Free daily credits", url:"https://dreamina.capcut.com"},
  {n:"PixVerse", by:"PixVerse", cat:"video", acc:["web"], d:"Fast stylised AI video with daily free credits.", lim:"Free daily credits", url:"https://pixverse.ai"},
  {n:"Hailuo", by:"MiniMax", cat:"video", acc:["web"], d:"Cinematic text and image to video with free daily credits.", lim:"Free credits", url:"https://hailuoai.video"},
  {n:"Kling", by:"Kuaishou", cat:"video", acc:["web"], d:"Realistic AI video; free daily credits on sign-in.", lim:"Free daily credits", url:"https://klingai.com"},
  {n:"Meta AI", by:"Meta", cat:"video", acc:["web"], d:"Free image animation and video generation in the Meta AI app.", lim:"Free", url:"https://www.meta.ai"},

  // ---- Audio
  {n:"Whisper", by:"OpenAI", cat:"audio", acc:["local"], d:"Accurate open speech-to-text in 90+ languages.", lim:"Open weights", url:"https://github.com/openai/whisper"},
  {n:"Kokoro TTS", by:"hexgrad", cat:"audio", acc:["local","web"], d:"Tiny, natural-sounding open text-to-speech. Runs even on CPU.", lim:"Open weights", url:"https://huggingface.co/hexgrad/Kokoro-82M"},
  {n:"Suno", by:"Suno", cat:"audio", acc:["web"], d:"Full songs with vocals from a text prompt. Free daily credits.", lim:"Free daily credits", url:"https://suno.com"},
  {n:"Stable Audio Open", by:"Stability AI", cat:"audio", acc:["local"], d:"Open model for sound effects and short music clips.", lim:"Open weights", url:"https://huggingface.co/stabilityai/stable-audio-open-1.0"},

  // ---- Tools
  {n:"Ollama", by:"Ollama", cat:"tools", acc:["local"], feat:false, d:"Run open models locally with one command. Built-in OpenAI-compatible API.", lim:"Free & open source", url:"https://ollama.com"},
  {n:"LM Studio", by:"LM Studio", cat:"tools", acc:["local"], d:"Point-and-click app to download and chat with GGUF models.", lim:"Free", url:"https://lmstudio.ai"},
  {n:"ComfyUI", by:"Comfy Org", cat:"tools", acc:["local"], d:"Node-based studio for image, video and audio models.", lim:"Free & open source", url:"https://www.comfy.org"},
  {n:"Pinokio", by:"Pinokio", cat:"tools", acc:["local"], d:"One-click installer for dozens of local AI apps.", lim:"Free", url:"https://pinokio.co"},
  {n:"KoboldCpp", by:"Open source", cat:"tools", acc:["local"], d:"Single-file runner for GGUF models, popular for storytelling.", lim:"Free & open source", url:"https://github.com/LostRuins/koboldcpp"},
  {n:"Open WebUI", by:"Open source", cat:"tools", acc:["local"], d:"ChatGPT-style interface for Ollama and any OpenAI-compatible API.", lim:"Free & open source", url:"https://openwebui.com"},
  {n:"llama.cpp", by:"ggml-org", cat:"tools", acc:["local"], d:"The engine behind most local AI. Runs GGUF models on CPU, GPU and Mac.", lim:"Free & open source", url:"https://github.com/ggml-org/llama.cpp"},

  // ---- Uncensored (researched)
  {n:"Unrestrictable", by:"Unrestrictable", cat:"uncensored", acc:["web","api"], unc:true, d:"Chat with DeepSeek V4.1 Flash Abliterated and DeepSeek V3.2 Uncensored, no sign-up. API too.", lim:"10 free turns / day, no account", url:"https://unrestrictable.ai"},
  {n:"Uncensored Champions", by:"darkc0de (HF)", cat:"uncensored", acc:["local"], unc:true, d:"Hugging Face collection of the best uncensored models by size. The 24B middleweight fits 16 GB RAM at Q4_K_M.", lim:"Open weights", url:"https://huggingface.co/collections/darkc0de/uncensored-champions"},
  {n:"Abliterated search", by:"Hugging Face", cat:"uncensored", acc:["local"], unc:true, d:"Live search of every abliterated model on Hugging Face, newest first.", lim:"Open weights", url:"https://huggingface.co/models?search=abliterated&sort=trending"},
  {n:"Uncensored GGUF search", by:"Hugging Face", cat:"uncensored", acc:["local"], unc:true, d:"Ready-to-run uncensored GGUF builds for Ollama and LM Studio.", lim:"Open weights", url:"https://huggingface.co/models?search=uncensored%20gguf&sort=trending"},

  // ---- Open-weight text frontier (researched, Nov–Dec 2026)
  {n:"Kimi K3", by:"Moonshot AI", cat:"text", acc:["local","web","api"], d:"Ranked #1 open-weight model on several Nov 2026 leaderboards, strong at agents and reasoning.", lim:"Open weights · free chat on kimi.com", url:"https://huggingface.co/moonshotai"},
  {n:"GLM-5.3", by:"Z.ai", cat:"text", acc:["local","web"], d:"Close #2 open model for reasoning and code. Free in Z.ai chat.", lim:"Open weights", url:"https://huggingface.co/zai-org"},
  {n:"DeepSeek V4", by:"DeepSeek", cat:"text", acc:["local","api"], d:"V4 / V4.1 Flash tops some benchmark tables; MIT license, long context.", lim:"Open weights · MIT", url:"https://huggingface.co/deepseek-ai"},
  {n:"Qwen 3.x family", by:"Alibaba", cat:"text", acc:["local"], d:"Every size from tiny to huge. Qwen3.8-27B is the go-to for a single 24 GB GPU.", lim:"Open weights · Apache 2.0", url:"https://huggingface.co/Qwen"},
  {n:"Qwen 35B-A3B", by:"Alibaba", cat:"text", acc:["local","web","api"], d:"Qwen4-35B-A3B (Dec 2026) and Qwen3.6-35B-A3B: 35B MoE with ~3B active, so it runs on a gaming PC by offloading experts to RAM.", lim:"Open weights · Apache 2.0", url:"https://huggingface.co/models?search=35B-A3B%20qwen"},
  {n:"Gemma 4", by:"Google", cat:"text", acc:["local"], d:"31B and 26B-A4B models that run on one GPU or a laptop.", lim:"Open weights", url:"https://huggingface.co/google"},
  {n:"gpt-oss", by:"OpenAI", cat:"text", acc:["local","api"], d:"OpenAI's open models. 20B runs on a 16 GB laptop; 120B for bigger rigs. Apache 2.0.", lim:"Open weights · Apache 2.0", url:"https://huggingface.co/openai/gpt-oss-20b"},
  {n:"MiMo", by:"Xiaomi", cat:"text", acc:["local"], d:"MiMo V2.x reasoning models, close behind the open-weight leaders.", lim:"Open weights", url:"https://huggingface.co/XiaomiMiMo"},
  {n:"Mistral open models", by:"Mistral AI", cat:"text", acc:["local","api"], d:"Mistral Small, Large and Devstral weights, plus a free API experiment tier.", lim:"Open weights", url:"https://huggingface.co/mistralai"},

  // ---- Free API providers (researched)
  {n:"Google AI Studio", by:"Google", cat:"api", acc:["api"], d:"Free Gemini API keys, no card. The most generous big-model free tier.", lim:"Free rate-limited quota", url:"https://aistudio.google.com/apikey"},
  {n:"OpenRouter :free", by:"OpenRouter", cat:"api", acc:["api"], d:"Dozens of free models behind one key. ~50 requests/day, 1,000/day after a $10 top-up.", lim:"20 req/min · 50/day", url:"https://openrouter.ai/models?max_price=0"},
  {n:"Groq API", by:"Groq", cat:"api", acc:["api"], d:"Very fast Llama, gpt-oss, Qwen and Whisper. No card needed.", lim:"~30 req/min · ~1,000/day", url:"https://console.groq.com/keys"},
  {n:"NVIDIA NIM", by:"NVIDIA", cat:"api", acc:["api"], d:"Hosted DeepSeek, Kimi, Qwen, Llama and more for free evaluation.", lim:"~40 req/min, evaluation use", url:"https://build.nvidia.com"},
  {n:"GitHub Models", by:"GitHub", cat:"api", acc:["api"], d:"Free playground and API for GPT, Llama, DeepSeek and others with your GitHub account.", lim:"Free, rate-limited", url:"https://github.com/marketplace/models"},
  {n:"Cloudflare Workers AI", by:"Cloudflare", cat:"api", acc:["api"], d:"20+ models on Cloudflare's edge with a daily free neuron budget.", lim:"~10K neurons / day free", url:"https://developers.cloudflare.com/workers-ai/"},
  {n:"Mistral La Plateforme", by:"Mistral AI", cat:"api", acc:["api"], d:"Free experiment tier for all Mistral models including Codestral.", lim:"Free, rate-limited", url:"https://console.mistral.ai"},
  {n:"Cohere", by:"Cohere", cat:"api", acc:["api"], d:"Free trial keys for Command models, embeddings and rerank.", lim:"Free trial key", url:"https://dashboard.cohere.com"},
  {n:"HF Inference Providers", by:"Hugging Face", cat:"api", acc:["api"], d:"Call thousands of Hub models through one token with monthly free credits.", lim:"Monthly free credits", url:"https://huggingface.co/docs/inference-providers"},

  // ---- Coding (researched)
  {n:"OpenCode", by:"Open source", cat:"coding", acc:["local"], d:"Terminal coding agent, the closest open-source take on Claude Code. Works with free/local models.", lim:"Free & open source", url:"https://opencode.ai"},
  {n:"Kilo Code", by:"Kilo", cat:"coding", acc:["local"], d:"MIT-licensed coding agent for VS Code and JetBrains.", lim:"Free & open source", url:"https://kilo.ai"},
  {n:"Aider", by:"Open source", cat:"coding", acc:["local"], d:"Git-native pair programmer in your terminal, 100+ model providers.", lim:"Free · Apache 2.0", url:"https://aider.chat"},
  {n:"OpenHands", by:"All Hands AI", cat:"coding", acc:["local"], d:"Self-hostable autonomous software engineering agent.", lim:"Free & open source", url:"https://github.com/All-Hands-AI/OpenHands"},
  {n:"Goose", by:"Block", cat:"coding", acc:["local"], d:"Open-source on-machine agent that codes, runs commands and uses MCP tools.", lim:"Free & open source", url:"https://github.com/block/goose"},
  {n:"Devstral", by:"Mistral AI", cat:"coding", acc:["local"], d:"Devstral Small 2 (24B, Apache 2.0): the usual local pick for agentic coding.", lim:"Open weights", url:"https://huggingface.co/mistralai"},

  // ---- Image (researched)
  {n:"Z-Image Turbo", by:"Tongyi-MAI", cat:"image", acc:["local"], d:"Most-recommended image model for consumer GPUs; int4 quant fits 6 GB VRAM. Apache 2.0.", lim:"Open weights", url:"https://huggingface.co/Tongyi-MAI"},
  {n:"HiDream", by:"HiDream.ai", cat:"image", acc:["local"], d:"HiDream-O1-Image (8B, MIT) ranks at the top of the open-weight image arena.", lim:"Open weights · MIT", url:"https://huggingface.co/HiDream-ai"},
  {n:"FLUX.2 [klein]", by:"Black Forest Labs", cat:"image", acc:["local"], d:"Small, fast 4B FLUX model under Apache 2.0.", lim:"Open weights", url:"https://huggingface.co/black-forest-labs"},
  {n:"HunyuanImage 3.0", by:"Tencent", cat:"image", acc:["local"], d:"The largest open image model (80B). For big GPUs or cloud.", lim:"Open weights", url:"https://huggingface.co/tencent"},
  {n:"Adobe Firefly", by:"Adobe", cat:"image", acc:["web"], d:"Free daily generations across image, video and audio.", lim:"Free daily generations", url:"https://firefly.adobe.com"},
  {n:"HF trending: text-to-image", by:"Hugging Face", cat:"image", acc:["local"], d:"Always-current list of the hottest open image models.", lim:"Live list", url:"https://huggingface.co/models?pipeline_tag=text-to-image&sort=trending"},

  // ---- Audio (researched)
  {n:"Qwen3-TTS", by:"Alibaba", cat:"audio", acc:["local"], d:"Apache 2.0 text-to-speech with 3-second voice cloning.", lim:"Open weights", url:"https://huggingface.co/Qwen"},
  {n:"Chatterbox", by:"Resemble AI", cat:"audio", acc:["local"], d:"MIT voice cloning from a 5–10 s clip, 23 languages. Note: marked retired in 2026, no further updates.", lim:"Open weights · MIT", url:"https://huggingface.co/ResembleAI"},
  {n:"VibeVoice", by:"Microsoft", cat:"audio", acc:["local"], d:"Long multi-speaker audio, great for podcasts. Research use only.", lim:"Open weights · research", url:"https://huggingface.co/microsoft"},
  {n:"Higgs Audio", by:"Boson AI", cat:"audio", acc:["local"], d:"100+ languages, expressive speech. Non-commercial license.", lim:"Open weights · non-commercial", url:"https://huggingface.co/bosonai"},
  {n:"Groq Whisper API", by:"Groq", cat:"audio", acc:["api"], d:"whisper-large-v3 and v3-turbo speech-to-text on Groq's free tier.", lim:"Free rate-limited API", url:"https://console.groq.com/docs/speech-to-text"},

  // ---- Deep research
  {n:"Open Deep Research (HF)", by:"Hugging Face", cat:"research", acc:["local"], d:"Open replica of OpenAI Deep Research built on smolagents. Bring a free API key.", lim:"Free & open source", url:"https://huggingface.co/blog/open-deep-research"},
  {n:"Open Deep Research (LangChain)", by:"LangChain", cat:"research", acc:["local"], d:"Configurable research agent: any LLM, Tavily search, MCP servers.", lim:"Free & open source", url:"https://github.com/langchain-ai/open_deep_research"},
  {n:"deep-research", by:"dzhng", cat:"research", acc:["local"], d:"Minimal TypeScript agent that searches, scrapes and writes a report. MIT.", lim:"Free & open source", url:"https://github.com/dzhng/deep-research"},
  {n:"NotebookLM", by:"Google", cat:"research", acc:["web"], d:"Upload sources, get grounded answers, study guides and audio overviews.", lim:"Free with Google account", url:"https://notebooklm.google.com"},
  {n:"Perplexity", by:"Perplexity", cat:"research", acc:["web"], d:"Answer engine with citations and limited free deep research runs.", lim:"Free tier", url:"https://www.perplexity.ai"},

  // ---- Open source on GitHub (researched Dec 2026)
  {n:"Fooocus", by:"lllyasviel", cat:"image", acc:["local"], d:"The easiest local image generator: type a prompt, get great SDXL images. Works on 4 GB GPUs.", lim:"Free & open source", url:"https://github.com/lllyasviel/Fooocus"},
  {n:"Forge WebUI", by:"lllyasviel", cat:"image", acc:["local"], d:"Fast, low-VRAM fork of the classic Stable Diffusion WebUI. Runs SDXL and FLUX.", lim:"Free & open source", url:"https://github.com/lllyasviel/stable-diffusion-webui-forge"},
  {n:"InvokeAI", by:"Invoke", cat:"image", acc:["local"], d:"Polished canvas app for SD, SDXL and FLUX with inpainting and layers.", lim:"Free & open source", url:"https://github.com/invoke-ai/InvokeAI"},
  {n:"SwarmUI", by:"mcmonkey", cat:"image", acc:["local"], d:"Friendly front end on top of ComfyUI for image and video models.", lim:"Free & open source", url:"https://github.com/mcmonkeyprojects/SwarmUI"},
  {n:"Upscayl", by:"Upscayl", cat:"image", acc:["local"], d:"One-click AI image upscaler for Windows, Mac and Linux. Any Vulkan GPU.", lim:"Free & open source", url:"https://github.com/upscayl/upscayl"},
  {n:"FramePack", by:"lllyasviel", cat:"video", acc:["local"], d:"Turns an image into minute-long video on a 6 GB laptop GPU.", lim:"Free & open source", url:"https://github.com/lllyasviel/FramePack"},
  {n:"WanGP", by:"deepbeepmeep", cat:"video", acc:["local"], d:"\"Video for the GPU poor\": Wan, LTX and Hunyuan video in one app, tuned for low VRAM.", lim:"Free & open source", url:"https://github.com/deepbeepmeep/WanGP"},
  {n:"faster-whisper", by:"SYSTRAN", cat:"audio", acc:["local"], d:"Whisper up to 4× faster with less memory. Great on CPU.", lim:"Free · MIT", url:"https://github.com/SYSTRAN/faster-whisper"},
  {n:"whisper.cpp", by:"ggml-org", cat:"audio", acc:["local"], d:"Whisper in plain C/C++. Runs offline on CPU, Mac and even phones.", lim:"Free · MIT", url:"https://github.com/ggml-org/whisper.cpp"},
  {n:"Piper", by:"Open Home Foundation", cat:"audio", acc:["local"], d:"Fast offline text-to-speech with dozens of voices. Runs on a Raspberry Pi.", lim:"Free & open source", url:"https://github.com/OHF-Voice/piper1-gpl"},
  {n:"F5-TTS", by:"SWivid", cat:"audio", acc:["local"], d:"Natural voice cloning from a few seconds of audio.", lim:"Free & open source", url:"https://github.com/SWivid/F5-TTS"},
  {n:"GPT-SoVITS", by:"RVC-Boss", cat:"audio", acc:["local"], d:"Few-shot voice cloning and TTS with a simple web UI.", lim:"Free · MIT", url:"https://github.com/RVC-Boss/GPT-SoVITS"},
  {n:"RVC", by:"RVC Project", cat:"audio", acc:["local"], d:"Voice conversion: make any recording sound like a trained voice.", lim:"Free · MIT", url:"https://github.com/RVC-Project/Retrieval-based-Voice-Conversion-WebUI"},
  {n:"ACE-Step", by:"ACE Music", cat:"audio", acc:["local"], d:"Open music generation: full songs with lyrics from a prompt.", lim:"Free · Apache 2.0", url:"https://github.com/ACE-Music/ACE-Step"},
  {n:"AudioCraft (MusicGen)", by:"Meta", cat:"audio", acc:["local"], d:"MusicGen and AudioGen for music and sound effects from text.", lim:"Free · code MIT", url:"https://github.com/facebookresearch/audiocraft"},
  {n:"Jan", by:"Jan", cat:"tools", acc:["local"], d:"Offline ChatGPT-style desktop app. Download a model and chat, no account.", lim:"Free & open source", url:"https://github.com/janhq/jan"},
  {n:"GPT4All", by:"Nomic", cat:"tools", acc:["local"], d:"Private desktop chat that runs well on plain laptops, with chat over your files.", lim:"Free · MIT", url:"https://github.com/nomic-ai/gpt4all"},
  {n:"text-generation-webui", by:"oobabooga", cat:"tools", acc:["local"], d:"The power-user web UI for local LLMs: every backend, every setting.", lim:"Free & open source", url:"https://github.com/oobabooga/textgen"},
  {n:"LocalAI", by:"mudler", cat:"tools", acc:["local"], d:"Self-hosted drop-in OpenAI API for text, images and audio. Runs on CPU.", lim:"Free · MIT", url:"https://github.com/mudler/LocalAI"},
  {n:"vLLM", by:"vLLM project", cat:"tools", acc:["local"], d:"High-speed serving engine for open models on NVIDIA GPUs.", lim:"Free · Apache 2.0", url:"https://github.com/vllm-project/vllm"},
  {n:"exo", by:"exo labs", cat:"tools", acc:["local"], d:"Join your laptops, Macs and phones into one cluster to run big models.", lim:"Free & open source", url:"https://github.com/exo-explore/exo"},
  {n:"BitNet", by:"Microsoft", cat:"text", acc:["local"], d:"1-bit LLMs that run fast on a normal CPU with tiny memory.", lim:"Free · MIT", url:"https://github.com/microsoft/BitNet"},
  {n:"Tabby", by:"TabbyML", cat:"coding", acc:["local"], d:"Self-hosted Copilot: code completion server for your own GPU.", lim:"Free & open source", url:"https://github.com/TabbyML/tabby"},
  {n:"AnythingLLM", by:"Mintplex Labs", cat:"research", acc:["local"], d:"Chat with your documents privately. Works with Ollama or any free API.", lim:"Free · MIT", url:"https://github.com/Mintplex-Labs/anything-llm"},
  {n:"Vane (Perplexica)", by:"ItzCrazyKns", cat:"research", acc:["local"], d:"Self-hosted Perplexity alternative with local models and web search.", lim:"Free · MIT", url:"https://github.com/ItzCrazyKns/Vane"},

  // ---- More from Chinese labs (researched Dec 2026)
  {n:"MiniMax M2 series", by:"MiniMax", cat:"text", acc:["local","web","api"], d:"230B MoE with only 10B active, built for coding and agents. MIT license, free agent app.", lim:"Open weights · MIT", url:"https://huggingface.co/MiniMaxAI"},
  {n:"Hy3 / Hy4", by:"Tencent", cat:"text", acc:["local"], d:"Tencent's open LLMs (formerly Hunyuan). Hy3 is a 295B MoE (21B active) under Apache 2.0; Hy4-preview adds image and video understanding.", lim:"Open weights", url:"https://huggingface.co/tencent"},
  {n:"LongCat-2.0", by:"Meituan", cat:"text", acc:["local"], d:"1.6-trillion-parameter open MoE with 1M-token context, trained on Chinese chips.", lim:"Open weights", url:"https://huggingface.co/meituan-longcat"},
  {n:"ERNIE 4.5", by:"Baidu", cat:"text", acc:["local"], d:"Baidu's open family, from a tiny 0.3B up to 424B MoE. Apache 2.0. (Newer ERNIE 5 is API-only.)", lim:"Open weights · Apache 2.0", url:"https://huggingface.co/baidu"},
  {n:"Seed-OSS-36B", by:"ByteDance Seed", cat:"text", acc:["local"], d:"ByteDance's open 36B model with long context and a reasoning budget you can set.", lim:"Open weights · Apache 2.0", url:"https://huggingface.co/ByteDance-Seed"},
  {n:"Intern-S1", by:"Shanghai AI Lab", cat:"research", acc:["local"], d:"Open science model for chemistry, biology and papers. S1-mini runs on a gaming GPU; S1-Pro is 1T.", lim:"Open weights · Apache 2.0", url:"https://huggingface.co/internlm"},
  {n:"Doubao / Dola", by:"ByteDance", cat:"text", acc:["web"], d:"China's most-used chatbot, free with daily limits. Dola is the international app; availability varies by country.", lim:"Free chat", url:"https://www.doubao.com"},
  {n:"Dreamina (Jimeng)", by:"ByteDance", cat:"video", acc:["web"], d:"Seedance video and Seedream images from ByteDance. Free daily credits, amount varies by region.", lim:"Free daily credits", url:"https://dreamina.capcut.com"},
  {n:"Vidu", by:"ShengShu", cat:"video", acc:["web"], d:"Text and image to video with consistent characters. Free trial credits; free plan is watermarked.", lim:"Free credits", url:"https://www.vidu.com"},
  {n:"CogVideoX", by:"Zhipu", cat:"video", acc:["local"], d:"Open text and image to video. The 2B and 5B models run on a gaming GPU with offloading.", lim:"Open weights", url:"https://github.com/THUDM/CogVideo"},
  {n:"Kolors", by:"Kuaishou", cat:"image", acc:["local"], d:"Photoreal open image model with strong Chinese and English prompt understanding.", lim:"Open weights", url:"https://huggingface.co/Kwai-Kolors"},
  {n:"CosyVoice", by:"Alibaba", cat:"audio", acc:["local"], d:"Multilingual text-to-speech with zero-shot voice cloning and emotion control.", lim:"Free · Apache 2.0", url:"https://github.com/FunAudioLLM/CosyVoice"},

  // ---- Uncensored round 2 (researched Dec 2026)
  {n:"One AI API Key", by:"One AI API Key", cat:"uncensored", acc:["api"], unc:true, d:"Free uncensored API lanes: DeepSeek V4.1 Flash, GLM-5.3, Nemotron 3 Ultra 550B and K2 Horizon 375B. OpenAI-compatible, 1M context.", lim:"100 req + 3M tokens / day, shared (promo)", url:"https://oneaiapikey.com"},
  {n:"Qwen3.8 27B Uncensored (Inferway)", by:"Inferway", cat:"uncensored", acc:["api"], unc:true, d:"Hosted uncensored Qwen3.8 27B for chat, vision and code. 256K context.", lim:"1.5M free tokens / day", url:"https://inferway.ai/model/qwen3.8-27b-uncensored"},
  {n:"Gemma 4 31B Abliterated (Space)", by:"markpaulm", cat:"uncensored", acc:["web"], unc:true, d:"Try abliterated Gemma 4 31B in your browser on a Hugging Face Space. Playground, not an API.", lim:"Free, no sign-in · shared GPU queue", url:"https://huggingface.co/spaces/markpaulm/gemma-4-31B-it-abliterated"},
  {n:"Gemma 4 Heretic", by:"Community", cat:"uncensored", acc:["local"], unc:true, d:"Most-recommended local uncensored model of late 2026: Heretic-decensored Gemma 4 with almost no quality loss.", lim:"Open weights · GGUF", url:"https://huggingface.co/models?search=gemma-4%20heretic"},
  {n:"Qwen3.8 27B Uncensored", by:"Community", cat:"uncensored", acc:["local"], unc:true, d:"Uncensored / Heretic builds of Qwen3.8-27B: the best all-rounder for a 16–24 GB GPU.", lim:"Open weights · GGUF", url:"https://huggingface.co/models?search=qwen3.8-27b%20uncensored"},
  {n:"Dolphin Mistral 24B Venice", by:"Cognitive Computations", cat:"uncensored", acc:["local"], unc:true, d:"The open weights behind Venice's uncensored model. Steerable with a system prompt.", lim:"Open weights · Apache 2.0", url:"https://huggingface.co/cognitivecomputations/Dolphin-Mistral-24B-Venice-Edition"},
  {n:"NemoMix Unleashed 12B", by:"MarinaraSpaghetti", cat:"uncensored", acc:["local"], unc:true, d:"Mistral Nemo merge loved for roleplay and stories. Fits an 8 GB GPU.", lim:"Open weights", url:"https://huggingface.co/MarinaraSpaghetti/NemoMix-Unleashed-12B"},
  {n:"Hemmingway-1 Unlocked", by:"HemmingwayAI", cat:"uncensored", acc:["local"], unc:true, d:"LoRA that unlocks Hemmingway-1 27B for long-form fiction. 262K context.", lim:"Open weights · CC BY-NC", url:"https://huggingface.co/HemmingwayAI/Hemmingway-1-Unlocked"},
  {n:"DeepSeek V4.1 Flash 1214 Uncensored", by:"OpenUncensored", cat:"uncensored", acc:["api","web","local"], unc:true, d:"Newest uncensored DeepSeek V4.1 Flash (14 Dec 2026). Free on OpenCode and Experiential Labs' free API.", lim:"Free launch window · 1.05M context", url:"https://platform.experientiallabs.ai/models/deepseek-v4.1-flash-1214-uncensored"},
  {n:"DeepSeek V4.1 Flash Uncensored", by:"DealignAI", cat:"uncensored", acc:["api","web"], unc:true, d:"Uncensored FP8 DeepSeek V4.1 Flash with 1.05M context, free on One AI API Key.", lim:"100 req + 3M tokens / day", url:"https://oneaiapikey.com/models/dealignai-deepseek-v4-1-flash-uncensored-fp8/"},
  {n:"DeepSeek V3.2 Uncensored", by:"Unrestrictable", cat:"uncensored", acc:["web","api"], unc:true, d:"Uncensored DeepSeek V3.2 in the browser with no account, plus an API.", lim:"10 free turns / day", url:"https://unrestrictable.ai/chat?model=deepseek-v3.2-uncensored"},
  {n:"free-ai (no key)", by:"APIsFreeLLM", cat:"uncensored", acc:["api"], unc:true, d:"Uncensored chat API with no key and no sign-up. Requests are logged.", lim:"10,000 requests / day per IP", url:"https://apisfreellm.com/"},
  {n:"Nemotron 3 Ultra 550B Uncensored", by:"One AI API Key", cat:"uncensored", acc:["api"], unc:true, d:"NVIDIA's 550B flagship, uncensored, on a free API lane. Reported down at times.", lim:"Free lane · shared daily cap", url:"https://oneaiapikey.com/models/nemotron-3-ultra-550b-a55b-uncensored"},
  {n:"K2 Horizon 375B Uncensored", by:"One AI API Key", cat:"uncensored", acc:["api"], unc:true, d:"K2 Horizon 375B, uncensored, on a free API lane. Reported down at times.", lim:"Free lane · shared daily cap", url:"https://oneaiapikey.com/models/k2-horizon-375b-a23b-uncensored"},
  {n:"Hemmingway Unlocked API", by:"Hemmingway", cat:"uncensored", acc:["api"], unc:true, d:"Hosted uncensored 27B writing model, 262K context. Prepaid only.", lim:"Paid · from $5", url:"https://hemmingway.io/blog/uncensored-llm-api/"},
  {n:"Huihui Qwen3.8 27B Abliterated", by:"huihui-ai", cat:"uncensored", acc:["api","local"], unc:true, d:"Abliterated Qwen3.8 27B for uncensored coding chat, hosted on Featherless.", lim:"Featherless plan · open weights", url:"https://featherless.ai/models/huihui-ai/Huihui-Qwen3.8-27B-abliterated"},
  {n:"Qwen3.8 27B OBLITERATED", by:"OBLITERATUS", cat:"uncensored", acc:["api","local"], unc:true, d:"Refusal-removed Qwen3.8 27B tuned as an unrestricted coding assistant.", lim:"Featherless plan · open weights", url:"https://featherless.ai/models/OBLITERATUS/Qwen3.8-27B-OBLITERATED"},
  {n:"Heretic", by:"p-e-w", cat:"uncensored", acc:["local"], unc:true, d:"Tool that removes refusals from almost any open model automatically. Makes your own abliterated builds.", lim:"Free & open source", url:"https://github.com/p-e-w/heretic"},
  {n:"UGI Leaderboard", by:"DontPlanToEnd", cat:"uncensored", acc:["web"], unc:true, d:"Ranks models by how willing and how smart they are. Check here before you download.", lim:"Free · live ranking", url:"https://huggingface.co/spaces/DontPlanToEnd/UGI-Leaderboard"},
  {n:"Chroma1-HD", by:"lodestones", cat:"image", acc:["local"], unc:true, d:"8.9B FLUX-based base model trained without content filtering. Apache 2.0.", lim:"Open weights · Apache 2.0", url:"https://huggingface.co/lodestones/Chroma1-HD"},
  {n:"Z-Image NSFW Unlock Turbo", by:"Civitai community", cat:"image", acc:["local"], unc:true, d:"Fully uncensored Z-Image Turbo variant. 18+ only.", lim:"Open weights · Civitai, 18+", url:"https://civitai.com/models/2515457"},
  {n:"Lustify", by:"Civitai community", cat:"image", acc:["local"], unc:true, d:"Photoreal SDXL checkpoint without filters. 18+ only.", lim:"Open weights · Civitai, 18+", url:"https://civitai.com/models/573152"},
  {n:"Juggernaut XL Ragnarok", by:"RunDiffusion", cat:"image", acc:["local"], unc:true, d:"Popular photoreal SDXL checkpoint, Ragnarok release.", lim:"Open weights · Civitai", url:"https://civitai.com/models/133005"},
  {n:"WAI-illustrious-SDXL", by:"Civitai community", cat:"image", acc:["local"], unc:true, d:"Top anime checkpoint (Illustrious / SDXL), v17. Uncensored.", lim:"Open weights · Civitai", url:"https://civitai.com/models/827184"},
  {n:"Pony Diffusion V6 XL", by:"PurpleSmartAI", cat:"image", acc:["local"], unc:true, d:"Versatile SDXL fine-tune for characters and styles, safe or explicit.", lim:"Open weights · Civitai", url:"https://civitai.com/models/257749"}
];

export const FEATURED = [
  {n:"OpenRouter :free", k:"Free API", d:"One key, dozens of free models: DeepSeek, Qwen, Llama and more. Perfect first API.", url:"https://openrouter.ai/models?max_price=0"},
  {n:"Venice AI", k:"Uncensored", d:"Private, uncensored chat and images in the browser. No setup, free daily use.", url:"https://venice.ai"},
  {n:"Ollama + Dolphin", k:"Local", d:"Install Ollama, run one command, and own a private uncensored model forever.", url:"https://ollama.com/library/dolphin3"},
  {n:"Kimi K3", k:"Top open LLM", d:"The #1 open-weight model on several late-2026 leaderboards. Free chat, open weights.", url:"https://www.kimi.com"},
  {n:"Z-Image Turbo", k:"Local image", d:"Pro-quality images on a 6–8 GB GPU. Apache 2.0, runs in ComfyUI.", url:"https://huggingface.co/Tongyi-MAI"},
  {n:"Google Flow", k:"Free video", d:"Veo video with 50 free credits every day. No subscription needed.", url:"https://labs.google/flow"}
];

export const API = {
openrouter:`# replace MODEL_ID with any free model from openrouter.ai/models (IDs end in :free)
curl https://openrouter.ai/api/v1/chat/completions \\
  -H "Authorization: Bearer $OPENROUTER_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "MODEL_ID:free",
    "messages": [{"role": "user", "content": "Hello from Free AI Vault!"}]
  }'`,
groq:`curl https://api.groq.com/openai/v1/chat/completions \\
  -H "Authorization: Bearer $GROQ_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "openai/gpt-oss-20b",
    "messages": [{"role": "user", "content": "Hello from Free AI Vault!"}]
  }'`,
gemini:`curl "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions" \\
  -H "Authorization: Bearer $GEMINI_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "gemini-flash-latest",
    "messages": [{"role": "user", "content": "Hello from Free AI Vault!"}]
  }'`,
ollama:`# runs on your PC, no key needed
curl http://localhost:11434/v1/chat/completions \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "dolphin3",
    "messages": [{"role": "user", "content": "Hello from Free AI Vault!"}]
  }'`
};
