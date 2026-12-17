import { useMemo, useState } from "react";
import { ArrowLeft, ArrowUpRight, Check, Copy, Download, Globe, KeyRound, Search, Sparkles, Terminal, X } from "lucide-react";
import { LLMS, MTYPES, slug, findModel } from "./models.js";

const KINDS = { web: { label: "Chat online", icon: Globe }, api: { label: "Free API", icon: KeyRound }, dl: { label: "Download", icon: Download }, cmd: { label: "One command", icon: Terminal } };
const FILTERS = [["all", "All"], ["web", "Chat online"], ["api", "Free API"], ["dl", "Download"]];

function Way({ w }) {
  const [kind, label, val] = w;
  const [ok, setOk] = useState(false);
  const Icon = KINDS[kind].icon;
  if (kind === "cmd") {
    return (
      <button className={"way cmd" + (ok ? " ok" : "")} title="Copy command"
        onClick={() => { navigator.clipboard?.writeText(val); setOk(true); setTimeout(() => setOk(false), 1400); }}>
        <Icon size={13} /> <code>{val}</code> {ok ? <Check size={13} /> : <Copy size={13} />}
      </button>
    );
  }
  return (
    <a className={"way " + kind} href={val} target="_blank" rel="noopener" title={KINDS[kind].label + ": " + label}>
      <Icon size={13} /> {label}
    </a>
  );
}

function CopyRow({ label, text, block }) {
  const [ok, setOk] = useState(false);
  return (
    <div className={"mp-copy" + (block ? " block" : "")}>
      {label && <small>{label}</small>}
      {block ? <pre><code>{text}</code></pre> : <code>{text}</code>}
      <button onClick={() => { navigator.clipboard?.writeText(text); setOk(true); setTimeout(() => setOk(false), 1400); }} aria-label={"Copy " + (label || "code")}>
        {ok ? <Check size={14} /> : <Copy size={14} />}
      </button>
    </div>
  );
}

function SimplePage({ m }) {
  const [ok, setOk] = useState(false);
  const link = location.host + "/" + m.id;
  const first = m.w.find((w) => w[0] !== "cmd");
  const related = LLMS.filter((x) => x.t === m.t && x.n !== m.n).slice(0, 4);
  return (
    <div className="view mp">
      <a className="mp-back" href="/models"><ArrowLeft size={15} /> All models</a>
      <div className="mp-badges">
        <span className="tag">{MTYPES[m.t]}</span>
        {m.hot && <span className="tag new">New</span>}
        {m.unc && <span className="tag unc">Uncensored</span>}
      </div>
      <h1>{m.n}</h1>
      <p className="mp-lede">{m.d}</p>
      <div className="mp-cta">
        {first && <a className="btn primary" href={first[2]} target="_blank" rel="noopener">Open {first[1]} <ArrowUpRight size={15} /></a>}
        <button className="btn soft" onClick={() => { navigator.clipboard?.writeText("https://" + link); setOk(true); setTimeout(() => setOk(false), 1400); }}>
          {ok ? <><Check size={14} /> Copied</> : <><Copy size={14} /> {link}</>}
        </button>
      </div>
      <dl className="mp-facts">
        <div><dt>Made by</dt><dd>{m.by}</dd></div>
        {m.size && <div><dt>Size</dt><dd>{m.size}</dd></div>}
        <div><dt>License / access</dt><dd>{m.lic}</dd></div>
      </dl>
      <section>
        <h2>Free ways to use it</h2>
        <div className="mp-hosts">
          {m.w.map((w, i) => w[0] === "cmd"
            ? <div key={i} className="mp-host"><div className="mp-host-h"><b>{w[1]}</b><span className="tag new">{KINDS.cmd.label}</span></div><CopyRow label="Command" text={w[2]} /></div>
            : <div key={i} className="mp-host"><div className="mp-host-h"><b>{w[1]}</b><span className="tag new">{KINDS[w[0]].label}</span><a href={w[2]} target="_blank" rel="noopener">Open <ArrowUpRight size={13} /></a></div></div>)}
        </div>
      </section>
      {related.length > 0 && (
        <section>
          <h2>More {MTYPES[m.t].toLowerCase()} models</h2>
          <div className="mp-related">{related.map((x) => <a key={x.n} href={"/" + x.id}><b>{x.n}</b><span>{x.d}</span></a>)}</div>
        </section>
      )}
      <p className="muted mlist-note">Free offers change often, so check the provider first.</p>
    </div>
  );
}

function ModelPage({ m }) {
  const p = m.page;
  const link = location.host + "/" + m.id;
  const [ok, setOk] = useState(false);
  const related = LLMS.filter((x) => x.t === m.t && x.n !== m.n).slice(0, 4);
  return (
    <div className="view mp">
      <a className="mp-back" href="/models"><ArrowLeft size={15} /> All models</a>
      <div className="mp-badges">{p.badges.map((b) => <span key={b} className={"tag " + (b === "Uncensored" ? "unc" : "new")}>{b}</span>)}</div>
      <h1>{p.title}</h1>
      <p className="mp-lede">{m.d}</p>
      <div className="mp-cta">
        <a className="btn primary" href={p.cta[1]} target="_blank" rel="noopener">{p.cta[0]} <ArrowUpRight size={15} /></a>
        <button className="btn soft" onClick={() => { navigator.clipboard?.writeText("https://" + link); setOk(true); setTimeout(() => setOk(false), 1400); }}>
          {ok ? <><Check size={14} /> Copied</> : <><Copy size={14} /> {link}</>}
        </button>
      </div>
      <dl className="mp-facts">{p.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>

      <section><h2>About this model</h2>{p.about.map((t, i) => <p key={i}>{t}</p>)}</section>

      <section>
        <h2>Free ways to use it</h2>
        <div className="mp-hosts">
          {p.free.map((h) => (
            <div key={h.name} className="mp-host">
              <div className="mp-host-h"><b>{h.name}</b><span className="tag new">{h.badge}</span><a href={h.url} target="_blank" rel="noopener">Open <ArrowUpRight size={13} /></a></div>
              <p>{h.text}</p>
              {h.base && <CopyRow label="Base URL" text={h.base} />}
              {h.model && <CopyRow label="Model id" text={h.model} />}
              {h.cmd && <CopyRow label="Install" text={h.cmd} />}
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2>Get started in three steps</h2>
        <ol className="mp-steps">{p.steps.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}</ol>
        <CopyRow label="curl" text={p.code} block />
      </section>

      <section><h2>Price and limits</h2><ul className="mp-list">{p.limits.map((t) => <li key={t}>{t}</li>)}</ul></section>

      <section>
        <h2>Questions</h2>
        {p.faq.map(([q, a]) => <details key={q} className="mp-faq"><summary>{q}</summary><p>{a}</p></details>)}
      </section>

      <section>
        <h2>Other uncensored models</h2>
        <div className="mp-related">{related.map((x) => <a key={x.n} href={"/" + x.id}><b>{x.n}</b><span>{x.d}</span></a>)}</div>
      </section>
      <p className="muted mlist-note">Checked {p.checked}. Free offers change often, so check the provider first.</p>
    </div>
  );
}

export default function ModelsPage({ initial = "" }) {
  const picked = findModel(initial);
  if (picked) return picked.page ? <ModelPage m={picked} /> : <SimplePage m={picked} />;
  return <ModelsList initial={initial} picked={picked} />;
}

function ModelsList({ initial, picked }) {
  const [one, setOne] = useState(picked?.n || "");
  const [q, setQ] = useState(picked ? "" : initial);
  const [acc, setAcc] = useState("all");
  const [type, setType] = useState("all");
  const showAll = () => { setOne(""); if (location.pathname !== "/models") history.replaceState(null, "", "/models"); };

  const list = useMemo(() => {
    if (one) return LLMS.filter((m) => m.n === one);
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    return LLMS.filter((m) => {
      const hay = `${m.n} ${m.by} ${m.size || ""} ${m.d} ${m.lic}`.toLowerCase();
      return (type === "all" || m.t === type) &&
        (acc === "all" || m.w.some((w) => w[0] === acc || (acc === "dl" && w[0] === "cmd"))) &&
        words.every((w) => hay.includes(w));
    });
  }, [one, q, acc, type]);

  const groups = Object.keys(MTYPES).map((k) => [k, list.filter((m) => m.t === k)]).filter(([, l]) => l.length);
  const count = (k) => LLMS.filter((m) => m.t === k).length;

  return (
    <div className="view">
      <header className="page-head plain">
        <div>
          <h1>Models</h1>
          <p className="muted">Every model in the vault by name, and every free way to use it: chat online, free API or download. · {LLMS.length} models</p>
        </div>
      </header>

      <div className="toolbar">
        <label className="filter">
          <Search size={16} />
          <input value={q} onChange={(e) => { showAll(); setQ(e.target.value); }} placeholder='Find a model, e.g. "qwen 35B"' />
          {q && <button onClick={() => setQ("")} aria-label="Clear"><X size={14} /></button>}
        </label>
        <div className="seg">
          {FILTERS.map(([k, l]) => (
            <button key={k} className={acc === k ? "on" : ""} aria-pressed={acc === k} onClick={() => { showAll(); setAcc(k); }}>{l}</button>
          ))}
        </div>
      </div>

      <div className="type-chips">
        <button className={type === "all" ? "on" : ""} onClick={() => { showAll(); setType("all"); }}>All <em>{LLMS.length}</em></button>
        {Object.entries(MTYPES).map(([k, l]) => (
          <button key={k} className={type === k ? "on" : ""} onClick={() => { showAll(); setType(k); }}>{l} <em>{count(k)}</em></button>
        ))}
      </div>

      <div className="way-legend">
        {Object.entries(KINDS).map(([k, { label, icon: I }]) => <span key={k} className={"way " + k}><I size={12} /> {label}</span>)}
      </div>

      {one && <div className="mlist-one">Showing 1 model. <button onClick={showAll}>Show all {LLMS.length} models</button></div>}

      {groups.length === 0 && <div className="empty">No model matches. <button onClick={() => { setQ(""); setAcc("all"); setType("all"); }}>Clear filters</button></div>}

      {groups.map(([k, l]) => (
        <section key={k} className="mlist-group">
          <h2 className="mlist-h">{MTYPES[k]} <small>{l.length}</small></h2>
          <div className="mlist">
            {l.map((m) => (
              <article key={m.n} id={slug(m.n)} className="mrow">
                <div className="mrow-main">
                  <div className="mrow-name">
                    <a className="mrow-link" href={"/" + m.id}>{m.n}</a>
                    {m.hot && <span className="tag new"><Sparkles size={10} /> New</span>}
                    {m.unc && <span className="tag unc">Uncensored</span>}
                  </div>
                  <div className="mrow-meta"><span>{m.by}</span>{m.size && <><i>·</i><span>{m.size}</span></>}<i>·</i><span>{m.lic}</span></div>
                  <p>{m.d}</p>
                </div>
                <div className="mrow-ways">{m.w.map((w, i) => <Way key={i} w={w} />)}</div>
              </article>
            ))}
          </div>
        </section>
      ))}

      <p className="muted mlist-note">Free API lanes come and go. API links open a search on the provider, so you always see what's free right now. Last checked December 2026.</p>
    </div>
  );
}
