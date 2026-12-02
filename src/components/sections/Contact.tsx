import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { Accent, Card, Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { profile } from "@/data/profile";
import { ContactForm } from "./ContactForm";

const channels = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: <Mail size={18} /> },
  { label: "GitHub", value: "github.com/Pipu404", href: profile.github, icon: <FaGithub size={18} /> },
  { label: "LinkedIn", value: "in/pipuni-piyasooriya", href: profile.linkedin, icon: <FaLinkedin size={18} /> },
];

export function Contact() {
  return (
    <Section
      id="contact"
      index="05"
      label="Contact"
      center
      title={
        <>
          Let&apos;s build something <Accent>great together</Accent>
        </>
      }
      intro="I'm looking for software engineering internship opportunities. Have a role, a project or a question? My inbox is open."
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <Card className="h-full">
            <h3 className="font-display text-xl font-bold">Reach me directly</h3>
            <ul className="mt-6 space-y-3">
              {channels.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="group flex items-center gap-4 rounded-xl border border-border bg-background/60 p-4 transition hover:border-accent/50"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">{c.icon}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-mono text-[10px] tracking-widest text-subtle uppercase">{c.label}</span>
                      <span className="block truncate font-medium">{c.value}</span>
                    </span>
                    <ArrowUpRight size={16} className="shrink-0 text-subtle transition group-hover:text-accent" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-6 flex items-center gap-2 text-sm text-muted">
              <MapPin size={15} className="text-accent" /> {profile.location}
            </p>
            <p className="mt-2 text-sm text-subtle">References available on request.</p>
          </Card>
        </Reveal>
        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  );
}
