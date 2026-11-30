"use client";

import { AlertTriangle, Database, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const isDbMissing =
    error.message?.includes("PGRST202") ||
    error.message?.includes("Database not set up yet");

  return (
    <div className="flex min-h-[60vh] items-center justify-center p-6">
      <Card className="w-full max-w-lg rounded-xl border-border">
        <CardHeader>
          <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-danger-container text-danger">
            {isDbMissing ? (
              <Database className="h-5 w-5" />
            ) : (
              <AlertTriangle className="h-5 w-5" />
            )}
          </div>
          <CardTitle>
            {isDbMissing
              ? "Database not set up yet"
              : "Something went wrong loading this view"}
          </CardTitle>
          <CardDescription>
            {isDbMissing
              ? "Run the SQL migrations listed in supabase/README.md in your Supabase SQL Editor, or set DATA_MODE=fixtures in .env.local to preview with fixture data."
              : error.message || "An unexpected error occurred."}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex items-center gap-3">
          <Button onClick={reset} className="gap-2">
            <RefreshCw className="h-4 w-4" />
            Try again
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
