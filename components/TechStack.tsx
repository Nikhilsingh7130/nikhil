"use client";
import { useState } from "react";
import { skills } from "@/data/site";
const tabs = ["All", "Frontend", "Backend", "Tools"] as const;
export default function TechStack() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("All");
  const [paused, setPaused] = useState(false);
  const list = skills.filter((s) => tab === "All" || s.group === tab);
  const half = Math.ceil(list.length / 2);
  const rows = [list.slice(0, half), list.slice(half).length ? list.slice(half) : list.slice(0, half)];
  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <div className="flex gap-1.5">
          {tabs.map((t) => <button key={t} onClick={() => setTab(t)} aria-pressed={tab === t}
            className={`rounded-md border px-3 py-1 text-xs transition ${tab === t ? "border-fg bg-fg text-bg" : "border-line text-muted hover:text-fg"}`}>{t}</button>)}
        </div>
        <button onClick={() => setPaused((p) => !p)} className="font-mono text-[10px] text-muted hover:text-fg">{paused ? "Play" : "Pause"}</button>
      </div>
      <div className={`space-y-3 ${paused ? "paused" : ""}`}>
        {rows.map((r, ri) => (
          <div key={`${tab}-${ri}`} className="marquee-wrap overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
            <ul className={`marquee flex w-max gap-3 ${ri ? "rev" : ""}`}>
              {[...r, ...r, ...r, ...r].map((s, i) => <li key={i} className="whitespace-nowrap rounded-lg border border-line bg-card px-4 py-2 text-xs">{s.name}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
