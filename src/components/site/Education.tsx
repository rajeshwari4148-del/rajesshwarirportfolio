import { GraduationCap } from "lucide-react";

import { education } from "@/content/portfolio";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Education() {
  return (
    <Section
      id="education"
      eyebrow="Education"
      title={
        <>
          Where I'm <span className="text-gradient">studying</span>
        </>
      }
    >
      <ol className="relative space-y-8 pl-10 sm:pl-14">
        <span
          aria-hidden="true"
          className="absolute left-3 top-2 bottom-0 w-px bg-linear-to-b from-neon via-primary to-transparent sm:left-5"
        />
        {education.map((item) => (
          <li key={item.degree} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-10 top-7 grid size-7 place-items-center rounded-full border border-neon bg-background shadow-glow-neon sm:-left-[3.25rem]"
            >
              <span className="size-2.5 animate-pulse-glow rounded-full bg-neon" />
            </span>
            <Reveal>
              <article className="glass card-hover rounded-3xl p-7 sm:p-9">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="grid size-12 place-items-center rounded-2xl bg-neon-gradient text-primary-foreground shadow-glow">
                    <GraduationCap className="size-6" aria-hidden="true" />
                  </span>
                  <span className="rounded-full border border-neon/50 bg-neon/10 px-3 py-1 font-mono text-[0.7rem] uppercase tracking-wider text-neon">
                    {item.note}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-2xl leading-snug text-foreground sm:text-3xl">
                  {item.degree}
                </h3>
                <dl className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div>
                    <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                      Institution
                    </dt>
                    <dd className="mt-1 text-base text-foreground">{item.institution}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                      Current status
                    </dt>
                    <dd className="mt-1 text-base text-foreground">{item.status}</dd>
                  </div>
                </dl>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
