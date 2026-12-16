"use client";

import { useState, type ReactNode } from "react";
import { courier } from "../paper-fonts";
import { Bits } from "../parcel/bits-view";
import { OpenParcel } from "../parcel/parcel";

// Live specimens that need state: replaying a motion, or a value you can copy

export function Swatch({ name, hex, token, usage }: { name: string; hex: string; token?: string; usage: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {}
  };
  return (
    <li className="ds-swatch">
      <button type="button" className="ds-swatch__chip" style={{ background: hex }} onClick={copy} aria-label={`Copy ${hex}`}>
        <span className="ds-swatch__copied" aria-live="polite">{copied ? "Copied" : ""}</span>
      </button>
      <div className="ds-swatch__meta">
        <strong>{name}</strong>
        <code>{token ? `--${token}` : hex}</code>
        <span>{usage}</span>
        {token && <code className="ds-swatch__hex">{hex}</code>}
      </div>
    </li>
  );
}

// Replays an animation by remounting its child
export function Replay({ children, label = "Replay" }: { children: (key: number) => ReactNode; label?: string }) {
  const [key, setKey] = useState(0);
  return (
    <div className="ds-replay">
      <div className="ds-replay__stage">{children(key)}</div>
      <button type="button" className="ds-replay__button" onClick={() => setKey((k) => k + 1)}>{label}</button>
    </div>
  );
}

export function WindowDemo() {
  return (
    <Replay>
      {(key) => <div className="ds-window-demo" key={key}><div className="ds-window-demo__bar"><i /><i /><i /></div></div>}
    </Replay>
  );
}

// The parcel from the desk, unwrapping where it lies
export function UnwrapDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="ds-replay">
      <div className="ds-unwrap" data-open={open} aria-hidden="true" inert>
        <OpenParcel><div className={`bits ${courier.className}`}><Bits /></div></OpenParcel>
      </div>
      <button type="button" className="ds-replay__button" onClick={() => setOpen((o) => !o)}>{open ? "Wrap" : "Unwrap"}</button>
    </div>
  );
}
