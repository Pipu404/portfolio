import { GraduationCap } from "lucide-react";
import { Accent, Card, Pill, Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { profile } from "@/data/profile";
import { education } from "@/data/experience";

const competencies = ["Next.js", "React", "TypeScript", "Node.js", "Express.js", "Spring Boot", "PostgreSQL", "Prisma", "Socket.IO", "Docker"];

export function About() {
  return (
    <Section
      id="about"
      index="01"
      label="Background"
      title={
        <>
          Building end to end, <Accent>shipping with care.</Accent>
        </>
      }
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <Card className="h-full">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-lg bg-accent-soft text-accent">
                <GraduationCap size={20} />
              </span>
              <h3 className="font-display text-xl font-bold">Academic pathway</h3>
            </div>
            <ol className="mt-8 space-y-7 border-l border-border-strong pl-6">
              {education.map((e) => (
                <li key={e.title} className="relative">
                  <span className="absolute top-1.5 -left-[29px] size-2.5 rounded-full border-2 border-accent bg-surface" aria-hidden />
                  <p className="font-mono text-[11px] tracking-widest text-accent uppercase">{e.period}</p>
                  <p className="mt-1 font-semibold">{e.title}</p>
                  <p className="mt-0.5 text-sm text-muted">{e.org}</p>
                </li>
              ))}
            </ol>
          </Card>
        </Reveal>

        <Reveal delay={0.1}>
          <Card className="h-full">
            <h3 className="font-display text-2xl font-bold tracking-tight">Full-stack developer, future software engineer</h3>
            <div className="mt-5 space-y-4 leading-relaxed text-muted">
              {profile.about.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <p className="mt-8 font-mono text-[11px] tracking-widest text-subtle uppercase">Core competencies</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {competencies.map((c) => (
                <Pill key={c}>{c}</Pill>
              ))}
            </div>
          </Card>
        </Reveal>
      </div>
    </Section>
  );
}
