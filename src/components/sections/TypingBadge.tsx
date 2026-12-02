"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

// Types each phrase out, pauses, deletes it, then moves to the next.
export function TypingBadge({ phrases }: { phrases: string[] }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduce) return;
    const phrase = phrases[index];
    const done = !deleting && text === phrase;
    const cleared = deleting && text === "";
    const delay = done ? 1600 : deleting ? 35 : 70;

    const timer = setTimeout(() => {
      if (done) setDeleting(true);
      else if (cleared) {
        setDeleting(false);
        setIndex((i) => (i + 1) % phrases.length);
      } else setText(phrase.slice(0, text.length + (deleting ? -1 : 1)));
    }, delay);
    return () => clearTimeout(timer);
  }, [text, deleting, index, phrases, reduce]);

  return (
    <p className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface px-3.5 py-1.5 font-mono text-[11px] tracking-widest uppercase shadow-sm">
      <span className="size-2 rounded-full bg-accent" aria-hidden />
      <span aria-hidden>{reduce ? phrases[0] : text}</span>
      {!reduce && <span className="animate-caret -ml-1.5 text-accent" aria-hidden>|</span>}
      <span className="sr-only">{phrases.join(", ")}</span>
    </p>
  );
}
