import { ExternalLink, Github, Rocket, Telescope } from "lucide-react";

import {
  currentlyExploring,
  futureProjectSlots,
  projects,
  type Project,
} from "@/content/portfolio";
import { Reveal } from "./Reveal";
import { Section } from "./Section";
import { Sparkle } from "./Sparkle";

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="glass card-hover flex h-full flex-col overflow-hidden rounded-3xl">
      {project.screenshotUrl ? (
        <img
          src={project.screenshotUrl}
          alt={`Screenshot of ${project.title}`}
          loading="lazy"
          className="aspect-video w-full object-cover"
        />
      ) : (
        <div aria-hidden="true" className="aspect-video w-full bg-aurora" />
      )}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-2xl text-foreground">{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-border px-3 py-1 font-mono text-xs text-neon"
            >
              {tech}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap gap-4 pt-6 text-sm">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-foreground hover:text-neon"
            >
              <Github className="size-4" aria-hidden="true" /> Code
            </a>
          ) : null}
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-foreground hover:text-neon"
            >
              <ExternalLink className="size-4" aria-hidden="true" /> Live demo
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const hasProjects = projects.length > 0;
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title={
        hasProjects ? (
          <>
            Things I've <span className="text-gradient">built</span>
          </>
        ) : (
          <>
            Projects <span className="text-gradient">coming soon</span>
          </>
        )
      }
      description="I'm learning, experimenting and preparing to build innovative solutions. This space will fill up as my first real projects take shape."
    >
      {hasProjects ? (
        <ul className="mb-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <li key={project.title}>
              <Reveal className="h-full">
                <ProjectCard project={project} />
              </Reveal>
            </li>
          ))}
        </ul>
      ) : null}

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <Reveal>
          <div className="glass relative h-full overflow-hidden rounded-3xl p-8 sm:p-10">
            <div aria-hidden="true" className="absolute inset-0 bg-aurora opacity-70" />
            <div
              aria-hidden="true"
              className="absolute -right-10 -top-10 size-56 animate-spin-slow rounded-full border border-dashed border-neon/40"
            />
            <div
              aria-hidden="true"
              className="absolute -right-2 -top-2 size-40 animate-spin-slow rounded-full border border-primary-glow/40 [animation-direction:reverse]"
            />
            <Sparkle className="absolute right-12 top-12 size-10 animate-pulse-glow text-neon" />
            <div className="relative">
              <span className="grid size-14 place-items-center rounded-2xl bg-neon-gradient text-primary-foreground shadow-glow">
                <Rocket className="size-7 animate-float" aria-hidden="true" />
              </span>
              <h3 className="mt-6 font-display text-3xl text-foreground sm:text-4xl">
                The launchpad is ready
              </h3>
              <p className="mt-3 max-w-md text-base leading-relaxed text-muted-foreground">
                I haven't completed a notable project yet — and I'd rather show that honestly. Right
                now I'm building the foundations so that the first projects here are ones I'm proud
                of.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="glass card-hover h-full rounded-3xl p-8">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-full bg-primary/20 text-neon">
                <Telescope className="size-5" aria-hidden="true" />
              </span>
              <h3 className="font-display text-2xl text-foreground">Currently exploring</h3>
            </div>
            <ul className="mt-6 space-y-3">
              {currentlyExploring.map((item) => (
                <li key={item} className="flex items-center gap-3 text-base text-muted-foreground">
                  <span
                    aria-hidden="true"
                    className="size-2 shrink-0 animate-pulse-glow rounded-full bg-neon shadow-glow-neon"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>

      <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {futureProjectSlots.map((slot, i) => (
          <li key={slot.area}>
            <Reveal delay={i * 0.07} className="h-full">
              <div className="card-hover group h-full rounded-3xl border border-dashed border-border bg-card/30 p-6">
                <span className="grid size-11 place-items-center rounded-xl bg-secondary text-primary-glow transition-colors group-hover:text-neon">
                  <slot.icon className="size-5" aria-hidden="true" />
                </span>
                <p className="mt-4 font-mono text-[0.7rem] uppercase tracking-wider text-neon">
                  Reserved
                </p>
                <h3 className="mt-1 text-lg font-semibold text-foreground">{slot.area}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{slot.text}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
