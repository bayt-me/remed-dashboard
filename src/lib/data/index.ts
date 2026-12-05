import "server-only";

import { cache } from "react";
import {
  createSupabaseServerClient,
  isFixturesMode,
} from "@/lib/supabase/server";
import {
  ContractsDataSchema,
  DataRequestsListSchema,
  InviteCheckSchema,
  MiningDataSchema,
  OverviewSchema,
  PipelineStatusSchema,
  RequestExportSchema,
  SessionUserSchema,
  SubscriptionsDataSchema,
  UsersInvitesSchema,
  type ContractsData,
  type CreateDataRequestInput,
  type DataRequestItem,
  type InviteCheck,
  type MiningData,
  type OverviewData,
  type PipelineStatus,
  type RequestExport,
  type SessionUser,
  type SubscriptionsData,
  type UsersInvitesData,
} from "./schemas";
import {
  FIXTURE_REQUESTS,
  getFixtureContracts,
  getFixtureInviteCheck,
  getFixtureMining,
  getFixtureOverview,
  getFixturePipeline,
  getFixtureRequestExport,
  getFixtureSubscriptions,
  getFixtureUser,
  getFixtureUsersInvites,
} from "./fixtures";

export class DashboardRpcError extends Error {
  code?: string;

  constructor(message: string, code?: string) {
    super(message);
    this.name = "DashboardRpcError";
    this.code = code;
  }
}

async function callRpc<T>(
  fnName: string,
  params?: Record<string, unknown>
): Promise<T> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.rpc(fnName, params ?? {});
  if (error) {
    if (error.code === "PGRST202") {
      throw new DashboardRpcError(
        `Database not set up yet: run the SQL in supabase/README.md (missing RPC ${fnName}, code PGRST202).`,
        "PGRST202"
      );
    }
    throw new DashboardRpcError(error.message || `RPC ${fnName} failed`, error.code);
  }
  return data as T;
}

export const fetchMe = cache(async (): Promise<SessionUser | null> => {
  if (isFixturesMode()) {
    return getFixtureUser();
  }
  const raw = await callRpc<unknown>("dash_me");
  if (!raw) return null;
  return SessionUserSchema.parse(raw);
});

export async function fetchOverview(): Promise<OverviewData> {
  if (isFixturesMode()) {
    const user = getFixtureUser();
    return getFixtureOverview(user.role);
  }
  const raw = await callRpc<unknown>("dash_overview");
  return OverviewSchema.parse(raw);
}

export async function fetchMining(params?: {
  from?: string;
  to?: string;
  regions?: string[];
  medicines?: string[];
}): Promise<MiningData> {
  if (isFixturesMode()) {
    return getFixtureMining(params);
  }
  const raw = await callRpc<unknown>("dash_mining", {
    p_from: params?.from || null,
    p_to: params?.to || null,
    p_regions: params?.regions?.length ? params.regions : null,
    p_medicines: params?.medicines?.length ? params.medicines : null,
  });
  return MiningDataSchema.parse(raw);
}

export async function fetchPipelineStatus(): Promise<PipelineStatus> {
  if (isFixturesMode()) {
    return getFixturePipeline();
  }
  const raw = await callRpc<unknown>("dash_pipeline_status");
  return PipelineStatusSchema.parse(raw);
}

export async function runPipelineRpc(): Promise<unknown> {
  if (isFixturesMode()) {
    return getFixturePipeline().latest;
  }
  return callRpc<unknown>("dash_run_pipeline");
}

export async function createDataRequestRpc(
  input: CreateDataRequestInput
): Promise<{ id: string; status: string }> {
  if (isFixturesMode()) {
    return { id: "fixture-new-request", status: "PENDING" };
  }
  return callRpc<{ id: string; status: string }>("dash_create_data_request", {
    p_medicines: input.medicines,
    p_dosage_forms: input.dosage_forms,
    p_metrics: input.metrics,
    p_group_by: input.group_by,
    p_date_from: input.date_from,
    p_date_to: input.date_to,
    p_regions: input.regions,
    p_purpose: input.purpose,
    p_format: input.format,
  });
}

export async function fetchMyRequests(): Promise<DataRequestItem[]> {
  if (isFixturesMode()) {
    return FIXTURE_REQUESTS;
  }
  const raw = await callRpc<unknown>("dash_my_requests");
  return DataRequestsListSchema.parse(raw).requests;
}

export async function fetchAdminRequests(
  status?: string
): Promise<DataRequestItem[]> {
  if (isFixturesMode()) {
    if (!status || status === "ALL") return FIXTURE_REQUESTS;
    return FIXTURE_REQUESTS.filter((r) => r.status === status);
  }
  const raw = await callRpc<unknown>("dash_list_requests", {
    p_status: status && status !== "ALL" ? status : null,
  });
  return DataRequestsListSchema.parse(raw).requests;
}

export async function reviewRequestRpc(
  id: string,
  decision: "APPROVED" | "REJECTED",
  note?: string
): Promise<{ id: string; status: string }> {
  if (isFixturesMode()) {
    return { id, status: decision };
  }
  return callRpc<{ id: string; status: string }>("dash_review_request", {
    p_id: id,
    p_decision: decision,
    p_note: note ?? null,
  });
}

export async function fetchRequestExport(id: string): Promise<RequestExport> {
  if (isFixturesMode()) {
    return getFixtureRequestExport(id);
  }
  const raw = await callRpc<unknown>("dash_request_export", { p_id: id });
  return RequestExportSchema.parse(raw);
}

export async function fetchUsersInvites(): Promise<UsersInvitesData> {
  if (isFixturesMode()) {
    return getFixtureUsersInvites();
  }
  const raw = await callRpc<unknown>("dash_list_users_invites");
  return UsersInvitesSchema.parse(raw);
}

export async function createInviteRpc(input: {
  email: string;
  role: "ADMIN" | "CLIENT";
  org_id?: string | null;
  new_org_name?: string | null;
  client_type?: "BUSINESS_SUBSCRIBER" | "DATA_BUYER" | null;
}): Promise<{ id: string; email: string; role: string; token: string; expires_at: string }> {
  if (isFixturesMode()) {
    return {
      id: "fixture-invite-id",
      email: input.email,
      role: input.role,
      token: `fixture-token-${Date.now().toString(16)}`,
      expires_at: new Date(Date.now() + 7 * 86400_000).toISOString(),
    };
  }
  return callRpc("dash_create_invite", {
    p_email: input.email,
    p_role: input.role,
    p_org_id: input.org_id || null,
    p_new_org_name: input.new_org_name || null,
    p_client_type: input.client_type || null,
  });
}

export async function setUserActiveRpc(
  userId: string,
  isActive: boolean
): Promise<{ user_id: string; is_active: boolean }> {
  if (isFixturesMode()) {
    return { user_id: userId, is_active: isActive };
  }
  return callRpc("dash_set_user_active", {
    p_user: userId,
    p_active: isActive,
  });
}

export async function checkInviteRpc(token: string): Promise<InviteCheck> {
  if (isFixturesMode()) {
    return getFixtureInviteCheck(token);
  }
  const raw = await callRpc<unknown>("dash_check_invite", { p_token: token });
  return InviteCheckSchema.parse(raw);
}

export async function fetchSubscriptions(): Promise<SubscriptionsData> {
  if (isFixturesMode()) {
    return getFixtureSubscriptions();
  }
  const raw = await callRpc<unknown>("dash_subscriptions");
  return SubscriptionsDataSchema.parse(raw);
}

export async function fetchContracts(): Promise<ContractsData> {
  if (isFixturesMode()) {
    return getFixtureContracts();
  }
  const raw = await callRpc<unknown>("dash_contracts");
  return ContractsDataSchema.parse(raw);
}
