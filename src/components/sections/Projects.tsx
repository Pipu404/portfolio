import Image from "next/image";
import { ArrowUpRight, Globe, PlayCircle } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { Accent, Pill, Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectCover } from "./ProjectCover";
import { projects, type Project } from "@/data/projects";

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Reveal delay={(index % 3) * 0.08} className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-sm shadow-black/[0.03] transition hover:-translate-y-1 hover:shadow-xl hover:shadow-accent/15">
        <ProjectCover project={project} />
        {project.gallery && (
          <div className="grid grid-cols-2 gap-2 px-6 pt-4">
            {project.gallery.map((g) => (
              <a
                key={g.src}
                href={g.src}
                target="_blank"
                rel="noreferrer"
                className="relative block aspect-[4/3] overflow-hidden rounded-lg border border-border"
              >
                <Image src={g.src} alt={g.alt} fill sizes="(min-width: 1024px) 180px, 45vw" className="object-cover transition-transform duration-300 hover:scale-105" />
              </a>
            ))}
          </div>
        )}
        <div className="flex flex-1 flex-col p-6">
          <p className="font-mono text-[10px] tracking-widest text-accent uppercase">{project.role}</p>
          <h3 className="mt-2 font-display text-xl leading-snug font-bold">{project.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted">{project.summary}</p>
          <ul className="mt-4 space-y-1.5">
            {project.highlights.slice(0, 3).map((h) => (
              <li key={h} className="flex gap-2 text-sm leading-relaxed text-muted">
                <span className="mt-2 size-1 shrink-0 rounded-full bg-accent" aria-hidden />
                {h}
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.tech.slice(0, 6).map((t) => (
              <Pill key={t}>{t}</Pill>
            ))}
            {project.tech.length > 6 && (
              <span className="self-center px-1 text-xs text-subtle">+{project.tech.length - 6} more</span>
            )}
          </div>
          <div className="mt-auto flex flex-wrap gap-4 border-t border-border pt-5 [&:not(:has(a))]:hidden">
            {project.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-accent hover:underline"
              >
                {l.href.includes("github.com") ? (
                  <FaGithub size={14} />
                ) : /video/i.test(l.label) ? (
                  <PlayCircle size={14} />
                ) : (
                  <Globe size={14} />
                )}{" "}
                {l.label}{" "}
                <ArrowUpRight size={14} />
              </a>
            ))}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function Projects() {
  return (
    <Section
      id="projects"
      index="03"
      label="Selected work"
      center
      title={
        <>
          Projects I&apos;ve <Accent>designed & built</Accent>
        </>
      }
      intro="From real-time multiplayer platforms to business tools and embedded hardware."
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <ProjectCard key={p.slug} project={p} index={i} />
        ))}
      </div>
    </Section>
  );
}
