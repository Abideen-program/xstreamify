"use client";

import { useEffect, useState } from "react";

type Frame = {
  label: string;
  glyph: string;
  variant: "dvd" | "photo" | "doc" | "play";
};

const FRAMES: Frame[] = [
  { label: "DVD #014", glyph: "💿", variant: "dvd" },
  { label: "Album 2011", glyph: "🖼", variant: "photo" },
  { label: "Deed.pdf", glyph: "📄", variant: "doc" },
  { label: "Streaming", glyph: "▶", variant: "play" },
];

const VARIANT_CLASSES: Record<Frame["variant"], string> = {
  dvd: "bg-gradient-to-br from-[#1a1a1a] to-[#050505] border-white/10",
  photo: "bg-gradient-to-br from-[#1a1a1a] to-[#050505] border-white/10",
  doc: "bg-gradient-to-br from-[#1a1a1a] to-[#050505] border-white/10",
  play: "bg-gradient-to-br from-brand-red to-brand-red-dim border-brand-green font-semibold text-white",
};

function pad(n: number) {
  return String(n).padStart(2, "0");
}

export default function ReelSignature() {
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setFrame((f) => f + 1), 1000 / 24);
    return () => clearInterval(id);
  }, []);

  const f = frame % 24;
  const s = Math.floor(frame / 24) % 60;
  const m = Math.floor(frame / 24 / 60) % 60;

  return (
    <div className="relative overflow-hidden rounded-md border border-line-dark bg-ink-soft py-5">
      <div
        className="absolute inset-x-0 top-0 h-[22px] border-b border-line-dark"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, #000000 0 10px, transparent 10px 24px)",
          backgroundPositionX: "6px",
        }}
      />
      <div className="my-[22px] flex w-max gap-3.5 px-4 respect-motion animate-scrollframes">
        {[...FRAMES, ...FRAMES].map((item, i) => (
          <div
            key={i}
            className={`flex h-[150px] w-[118px] flex-none flex-col items-center justify-center gap-2 rounded border font-mono text-[10px] uppercase tracking-wider text-white/55 ${VARIANT_CLASSES[item.variant]}`}
          >
            <span className="text-2xl">{item.glyph}</span>
            {item.label}
          </div>
        ))}
      </div>
      <div
        className="absolute inset-x-0 bottom-0 h-[22px] border-t border-line-dark"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, #000000 0 10px, transparent 10px 24px)",
          backgroundPositionX: "6px",
        }}
      />
      <p className="pt-1.5 text-center font-mono text-xs tracking-wider text-brand-green">
        VAULT · {pad(m)}:{pad(s)}:{pad(f)} → READY
      </p>
    </div>
  );
}
