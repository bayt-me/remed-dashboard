import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import {
  createDataRequestRpc,
  DashboardRpcError,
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
    const message =
      err instanceof Error ? err.message : "Failed to fetch data requests.";
    const status = err instanceof DashboardRpcError ? 400 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}

/**
 * Validates and creates a new aggregated data request in Supabase.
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
    const message =
      err instanceof Error ? err.message : "Failed to create data request.";
    const status = err instanceof DashboardRpcError ? 400 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
