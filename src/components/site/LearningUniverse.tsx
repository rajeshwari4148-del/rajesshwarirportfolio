import { motion } from "motion/react";

import { learningUniverse, profile } from "@/content/portfolio";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const W = 800;
const H = 520;
const CX = W / 2;
const CY = H / 2;

/** Places the topics on an uneven ring around the centre, like stars around a sun. */
const nodes = learningUniverse.map((topic, i) => {
  const angle = ((i * 360) / learningUniverse.length - 90) * (Math.PI / 180);
  const scale = [0.8, 1, 0.9, 1][i % 4] ?? 1;
  return { ...topic, x: CX + Math.cos(angle) * 320 * scale, y: CY + Math.sin(angle) * 200 * scale };
});

export function LearningUniverse() {
  return (
    <Section
      id="learning"
      eyebrow="Learning journey"
      title={
        <>
          My Learning <span className="text-gradient">Universe</span>
        </>
      }
      description="Every topic I'm exploring is a star in the same sky — connected, and growing brighter the more I learn."
    >
      <Reveal>
        <div className="glass relative overflow-hidden rounded-3xl p-4 sm:p-8">
          <div aria-hidden="true" className="absolute inset-0 bg-aurora opacity-60" />
          <svg
            viewBox={`0 0 ${W} ${H}`}
            aria-hidden="true"
            className="relative hidden w-full md:block"
          >
            {nodes.map((node, i) => {
              const next = nodes[(i + 1) % nodes.length];
              return (
                <g key={node.label} className="text-primary-glow">
                  <motion.line
                    x1={CX}
                    y1={CY}
                    x2={node.x}
                    y2={node.y}
                    stroke="currentColor"
                    strokeWidth={1}
                    strokeOpacity={0.55}
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, delay: i * 0.08 }}
                  />
                  {next ? (
                    <line
                      x1={node.x}
                      y1={node.y}
                      x2={next.x}
                      y2={next.y}
                      stroke="currentColor"
                      strokeWidth={1}
                      strokeOpacity={0.22}
                      strokeDasharray="4 6"
                    />
                  ) : null}
                </g>
              );
            })}
            <g>
              <circle cx={CX} cy={CY} r={54} className="animate-pulse-glow fill-primary/30" />
              <circle
                cx={CX}
                cy={CY}
                r={38}
                className="fill-primary stroke-neon"
                strokeWidth={1.5}
              />
              <text
                x={CX}
                y={CY + 9}
                textAnchor="middle"
                className="fill-primary-foreground font-display text-[26px]"
              >
                {profile.initials}
              </text>
            </g>
            {nodes.map((node, i) => (
              <motion.g
                key={node.label}
                initial={{ opacity: 0, scale: 0.4 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.08 }}
                style={{ transformOrigin: `${node.x}px ${node.y}px` }}
              >
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={20}
                  className="animate-pulse-glow fill-neon/20"
                />
                <circle cx={node.x} cy={node.y} r={7} className="fill-neon" />
                <text
                  x={node.x}
                  y={node.y + (node.y < CY ? -30 : 44)}
                  textAnchor="middle"
                  className="fill-foreground text-[15px] font-medium"
                >
                  {node.label}
                </text>
              </motion.g>
            ))}
          </svg>

          {/* On phones the map becomes a list; screen readers always get the list. */}
          <ul className="relative grid gap-3 sm:grid-cols-2 md:sr-only">
            {learningUniverse.map((topic) => (
              <li
                key={topic.label}
                className="flex items-center gap-3 rounded-2xl border border-border bg-card/50 px-4 py-3 text-foreground"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary/20 text-neon">
                  <topic.icon className="size-4" aria-hidden="true" />
                </span>
                {topic.label}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  );
}
