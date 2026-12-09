
import { describe, expect, it } from "vitest";
import {
  contactInquiryExamples,
  contactInquirySchema,
} from "./contact.schema";

describe("contactInquirySchema", () => {
  it("accepts valid contact information", () => {
    const result = contactInquirySchema.safeParse(
      contactInquiryExamples.valid
    );

    expect(result.success).toBe(true);
  });

  it("rejects all invalid examples", () => {
    for (const example of contactInquiryExamples.invalid) {
      const result = contactInquirySchema.safeParse(example);

      expect(result.success).toBe(false);

      if (!result.success) {
        expect(result.error.issues.length).toBeGreaterThan(0);
        expect(result.error.issues[0].message).toBeTruthy();
      }
    }
  });

  it("converts email addresses to lowercase", () => {
    const result = contactInquirySchema.safeParse({
      ...contactInquiryExamples.valid,
      email: "ASHA@EXAMPLE.COM",
    });

    expect(result.success).toBe(true);

    if (result.success) {
      expect(result.data.email).toBe("asha@example.com");
    }
  });

  it("rejects unknown fields", () => {
    const result = contactInquirySchema.safeParse({
      ...contactInquiryExamples.valid,
      extraField: "not allowed",
    });

    expect(result.success).toBe(false);
  });

  it("rejects a phone number with invalid format", () => {
    const result = contactInquirySchema.safeParse({
      ...contactInquiryExamples.valid,
      phone: "12345",
    });

    expect(result.success).toBe(false);
  });

  it("rejects whitespace-only names", () => {
    const result = contactInquirySchema.safeParse({
      ...contactInquiryExamples.valid,
      name: "   ",
    });

    expect(result.success).toBe(false);
  });

  it("rejects a filled honeypot field", () => {
    const result = contactInquirySchema.safeParse({
      ...contactInquiryExamples.valid,
      website: "spam",
    });

    expect(result.success).toBe(false);
  });

  it("requires consent to be true", () => {
    const result = contactInquirySchema.safeParse({
      ...contactInquiryExamples.valid,
      consent: false,
    });

    expect(result.success).toBe(false);
  });
});
