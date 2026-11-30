import crypto from "node:crypto";
import fs from "node:fs";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl =
  process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceRoleKey) {
  console.error(
    "Missing SUPABASE_URL (or NEXT_PUBLIC_SUPABASE_URL) or SUPABASE_SERVICE_ROLE_KEY."
  );
  process.exit(1);
}

const email = (process.env.ADMIN_EMAIL || process.argv[2] || "").trim().toLowerCase();
const rawPassword = process.env.ADMIN_PASSWORD || process.argv[3] || "";
const fullName = (
  process.env.ADMIN_NAME ||
  process.argv[4] ||
  "REMED Platform Admin"
).trim();

if (!email || !email.includes("@")) {
  console.error(
    'Usage: node --env-file=.env.local scripts/bootstrap-admin.mjs <email> [password] ["Full Name"]\n' +
      "Or set ADMIN_EMAIL, ADMIN_NAME (optional), ADMIN_PASSWORD (optional)."
  );
  process.exit(1);
}

const generatedPassword = !rawPassword;
const password =
  rawPassword || crypto.randomBytes(12).toString("base64url");

if (process.env.GITHUB_ACTIONS === "true") {
  console.log(`::add-mask::${password}`);
}

const admin = createClient(supabaseUrl, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

async function main() {
  let userId = null;

  const { data: created, error: createErr } = await admin.auth.admin.createUser(
    {
      email,
      password,
      email_confirm: true,
      user_metadata: { full_name: fullName },
    }
  );

  if (createErr) {
    // If user already exists, locate them and promote/reset password
    const { data: listData, error: listErr } = await admin.auth.admin.listUsers(
      { page: 1, perPage: 1000 }
    );
    if (listErr) {
      console.error("Failed to create or look up auth user:", createErr.message);
      process.exit(1);
    }
    const existing = listData.users.find(
      (u) => u.email?.toLowerCase() === email
    );
    if (!existing) {
      console.error("Failed to create auth user:", createErr.message);
      process.exit(1);
    }
    userId = existing.id;
    const { error: updateErr } = await admin.auth.admin.updateUserById(userId, {
      password,
      email_confirm: true,
      user_metadata: { full_name: fullName },
    });
    if (updateErr) {
      console.error("Failed to update existing user:", updateErr.message);
      process.exit(1);
    }
  } else {
    userId = created.user.id;
  }

  const { data: rpcData, error: rpcErr } = await admin.rpc(
    "dash_bootstrap_admin",
    {
      p_user_id: userId,
      p_full_name: fullName,
    }
  );

  if (rpcErr) {
    console.error("dash_bootstrap_admin RPC failed:", rpcErr.message);
    process.exit(1);
  }

  console.log(
    JSON.stringify({
      ok: true,
      user_id: userId,
      email,
      full_name: fullName,
      role: rpcData?.role ?? "ADMIN",
    })
  );

  if (process.env.GITHUB_STEP_SUMMARY) {
    const summary = [
      "### REMED Admin Bootstrapped",
      "",
      `- **Email:** \`${email}\``,
      `- **Name:** ${fullName}`,
      `- **Role:** \`ADMIN\``,
      generatedPassword
        ? `- **Temporary Password:** \`${password}\``
        : "- **Password:** (provided via input/env)",
      "",
      "> **Security Warning:** Change this temporary password immediately after your first login. Anyone with GitHub Actions read access on this repository can view this job summary.",
      "",
    ].join("\n");
    fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary, "utf8");
  } else if (generatedPassword) {
    console.log(`Generated temporary password (save once): ${password}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
