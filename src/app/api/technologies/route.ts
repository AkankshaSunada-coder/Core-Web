import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { listTechnologies } from "@/services/technology.service";

export const dynamic = "force-dynamic";

const technologiesQuerySchema = z.object({
  includeEmpty: z.enum(["true", "false"]).optional(),
});

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);

    const validation = technologiesQuerySchema.safeParse({
      includeEmpty: searchParams.get("includeEmpty") || undefined,
    });

    if (!validation.success) {
      return NextResponse.json(
        {
          ok: false,
          error: {
            code: "VALIDATION_ERROR",
            message: "Invalid query parameters",
            details: validation.error.flatten().fieldErrors,
          },
        },
        { status: 400 }
      );
    }

    const includeEmpty = validation.data.includeEmpty === "true";
    const data = await listTechnologies({ includeEmpty });

    return NextResponse.json({ ok: true, data }, { status: 200 });
  } catch (err) {
    console.error("[TechnologiesRoute] Error listing technologies:", err);

    return NextResponse.json(
      {
        ok: false,
        error: {
          code: "INTERNAL_ERROR",
          message: "Internal server error",
        },
      },
      { status: 500 }
    );
  }
}
