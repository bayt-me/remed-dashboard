import { ShieldAlert, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export function RequestStatusBadge({ status }: { status: string }) {
  switch (status) {
    case "PENDING":
      return (
        <Badge className="border-warning/30 bg-warning-container text-warning hover:bg-warning-container">
          Pending
        </Badge>
      );
    case "APPROVED":
      return (
        <Badge className="border-info/30 bg-info-container text-info hover:bg-info-container">
          Approved
        </Badge>
      );
    case "FULFILLED":
      return (
        <Badge className="border-success/30 bg-success-container text-success hover:bg-success-container">
          Fulfilled
        </Badge>
      );
    case "REJECTED":
      return (
        <Badge className="border-danger/30 bg-danger-container text-danger hover:bg-danger-container">
          Rejected
        </Badge>
      );
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
}

export function ContractStatusBadge({ status }: { status: string }) {
  switch (status) {
    case "ACTIVE":
      return (
        <Badge className="border-success/30 bg-success-container text-success hover:bg-success-container">
          Active
        </Badge>
      );
    case "DRAFT":
      return (
        <Badge className="border-info/30 bg-info-container text-info hover:bg-info-container">
          Draft
        </Badge>
      );
    case "EXPIRED":
      return (
        <Badge className="border-warning/30 bg-warning-container text-warning hover:bg-warning-container">
          Expired
        </Badge>
      );
    case "TERMINATED":
      return (
        <Badge className="border-danger/30 bg-danger-container text-danger hover:bg-danger-container">
          Terminated
        </Badge>
      );
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
}

export function TrustScoreBadge({ score }: { score: number }) {
  const rounded = Math.round(score);
  return (
    <div className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary-container px-3 py-1 text-xs font-semibold text-on-primary-container">
      <ShieldCheck className="h-3.5 w-3.5 text-primary" />
      <span>Data trust score: {rounded}/100</span>
    </div>
  );
}

export function PrivacySuppressionAlert({ hiddenGroups }: { hiddenGroups: number }) {
  if (hiddenGroups <= 0) return null;
  return (
    <Alert className="rounded-xl border-info/30 bg-info-container/60 text-on-primary-container">
      <ShieldAlert className="h-4 w-4 text-info" />
      <AlertTitle className="text-sm font-semibold">
        {hiddenGroups} {hiddenGroups === 1 ? "group" : "groups"} hidden for privacy (k &ge; 5)
      </AlertTitle>
      <AlertDescription className="text-xs text-muted-foreground">
        Cohorts with fewer than 5 distinct patients are automatically suppressed across all views to prevent re-identification.
      </AlertDescription>
    </Alert>
  );
}
