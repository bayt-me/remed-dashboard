import { NextResponse } from "next/server";
import { isFixturesMode } from "@/lib/supabase/server";

/**
 * Health check endpoint for Render deployment and Postman smoke verification.
 */
export async function GET() {
  return NextResponse.json(
    {
      status: "ok",
      service: "remed-dashboard",
      mode: isFixturesMode() ? "fixtures" : "live",
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}
