import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

import { navLinks, profile } from "@/content/portfolio";
import { cn } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <div className="mx-auto w-full max-w-6xl px-5 text-center sm:px-8">
        <p className="mx-auto max-w-2xl font-display text-xl leading-relaxed text-foreground sm:text-2xl">
          "{profile.statement}"
        </p>
        <nav aria-label="Footer" className="mt-8">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} className="transition-colors hover:text-neon">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="mt-8 font-mono text-xs text-muted-foreground">
          © {new Date().getFullYear()} {profile.name}
        </p>
      </div>
    </footer>
  );
}

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href="#home"
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      className={cn(
        "fixed bottom-6 right-6 z-40 grid size-12 place-items-center rounded-full bg-neon-gradient text-primary-foreground shadow-glow transition-all duration-300 hover:-translate-y-1 hover:shadow-glow-neon",
        visible ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <ArrowUp className="size-5" aria-hidden="true" />
    </a>
  );
}
