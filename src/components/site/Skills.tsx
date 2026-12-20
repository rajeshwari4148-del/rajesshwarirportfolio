import { motion } from "motion/react";

import { skillGroups, type SkillStage } from "@/content/portfolio";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const stageLabel: Record<SkillStage, string> = {
  current: "Current skill",
  exploring: "Exploring",
};

/** Three steps instead of a percentage: where this skill is on the way from curiosity to confidence. */
const steps = ["Exploring", "Practising", "Confident"];

function StageMeter({ stage }: { stage: SkillStage }) {
  const reached = stage === "current" ? 2 : 1;
  return (
    <div className="mt-5">
      <div
        role="img"
        aria-label={`Stage: ${steps[reached - 1] ?? ""} (step ${reached} of ${steps.length})`}
        className="flex gap-1.5"
      >
        {steps.map((step, i) => (
          <span key={step} className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
            {i < reached ? (
              <motion.span
                className={cn(
                  "block h-full origin-left rounded-full",
                  stage === "current" ? "bg-neon" : "bg-primary-glow",
                )}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.25 }}
              />
            ) : null}
          </span>
        ))}
      </div>
      <div
        aria-hidden="true"
        className="mt-2 flex justify-between font-mono text-[0.65rem] uppercase tracking-wider text-muted-foreground"
      >
        {steps.map((step, i) => (
          <span key={step} className={cn(i === reached - 1 && "text-foreground")}>
            {step}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title={
        <>
          What I know, and <span className="text-gradient">what I'm exploring</span>
        </>
      }
      description="An honest picture of where I am today: the skills I practise now, and the technologies I'm curious about."
    >
      <div className="space-y-12">
        {skillGroups.map((group) => (
          <div key={group.title}>
            <Reveal className="flex flex-wrap items-center gap-3">
              <h3 className="font-display text-2xl text-foreground">{group.title}</h3>
              <span
                className={cn(
                  "rounded-full border px-3 py-1 font-mono text-[0.7rem] uppercase tracking-wider",
                  group.stage === "current"
                    ? "border-neon/50 bg-neon/10 text-neon"
                    : "border-primary-glow/50 bg-primary/15 text-primary-glow",
                )}
              >
                {stageLabel[group.stage]}
              </span>
            </Reveal>
            <ul
              className={cn(
                "mt-6 grid gap-4 sm:grid-cols-2",
                group.skills.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4",
              )}
            >
              {group.skills.map((skill, i) => (
                <li key={skill.name}>
                  <Reveal delay={i * 0.07} className="h-full">
                    <div className="glass card-hover group h-full rounded-3xl p-6">
                      <span className="grid size-12 place-items-center rounded-2xl bg-primary/20 text-neon transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                        <skill.icon className="size-6" aria-hidden="true" />
                      </span>
                      <h4 className="mt-4 text-lg font-semibold text-foreground">{skill.name}</h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                        {skill.description}
                      </p>
                      <StageMeter stage={group.stage} />
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
