import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight, ArrowUpRight, AudioLines, Check, BookOpen, Clapperboard, Code2, Command, Cpu, Flame, Home,
  Boxes, Gauge, ImageIcon, Info, KeyRound, LayoutGrid, Menu, MessageSquare, Moon, Search, Sparkles, Sun, Telescope, X, Bell } from "lucide-react";
import { ACCESS, CATS, FEATURED, MODELS } from "./data.js";
import { GPUS, HW, RAMS, VRAMS, fits, hwBadge } from "./hardware.js";
import Gate, { CURATORS, CARD_FOLLOWS } from "./Gate.jsx";
const UNLOCK_KEY = "freeaivault_unlocked_v1";
import Guide, { TABS } from "./Guide.jsx";
import ModelsPage from "./ModelsPage.jsx";
import { LLMS, findModel, pageFor } from "./models.js";
import { Avatar, Github, XIcon, TgIcon, TG_URL } from "./ui.jsx";

const THEME_KEY = "freeaivault_theme";
const HW_KEY = "freeaivault_hw";
const store = {
  get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } },
};

const META = {
  all: { icon: LayoutGrid, hue: "#a78bfa", blurb: "Every free model in the vault." },
  uncensored: { icon: Flame, hue: "#fb7185", blurb: "Low-refusal chat, fine-tunes and abliterated models." },
  text: { icon: MessageSquare, hue: "#60a5fa", blurb: "Free chatbots and the best open LLMs." },
  api: { icon: KeyRound, hue: "#84cc16", blurb: "Free API keys and generous free tiers." },
  coding: { icon: Code2, hue: "#14b8a6", blurb: "Coding assistants, agents and code models." },
  image: { icon: ImageIcon, hue: "#f472b6", blurb: "Text-to-image apps and open image models." },
  video: { icon: Clapperboard, hue: "#f59e0b", blurb: "Free video generators and local video models." },
  audio: { icon: AudioLines, hue: "#c084fc", blurb: "Voice, text-to-speech, music and transcription." },
  research: { icon: Telescope, hue: "#38bdf8", blurb: "Deep research agents and answer engines." },
  tools: { icon: Cpu, hue: "#94a3b8", blurb: "Apps to run models on your own PC." },
};
const CAT_KEYS = Object.keys(CATS);

function guideFor(m) {
  if (m.cat === "api") return "api";
  if (m.cat === "image" || m.cat === "video") return "image";
  if (m.acc.length === 1 && m.acc[0] === "local") return "local";
  return "web";
}

/* ---------- router: clean paths (/models, /c/image, /deepseek-1214) ---------- */
const VIEWS = ["home", "models", "run", "guide", "about", "c"];
// old #/ links -> clean paths
(function upgradeHash() {
  const h = location.hash.replace(/^#\/?/, "");
  if (location.hash.startsWith("#/")) {
    const [a, b] = h.split("/");
    history.replaceState(null, "", a === "models" && b ? "/" + (findModel(decodeURIComponent(b))?.id || b) : "/" + (h === "home" ? "" : h));
  }
})();
const readRoute = () => {
  const p = decodeURIComponent(location.pathname.replace(/^\/+|\/+$/g, ""));
  if (!p) return "home";
  const [a] = p.split("/");
  if (VIEWS.includes(a)) return p;
  const m = findModel(a);
  if (m && a !== m.id) history.replaceState(null, "", "/" + m.id);
  return m ? "models/" + m.id : "home";
};
const go = (to) => {
  const path = to === "home" ? "/" : "/" + to.replace(/^\/+/, "");
  if (path !== location.pathname) history.pushState(null, "", path);
  dispatchEvent(new PopStateEvent("popstate"));
};
function useRoute() {
  const [r, setR] = useState(readRoute);
  useEffect(() => {
    const f = () => { setR(readRoute()); window.scrollTo(0, 0); };
    // internal links (<a href="/...">) change the page without a reload
    const click = (e) => {
      const a = e.target.closest?.("a[href]");
      if (!a || a.target || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const href = a.getAttribute("href");
      if (!href.startsWith("/") || href.startsWith("//") || /\.\w+$/.test(href)) return;
      e.preventDefault();
      go(href);
    };
    addEventListener("popstate", f);
    document.addEventListener("click", click);
    return () => { removeEventListener("popstate", f); document.removeEventListener("click", click); };
  }, []);
  return r;
}



/* ---------- floating follow card (always open) ---------- */
function FollowCard() {
  return (
    <aside className="fcard" aria-label="Follow Wojak">
      <div className="fcard-head">
        <span className="fcard-avs">{CARD_FOLLOWS.map((c) => <Avatar key={c.handle} handle={c.handle} initial={c.initial} size={30} />)}</span>
        <div><b>Wojak</b><small>Curator of the vault</small></div>
      </div>
      <p>Get new free AI models and drops <em>first.</em></p>
      <div className="fcard-x2" style={{ gridTemplateColumns: "1fr" }}>
        {CARD_FOLLOWS.map((c) => (
          <a key={c.handle} className="fcard-btn dark" href={`https://x.com/intent/follow?screen_name=${c.handle}`} target="_blank" rel="noopener" title={"Follow @" + c.handle}>
            <XIcon size={11} /> {c.name}
          </a>
        ))}
      </div>
      <a className="fcard-btn bell" href="https://x.com/wojakthedev" target="_blank" rel="noopener"><Bell size={12} /> Turn on notifications</a>
      <a className="fcard-btn tg" href={TG_URL} target="_blank" rel="noopener"><TgIcon size={13} /> Join Telegram</a>
    </aside>
  );
}

/* ---------- pieces ---------- */
function CatIcon({ cat, size = 34 }) {
  const { icon: Icon, hue } = META[cat];
  return (
    <span className="cat-icon" style={{ "--hue": hue, width: size, height: size }}>
      <Icon size={Math.round(size * 0.5)} />
    </span>
  );
}

const isGH = (m) => m.url.includes("github.com");

function ModelCard({ m, onOpen }) {
  return (
    <button className="mcard" onClick={() => onOpen(m)} style={{ "--hue": META[m.cat].hue }}>
      <div className="mcard-head">
        <CatIcon cat={m.cat} size={36} />
        <div className="mcard-title">
          <b>{m.n}</b>
          <span>{m.by}</span>
        </div>
        <ArrowUpRight className="mcard-arrow" size={16} />
      </div>
      <p>{m.d}</p>
      <div className="mcard-foot">
        <span className="free-chip"><Sparkles size={12} /> <span>{m.lim}</span></span>
        {m.unc && m.cat !== "uncensored" && <span className="tag unc">Uncensored</span>}
        {hwBadge(m) && <span className="tag hw" title={HW[m.n].s}><Gauge size={11} /> {hwBadge(m)}</span>}
        {isGH(m) && <span className="tag gh" title="Open source on GitHub"><Github size={11} /></span>}
      </div>
    </button>
  );
}

function ModelSheet({ m, onClose }) {
  useEffect(() => {
    const k = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);
  return (
    <div className="overlay" onClick={onClose}>
      <div className="sheet" role="dialog" aria-modal="true" aria-label={m.n} onClick={(e) => e.stopPropagation()}>
        <button className="icon-btn close" onClick={onClose} aria-label="Close"><X size={16} /></button>
        <CatIcon cat={m.cat} size={52} />
        <h2>{m.n}</h2>
        <span className="muted">{m.by}</span>
        <div className="sheet-tags">
          <span className="tag" style={{ color: META[m.cat].hue }}>{CATS[m.cat]}</span>
          {m.unc && <span className="tag unc">Uncensored</span>}
          {m.acc.map((a) => <span key={a} className="tag">{ACCESS[a]}</span>)}
          {isGH(m) && <span className="tag gh"><Github size={11} /> GitHub</span>}
        </div>
        <p>{m.d}</p>
        <div className="free-box"><Sparkles size={16} /><div><small>What's free</small>{m.lim}</div></div>
        {HW[m.n] && (
          <div className="free-box hwbox"><Gauge size={16} /><div><small>Hardware (approx.)</small>{HW[m.n].s}
            {!HW[m.n].app && <span className="hw-meta">Min {HW[m.n].v === 0 ? "no GPU" : HW[m.n].v > 96 ? "server GPUs" : HW[m.n].v + " GB VRAM"} · {HW[m.n].r} GB RAM{HW[m.n].cpu ? " · runs on CPU" : ""}{HW[m.n].nv ? " · NVIDIA only" : ""}</span>}
          </div></div>
        )}
        <div className="sheet-actions">
          <a className="btn primary" href={m.url} target="_blank" rel="noopener">Open site <ArrowUpRight size={16} /></a>
          <button className="btn soft" onClick={() => { onClose(); go("guide/" + guideFor(m)); }}><BookOpen size={16} /> How to use</button>
        </div>
      </div>
    </div>
  );
}

function Palette({ onClose, onOpen }) {
  const [q, setQ] = useState("");
  const [i, setI] = useState(0);
  const items = useMemo(() => {
    const t = q.toLowerCase().trim();
    const pages = [
      { type: "page", label: "Home", to: "home", icon: Home },
      { type: "page", label: "Models (every name + how to access)", to: "models", icon: Boxes },
      { type: "page", label: "All models", to: "c/all", icon: LayoutGrid },
      { type: "page", label: "Can I run it? (hardware filter)", to: "run", icon: Gauge },
      ...CAT_KEYS.map((k) => ({ type: "page", label: CATS[k], to: "c/" + k, icon: META[k].icon })),
      ...TABS.map((g) => ({ type: "page", label: "Guide: " + g.label, to: "guide/" + g.id, icon: g.icon })),
      { type: "page", label: "About & FAQ", to: "about", icon: Info },
    ].filter((p) => !t || p.label.toLowerCase().includes(t));
    const models = MODELS.filter((m) => t && `${m.n} ${m.by} ${m.d} ${CATS[m.cat]}`.toLowerCase().includes(t))
      .slice(0, 8).map((m) => ({ type: "model", label: m.n, sub: m.by, m }));
    const named = LLMS.filter((m) => t && `${m.n} ${m.by} ${m.size}`.toLowerCase().includes(t))
      .slice(0, 4).map((m) => ({ type: "page", label: m.n, sub: m.by + " · Models page", to: m.id, icon: Boxes }));
    return [...models, ...named, ...pages].slice(0, 12);
  }, [q]);

  const pick = (it) => {
    onClose();
    if (it.type === "model") onOpen(it.m); else go(it.to);
  };
  const onKey = (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setI((x) => Math.min(x + 1, items.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setI((x) => Math.max(x - 1, 0)); }
    else if (e.key === "Enter" && items[i]) pick(items[i]);
    else if (e.key === "Escape") onClose();
  };

  return (
    <div className="overlay top" onClick={onClose}>
      <div className="palette" onClick={(e) => e.stopPropagation()}>
        <label className="palette-input">
          <Search size={18} />
          <input autoFocus value={q} onChange={(e) => { setQ(e.target.value); setI(0); }} onKeyDown={onKey} placeholder="Search models, categories, guides…" />
          <kbd>Esc</kbd>
        </label>
        <div className="palette-list">
          {items.length === 0 && <div className="palette-empty">No results for "{q}"</div>}
          {items.map((it, idx) => {
            const Icon = it.type === "model" ? META[it.m.cat].icon : it.icon;
            return (
              <button key={it.label + idx} className={idx === i ? "on" : ""} onMouseEnter={() => setI(idx)} onClick={() => pick(it)}>
                <Icon size={16} style={it.type === "model" ? { color: META[it.m.cat].hue } : undefined} />
                <span>{it.label}</span>
                {it.sub && <em>{it.sub}</em>}
                <small>{it.type === "model" ? "Model" : "Page"}</small>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ---------- views ---------- */
function HomeView({ counts, onOpen, openPalette }) {
  const local = MODELS.filter((m) => m.acc.includes("local"));
  const rig = { gpu: "nvidia", vram: 8, ram: 16 };
  const fitCount = local.filter((m) => fits(m, rig)).length;
  const sample = ["Qwen 3.x family", "Z-Image Turbo", "FramePack", "gpt-oss", "Kimi K3"].map((n) => MODELS.find((m) => m.n === n)).filter(Boolean);
  const stats = [
    ["Free models & tools", MODELS.length],
    ["Run on your own PC", local.length],
    ["Free API keys", MODELS.filter((m) => m.acc.includes("api")).length],
    ["Uncensored picks", MODELS.filter((m) => m.unc).length],
  ];
  return (
    <div className="view">
      <section className="hero">
        <div className="hero-text">
          <div className="hero-badge"><i><Sparkles size={15} /></i><div><b>{MODELS.length} free models</b>Updated December 2026</div></div>
          <h1>Every free AI,<br /><em>in one vault.</em></h1>
          <p className="hero-sub">Chat, coding, image, video and audio models you can use without paying: web apps, free API keys and open weights you run yourself.</p>
          <button className="search-trigger" onClick={openPalette}>
            <Search size={18} /> <span>Search models, e.g. "uncensored"</span> <kbd>Ctrl K</kbd>
            <i className="go"><ArrowRight size={16} /></i>
          </button>
          <div className="hero-links">
            <a href="/run">Can I run it? <ArrowUpRight size={14} /></a>
            <a href="/guide/pick">Read the model guide <ArrowUpRight size={14} /></a>
          </div>
        </div>
        <div className="mock" aria-hidden="true">
          <a className="mock-card" href="/run" tabIndex={-1}>
            <div className="mock-head"><b><Gauge size={15} /> Can I run it?</b><span className="mock-pill">8 GB · 16 GB RAM</span></div>
            <div className="mock-big"><b>{fitCount}</b><span>of {local.length} local models fit</span></div>
            <div className="mock-list">
              {sample.map((m) => {
                const ok = fits(m, rig);
                return (
                  <div key={m.n} className={"mock-row" + (ok ? "" : " dim")}>
                    <i className={ok ? "ok" : "no"}>{ok ? <Check size={12} /> : <X size={11} />}</i>
                    <span>{m.n}</span><small>{hwBadge(m)}</small>
                  </div>
                );
              })}
            </div>
          </a>
          <div className="mock-float"><b>{MODELS.filter((m) => m.acc.includes("api")).length}</b><span>free API keys<br />no card needed</span></div>
        </div>
      </section>

      <div className="providers">
        <small>Models from</small>
        {["Google", "OpenAI", "Meta", "Mistral", "DeepSeek", "Qwen", "Hugging Face"].map((p) => <span key={p}>{p}</span>)}
      </div>

      <div className="stats">
        {stats.map(([l, n]) => <div key={l} className="stat"><b>{n}</b><span>{l}</span></div>)}
      </div>

      <div className="block-head"><h2>Browse by <em>category</em></h2><a href="/c/all">View all <ArrowRight size={14} /></a></div>
      <div className="cat-grid">
        {CAT_KEYS.map((k) => (
          <a key={k} href={"/c/" + k} className="cat-tile">
            <CatIcon cat={k} size={38} />
            <div><b>{CATS[k]}</b><span>{counts[k]} models</span></div>
            <ArrowUpRight size={15} className="muted" />
          </a>
        ))}
      </div>

      <div className="block-head"><h2>Start <em>here</em></h2></div>
      <div className="feat-grid">
        {FEATURED.map((f, i) => {
          const m = MODELS.find((x) => x.url === f.url);
          return (
            <a key={f.n} className="feat" href={f.url} target="_blank" rel="noopener"
              onClick={(e) => { if (m) { e.preventDefault(); onOpen(m); } }}>
              <div className="feat-top"><span className="tag">{f.k}</span><small>{String(i + 1).padStart(2, "0")}</small></div>
              <b>{f.n}</b>
              <p>{f.d}</p>
            </a>
          );
        })}
      </div>
    </div>
  );
}

const readHW = () => { try { return { gpu: "any", vram: 8, ram: 16, ...JSON.parse(store.get(HW_KEY) || "{}") }; } catch { return { gpu: "any", vram: 8, ram: 16 }; } };

function HardwareBar({ hw, setHw }) {
  const set = (k, v) => setHw({ ...hw, [k]: v });
  const off = hw.gpu === "any";
  return (
    <div className="hwbar">
      <div className="hw-row">
        <span className="hw-label"><Gauge size={15} /> Can I run it?</span>
        <div className="seg">
          {GPUS.map((g) => (
            <button key={g.id} className={hw.gpu === g.id ? "on" : ""} aria-pressed={hw.gpu === g.id} onClick={() => set("gpu", g.id)}>{g.label}</button>
          ))}
        </div>
      </div>
      {!off && (
        <div className="hw-row">
          {hw.gpu !== "none" && hw.gpu !== "mac" && (
            <label className="hw-sel">VRAM
              <select value={hw.vram} onChange={(e) => set("vram", +e.target.value)}>
                {VRAMS.map((v) => <option key={v} value={v}>{v === 96 ? "96 GB+" : v + " GB"}</option>)}
              </select>
            </label>
          )}
          <label className="hw-sel">{hw.gpu === "mac" ? "Unified memory" : "RAM"}
            <select value={hw.ram} onChange={(e) => set("ram", +e.target.value)}>
              {RAMS.map((v) => <option key={v} value={v}>{v === 128 ? "128 GB+" : v + " GB"}</option>)}
            </select>
          </label>
          <span className="hw-hint">Shows local models that fit, using Q4 quants and CPU offload. Numbers are approximate.</span>
        </div>
      )}
    </div>
  );
}

function CategoryView({ cat, counts, onOpen, run }) {
  const [q, setQ] = useState("");
  const [acc, setAcc] = useState("all");
  const [hw, setHwState] = useState(readHW);
  const setHw = (v) => { setHwState(v); store.set(HW_KEY, JSON.stringify(v)); };
  useEffect(() => { setQ(""); setAcc("all"); }, [cat]);
  useEffect(() => { if (run && hw.gpu === "any") setHw({ ...hw, gpu: "nvidia" }); }, [run]); // eslint-disable-line
  const hwOn = hw.gpu !== "any";
  const list = useMemo(() => {
    const t = q.toLowerCase().trim();
    return MODELS.filter((m) =>
      (cat === "all" || m.cat === cat) &&
      (acc === "all" || m.acc.includes(acc)) &&
      (!hwOn || (m.acc.includes("local") && fits(m, hw))) &&
      (!t || `${m.n} ${m.by} ${m.d} ${m.lim}`.toLowerCase().includes(t)))
      .sort((a, b) => hwOn ? (HW[a.n].app ? 1 : 0) - (HW[b.n].app ? 1 : 0) : 0);
  }, [cat, q, acc, hw, hwOn]);
  const clear = () => { setQ(""); setAcc("all"); setHw({ ...hw, gpu: "any" }); };

  return (
    <div className="view">
      <header className="page-head">
        {run ? <span className="cat-icon" style={{ "--hue": "#22d3ee", width: 48, height: 48 }}><Gauge size={24} /></span> : <CatIcon cat={cat} size={48} />}
        <div>
          <h1>{run ? "Can I run it?" : cat === "all" ? "All models" : CATS[cat]}</h1>
          <p className="muted">{run ? "Pick your GPU, VRAM and RAM to see every local model your PC can handle." : META[cat].blurb} · {hwOn ? `${list.length} fit your PC` : `${counts[cat]} listed`}</p>
        </div>
      </header>
      <div className="toolbar">
        <label className="filter">
          <Search size={16} />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={`Filter ${cat === "all" ? "all models" : CATS[cat]}…`} />
          {q && <button onClick={() => setQ("")} aria-label="Clear"><X size={14} /></button>}
        </label>
        {!hwOn && (
          <div className="seg">
            {[["all", "All"], ...Object.entries(ACCESS)].map(([k, l]) => (
              <button key={k} className={acc === k ? "on" : ""} aria-pressed={acc === k} onClick={() => setAcc(k)}>{l}</button>
            ))}
          </div>
        )}
      </div>
      <HardwareBar hw={hw} setHw={setHw} />
      {list.length ? (
        <div className="mgrid">{list.map((m) => <ModelCard key={m.n + m.cat} m={m} onOpen={onOpen} />)}</div>
      ) : (
        <div className="empty">Nothing matches. <button onClick={clear}>Clear filters</button></div>
      )}
    </div>
  );
}

function AboutView() {
  return (
    <div className="view">
      <header className="page-head plain">
        <div><h1>About & FAQ</h1><p className="muted">Who runs the vault and where new free models show up first.</p></div>
      </header>
      <div className="about-grid">
        <div className="panel-card">
          <h3>Curated by</h3>
          {CURATORS.map((c) => (
            <a key={c.handle} className="person" href={`https://x.com/${c.handle}`} target="_blank" rel="noopener">
              <Avatar handle={c.handle} initial={c.initial} size={40} />
              <div><b>{c.name}</b><span>@{c.handle}</span></div>
              <span className="btn sm soft"><XIcon /> Follow</span>
            </a>
          ))}
          <h3 className="mt">Where new models drop</h3>
          <div className="links-list">
            {[
              ["Hugging Face trending", "https://huggingface.co/models?sort=trending"],
              ["r/LocalLLaMA", "https://www.reddit.com/r/LocalLLaMA/"],
              ["r/StableDiffusion", "https://www.reddit.com/r/StableDiffusion/"],
              ["Free LLM API limits tracker", "https://freellm.today/"],
            ].map(([t, u]) => (
              <a key={t} href={u} target="_blank" rel="noopener">{t} <ArrowUpRight size={14} /></a>
            ))}
          </div>
        </div>
        <div className="panel-card">
          <h3>FAQ</h3>
          {[
            ["Is everything really free?", "Yes. Every entry is free at some level: a free web app, a free API quota, free credits, or open weights you run yourself. Paid upgrades exist, but you never need one to start."],
            ["What does \"uncensored\" mean?", "Models or services that refuse far fewer requests than mainstream chatbots, usually community fine-tunes or abliterated models. You're still responsible for following the law and each provider's terms."],
            ["Do free tiers change?", "All the time. Links go straight to the source so you always see current terms. Last researched: December 2026."],
            ["Is running models locally safe?", "Use well-known apps (Ollama, LM Studio, ComfyUI) and download .safetensors / GGUF files from known publishers. Avoid .ckpt, .pt and .bin files from unknown uploaders."],
          ].map(([qq, a]) => (
            <details key={qq}><summary>{qq}</summary><p>{a}</p></details>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- app ---------- */
export default function App() {
  const [unlocked, setUnlocked] = useState(() => store.get(UNLOCK_KEY) === "1");
  const [theme, setTheme] = useState(() => store.get(THEME_KEY) || "light");
  const [sheet, setSheet] = useState(null);
  // a card opens its own page (short link); the popup is only a fallback
  const open = (m) => { const p = pageFor(m); if (p) go(p.id); else setSheet(m); };
  const [palette, setPalette] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const route = useRoute();
  const [view, arg] = route.split("/");
  const run = view === "run";
  const cat = run ? "all" : view === "c" && (arg === "all" || CATS[arg]) ? arg : null;
  const guideTab = view === "guide" ? (TABS.some((t) => t.id === arg) ? arg : "pick") : null;

  useEffect(() => { document.documentElement.dataset.theme = theme; store.set(THEME_KEY, theme); }, [theme]);
  useEffect(() => { setDrawer(false); setPalette(false); }, [route]);
  useEffect(() => {
    const k = (e) => {
      const typing = ["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName);
      if ((e.key === "k" && (e.ctrlKey || e.metaKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        setPalette(true);
      }
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  const counts = useMemo(() => {
    const c = { all: MODELS.length };
    for (const k of CAT_KEYS) c[k] = MODELS.filter((m) => m.cat === k).length;
    return c;
  }, []);

  const title = view === "models" ? "Models" : run ? "Can I run it?" : cat ? (cat === "all" ? "All models" : CATS[cat]) : guideTab ? "Model guide" : view === "about" ? "About" : "Home";
  const navLink = (to, label, Icon, active, extra) => (
    <a href={to === "home" ? "/" : "/" + to} className={"nav-item" + (active ? " on" : "")}>
      <Icon size={17} /> <span>{label}</span> {extra}
    </a>
  );

  return (
    <>
      {!unlocked && <Gate onUnlock={() => { store.set(UNLOCK_KEY, "1"); setUnlocked(true); }} />}

      <div className={"shell" + (unlocked ? "" : " locked")} aria-hidden={!unlocked}>
        <aside className={"side" + (drawer ? " open" : "")}>
          <div className="side-top">
            <a href="/" className="brand">
              <img src="/logo.svg" alt="" width="34" height="34" />
              <span>Free AI <b>Vault</b></span>
            </a>
            <button className="icon-btn side-close" onClick={() => setDrawer(false)} aria-label="Close menu"><X size={16} /></button>
          </div>
          <button className="side-search" onClick={() => setPalette(true)}>
            <Search size={16} /> <span>Search</span> <kbd>Ctrl K</kbd>
          </button>
          <nav className="side-nav">
            {navLink("home", "Home", Home, view === "home")}
            {navLink("models", "Models", Boxes, view === "models", <em>{LLMS.length}</em>)}
            {navLink("run", "Can I run it?", Gauge, run)}
            {navLink("guide/pick", "Model guide", BookOpen, !!guideTab)}
            {navLink("about", "About & FAQ", Info, view === "about")}
            <div className="side-label">Categories</div>
            {navLink("c/all", "All models", LayoutGrid, cat === "all" && !run, <em>{counts.all}</em>)}
            {CAT_KEYS.map((k) => (
              <a key={k} href={"/c/" + k} className={"nav-item" + (cat === k ? " on" : "")} style={{ "--hue": META[k].hue }}>
                {(() => { const I = META[k].icon; return <I size={16} />; })()} <span>{CATS[k]}</span> <em>{counts[k]}</em>
              </a>
            ))}
          </nav>
        </aside>
        {drawer && <div className="scrim" onClick={() => setDrawer(false)} />}

        <FollowCard />

        <div className="main">
          <header className="topbar">
            <button className="icon-btn menu" onClick={() => setDrawer(true)} aria-label="Open menu"><Menu size={18} /></button>
            <span className="crumb"><span className="crumb-root">Free AI Vault <i>/</i></span> <b>{title}</b></span>
            <div className="top-right">
              <button className="icon-btn mobile-search" onClick={() => setPalette(true)} aria-label="Search"><Command size={16} /></button>
              <button className="icon-btn" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label="Toggle theme">
                {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
              </button>
            </div>
          </header>

          {view === "models" ? <ModelsPage key={route} initial={arg ? decodeURIComponent(arg) : ""} />
            : cat ? <CategoryView key={run ? "run" : "cat"} cat={cat} run={run} counts={counts} onOpen={open} />
            : guideTab ? (
              <div className="view">
                <header className="page-head plain"><div><h1>Model guide</h1><p className="muted">Pick a model, get a free API key, or run AI on your own PC.</p></div></header>
                <Guide tab={guideTab} setTab={(t) => go("guide/" + t)} />
              </div>
            )
            : view === "about" ? <AboutView />
            : <HomeView counts={counts} onOpen={open} openPalette={() => setPalette(true)} />}

          <footer className="foot">
            <span>© {new Date().getFullYear()} Free AI Vault · Not affiliated with any provider listed.</span>
            <span className="foot-links">
              {CURATORS.map((c) => <a key={c.handle} href={`https://x.com/${c.handle}`} target="_blank" rel="noopener"><XIcon size={12} /> {c.name}</a>)}
            </span>
          </footer>
        </div>
      </div>

      {sheet && <ModelSheet m={sheet} onClose={() => setSheet(null)} />}
      {palette && <Palette onClose={() => setPalette(false)} onOpen={open} />}
    </>
  );
}
