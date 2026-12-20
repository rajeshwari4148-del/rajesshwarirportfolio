import { services } from "@/content/portfolio";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Services() {
  return (
    <Section
      id="services"
      eyebrow="Services & capabilities"
      title={
        <>
          What I can help with <span className="text-gradient">as I grow</span>
        </>
      }
      description="These are developing capabilities and areas of interest — things I'm learning to do well, not a professional agency offering."
    >
      <ul className="grid gap-5 md:grid-cols-2">
        {services.map((service, i) => (
          <li key={service.title}>
            <Reveal delay={i * 0.08} className="h-full">
              <article className="glass card-hover group relative h-full overflow-hidden rounded-3xl p-7">
                <div
                  aria-hidden="true"
                  className="absolute -right-16 -top-16 size-44 rounded-full bg-primary/25 blur-3xl transition-opacity duration-500 group-hover:opacity-100 sm:opacity-40"
                />
                <div className="relative flex items-start gap-4">
                  <span className="grid size-14 shrink-0 place-items-center rounded-2xl border border-neon/40 bg-neon/10 text-neon shadow-glow-neon">
                    <service.icon className="size-6" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-xs text-muted-foreground">0{i + 1}</p>
                    <h3 className="font-display text-2xl leading-snug text-foreground">
                      {service.title}
                    </h3>
                  </div>
                </div>
                <ul className="relative mt-6 space-y-3">
                  {service.points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-3 text-sm leading-relaxed text-muted-foreground sm:text-base"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-neon"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
