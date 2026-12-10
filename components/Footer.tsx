import { profile } from "@/data/site";
export default function Footer() {
  return (
    <footer>
      <div className="band" aria-hidden />
      <div className="relative h-56 overflow-hidden text-center text-[11px] text-muted">
        <p className="pt-8">© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        <p className="mt-1">Made with love ♥</p>
        <span className="float absolute right-10 top-8 text-2xl" aria-hidden>🧑‍🚀</span>
        <div aria-hidden className="absolute left-1/2 top-28 aspect-square w-[130%] -translate-x-1/2 rounded-full"
          style={{ backgroundImage: "radial-gradient(#9bd0ff 1px, transparent 1.5px), radial-gradient(circle at 50% 15%, #1f5fa8, #08121f 70%)", backgroundSize: "6px 6px, 100% 100%" }} />
      </div>
    </footer>
  );
}
