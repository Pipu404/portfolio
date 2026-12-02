import { Reveal } from "./Reveal";

type SectionProps = {
  id: string;
  index: string;
  label: string;
  title: React.ReactNode;
  intro?: string;
  center?: boolean;
  children: React.ReactNode;
};

export function Section({ id, index, label, title, intro, center, children }: SectionProps) {
  return (
    <section id={id}>
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <Reveal className={center ? "text-center" : undefined}>
          <p className="font-mono text-xs tracking-widest text-accent uppercase">
            [ {index} · {label} ]
          </p>
          <h2 className="mt-4 font-display text-4xl leading-tight font-bold tracking-tight text-balance sm:text-5xl">
            {title}
          </h2>
          {intro && (
            <p className={`mt-4 max-w-2xl text-lg leading-relaxed text-muted text-pretty ${center ? "mx-auto" : ""}`}>{intro}</p>
          )}
        </Reveal>
        <div className="mt-14">{children}</div>
      </div>
    </section>
  );
}

export function Accent({ children }: { children: React.ReactNode }) {
  return <span className="text-gradient italic">{children}</span>;
}

export function Card({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={`rounded-2xl border border-border bg-surface p-6 shadow-sm shadow-black/[0.03] sm:p-8 ${className}`}>
      {children}
    </div>
  );
}

export function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background/70 px-2.5 py-1 text-xs font-medium text-foreground/80">
      <span className="size-1.5 rounded-full bg-accent" aria-hidden />
      {children}
    </span>
  );
}
