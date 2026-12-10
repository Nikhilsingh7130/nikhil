export default function Section({ id, n, title, right, children }: { id?: string; n: string; title: React.ReactNode; right?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-14">
      <div className="band" aria-hidden />
      <div className="px-6 py-10">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-[10px] text-muted">{n}</span>
            <h2 className="font-serif text-3xl">{title}</h2>
          </div>
          {right}
        </div>
        {children}
      </div>
    </section>
  );
}
