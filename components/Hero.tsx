"use client";
import VisitCounter from "./VisitCounter";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { profile } from "@/data/site";
import Icon from "./Icon";

function Typed({ words }: { words: string[] }) {
  const [w, setW] = useState(0); const [n, setN] = useState(0); const [del, setDel] = useState(false);
  useEffect(() => {
    const full = words[w]; let ms = del ? 40 : 90;
    if (!del && n === full.length) ms = 1600; if (del && n === 0) ms = 300;
    const id = setTimeout(() => {
      if (!del && n === full.length) setDel(true);
      else if (del && n === 0) { setDel(false); setW((w + 1) % words.length); }
      else setN(n + (del ? -1 : 1));
    }, ms);
    return () => clearTimeout(id);
  }, [n, del, w, words]);
  return <span>{words[w].slice(0, n)}<span className="caret ml-0.5 text-muted">|</span></span>;
}

export default function Hero() {
  const [scatter, setScatter] = useState(false);
  return (
    <div className="relative px-6 pb-8">
  <VisitCounter />
      <div className="-mt-8 flex gap-5">
        <div className="relative shrink-0">
          <span className="absolute -top-9 left-0 whitespace-nowrap rounded-lg border border-line bg-card px-2.5 py-1 text-[10px] text-fg">
            {profile.avatarCaption}
            <span className="absolute -bottom-1 left-4 h-2 w-2 rotate-45 border-b border-r border-line bg-card" />
          </span>
          <motion.div drag dragSnapToOrigin dragElastic={0.6} whileTap={{ scale: 0.96 }}
            className="h-24 w-24 cursor-grab overflow-hidden rounded-xl border-2 border-line bg-card active:cursor-grabbing">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={profile.avatar} alt={`${profile.name} avatar`} draggable={false} className="h-full w-full object-cover" />
          </motion.div>
        </div>
        <div className="min-w-0 flex-1 pt-10">
          <h1 aria-label={profile.name} className="font-serif text-4xl leading-none sm:text-5xl">
            <button onClick={() => setScatter((s) => !s)} aria-label="Scatter and reassemble the name" className="text-left">
              {profile.name.split("").map((c, i) => (
                <motion.span key={i} className="inline-block whitespace-pre"
                  animate={scatter ? { x: (i % 2 ? 1 : -1) * (14 + i * 5), y: (i % 3 - 1) * 30, rotate: (i % 2 ? 1 : -1) * 20 } : { x: 0, y: 0, rotate: 0 }}
                  whileHover={{ y: -5 }} transition={{ type: "spring", stiffness: 300, damping: 15 }}>{c}</motion.span>
              ))}
            </button>
          </h1>
          <p className="mt-2 h-5 text-sm font-semibold"><Typed words={profile.roles} /></p>
          <p className="mt-1 text-xs text-muted">{profile.tagline}</p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs">
            {profile.callUrl && <a href={profile.callUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 rounded-md border border-line px-3 py-1.5 hover:bg-line"><Icon name="cal" />Book an intro call</a>}
            <a href={`mailto:${profile.email}`} className="flex items-center gap-1.5 rounded-md border border-line px-3 py-1.5 hover:bg-line"><Icon name="mail" />Send an email</a>
          </div>
        </div>
      </div>
    </div>
  );
}
