"use client";
import { useEffect, useState } from "react";
import { profile } from "@/data/site";
type Day = { date: string; count: number; level: number };
const shades = ["var(--line)", "#1e4d6b", "#2f7fa8", "#5fb4dc", "#a6e1f7"];
export default function GithubActivity() {
  const [days, setDays] = useState<Day[] | null>(null);
  const [total, setTotal] = useState(0);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    fetch(`https://github-contributions-api.jogruber.de/v4/${profile.githubUser}?y=last`).then((r) => r.json())
      .then((d) => { setDays(d.contributions); setTotal(Object.values(d.total as Record<string, number>)[0] ?? 0); }).catch(() => setFailed(true));
  }, []);
  if (failed) return <p className="text-xs text-muted">Couldn’t load contributions. <a className="underline" href={`https://github.com/${profile.githubUser}`}>View on GitHub</a></p>;
  if (!days) return <p className="text-xs text-muted">Loading contributions…</p>;
  const weeks: Day[][] = [];
  days.forEach((d, i) => { if (i % 7 === 0) weeks.push([]); weeks[weeks.length - 1].push(d); });
  let last = -1;
  return (
    <div>
      <div className="overflow-x-auto pb-2">
        <div className="flex w-max gap-[3px]">
          {weeks.map((w, i) => {
            const m = new Date(w[0].date).getMonth(); const label = m !== last ? new Date(w[0].date).toLocaleString("en", { month: "short" }) : ""; last = m;
            return (
              <div key={i} className="flex flex-col gap-[3px]">
                <span className="h-3 w-[11px] overflow-visible whitespace-nowrap font-mono text-[9px] text-muted">{label}</span>
                {w.map((d) => <div key={d.date} title={`${d.count} on ${d.date}`} className="h-[11px] w-[11px] rounded-[2px]" style={{ background: shades[d.level] }} />)}
              </div>
            );
          })}
        </div>
      </div>
      <div className="mt-2 flex items-center justify-between text-[11px] text-muted">
        <span>{total} contributions in the last year</span>
        <span className="flex items-center gap-1">Less {shades.map((s, i) => <i key={i} className="h-2.5 w-2.5 rounded-[2px]" style={{ background: s }} />)} More</span>
      </div>
    </div>
  );
}
