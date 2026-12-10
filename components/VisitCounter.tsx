"use client";
import { useEffect, useState } from "react";

export default function VisitCounter() {
  const [count, setCount] = useState<number | null>(null);
  useEffect(() => {
    let seen = false;
    try { seen = !!localStorage.getItem("visited"); } catch {}
    fetch("/api/visits", { method: seen ? "GET" : "POST" })
      .then((r) => r.json())
      .then((d) => {
        setCount(d.count);
        try { localStorage.setItem("visited", "1"); } catch {}
      })
      .catch(() => {});
  }, []);
  if (count === null) return null;
  return (
    <span className="absolute right-6 top-2 flex items-center gap-1.5 rounded-md border border-line px-2 py-1 font-mono text-[10px] text-muted">
      <span aria-hidden>◉</span>Visits {count}
    </span>
  );
}
