import { fetchMining } from "@/lib/data";
import { MiningDashboard } from "@/components/mining-dashboard";

export const dynamic = "force-dynamic";

export default async function ClientMiningPage({
  searchParams,
}: {
  searchParams: Promise<{
    from?: string;
    to?: string;
    regions?: string;
    medicines?: string;
  }>;
}) {
  const sp = await searchParams;
  const regions = sp.regions ? sp.regions.split(",").filter(Boolean) : [];
  const medicines = sp.medicines ? sp.medicines.split(",").filter(Boolean) : [];

  const data = await fetchMining({
    from: sp.from,
    to: sp.to,
    regions,
    medicines,
  });

  return (
    <MiningDashboard
      data={data}
      initialRegions={regions}
      initialMedicines={medicines}
    />
  );
}
