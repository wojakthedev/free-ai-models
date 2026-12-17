import { useState } from "react";
import { BookOpen, Compass, Cpu, Globe, ImageIcon, KeyRound } from "lucide-react";
import { API } from "./data.js";
import { Code, Steps, Table } from "./ui.jsx";

export const TABS = [
  { id: "pick", label: "Pick a model", icon: Compass },
  { id: "web", label: "Use in browser", icon: Globe },
  { id: "api", label: "Free API keys", icon: KeyRound },
  { id: "local", label: "Run locally", icon: Cpu },
  { id: "image", label: "Image & video", icon: ImageIcon },
  { id: "gloss", label: "Glossary", icon: BookOpen },
];

const API_TABS = [
  ["openrouter", "OpenRouter"],
  ["groq", "Groq"],
  ["gemini", "Gemini"],
  ["ollama", "Ollama (local)"],
];

function Note({ children }) {
  return <p className="note">{children}</p>;
}

function Panel({ id }) {
  const [api, setApi] = useState("openrouter");

  switch (id) {
    case "pick":
      return (
        <>
          <h3>Which model should I use?</h3>
          <p className="muted">Match the job to the model. Start with a free web app; move to an API or a local model when you need automation or privacy.</p>
          <Table
            head={["You want to…", "Try first", "Then"]}
            rows={[
              ["Chat, write, research", "Gemini · DeepSeek · Qwen Chat", "Le Chat, Kimi, HuggingChat"],
              ["Chat without filters", "Venice (web) · Dolphin / Hermes via Ollama", "Abliterated models from Hugging Face"],
              ["Write code", "OpenCode / Cline + a free API key · Copilot Free", "Qwen3.8-27B, Devstral or gpt-oss-20b locally"],
              ["Build an app on an API", <>Google AI Studio · Groq · OpenRouter <code>:free</code></>, "NVIDIA NIM, GitHub Models, Cloudflare Workers AI"],
              ["Best open model overall", "Kimi K3 · GLM-5.3 · DeepSeek V4", "Gemma 4 / gpt-oss for one GPU"],
              ["Make images", "Perchance · Adobe Firefly · Bing", "Z-Image Turbo, HiDream, FLUX.2 klein in ComfyUI"],
              ["Make video", "Google Flow (50 credits/day) · Dreamina", "Wan 2.2, LTX-2 (with audio), HunyuanVideo 1.5"],
              ["Voice & music", "Suno free tier", "Kokoro, Qwen3-TTS (cloning), Whisper"],
              ["Deep research", "NotebookLM · Perplexity", "Open Deep Research (HF / LangChain)"],
            ]}
          />
          <Note>"Free" usually means a daily or monthly quota. Bookmark two or three options per category so you can switch when one runs out.</Note>
        </>
      );
    case "web":
      return (
        <>
          <h3>Use a model in your browser</h3>
          <p className="muted">The zero-setup way. Nothing to install.</p>
          <Steps items={[
            <>Pick a card in the directory tagged <b>Web app</b>.</>,
            <>Click <b>Open</b> and sign in (some, like Perchance, need no account).</>,
            "Write a clear prompt: role, task, format, length. Paste examples if you have them.",
            "Hit a limit? Switch to the next model in the same category.",
          ]} />
          <Code>{`You are an expert [ROLE].
Task: [WHAT YOU WANT]
Context: [BACKGROUND / PASTE DATA]
Format: [bullet list / table / code block]
Rules: be concise, ask me if anything is unclear.`}</Code>
          <Note>Don't paste passwords, private keys or personal documents into any online AI.</Note>
        </>
      );
    case "api":
      return (
        <>
          <h3>Get a free API key</h3>
          <p className="muted">Most free providers speak the OpenAI-compatible format, so one snippet works everywhere. Change the base URL, key and model name.</p>
          <Steps items={[
            "Create a key at the provider: Google AI Studio, Groq, OpenRouter, Cerebras or Mistral.",
            "Store it in an environment variable. Never commit it to GitHub.",
            "Send a chat completions request like the one below.",
          ]} />
          <div className="seg" role="tablist">
            {API_TABS.map(([k, l]) => (
              <button key={k} role="tab" aria-selected={api === k} className={api === k ? "on" : ""} onClick={() => setApi(k)}>{l}</button>
            ))}
          </div>
          <Code>{API[api]}</Code>
          <Note>Model names change often. Check the provider's model list for the current ID; on OpenRouter, free models end in <code>:free</code>.</Note>
        </>
      );
    case "local":
      return (
        <>
          <h3>Run models on your own PC</h3>
          <p className="muted">Private, uncensored-friendly and free forever. Your GPU memory (VRAM) decides what fits.</p>
          <Steps items={[
            <>Install <b>Ollama</b> (command line) or <b>LM Studio</b> (point-and-click).</>,
            "Download a model sized for your hardware (table below). Q4 versions are the sweet spot.",
            "Chat in the app, or connect SillyTavern, Open WebUI or Continue to it.",
          ]} />
          <Code>{`# install from ollama.com, then:
ollama run qwen3:8b          # general chat
ollama run dolphin3          # uncensored-style chat
ollama run qwen2.5-coder:7b  # coding
ollama list                  # see what you have`}</Code>
          <Table
            head={["Your VRAM / RAM", "Model size (Q4)", "Good for"]}
            rows={[
              ["No GPU, 16 GB RAM", "1B – 4B", "Simple chat, summaries (slow but works)"],
              ["6 – 8 GB VRAM", "7B – 9B", "Solid everyday chat and coding help"],
              ["12 – 16 GB VRAM", "12B – 14B", "Better reasoning, SDXL / FLUX images"],
              ["24 GB VRAM", "27B – 32B", "Near-frontier chat, local video (Wan, LTX)"],
              ["48 GB+ / Mac 64 GB+", "70B and up", "Big models, long context"],
            ]}
          />
          <Note>Rule of thumb: a Q4 model needs about 0.6 GB of memory per billion parameters, plus extra for context.</Note>
        </>
      );
    case "image":
      return (
        <>
          <h3>Images & video, locally</h3>
          <p className="muted">Open-weight image and video models run in ComfyUI or one-click launchers.</p>
          <Steps items={[
            <>Install <b>ComfyUI</b> (desktop app) or use <b>Pinokio</b> for one-click installs of Forge, Fooocus, Wan and more.</>,
            <>Download a checkpoint from Hugging Face or Civitai (<code>.safetensors</code> only; avoid <code>.ckpt</code>/<code>.pt</code> from unknown uploaders).</>,
            <>Drop it in <code>ComfyUI/models/checkpoints</code>, load a template workflow, write a prompt, Queue.</>,
            "Add LoRAs for styles and characters; upscale at the end.",
          ]} />
          <Note>Always check each model's license and the platform's rules. Never generate sexual content of real people or anyone under 18. That is illegal almost everywhere.</Note>
        </>
      );
    default:
      return (
        <>
          <h3>Glossary</h3>
          <p className="muted">The words you'll see on model pages.</p>
          <Table
            head={["Term", "Meaning"]}
            rows={[
              ["Open weights", "The model files are downloadable; you can run them yourself."],
              ["Uncensored", "Fine-tuned to refuse less. Quality varies; it doesn't make a model smarter."],
              ["Abliterated", "A model with its \"refusal direction\" removed from the weights, without retraining."],
              ["Parameters (7B, 70B)", "Model size in billions. Bigger is usually smarter and needs more memory."],
              ["Quantization (Q4, Q8)", "Compressing weights to fewer bits. Q4 ≈ ¼ the size, small quality loss."],
              ["GGUF", "File format used by Ollama, LM Studio and llama.cpp."],
              ["Context window", "How much text the model can read at once (128K ≈ a 300-page book)."],
              ["MoE", "Mixture of Experts: a huge model that only uses part of itself per word, so it runs faster."],
              ["LoRA", "A small add-on file that teaches an image model a style or character."],
              ["Rate limit", "How many requests/tokens a free tier allows per minute or day."],
            ]}
          />
        </>
      );
  }
}

export default function Guide({ tab, setTab }) {
  return (
    <div className="guide">
      <nav className="guide-tabs" role="tablist">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button key={id} role="tab" aria-selected={tab === id} className={tab === id ? "on" : ""} onClick={() => setTab(id)}>
            <Icon size={17} /> {label}
          </button>
        ))}
      </nav>
      <div className="guide-panel" key={tab}>
        <Panel id={tab} />
      </div>
    </div>
  );
}
