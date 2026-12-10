"use client";
import { useState } from "react";
import { notes, profile } from "@/data/site";
export default function Guestbook() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState(""); const [note, setNote] = useState("");
  const send = (e: React.FormEvent) => { e.preventDefault();
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent("Note for your portfolio")}&body=${encodeURIComponent(`${note}\n\n— ${name}`)}`; };
  return (
    <div>
      <p className="max-w-md text-xs leading-relaxed text-muted">A thought, a hello, or a recommendation. Notes appear here after I read them.</p>
      <div className="mt-5 rounded-xl border border-line bg-card p-4">
        <p className="text-xs font-semibold">Notes from visitors <span className="font-normal text-muted">({notes.length})</span></p>
        <ul className="mt-3 max-h-48 space-y-4 overflow-auto">
          {notes.map((n, i) => (
            <li key={i} className="flex gap-3 text-xs">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-line text-[10px]">{n.name[0]}</span>
              <div className="flex-1"><div className="flex justify-between"><b>{n.name}</b><span className="text-muted">{n.date}</span></div><p className="mt-1 text-muted">{n.note}</p></div>
            </li>
          ))}
          {!notes.length && <li className="text-xs text-muted">No notes yet. Be the first to leave one.</li>}
        </ul>
      </div>
      <button onClick={() => setOpen((o) => !o)} aria-expanded={open} className="mt-4 rounded-md border border-line px-3 py-1.5 text-xs hover:bg-line">Leave a note ▾</button>
      {open && (
        <form onSubmit={send} className="mt-3 space-y-2">
          <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" maxLength={40} className="w-full rounded-md border border-line bg-card px-3 py-2 text-xs outline-none focus:border-muted" />
          <textarea required value={note} onChange={(e) => setNote(e.target.value)} placeholder="Your note" maxLength={280} rows={3} className="w-full rounded-md border border-line bg-card px-3 py-2 text-xs outline-none focus:border-muted" />
          <p className="text-[10px] text-muted">Your name and note will be public if approved. Please leave out private details.</p>
          <button className="rounded-md bg-fg px-3 py-1.5 text-xs text-bg">Send for review</button>
        </form>
      )}
    </div>
  );
}
