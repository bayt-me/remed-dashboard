import { fetchMining } from "@/lib/data";
import { RequestDataForm } from "./request-form";

export const dynamic = "force-dynamic";

export default async function ClientRequestPage() {
  const mining = await fetchMining();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Request Aggregated Data
        </h1>
        <p className="text-sm text-muted-foreground">
          Configure a custom de-identified medication utilization extract for
          admin review and download.
        </p>
      </div>

      <RequestDataForm
        availableMedicines={mining.available_medicines}
        availableRegions={mining.available_regions}
        defaultDateFrom={mining.date_from}
        defaultDateTo={mining.date_to}
      />
    </div>
  );
}
