import { NextResponse } from "next/server";
import { DashboardRpcError } from "@/lib/data";

/**
 * Maps an RPC or unexpected error to an appropriate HTTP status code and JSON response.
 */
export function rpcErrorResponse(err: unknown, fallbackMessage: string) {
  const message = err instanceof Error ? err.message : fallbackMessage;
  const lower = message.toLowerCase();

  if (
    lower.includes("access denied") ||
    lower.includes("insufficient role") ||
    lower.includes("forbidden")
  ) {
    return NextResponse.json({ error: message }, { status: 403 });
  }

  const status = err instanceof DashboardRpcError ? 400 : 500;
  return NextResponse.json({ error: message }, { status });
}
