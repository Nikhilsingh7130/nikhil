"use client";
import { useEffect, useRef, useState } from "react";
import { profile, socials } from "@/data/site";
import Icon from "./Icon";

const main = [["Home", "/#home"], ["Experience", "/#experience"], ["Projects", "/#projects"]];
const more = [["About", "/#about"], ["Contact", "/#contact"], ["Tech Stack", "/#stack"], ["GitHub Activity", "/#github"], ["Guestbook", "/#guestbook"]];
const palette = [...main, ...more, ["Email", `mailto:${profile.email}`], ...socials.map((s) => [s.label, s.href])];

export default function Nav() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [cmd, setCmd] = useState(false);
  const [q, setQ] = useState("");
  const [light, setLight] = useState(false);
  const menu = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setLight(document.documentElement.dataset.theme === "light");
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-40% 0px -55% 0px" });
    ["home", "experience", "projects"].forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    const key = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setCmd((c) => !c); }
      if (e.key === "Escape") { setCmd(false); setOpen(false); }
    };
    const click = (e: MouseEvent) => { if (menu.current && !menu.current.contains(e.target as Node)) setOpen(false); };
    window.addEventListener("keydown", key); window.addEventListener("click", click);
    return () => { io.disconnect(); window.removeEventListener("keydown", key); window.removeEventListener("click", click); };
  }, []);

  const toggle = () => {
    const next = light ? "dark" : "light";
    document.documentElement.dataset.theme = next; setLight(!light);
    try { localStorage.setItem("theme", next); } catch {}
  };
  const results = palette.filter(([l]) => l.toLowerCase().includes(q.toLowerCase()));
  const go = (href: string) => { setCmd(false); setQ(""); if (href.startsWith("http") || href.startsWith("mailto")) window.open(href, "_blank"); else window.location.href = href; };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/80 backdrop-blur">
        <nav className="mx-auto flex max-w-3xl items-center justify-between px-6 py-3 text-xs">
          <div className="flex items-center gap-2">
            <a href="/#home" className="font-serif text-xl">{profile.brand}</a>
            <button onClick={toggle} aria-label="Toggle theme" className="text-muted hover:text-fg"><Icon name={light ? "moon" : "sun"} size={15} /></button>
          </div>
          <div className="flex items-center gap-5">
            {main.map(([l, h]) => (
              <a key={l} href={h} className={`relative transition ${active === h.slice(2) ? "text-fg" : "text-muted hover:text-fg"}`}>
                {l}{active === h.slice(2) && <span className="absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-fg" />}
              </a>
            ))}
            <div className="relative" ref={menu}>
              <button onClick={() => setOpen((o) => !o)} aria-expanded={open} className="flex items-center gap-1 text-muted hover:text-fg">More <Icon name="chev" size={12} /></button>
              {open && <ul className="absolute right-0 mt-3 w-40 rounded-lg border border-line bg-card p-1 shadow-xl">
                {more.map(([l, h]) => <li key={l}><a href={h} onClick={() => setOpen(false)} className="block rounded-md px-3 py-1.5 text-muted hover:bg-line hover:text-fg">{l}</a></li>)}
              </ul>}
            </div>
            <button onClick={() => setCmd(true)} className="flex items-center gap-2 rounded-md border border-line px-2.5 py-1.5 text-muted hover:text-fg">
              <Icon name="search" size={12} /><span className="hidden font-mono text-[10px] sm:inline">Ctrl K</span>
            </button>
          </div>
        </nav>
      </header>
      {cmd && (
        <div className="fixed inset-0 z-[60] flex items-start justify-center bg-black/60 px-4 pt-[18vh]" onClick={() => setCmd(false)}>
          <div className="w-full max-w-md overflow-hidden rounded-xl border border-line bg-card shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === "Enter" && results[0] && go(results[0][1])}
              placeholder="Search pages and links…" className="w-full border-b border-line bg-transparent px-4 py-3 text-sm outline-none" />
            <ul className="max-h-64 overflow-auto p-1">
              {results.map(([l, h]) => <li key={l}><button onClick={() => go(h)} className="w-full rounded-md px-3 py-2 text-left text-sm text-muted hover:bg-line hover:text-fg">{l}</button></li>)}
              {!results.length && <li className="px-3 py-2 text-sm text-muted">No results</li>}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
