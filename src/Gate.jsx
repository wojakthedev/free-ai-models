import { useState } from "react";
import { Bell, Check, Lock, Unlock } from "lucide-react";
import { Avatar, XIcon, TgIcon, TG_URL } from "./ui.jsx";

export const CURATORS = [
  { handle: "wojakthedev", name: "Wojak", initial: "W" },
];

// Accounts on the floating follow card
export const CARD_FOLLOWS = CURATORS;

// Accounts to follow on the gate
export const GATE_FOLLOWS = CURATORS;

export default function Gate({ onUnlock }) {
  const [followed, setFollowed] = useState({});
  const count = Object.keys(followed).length;
  const ready = count === GATE_FOLLOWS.length;

  const follow = (h) => setTimeout(() => setFollowed((f) => ({ ...f, [h]: true })), 800);

  return (
    <div className="gate" role="dialog" aria-modal="true" aria-labelledby="gate-title">
      <div className="gate-card">
        <img src="/logo.svg" alt="" className="gate-logo" width="64" height="64" />
        <span className="eyebrow">Free AI Vault · by Wojak</span>
        <h2 id="gate-title">Unlock the <em>vault</em></h2>
        <p className="muted">
          Follow <b>@wojakthedev</b> on X to open the full directory of free AI models and the model guide.
        </p>

        <div className="follow-list">
          {GATE_FOLLOWS.map((c) => (
            <div key={c.handle} className={"follow-row" + (followed[c.handle] ? " done" : "")}>
              <Avatar handle={c.handle} initial={c.initial} size={42} />
              <div className="who">
                <b>{c.name}</b>
                <span>@{c.handle}</span>
              </div>
              <a
                className={"btn sm " + (followed[c.handle] ? "ghost" : "light")}
                href={`https://x.com/intent/follow?screen_name=${c.handle}`}
                target="_blank"
                rel="noopener"
                onClick={() => follow(c.handle)}
              >
                {followed[c.handle] ? <><Check size={15} /> Followed</> : <><XIcon /> Follow</>}
              </a>
            </div>
          ))}
        </div>

        <div className="follow-list bell-list">
          <div className="follow-row">
            <span className="bell-ic"><Bell size={19} /></span>
            <div className="who">
              <b>Notifications</b>
              <span>Get every new drop first</span>
            </div>
            <a className="btn sm light" href="https://x.com/wojakthedev" target="_blank" rel="noopener">
              <Bell size={14} /> Turn on
            </a>
          </div>
        </div>

        <div className="progress" aria-hidden="true">
          <i style={{ width: `${(count / GATE_FOLLOWS.length) * 100}%` }} />
        </div>

        <button className="btn primary block" disabled={!ready} onClick={onUnlock}>
          {ready ? <><Unlock size={17} /> Enter the Vault</> : <><Lock size={17} /> Follow to unlock</>}
        </button>
        <small className="muted">{count}/{GATE_FOLLOWS.length} followed · it's free, forever</small>

        <a className="gate-tg" href={TG_URL} target="_blank" rel="noopener">
          <TgIcon size={14} /> Join the Telegram for new drops <em>optional</em>
        </a>
      </div>
    </div>
  );
}
