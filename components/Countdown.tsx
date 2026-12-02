"use client";

import { useEffect, useState } from "react";

function calc(target: number) {
  const diff = Math.max(0, target - Date.now());
  return {
    done: diff === 0,
    d: Math.floor(diff / 86400000),
    h: Math.floor((diff / 3600000) % 24),
    m: Math.floor((diff / 60000) % 60),
    s: Math.floor((diff / 1000) % 60),
  };
}

export default function Countdown({ date, time }: { date: string; time: string }) {
  const target = new Date(`${date}T${time || "00:00"}:00`).getTime();
  const [t, setT] = useState(() => calc(target));

  useEffect(() => {
    setT(calc(target));
    const id = setInterval(() => setT(calc(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  if (isNaN(target)) return null;

  if (t.done) {
    return (
      <p className="text-center text-lg" style={{ color: "var(--primary)" }}>
        Hari bahagia telah tiba 🤍
      </p>
    );
  }

  const items = [
    { label: "Hari", v: t.d },
    { label: "Jam", v: t.h },
    { label: "Menit", v: t.m },
    { label: "Detik", v: t.s },
  ];

  return (
    <div className="grid grid-cols-4 gap-2">
      {items.map((it) => (
        <div
          key={it.label}
          className="rounded-xl py-3 text-center shadow-sm"
          style={{ background: "var(--surface)", border: "1px solid var(--accent)" }}
        >
          <div className="text-2xl font-semibold" style={{ color: "var(--primary)" }}>
            {String(it.v).padStart(2, "0")}
          </div>
          <div className="text-[10px] uppercase tracking-wider opacity-70">{it.label}</div>
        </div>
      ))}
    </div>
  );
}
