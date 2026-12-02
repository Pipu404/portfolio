import Image from "next/image";
import { profile } from "@/data/profile";

// Background-free headshot framed by thin concentric rings with slowly orbiting dots.
export function HeroPortrait() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-md">
      <div className="absolute inset-[6%] rounded-full bg-[radial-gradient(circle,var(--accent-soft),transparent_70%)]" aria-hidden />
      <div className="absolute inset-0 rounded-full border border-accent/25" aria-hidden />
      <div className="absolute inset-[9%] rounded-full border border-accent/20" aria-hidden />

      <div className="animate-orbit absolute inset-0" aria-hidden>
        <span className="absolute top-[14%] right-[6%] size-3 rounded-full bg-accent shadow-lg shadow-orange-600/40" />
        <span className="absolute bottom-[8%] left-[44%] size-2.5 rounded-full bg-accent" />
      </div>
      <div className="animate-orbit-reverse absolute inset-[9%]" aria-hidden>
        <span className="absolute top-[30%] -left-1 size-2.5 rounded-full bg-foreground" />
        <span className="absolute top-[4%] left-[30%] size-1.5 rounded-full bg-accent" />
        <span className="absolute right-[2%] bottom-[24%] size-1.5 rounded-full bg-foreground/60" />
      </div>

      <div className="absolute inset-[12%] overflow-hidden rounded-full">
        <Image
          src="/images/pipuni-headshot.webp"
          alt={`Portrait of ${profile.name}`}
          width={512}
          height={512}
          priority
          sizes="(min-width: 1024px) 340px, 70vw"
          className="size-full scale-110 object-cover object-top [mask-image:linear-gradient(to_bottom,black_75%,transparent)]"
        />
      </div>
    </div>
  );
}
