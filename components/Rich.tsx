export default function Rich({ text }: { text: string }) {
  return <>{text.split(/(\*\*[^*]+\*\*)/g).map((p, i) =>
    p.startsWith("**") ? <strong key={i} className="font-semibold text-fg underline decoration-muted underline-offset-4">{p.slice(2, -2)}</strong> : p)}</>;
}
