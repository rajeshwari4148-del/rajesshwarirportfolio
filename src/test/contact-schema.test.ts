import { describe, expect, it } from "vitest";

import { contactSchema } from "@/lib/contact.schema";

const valid = {
  name: "Asha",
  email: "asha@example.com",
  subject: "Internship",
  message: "Hello, I would like to connect with you.",
  website: "",
};

describe("contact form rules", () => {
  it("accepts a complete message", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  it("requires name, email, subject and message", () => {
    for (const field of ["name", "email", "subject", "message"] as const) {
      expect(contactSchema.safeParse({ ...valid, [field]: "   " }).success).toBe(false);
    }
  });

  it("rejects an invalid email address", () => {
    expect(contactSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });
});
