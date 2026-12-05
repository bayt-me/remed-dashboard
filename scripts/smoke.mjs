import { createClient } from "@supabase/supabase-js";

const supabaseUrl =
  process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const publishableKey =
  process.env.SUPABASE_PUBLISHABLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  process.env.SUPABASE_ANON_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !publishableKey) {
  console.error(
    "Missing SUPABASE_URL/NEXT_PUBLIC_SUPABASE_URL or SUPABASE_PUBLISHABLE_KEY/NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY."
  );
  process.exit(1);
}

const email = (process.env.SMOKE_EMAIL || process.argv[2] || "").trim();
const password = process.env.SMOKE_PASSWORD || process.argv[3] || "";

if (!email || !password) {
  console.error(
    "Usage: node --env-file=.env.local scripts/smoke.mjs <email> <password>\n" +
      "Or set SMOKE_EMAIL and SMOKE_PASSWORD in env."
  );
  process.exit(1);
}

const supabase = createClient(supabaseUrl, publishableKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

async function main() {
  const { error: authErr } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  if (authErr) {
    console.error("Auth signInWithPassword failed:", authErr.message);
    process.exit(1);
  }

  const { data: me, error: meErr } = await supabase.rpc("dash_me");
  if (meErr || !me) {
    console.error("dash_me failed:", meErr?.message || "No dashboard user row");
    process.exit(1);
  }

  const { data: overview, error: ovErr } = await supabase.rpc("dash_overview");
  if (ovErr || !overview) {
    console.error("dash_overview failed:", ovErr?.message || "Empty response");
    process.exit(1);
  }

  const { data: mining, error: miErr } = await supabase.rpc("dash_mining", {});
  if (miErr || !mining) {
    console.error("dash_mining failed:", miErr?.message || "Empty response");
    process.exit(1);
  }

  if (process.env.GITHUB_ACTIONS === "true") {
    console.log(
      JSON.stringify(
        {
          ok: true,
          checks: ["dash_me", "dash_overview", "dash_mining"],
        },
        null,
        2
      )
    );
    return;
  }

  console.log(
    JSON.stringify(
      {
        ok: true,
        dash_me: {
          role: me.role,
          is_active: me.is_active,
          has_org: Boolean(me.org_id),
        },
        dash_overview: {
          keys: Object.keys(overview),
          active_patients_30d: overview.active_patients_30d,
          doses_tracked: overview.doses_tracked,
          avg_adherence: overview.avg_adherence,
          avg_trust_score: overview.avg_trust_score,
          hidden_groups: overview.hidden_groups,
        },
        dash_mining: {
          keys: Object.keys(mining),
          top_medicines_count: mining.top_medicines?.length ?? 0,
          dosage_forms_count: mining.dosage_forms?.length ?? 0,
          monthly_count: mining.monthly?.length ?? 0,
          heatmap_cells: mining.missed_heatmap?.length ?? 0,
          hidden_groups: mining.hidden_groups,
          avg_trust_score: mining.avg_trust_score,
        },
      },
      null,
      2
    )
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
