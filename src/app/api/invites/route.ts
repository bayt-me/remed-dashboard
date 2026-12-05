import { NextResponse } from "next/server";
import { z } from "zod";
import { rpcErrorResponse } from "@/lib/api-errors";
import { getSessionUser } from "@/lib/auth";
import { createInviteRpc, fetchUsersInvites } from "@/lib/data";

const CreateInviteBodySchema = z
  .object({
    email: z.string().trim().email("Valid email is required."),
    role: z.enum(["ADMIN", "CLIENT"]),
    org_id: z.string().uuid("org_id must be a valid UUID.").nullable().optional(),
    new_org_name: z.string().trim().min(2).nullable().optional(),
    client_type: z
      .enum(["BUSINESS_SUBSCRIBER", "DATA_BUYER"])
      .nullable()
      .optional(),
  })
  .refine(
    (data) => data.role !== "CLIENT" || Boolean(data.org_id || data.new_org_name),
    {
      message: "CLIENT invites require either org_id or new_org_name.",
      path: ["org_id"],
    }
  );

/**
 * Lists dashboard users, pending invites, and partner organizations (ADMIN only).
 */
export async function GET() {
  try {
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }
    if (user.role !== "ADMIN") {
      return NextResponse.json(
        { error: `Forbidden: insufficient role (${user.role}).` },
        { status: 403 }
      );
    }

    const data = await fetchUsersInvites();
    return NextResponse.json(data, { status: 200 });
  } catch (err) {
    return rpcErrorResponse(err, "Failed to fetch invites.");
  }
}

/**
 * Creates a 7-day onboarding invite for a new ADMIN or CLIENT user (ADMIN only).
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }
  if (user.role !== "ADMIN") {
    return NextResponse.json(
      { error: `Forbidden: insufficient role (${user.role}).` },
      { status: 403 }
    );
  }

  const parsed = CreateInviteBodySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: parsed.error.issues[0]?.message ?? "Invalid invite payload.",
        issues: parsed.error.issues,
      },
      { status: 400 }
    );
  }

  try {
    const created = await createInviteRpc(parsed.data);
    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    return rpcErrorResponse(err, "Failed to create invite.");
  }
}
