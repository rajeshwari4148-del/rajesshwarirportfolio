import { motion } from "motion/react";

import { Button } from "@/components/ui/button";
import { heroHighlights, profile } from "@/content/portfolio";
import { Burst, Sparkle } from "./Sparkle";
import { Typewriter } from "./Typewriter";

export function Hero() {
  const enter = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section
      id="home"
      aria-labelledby="home-title"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-36"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-aurora" />
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-10">
        <div>
          <motion.p
            {...enter(0)}
            className="font-mono text-xs uppercase tracking-[0.28em] text-muted-foreground sm:text-sm"
          >
            {profile.greeting}
          </motion.p>
          <motion.h1
            {...enter(0.08)}
            id="home-title"
            className="mt-4 font-display text-6xl leading-[0.95] text-foreground sm:text-7xl md:text-8xl"
          >
            {profile.firstName} <span className="text-gradient">R</span>
          </motion.h1>
          <motion.p
            {...enter(0.16)}
            className="mt-6 font-display text-2xl text-gradient sm:text-3xl"
          >
            {profile.headline}
          </motion.p>
          <motion.div {...enter(0.22)} className="mt-5">
            <Typewriter phrases={profile.roles} />
          </motion.div>
          <motion.p
            {...enter(0.28)}
            className="mt-6 max-w-xl text-base leading-relaxed text-foreground/90 sm:text-lg"
          >
            {profile.subtitle}
          </motion.p>
          <motion.p
            {...enter(0.34)}
            className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base"
          >
            {profile.intro}
          </motion.p>
          <motion.div {...enter(0.4)} className="mt-9 flex flex-wrap gap-4">
            <Button asChild variant="neon" size="pill">
              <a href="#about">Explore My Portfolio</a>
            </Button>
            <Button asChild variant="outlineNeon" size="pill">
              <a href="#contact">Let's Connect</a>
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[19rem] sm:max-w-sm"
        >
          {/* Thin outer ring, offset from the portrait like the reference layout. */}
          <div className="relative aspect-[3/4.2] rounded-full border border-neon/60 p-6 shadow-glow-neon sm:p-8">
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 animate-pulse-glow rounded-full bg-primary/25 blur-3xl"
            />
            <div className="relative h-full w-full overflow-hidden rounded-full border border-primary/50 bg-surface shadow-glow">
              {profile.photoUrl ? (
                <img
                  src={profile.photoUrl}
                  alt={`Portrait of ${profile.name}`}
                  fetchPriority="high"
                  className="h-full w-full object-cover object-[50%_30%]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-aurora">
                  <span className="font-display text-8xl text-gradient sm:text-9xl">
                    {profile.initials}
                  </span>
                  <span className="mt-3 font-mono text-[0.7rem] uppercase tracking-[0.3em] text-muted-foreground">
                    AI &amp; ML Student
                  </span>
                </div>
              )}
            </div>
          </div>
          <Burst className="absolute -left-3 top-6 size-16 animate-float text-primary-glow sm:size-20" />
          <Sparkle className="absolute -right-4 bottom-10 size-20 animate-float-slow text-neon sm:size-24" />
          <Sparkle className="absolute -top-4 right-10 size-6 animate-pulse-glow text-foreground" />
        </motion.div>
      </div>

      <div className="mx-auto mt-16 grid w-full max-w-6xl gap-4 px-5 sm:grid-cols-3 sm:px-8 lg:max-w-6xl">
        {heroHighlights.map((item, i) => (
          <motion.div
            key={item.title}
            {...enter(0.5 + i * 0.1)}
            className="glass card-hover rounded-3xl p-5"
          >
            <span className="grid size-11 place-items-center rounded-full bg-primary/20 text-neon">
              <item.icon className="size-5" aria-hidden="true" />
            </span>
            <h2 className="mt-4 text-base font-semibold text-foreground">{item.title}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
