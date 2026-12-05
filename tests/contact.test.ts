import { describe, expect, it } from "vitest";
import { contactRequestSchema } from "@/lib/content/schema";

const validRequest = {
  name: "Example Person",
  email: "person@example.com",
  inquiryType: "client",
  message: "We need help making a container release path reversible.",
  consent: true,
  website: "",
};

describe("contact request validation", () => {
  it("accepts a valid request", () => {
    expect(contactRequestSchema.safeParse(validRequest).success).toBe(true);
  });

  it("rejects a short message", () => {
    expect(
      contactRequestSchema.safeParse({ ...validRequest, message: "Hi" })
        .success,
    ).toBe(false);
  });

  it("rejects an invalid email", () => {
    expect(
      contactRequestSchema.safeParse({ ...validRequest, email: "not-an-email" })
        .success,
    ).toBe(false);
  });

  it("requires consent", () => {
    expect(
      contactRequestSchema.safeParse({ ...validRequest, consent: false })
        .success,
    ).toBe(false);
  });

  it("accepts a filled honeypot for the route to discard", () => {
    expect(
      contactRequestSchema.safeParse({ ...validRequest, website: "spam" })
        .success,
    ).toBe(true);
  });
});
