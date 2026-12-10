import type { Project } from "@/data/site";
import Icon from "./Icon";
export default function ProjectCard({ p, i }: { p: Project; i: number }) {
  return (
    <article className="flex flex-col rounded-xl border border-line bg-card p-3">
      <div className="mb-2 flex justify-between font-mono text-[10px] uppercase text-muted"><span>Selected work</span><span>#{i + 1}</span></div>
      <div className="aspect-[16/10] overflow-hidden rounded-lg border border-line">
        {p.images?.[0]
          // eslint-disable-next-line @next/next/no-img-element
          ? <img src={p.images[0]} alt={`${p.title} preview`} className="h-full w-full object-cover" />
          : <div className="flex h-full items-center justify-center bg-gradient-to-br from-[#1b2a39] via-[#14202e] to-[#0b1118] px-4 text-center font-serif text-2xl text-white/80">{p.title}</div>}
      </div>
      <div className="mt-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold">{p.live ? <a href={p.live} target="_blank" rel="noreferrer" className="hover:underline">{p.title} <span className="text-muted">↗</span></a> : p.title}</h3>
        <span className="flex items-center gap-1.5 text-[11px] text-muted"><span className={`h-1.5 w-1.5 rounded-full ${p.status === "Live" ? "bg-emerald-400" : "bg-amber-400"}`} />{p.status}</span>
      </div>
      <p className="mt-1 text-xs">{p.tagline}</p>
      <p className="mt-2 text-xs leading-relaxed text-muted">{p.description}</p>
      <p className="mt-4 font-mono text-[10px] uppercase text-muted">Built with</p>
      <ul className="mt-2 flex flex-wrap gap-1.5">{p.stack.map((s) => <li key={s} className="rounded-md border border-line px-2 py-1 text-[10px] text-muted">{s}</li>)}</ul>
      <ul className="mt-4 flex flex-wrap gap-1.5">{p.tags.map((t) => <li key={t} className="rounded-full border border-line px-2.5 py-1 text-[11px]">{t}</li>)}</ul>
      <div className="mt-auto flex gap-3 pt-5 text-muted">
        {p.live && <a href={p.live} target="_blank" rel="noreferrer" aria-label={`${p.title} live site`} className="hover:text-fg"><Icon name="globe" size={16} /></a>}
        {p.github && <a href={p.github} target="_blank" rel="noreferrer" aria-label={`${p.title} source code`} className="hover:text-fg"><Icon name="github" size={16} /></a>}
      </div>
    </article>
  );
}
