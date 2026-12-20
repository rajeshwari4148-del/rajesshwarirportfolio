import { createServerFn } from "@tanstack/react-start";

import { contactSchema } from "./contact.schema";

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((input) => contactSchema.parse(input))
  .handler(async ({ data }): Promise<{ ok: boolean }> => {
    const { name, email, subject, message, website } = data;
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("contact_submissions")
      .insert({ id, name, email, subject, message });
    if (error) {
      console.error("contact submission not stored", error.message);
      return { ok: false };
    }
    if (website) return { ok: true }; // a bot: stored, not emailed

    const { notifyOwner } = await import("@lovable.dev/email-js");
    const result = await notifyOwner(
      {
        subject: "New message from your portfolio contact form",
        text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
        replyTo: email,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `contact-${id}` },
    );
    console.log("owner notification", JSON.stringify(result));
    return { ok: true };
  });
