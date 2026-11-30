"use server";

import { revalidatePath } from "next/cache";
import {
  createDataRequestRpc,
  createInviteRpc,
  reviewRequestRpc,
  runPipelineRpc,
  setUserActiveRpc,
} from "@/lib/data";
import {
  CreateDataRequestInputSchema,
  type CreateDataRequestInput,
} from "@/lib/data/schemas";

export async function runPipelineAction(): Promise<{
  ok: boolean;
  error?: string;
}> {
  try {
    await runPipelineRpc();
    revalidatePath("/admin/pipeline");
    revalidatePath("/admin");
    revalidatePath("/admin/mining");
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to run pipeline.",
    };
  }
}

export async function createDataRequestAction(
  input: CreateDataRequestInput
): Promise<{ ok: boolean; id?: string; error?: string }> {
  const parsed = CreateDataRequestInputSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Invalid request form values.",
    };
  }

  try {
    const res = await createDataRequestRpc(parsed.data);
    revalidatePath("/client/requests");
    revalidatePath("/client");
    revalidatePath("/admin/requests");
    revalidatePath("/admin");
    return { ok: true, id: res.id };
  } catch (err) {
    return {
      ok: false,
      error:
        err instanceof Error ? err.message : "Failed to submit data request.",
    };
  }
}

export async function reviewRequestAction(input: {
  id: string;
  decision: "APPROVED" | "REJECTED";
  note?: string;
}): Promise<{ ok: boolean; error?: string }> {
  try {
    await reviewRequestRpc(input.id, input.decision, input.note);
    revalidatePath("/admin/requests");
    revalidatePath("/admin");
    revalidatePath("/client/requests");
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to review request.",
    };
  }
}

export async function createInviteAction(input: {
  email: string;
  role: "ADMIN" | "CLIENT";
  org_id?: string | null;
  new_org_name?: string | null;
  client_type?: "BUSINESS_SUBSCRIBER" | "DATA_BUYER" | null;
}): Promise<{
  ok: boolean;
  token?: string;
  email?: string;
  expires_at?: string;
  error?: string;
}> {
  try {
    const res = await createInviteRpc(input);
    revalidatePath("/admin/users");
    return {
      ok: true,
      token: res.token,
      email: res.email,
      expires_at: res.expires_at,
    };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to create invite.",
    };
  }
}

export async function setUserActiveAction(
  userId: string,
  isActive: boolean
): Promise<{ ok: boolean; error?: string }> {
  try {
    await setUserActiveRpc(userId, isActive);
    revalidatePath("/admin/users");
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error:
        err instanceof Error ? err.message : "Failed to update user status.",
    };
  }
}
