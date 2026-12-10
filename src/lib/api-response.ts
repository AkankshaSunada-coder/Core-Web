
/**
 * Standardized API response helpers.
 *
 * Usage:
 * return ok({ a: 1 });
 * return created({ id: 1 });
 * return badRequest("Invalid input", { field: "email" });
 */

import { NextResponse } from "next/server";
import { ZodError } from "zod";

// Success response type
export type ApiSuccess<T> = {
  ok: true;
  data: T;
};

// Error response type
export type ApiError = {
  ok: false;
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
};

// Internal helper to create error responses
function errorResponse(
  status: number,
  code: string,
  message: string,
  details?: unknown
) {
  return NextResponse.json(
    {
      ok: false,
      error: {
        code,
        message,
        ...(details !== undefined ? { details } : {}),
      },
    } satisfies ApiError,
    { status }
  );
}

// Success response (default status: 200)
export function ok<T>(data: T, status = 200) {
  return NextResponse.json(
    { ok: true, data } satisfies ApiSuccess<T>,
    { status }
  );
}

// Created response (status: 201)
export function created<T>(data: T) {
  return ok(data, 201);
}

// Bad request (status: 400)
export function badRequest(
  message = "Invalid request",
  details?: unknown
) {
  return errorResponse(400, "VALIDATION_ERROR", message, details);
}

// Unauthorized (status: 401)
export function unauthorized(
  message = "Authentication required"
) {
  return errorResponse(401, "UNAUTHORIZED", message);
}

// Forbidden (status: 403)
export function forbidden(
  message = "You do not have permission"
) {
  return errorResponse(403, "FORBIDDEN", message);
}

// Not found (status: 404)
export function notFound(message = "Not found") {
  return errorResponse(404, "NOT_FOUND", message);
}

// Conflict (status: 409)
export function conflict(
  message: string,
  code = "CONFLICT"
) {
  return errorResponse(409, code, message);
}

// Server error (status: 500)
// Never expose internal error details to the client.
export function serverError() {
  return errorResponse(
    500,
    "INTERNAL_ERROR",
    "An unexpected error occurred"
  );
}

// Convert Zod validation errors into API-friendly details
export function zodErrorToDetails(error: ZodError) {
  return error.issues.map((issue) => ({
    path: issue.path.map(String).join("."),
    message: issue.message,
  }));
}
