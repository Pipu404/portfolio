import { Boxes, Cpu, Database, Layout, Lightbulb, Server, Terminal } from "lucide-react";
import { Accent, Card, Pill, Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { skillGroups } from "@/data/skills";

const icons: Record<string, React.ReactNode> = {
  Languages: <Terminal size={20} />,
  Frontend: <Layout size={20} />,
  Backend: <Server size={20} />,
  Databases: <Database size={20} />,
  "Tools & DevOps": <Boxes size={20} />,
  "Embedded & IoT": <Cpu size={20} />,
  Concepts: <Lightbulb size={20} />,
};

export function Skills() {
  return (
    <Section
      id="skills"
      index="02"
      label="Tech stack & tooling"
      center
      title={
        <>
          Technical stack & <Accent>core tooling</Accent>
        </>
      }
      intro="Languages, frameworks, databases and tools I use to design, build and ship software."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {skillGroups.map((group, i) => (
          <Reveal key={group.name} delay={(i % 2) * 0.08}>
            <Card className="h-full">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-lg bg-accent-soft text-accent">
                    {icons[group.name]}
                  </span>
                  <h3 className="font-display text-xl font-bold">{group.name}</h3>
                </div>
                <span className="rounded-full border border-accent/30 px-2.5 py-0.5 font-mono text-[10px] tracking-widest text-accent uppercase">
                  {group.skills.length} tools
                </span>
              </div>
              <div className="mt-6 flex flex-wrap gap-2 border-t border-border pt-5">
                {group.skills.map((s) => (
                  <Pill key={s}>{s}</Pill>
                ))}
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
