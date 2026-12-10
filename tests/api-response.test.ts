
import { describe, it, expect } from "vitest";
import {
  ok,
  created,
  badRequest,
  unauthorized,
  forbidden,
  notFound,
  conflict,
  serverError,
  zodErrorToDetails,
} from "@/lib/api-response";
import { z } from "zod";

describe("API Response Helpers", () => {
  it("returns a successful response with status 200", async () => {
    const response = ok({ name: "Test" });

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({
      ok: true,
      data: { name: "Test" },
    });
  });

  it("returns a created response with status 201", async () => {
    const response = created({ id: 1 });

    expect(response.status).toBe(201);
    expect(await response.json()).toEqual({
      ok: true,
      data: { id: 1 },
    });
  });

  it("returns a bad request with status 400", async () => {
    const response = badRequest("Invalid email");

    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({
      ok: false,
      error: {
        code: "VALIDATION_ERROR",
        message: "Invalid email",
      },
    });
  });

  it("includes details in a bad request when provided", async () => {
    const response = badRequest("Invalid input", {
      field: "email",
    });

    expect(await response.json()).toEqual({
      ok: false,
      error: {
        code: "VALIDATION_ERROR",
        message: "Invalid input",
        details: { field: "email" },
      },
    });
  });

  it("returns unauthorized with status 401", async () => {
    const response = unauthorized();

    expect(response.status).toBe(401);
    expect(await response.json()).toMatchObject({
      ok: false,
      error: { code: "UNAUTHORIZED" },
    });
  });

  it("returns forbidden with status 403", async () => {
    const response = forbidden();

    expect(response.status).toBe(403);
    expect(await response.json()).toMatchObject({
      ok: false,
      error: { code: "FORBIDDEN" },
    });
  });

  it("returns not found with status 404", async () => {
    const response = notFound();

    expect(response.status).toBe(404);
    expect(await response.json()).toMatchObject({
      ok: false,
      error: { code: "NOT_FOUND" },
    });
  });

  it("returns conflict with status 409", async () => {
    const response = conflict("Already exists");

    expect(response.status).toBe(409);
    expect(await response.json()).toMatchObject({
      ok: false,
      error: { code: "CONFLICT" },
    });
  });

  it("does not expose internal errors in server error responses", async () => {
    const response = serverError();
    const body = await response.json();

    expect(response.status).toBe(500);
    expect(body).toEqual({
      ok: false,
      error: {
        code: "INTERNAL_ERROR",
        message: "An unexpected error occurred",
      },
    });
    expect(JSON.stringify(body)).not.toContain("stack");
  });

  it("converts Zod errors into API-friendly details", () => {
    const schema = z.object({
      email: z.string().email(),
    });

    const result = schema.safeParse({ email: "invalid" });

    if (result.success) {
      throw new Error("Expected validation to fail");
    }

    expect(zodErrorToDetails(result.error)).toEqual([
      {
        path: "email",
        message: expect.any(String),
      },
    ]);
  });
});
