import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactClosing, contactLinks } from "@/content/portfolio";
import { submitContact } from "@/lib/contact.functions";
import { contactSchema, type ContactField } from "@/lib/contact.schema";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const empty = { name: "", email: "", subject: "", message: "", website: "" };
const fieldClass =
  "h-12 rounded-xl border-input bg-background/60 text-base text-foreground placeholder:text-muted-foreground/70 focus-visible:ring-2 focus-visible:ring-ring";

export function Contact() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Partial<Record<ContactField, string>>>({});
  const [sent, setSent] = useState(false);
  const send = useServerFn(submitContact);

  const mutation = useMutation({
    mutationFn: send,
    onSuccess: (result) => {
      if (!result.ok) {
        toast.error("Your message could not be sent. Please try again in a moment.");
        return;
      }
      setSent(true);
      setValues(empty);
      toast.success("Message sent — thank you for reaching out!");
    },
    onError: () => toast.error("Your message could not be sent. Please try again in a moment."),
  });

  const set = (field: keyof typeof empty) => (value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    setSent(false);
    if (field !== "website") setErrors(({ [field]: _removed, ...rest }) => rest);
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const next: Partial<Record<ContactField, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (
          (key === "name" || key === "email" || key === "subject" || key === "message") &&
          !next[key]
        ) {
          next[key] = issue.message;
        }
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate({ data: parsed.data });
  };

  const error = (field: ContactField) =>
    errors[field] ? (
      <p id={`${field}-error`} role="alert" className="mt-1.5 text-sm text-destructive">
        {errors[field]}
      </p>
    ) : null;
  const aria = (field: ContactField) =>
    errors[field] ? { "aria-invalid": true, "aria-describedby": `${field}-error` } : {};

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title={
        <>
          Let's <span className="text-gradient">connect</span>
        </>
      }
      description={contactClosing}
    >
      <div className="grid gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          {contactLinks.map((link, i) => {
            const body = (
              <>
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-neon/40 bg-neon/10 text-neon">
                  <link.icon className="size-5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    {link.label}
                  </span>
                  <span className="block truncate text-base text-foreground">
                    {link.href ? link.value : "Coming soon"}
                  </span>
                </span>
              </>
            );
            return (
              <li key={link.label}>
                <Reveal delay={i * 0.07}>
                  {link.href ? (
                    <a
                      href={link.href}
                      target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                      rel="noreferrer"
                      className="glass card-hover flex items-center gap-4 rounded-2xl p-4"
                    >
                      {body}
                    </a>
                  ) : (
                    <div className="glass flex items-center gap-4 rounded-2xl p-4">{body}</div>
                  )}
                </Reveal>
              </li>
            );
          })}
        </ul>

        <Reveal delay={0.1}>
          <form
            onSubmit={onSubmit}
            noValidate
            aria-label="Contact form"
            className="glass relative overflow-hidden rounded-3xl p-6 shadow-glow sm:p-9"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  autoComplete="name"
                  maxLength={100}
                  placeholder="Your name"
                  value={values.name}
                  onChange={(e) => set("name")(e.target.value)}
                  className={`mt-2 ${fieldClass}`}
                  {...aria("name")}
                />
                {error("name")}
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  maxLength={255}
                  placeholder="you@example.com"
                  value={values.email}
                  onChange={(e) => set("email")(e.target.value)}
                  className={`mt-2 ${fieldClass}`}
                  {...aria("email")}
                />
                {error("email")}
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="subject">Subject</Label>
                <Input
                  id="subject"
                  maxLength={150}
                  placeholder="What is this about?"
                  value={values.subject}
                  onChange={(e) => set("subject")(e.target.value)}
                  className={`mt-2 ${fieldClass}`}
                  {...aria("subject")}
                />
                {error("subject")}
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  rows={6}
                  maxLength={2000}
                  placeholder="Tell me about your idea, project or opportunity…"
                  value={values.message}
                  onChange={(e) => set("message")(e.target.value)}
                  className={`mt-2 ${fieldClass} h-auto py-3`}
                  {...aria("message")}
                />
                {error("message")}
              </div>
              {/* Hidden from people; bots that fill it are not emailed on. */}
              <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
                <label>
                  Website
                  <input
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.website}
                    onChange={(e) => set("website")(e.target.value)}
                  />
                </label>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Button type="submit" variant="neon" size="pill" disabled={mutation.isPending}>
                <Send aria-hidden="true" />
                {mutation.isPending ? "Sending…" : "Send Message"}
              </Button>
              <p role="status" className="flex items-center gap-2 text-sm text-neon">
                {sent ? (
                  <>
                    <CheckCircle2 className="size-4" aria-hidden="true" />
                    Your message has been sent. Thank you!
                  </>
                ) : null}
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
