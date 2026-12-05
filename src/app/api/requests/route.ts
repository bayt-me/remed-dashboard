import { NextResponse } from "next/server";
import { rpcErrorResponse } from "@/lib/api-errors";
import { getSessionUser } from "@/lib/auth";
import {
  createDataRequestRpc,
  fetchAdminRequests,
  fetchMyRequests,
} from "@/lib/data";
import { CreateDataRequestInputSchema } from "@/lib/data/schemas";

/**
 * Lists aggregated data requests visible to the authenticated dashboard user.
 */
export async function GET(request: Request) {
  try {
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status") ?? undefined;

    const requests =
      user.role === "ADMIN"
        ? await fetchAdminRequests(status)
        : await fetchMyRequests();

    return NextResponse.json(
      {
        requests,
        count: requests.length,
      },
      { status: 200 }
    );
  } catch (err) {
    return rpcErrorResponse(err, "Failed to fetch data requests.");
  }
}

/**
 * Validates and creates a new aggregated data request (CLIENT role only).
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

  if (user.role !== "CLIENT") {
    return NextResponse.json(
      {
        error: `Dashboard access denied: insufficient role (${user.role}). Only CLIENT accounts can submit data requests.`,
      },
      { status: 403 }
    );
  }

  const parsed = CreateDataRequestInputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error:
          parsed.error.issues[0]?.message ?? "Invalid data request payload.",
        issues: parsed.error.issues,
      },
      { status: 400 }
    );
  }

  try {
    const created = await createDataRequestRpc(parsed.data);
    return NextResponse.json(
      {
        id: created.id,
        status: created.status,
      },
      { status: 201 }
    );
  } catch (err) {
    return rpcErrorResponse(err, "Failed to create data request.");
  }
}
