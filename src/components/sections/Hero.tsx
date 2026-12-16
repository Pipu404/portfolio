import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { HeroPortrait } from "./HeroPortrait";
import { TypingBadge } from "./TypingBadge";
import { profile } from "@/data/profile";

const focusAreas = [
  { area: "Web & Frontend", text: "Responsive, accessible interfaces with Next.js, React and Tailwind." },
  { area: "Backend & APIs", text: "REST APIs and services with Node.js, Express and Spring Boot." },
  { area: "Real-time & Data", text: "Socket.IO, Redis and PostgreSQL for live, multiplayer features." },
  { area: "Hardware & IoT", text: "Embedded prototypes with Arduino, sensors and servo motors." },
];

export function Hero() {
  const [first, ...rest] = profile.name.split(" ");

  return (
    <section id="top">
      <div className="mx-auto max-w-6xl px-4 pt-28 pb-16 sm:px-6 sm:pt-36">
        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
          <Reveal>
            <TypingBadge phrases={["Full-stack developer", "Web & real-time apps", "Future software engineer"]} />
            <p className="mt-6 font-mono text-xs tracking-widest text-muted uppercase">
              BSc (Hons) IT undergraduate • University of Moratuwa
            </p>
            <h1 className="mt-4 font-display text-6xl leading-[0.95] font-bold tracking-[-0.05em] sm:text-8xl">
              {first}
              <br />
              <span className="text-gradient">{rest.join(" ")}.</span>
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted text-pretty">{profile.tagline}</p>

            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href="#projects">
                Explore projects <ArrowUpRight size={16} />
              </ButtonLink>
              <ButtonLink href={profile.cv} variant="solid" target="_blank" rel="noopener">
                Download CV <Download size={16} />
              </ButtonLink>
              <ButtonLink href="#contact" variant="outline">
                Get in touch
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <HeroPortrait />
          </Reveal>
        </div>

        <Reveal delay={0.25}>
          <ul className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {focusAreas.map((f, i) => (
              <li key={f.area}>
                <a
                  href="#skills"
                  className="group flex h-full flex-col rounded-xl border border-border bg-surface p-5 shadow-sm shadow-black/[0.03] transition hover:-translate-y-0.5 hover:border-accent/40"
                >
                  <span className="flex items-center justify-between font-mono text-[11px] tracking-widest text-accent uppercase">
                    {String(i + 1).padStart(2, "0")} / {f.area}
                    <ArrowRight size={15} className="text-subtle transition group-hover:translate-x-0.5 group-hover:text-accent" />
                  </span>
                  <span className="mt-3 text-sm leading-relaxed font-medium">{f.text}</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
