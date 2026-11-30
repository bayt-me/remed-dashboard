"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { Loader2, Play } from "lucide-react";
import { runPipelineAction } from "@/lib/actions/dashboard";
import { Button } from "@/components/ui/button";

export function RunPipelineButton() {
  const [isPending, startTransition] = useTransition();

  function handleRun() {
    startTransition(async () => {
      const res = await runPipelineAction();
      if (res.ok) {
        toast.success("Data Trust Pipeline completed successfully.");
      } else {
        toast.error(res.error || "Pipeline run failed.");
      }
    });
  }

  return (
    <Button
      onClick={handleRun}
      disabled={isPending}
      className="gap-2 rounded-lg"
    >
      {isPending ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          Running pipeline...
        </>
      ) : (
        <>
          <Play className="h-4 w-4" />
          Run pipeline
        </>
      )}
    </Button>
  );
}
