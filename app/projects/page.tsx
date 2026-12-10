import Nav from "@/components/Nav";
import ProjectCard from "@/components/ProjectCard";
import Footer from "@/components/Footer";
import { projects } from "@/data/site";
export const metadata = { title: "Projects — Nikhil Singh" };
export default function Projects() {
  return (
    <>
      <Nav />
      <main className="col pt-[49px]">
        <div className="px-6 py-10">
          <a href="/#projects" className="text-xs text-muted hover:text-fg">← Back home</a>
          <h1 className="mb-6 mt-4 font-serif text-4xl">All projects</h1>
          <div className="grid gap-4 sm:grid-cols-2">{projects.map((p, i) => <ProjectCard key={p.title} p={p} i={i} />)}</div>
        </div>
        <Footer />
      </main>
    </>
  );
}
