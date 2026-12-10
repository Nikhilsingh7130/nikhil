import Nav from "@/components/Nav";
import Banner from "@/components/Banner";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import Rich from "@/components/Rich";
import Icon from "@/components/Icon";
import ProjectCard from "@/components/ProjectCard";
import TechStack from "@/components/TechStack";
import GithubActivity from "@/components/GithubActivity";
import Guestbook from "@/components/Guestbook";
import Footer from "@/components/Footer";
import { profile, socials, experience, projects } from "@/data/site";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="col pt-[49px]">
        <div id="home" className="scroll-mt-14"><Banner /><Hero /></div>
        <Section id="about" n="01" title="About">
          <ul className="list-disc space-y-3 pl-5 text-sm leading-relaxed text-muted marker:text-line">{profile.about.map((t, i) => <li key={i}><Rich text={t} /></li>)}</ul>
        </Section>
        <Section id="contact" n="02" title="Contact">
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {socials.map((s) => <li key={s.label}><a href={s.href} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-lg border border-line bg-card px-3 py-3 text-xs hover:bg-line"><Icon name={s.icon} size={15} />{s.label}<span className="ml-auto text-muted">↗</span></a></li>)}
            <li><a href={`mailto:${profile.email}`} className="flex items-center gap-2 rounded-lg border border-line bg-card px-3 py-3 text-xs hover:bg-line"><Icon name="mail" size={15} />Email<span className="ml-auto text-muted">↗</span></a></li>
          </ul>
        </Section>
        <Section id="experience" n="03" title="Experience">
          <div className="space-y-6">
            {experience.map((e) => (
              <div key={e.title} className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line bg-card font-serif text-lg">{e.org[0]}</span>
                <div className="text-xs">
                  <h3 className="text-sm font-semibold">{e.title}</h3>
                  <p className="mt-0.5 text-muted">{e.org}{e.period && ` · ${e.period}`}{e.location && ` · ${e.location}`}</p>
                  <ul className="mt-3 list-disc space-y-1 pl-4 text-muted">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
                </div>
              </div>
            ))}
          </div>
        </Section>
        <Section id="projects" n="04" title="Projects" right={<a href="/projects" className="text-xs text-muted hover:text-fg">View all ↗</a>}>
          <div className="grid gap-4 sm:grid-cols-2">{projects.map((p, i) => <ProjectCard key={p.title} p={p} i={i} />)}</div>
        </Section>
        <Section id="stack" n="05" title={<>Tech Stack <span className="font-sans text-[10px] text-muted">( hover to pause )</span></>}><TechStack /></Section>
        <Section id="github" n="06" title="GitHub Activity"><GithubActivity /></Section>
        <div className="band" aria-hidden />
        <section className="flex items-center justify-center gap-8 px-6 py-14">
          <div className="max-w-xs text-center">
            <span className="inline-block text-muted"><Icon name="quote" size={22} /></span>
            <p className="mt-2 font-serif text-2xl italic leading-snug">“{profile.quote}”</p>
          </div>
          {profile.quoteImage && (<figure className="text-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={profile.quoteImage} alt="" className="h-40 w-auto" />
            {profile.quoteCaption && <figcaption className="mt-1 text-[10px] text-muted">{profile.quoteCaption}</figcaption>}</figure>)}
        </section>
        <Section id="guestbook" n="07" title="Leave a little trace."><Guestbook /></Section>
        <Footer />
      </main>
    </>
  );
}
