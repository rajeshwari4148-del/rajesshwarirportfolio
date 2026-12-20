import { Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

/** Types each phrase, holds it, deletes it and moves to the next. Visitors can pause it. */
export function Typewriter({ phrases }: { phrases: string[] }) {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState((phrases[0] ?? "").length);
  const [deleting, setDeleting] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    // Start only for visitors who have not asked for reduced motion.
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(true);
  }, []);

  const phrase = phrases[index] ?? "";

  useEffect(() => {
    if (!playing) return;
    const atEnd = !deleting && length === phrase.length;
    const atStart = deleting && length === 0;
    const delay = atEnd ? 1600 : atStart ? 350 : deleting ? 38 : 75;
    const timer = window.setTimeout(() => {
      if (atEnd) setDeleting(true);
      else if (atStart) {
        setDeleting(false);
        setIndex((i) => (i + 1) % phrases.length);
      } else setLength((l) => l + (deleting ? -1 : 1));
    }, delay);
    return () => window.clearTimeout(timer);
  }, [playing, deleting, length, phrase, phrases.length]);

  return (
    <div className="flex items-center gap-3">
      <p className="font-mono text-base text-neon sm:text-lg">
        <span aria-hidden="true">
          <span className="text-muted-foreground">&gt; </span>
          {phrase.slice(0, length)}
          <span className="ml-0.5 inline-block h-5 w-0.5 translate-y-1 animate-blink bg-neon" />
        </span>
        <span className="sr-only">{phrases.join(", ")}</span>
      </p>
      <button
        type="button"
        onClick={() => setPlaying((v) => !v)}
        aria-label={playing ? "Pause typing animation" : "Play typing animation"}
        className="grid size-7 shrink-0 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-neon hover:text-neon focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
      >
        {playing ? <Pause className="size-3" /> : <Play className="size-3" />}
      </button>
    </div>
  );
}
