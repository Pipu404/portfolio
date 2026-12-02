import Image from "next/image";
import { ArrowUpRight, Bot, Crown, LayoutTemplate, Sprout } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { Accent, Pill, Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { projects, type Project } from "@/data/projects";

const covers: Record<string, { icon: React.ReactNode; tint: string }> = {
  "knights-realm": { icon: <Crown size={44} />, tint: "from-orange-500/25 via-amber-400/10" },
  corehead: { icon: <LayoutTemplate size={44} />, tint: "from-rose-500/20 via-orange-400/10" },
  "mushroom-biz": { icon: <Sprout size={44} />, tint: "from-lime-500/20 via-amber-400/10" },
  "robotic-pet-dog": { icon: <Bot size={44} />, tint: "from-sky-500/20 via-orange-400/10" },
};

function Cover({ project }: { project: Project }) {
  const cover = covers[project.slug];
  return (
    <div className={`relative flex aspect-[16/9] items-center justify-center overflow-hidden bg-gradient-to-br ${cover?.tint ?? "from-orange-500/20"} to-transparent`}>
      {project.image ? (
        <Image src={project.image} alt={`${project.title} screenshot`} fill className="object-cover" sizes="(min-width: 1024px) 360px, 100vw" />
      ) : (
        <span className="text-accent transition-transform duration-500 group-hover:scale-110">{cover?.icon}</span>
      )}
      <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-foreground/85 px-2.5 py-1 text-[11px] font-semibold text-background">
        <span className="size-1.5 rounded-full bg-accent" aria-hidden />
        {project.status}
      </span>
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Reveal delay={(index % 3) * 0.08} className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-sm shadow-black/[0.03] transition hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-900/10">
        <Cover project={project} />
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
                <FaGithub size={14} /> {l.label} <ArrowUpRight size={14} />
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
