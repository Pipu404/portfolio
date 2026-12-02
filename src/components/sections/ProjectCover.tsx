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
      <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#141b2d]/85 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
        <span className="size-1.5 rounded-full bg-[#9db4e8]" aria-hidden />
        {project.status}
      </span>
    </div>
  );
}
