import Image from "next/image";
import { Code2 } from "lucide-react";
import type { Project } from "@/data/projects";

// Real screenshot of the project with a status badge; a plain navy panel if no image exists yet.
export function ProjectCover({ project }: { project: Project }) {
  return (
    <div className="relative aspect-[16/9] overflow-hidden border-b border-border bg-gradient-to-br from-[#141b2d] to-[#22356b]">
      {project.image ? (
        <Image
          src={project.image}
          alt={`Screenshot of ${project.title}`}
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
        />
      ) : (
        <div className="flex h-full items-center justify-center text-[#9db4e8]">
          <Code2 size={44} />
        </div>
      )}
      <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#141b2d]/80 px-2 py-0.5 font-mono text-[9px] leading-4 font-medium tracking-wider text-white/90 uppercase shadow-sm backdrop-blur">
        <span className="size-1 rounded-full bg-[#9db4e8]" aria-hidden />
        {project.status}
      </span>
    </div>
  );
}
