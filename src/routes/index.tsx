import { createFileRoute } from "@tanstack/react-router";
import { MotionConfig } from "motion/react";

import { About } from "@/components/site/About";
import { Contact } from "@/components/site/Contact";
import { Education } from "@/components/site/Education";
import { BackToTop, Footer } from "@/components/site/Footer";
import { Hero } from "@/components/site/Hero";
import { LearningUniverse } from "@/components/site/LearningUniverse";
import { Navbar } from "@/components/site/Navbar";
import { ParticleField } from "@/components/site/ParticleField";
import { Projects } from "@/components/site/Projects";
import { Services } from "@/components/site/Services";
import { Skills } from "@/components/site/Skills";

const title = "Rajeshwari R — AI & ML Student Portfolio";
const description =
  "Rajeshwari R is a 2nd-year B.E. Computer Science (AI & ML) student at Jerusalem College of Engineering — a passionate beginner programmer exploring AI, Python and web development.";

// No og:image here: hosting supplies the social preview image.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    // "user" keeps fades but drops movement for visitors who ask for reduced motion.
    <MotionConfig reducedMotion="user">
      <div className="relative isolate min-h-screen">
        <ParticleField />
        <a
          href="#about"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Services />
          <Projects />
          <Education />
          <LearningUniverse />
          <Contact />
        </main>
        <Footer />
        <BackToTop />
      </div>
    </MotionConfig>
  );
}
