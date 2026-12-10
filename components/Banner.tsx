"use client";
import { useEffect, useState } from "react";
import { profile } from "@/data/site";
const stars = Array.from({ length: 70 }, (_, i) => ({ x: (i * 97) % 1000, y: (i * 53) % 200, r: 0.6 + ((i * 7) % 10) / 10, o: 0.3 + ((i * 13) % 7) / 10 }));
export default function Banner() {
  const [t, setT] = useState("--:--:--");
  useEffect(() => { const f = () => setT(new Date().toLocaleTimeString("en-GB")); f(); const id = setInterval(f, 1000); return () => clearInterval(id); }, []);
  return (
    <div className="relative h-40 overflow-hidden sm:h-48">
      {profile.banner
        // eslint-disable-next-line @next/next/no-img-element
        ? <img src={profile.banner} alt="" className="h-full w-full object-cover" />
        : <svg viewBox="0 0 1000 300" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
            <defs>
              <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#05080f" /><stop offset="1" stopColor="#14202e" /></linearGradient>
              <radialGradient id="glow"><stop offset="0" stopColor="#fff" stopOpacity=".5" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
            </defs>
            <rect width="1000" height="300" fill="url(#sky)" />
            {stars.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#fff" opacity={s.o} />)}
            <circle cx="820" cy="95" r="60" fill="url(#glow)" /><circle cx="820" cy="95" r="22" fill="#f3f1e8" />
            <path d="M0 210 L120 150 L230 200 L360 130 L480 190 L600 140 L720 195 L860 150 L1000 205 V300 H0Z" fill="#26384a" opacity=".7" />
            <path d="M0 245 L140 195 L280 240 L420 185 L560 235 L700 190 L850 238 L1000 200 V300 H0Z" fill="#1b2a39" />
            <path d="M0 275 L160 245 L330 270 L520 240 L700 270 L880 248 L1000 268 V300 H0Z" fill="#0f1822" />
          </svg>}
      <span className="absolute bottom-2 right-3 font-mono text-[11px] tabular-nums text-white/70">{t}</span>
    </div>
  );
}
