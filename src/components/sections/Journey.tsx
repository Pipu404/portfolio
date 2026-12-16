import { Award, BadgeCheck, Medal, Trophy, Users } from "lucide-react";
import { Accent, Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { leadership } from "@/data/experience";
import { achievements, certifications, type Achievement } from "@/data/achievements";

const achievementIcons: Record<Achievement["kind"], React.ReactNode> = {
  award: <Trophy size={18} />,
  competition: <Award size={18} />,
  sport: <Medal size={18} />,
};

export function Journey() {
  return (
    <Section
      id="journey"
      index="04"
      label="Leadership & recognition"
      center
      title={
        <>
          Leading teams, <Accent>earning trust</Accent>
        </>
      }
      intro="Roles I've taken on beyond the classroom, and the recognition that followed."
    >
      <ol className="relative mx-auto max-w-4xl before:absolute before:top-0 before:bottom-0 before:left-4 before:w-0.5 before:bg-accent/40 md:before:left-1/2 md:before:-translate-x-1/2">
        {leadership.map((item, i) => {
          const right = i % 2 === 1;
          return (
            <li key={item.title + item.org} className="relative pb-10 pl-12 last:pb-0 md:grid md:grid-cols-2 md:gap-14 md:pl-0">
              <span
                className="absolute top-6 left-4 flex size-4 -translate-x-1/2 items-center justify-center rounded-full border-2 border-accent bg-background md:left-1/2"
                aria-hidden
              >
                <span className="size-1.5 rounded-full bg-accent" />
              </span>
              <Reveal className={right ? "md:col-start-2" : "md:col-start-1"}>
                <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm shadow-black/[0.03]">
                  <div className="flex items-center gap-3">
                    <span className="flex size-9 items-center justify-center rounded-lg bg-accent-soft text-accent">
                      <Users size={17} />
                    </span>
                    <div>
                      {item.period && (
                        <p className="font-mono text-[10px] tracking-widest text-subtle uppercase">● {item.period}</p>
                      )}
                      <p className="text-sm font-medium text-accent">{item.org}</p>
                    </div>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold">{item.title}</h3>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>

      <Reveal className="mt-20">
        <h3 id="achievements" className="text-center font-mono text-xs tracking-widest text-accent uppercase">
          [ Achievements ]
        </h3>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((a) => (
            <li key={a.title} className="flex gap-4 rounded-2xl border border-border bg-surface p-5 shadow-sm shadow-black/[0.03]">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">
                {achievementIcons[a.kind]}
              </span>
              <div>
                <p className="leading-snug font-semibold">{a.title}</p>
                <p className="mt-1 text-sm text-muted">{a.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal className="mt-16">
        <h3 id="certifications" className="text-center font-mono text-xs tracking-widest text-accent uppercase">
          [ Certifications &amp; courses ]
        </h3>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((c) => (
            <li key={c.title} className="flex gap-4 rounded-2xl border border-border bg-surface p-5 shadow-sm shadow-black/[0.03]">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">
                <BadgeCheck size={18} />
              </span>
              <div>
                <p className="leading-snug font-semibold">{c.title}</p>
                <p className="mt-1 text-sm text-muted">{c.issuer}</p>
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
