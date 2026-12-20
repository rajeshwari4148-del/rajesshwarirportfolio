import { GraduationCap } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { about, profile } from "@/content/portfolio";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setShown(0);
    let frame = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / 900);
          setShown(Math.round(value * t));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <span ref={ref} className="font-display text-5xl text-gradient">
      {shown}
      <span className="text-2xl">{suffix}</span>
    </span>
  );
}

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About me"
      title={
        <>
          A curious learner, <span className="text-gradient">just getting started</span>
        </>
      }
    >
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
        <Reveal className="space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <div className="pt-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.28em] text-neon">Interests</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {about.interests.map((interest) => (
                <li
                  key={interest}
                  className="rounded-full border border-border bg-secondary/60 px-4 py-1.5 text-sm text-foreground transition-colors hover:border-neon"
                >
                  {interest}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="glass card-hover rounded-3xl p-7">
            <div className="flex items-center gap-4">
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-neon-gradient text-primary-foreground shadow-glow">
                <GraduationCap className="size-7" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-2xl text-foreground">{profile.name}</h3>
                <p className="text-sm text-muted-foreground">Student profile</p>
              </div>
            </div>
            <dl className="mt-6 divide-y divide-border">
              {about.card.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-3 py-3 text-sm"
                >
                  <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    {row.label}
                  </dt>
                  <dd className="text-foreground">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>

      <ul className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {about.stats.map((stat, i) => (
          <li key={stat.label}>
            <Reveal delay={i * 0.08} className="glass h-full rounded-3xl p-6">
              <CountUp value={stat.value} suffix={stat.suffix} />
              <p className="mt-2 text-sm leading-snug text-muted-foreground">{stat.label}</p>
            </Reveal>
          </li>
        ))}
      </ul>

      <div className="mt-16">
        <Reveal>
          <h3 className="font-display text-3xl text-foreground">My learning journey</h3>
        </Reveal>
        <ol className="relative mt-8 grid gap-6 md:grid-cols-4">
          <span
            aria-hidden="true"
            className="absolute left-[0.6875rem] top-2 bottom-2 w-px bg-linear-to-b from-neon via-primary to-transparent md:left-2 md:right-2 md:top-[0.6875rem] md:bottom-auto md:h-px md:w-auto md:bg-linear-to-r"
          />
          {about.journey.map((step, i) => (
            <li key={step.title} className="relative pl-10 md:pl-0 md:pt-10">
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 grid size-6 place-items-center rounded-full border border-neon bg-background shadow-glow-neon"
              >
                <span className="size-2 animate-pulse-glow rounded-full bg-neon" />
              </span>
              <Reveal delay={i * 0.1}>
                <p className="font-mono text-xs text-neon">0{i + 1}</p>
                <h4 className="mt-1 text-lg font-semibold text-foreground">{step.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
