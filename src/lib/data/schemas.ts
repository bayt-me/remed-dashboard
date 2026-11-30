import { z } from "zod";

export const RoleSchema = z.enum(["ADMIN", "CLIENT"]);
export type Role = z.infer<typeof RoleSchema>;

export const ClientTypeSchema = z.enum(["BUSINESS_SUBSCRIBER", "DATA_BUYER"]);
export type ClientType = z.infer<typeof ClientTypeSchema>;

export const SessionUserSchema = z.object({
  user_id: z.string(),
  email: z.string(),
  full_name: z.string(),
  role: RoleSchema,
  is_active: z.boolean(),
  org_id: z.string().nullable(),
  org_name: z.string().nullable(),
  client_type: ClientTypeSchema.nullable(),
});
export type SessionUser = z.infer<typeof SessionUserSchema>;

export const MonthlyTrendItemSchema = z.object({
  month: z.string(),
  patients: z.coerce.number(),
  doses: z.coerce.number(),
  adherence_rate: z.coerce.number(),
});

export const TopMedicineItemSchema = z.object({
  medicine: z.string(),
  patients: z.coerce.number(),
  doses: z.coerce.number(),
  adherence_rate: z.coerce.number(),
});

export const AdminOverviewSchema = z.object({
  role: z.literal("ADMIN"),
  active_patients_30d: z.coerce.number(),
  doses_tracked: z.coerce.number(),
  avg_adherence: z.coerce.number(),
  avg_trust_score: z.coerce.number(),
  pending_requests: z.coerce.number(),
  pro_users: z.coerce.number(),
  est_mrr_php: z.coerce.number(),
  active_contracts: z.coerce.number(),
  monthly_trend: z.array(MonthlyTrendItemSchema),
  top_medicines: z.array(TopMedicineItemSchema),
  hidden_groups: z.coerce.number(),
  recent_pending_requests: z.array(
    z.object({
      id: z.string(),
      org_name: z.string(),
      client_type: ClientTypeSchema,
      medicines_count: z.coerce.number(),
      format: z.enum(["CSV", "XLSX"]),
      date_from: z.string(),
      date_to: z.string(),
      created_at: z.string(),
    })
  ),
});
export type AdminOverview = z.infer<typeof AdminOverviewSchema>;

export const ClientOverviewSchema = z.object({
  role: z.literal("CLIENT"),
  active_patients_30d: z.coerce.number(),
  doses_tracked: z.coerce.number(),
  avg_adherence: z.coerce.number(),
  avg_trust_score: z.coerce.number(),
  org_requests: z.object({
    total: z.coerce.number(),
    pending: z.coerce.number(),
    approved: z.coerce.number(),
    fulfilled: z.coerce.number(),
    rejected: z.coerce.number(),
  }),
  monthly_trend: z.array(MonthlyTrendItemSchema),
  top_medicines: z.array(TopMedicineItemSchema),
  hidden_groups: z.coerce.number(),
  recent_org_requests: z.array(
    z.object({
      id: z.string(),
      status: z.enum(["PENDING", "APPROVED", "REJECTED", "FULFILLED"]),
      format: z.enum(["CSV", "XLSX"]),
      date_from: z.string(),
      date_to: z.string(),
      created_at: z.string(),
    })
  ),
});
export type ClientOverview = z.infer<typeof ClientOverviewSchema>;

export const OverviewSchema = z.discriminatedUnion("role", [
  AdminOverviewSchema,
  ClientOverviewSchema,
]);
export type OverviewData = z.infer<typeof OverviewSchema>;

export const MiningDataSchema = z.object({
  date_from: z.string(),
  date_to: z.string(),
  top_medicines: z.array(TopMedicineItemSchema),
  dosage_forms: z.array(
    z.object({
      dosage_form: z.string(),
      patients: z.coerce.number(),
      doses: z.coerce.number(),
    })
  ),
  monthly: z.array(
    z.object({
      month: z.string(),
      patients: z.coerce.number(),
      prescriptions: z.coerce.number(),
      doses: z.coerce.number(),
      adherence_rate: z.coerce.number(),
    })
  ),
  adherence_by_medicine: z.array(
    z.object({
      medicine: z.string(),
      patients: z.coerce.number(),
      doses: z.coerce.number(),
      adherence_rate: z.coerce.number(),
      missed_rate: z.coerce.number(),
    })
  ),
  adherence_by_age_band: z.array(
    z.object({
      age_band: z.string(),
      patients: z.coerce.number(),
      doses: z.coerce.number(),
      adherence_rate: z.coerce.number(),
    })
  ),
  adherence_by_region: z.array(
    z.object({
      region: z.string(),
      patients: z.coerce.number(),
      doses: z.coerce.number(),
      adherence_rate: z.coerce.number(),
    })
  ),
  missed_heatmap: z.array(
    z.object({
      dow: z.coerce.number(),
      hour: z.coerce.number(),
      patients: z.coerce.number(),
      total_count: z.coerce.number(),
      missed_count: z.coerce.number(),
      missed_rate: z.coerce.number(),
    })
  ),
  hidden_groups: z.coerce.number(),
  avg_trust_score: z.coerce.number(),
  available_regions: z.array(z.string()),
  available_medicines: z.array(z.string()),
});
export type MiningData = z.infer<typeof MiningDataSchema>;

export const PipelineRunSchema = z.object({
  id: z.string(),
  started_at: z.string(),
  finished_at: z.string().nullable(),
  stage_counts: z.object({
    collect: z.coerce.number().default(0),
    deidentify: z.coerce.number().default(0),
    verify_passed: z.coerce.number().default(0),
    validate_passed: z.coerce.number().default(0),
    scored: z.coerce.number().default(0),
    protected_groups_suppressed: z.coerce.number().default(0),
    protected_rows_suppressed: z.coerce.number().optional().default(0),
  }),
  failure_reasons: z.object({
    future_timestamp: z.coerce.number().default(0),
    too_old: z.coerce.number().default(0),
    logged_before_scheduled: z.coerce.number().default(0),
    empty_dose: z.coerce.number().default(0),
    duplicate: z.coerce.number().default(0),
    unverified_medicine: z.coerce.number().default(0),
  }),
  catalog_fallback: z.boolean().default(false),
});
export type PipelineRun = z.infer<typeof PipelineRunSchema>;

export const PipelineStatusSchema = z.object({
  latest: PipelineRunSchema.nullable(),
  runs: z.array(PipelineRunSchema),
});
export type PipelineStatus = z.infer<typeof PipelineStatusSchema>;

export const DataRequestStatusSchema = z.enum([
  "PENDING",
  "APPROVED",
  "REJECTED",
  "FULFILLED",
]);
export type DataRequestStatus = z.infer<typeof DataRequestStatusSchema>;

export const DataRequestItemSchema = z.object({
  id: z.string(),
  org_id: z.string(),
  org_name: z.string(),
  client_type: ClientTypeSchema.optional(),
  requested_by_name: z.string().optional(),
  medicines: z.array(z.string()),
  dosage_forms: z.array(z.string()),
  metrics: z.array(z.string()),
  group_by: z.array(z.string()),
  date_from: z.string(),
  date_to: z.string(),
  regions: z.array(z.string()),
  purpose: z.string(),
  format: z.enum(["CSV", "XLSX"]),
  status: DataRequestStatusSchema,
  admin_note: z.string().nullable(),
  reviewed_at: z.string().nullable(),
  fulfilled_at: z.string().nullable(),
  created_at: z.string(),
});
export type DataRequestItem = z.infer<typeof DataRequestItemSchema>;

export const DataRequestsListSchema = z.object({
  requests: z.array(DataRequestItemSchema),
});

export const RequestExportSchema = z.object({
  request_id: z.string(),
  format: z.enum(["CSV", "XLSX"]),
  columns: z.array(z.string()),
  rows: z.array(z.record(z.string(), z.union([z.string(), z.number(), z.null()]))),
  row_count: z.coerce.number(),
  hidden_groups: z.coerce.number(),
});
export type RequestExport = z.infer<typeof RequestExportSchema>;

export const UsersInvitesSchema = z.object({
  users: z.array(
    z.object({
      user_id: z.string(),
      email: z.string(),
      full_name: z.string(),
      role: RoleSchema,
      is_active: z.boolean(),
      org_id: z.string().nullable(),
      org_name: z.string().nullable(),
      client_type: ClientTypeSchema.nullable(),
      created_at: z.string(),
    })
  ),
  invites: z.array(
    z.object({
      id: z.string(),
      email: z.string(),
      role: RoleSchema,
      org_id: z.string().nullable(),
      org_name: z.string().nullable(),
      client_type: ClientTypeSchema.nullable(),
      token: z.string(),
      expires_at: z.string(),
      accepted_at: z.string().nullable(),
      created_at: z.string(),
    })
  ),
  organizations: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      client_type: ClientTypeSchema,
    })
  ),
});
export type UsersInvitesData = z.infer<typeof UsersInvitesSchema>;

export const InviteCheckSchema = z.object({
  valid: z.boolean(),
  reason: z.string().optional(),
  email: z.string().optional(),
  role: RoleSchema.optional(),
  org_name: z.string().nullable().optional(),
  client_type: ClientTypeSchema.nullable().optional(),
  expires_at: z.string().optional(),
});
export type InviteCheck = z.infer<typeof InviteCheckSchema>;

export const SubscriptionsDataSchema = z.object({
  free_users: z.coerce.number(),
  pro_users: z.coerce.number(),
  total_users: z.coerce.number(),
  real_free_users: z.coerce.number(),
  real_pro_users: z.coerce.number(),
  conversion_rate: z.coerce.number(),
  pro_price_php: z.coerce.number(),
  est_mrr_php: z.coerce.number(),
  monthly_trend: z.array(
    z.object({
      month: z.string(),
      signups: z.coerce.number(),
      upgrades: z.coerce.number(),
      downgrades: z.coerce.number(),
      net_pro_change: z.coerce.number(),
    })
  ),
});
export type SubscriptionsData = z.infer<typeof SubscriptionsDataSchema>;

export const ContractsDataSchema = z.object({
  contracts: z.array(
    z.object({
      id: z.string(),
      partner_name: z.string(),
      partner_type: z.enum(["B2B", "B2G"]),
      org_id: z.string().nullable(),
      org_name: z.string().nullable(),
      value_php: z.coerce.number(),
      start_date: z.string(),
      end_date: z.string(),
      status: z.enum(["DRAFT", "ACTIVE", "EXPIRED", "TERMINATED"]),
      is_demo: z.boolean(),
    })
  ),
  totals: z.object({
    total_count: z.coerce.number(),
    active_count: z.coerce.number(),
    active_value_php: z.coerce.number(),
    b2b_active_value_php: z.coerce.number(),
    b2g_active_value_php: z.coerce.number(),
    expiring_60d_count: z.coerce.number(),
  }),
});
export type ContractsData = z.infer<typeof ContractsDataSchema>;

// Form validation schemas
export const ALLOWED_METRICS = [
  { id: "patient_count", label: "Distinct Patients (k >= 5)" },
  { id: "dose_count", label: "Total Doses Logged" },
  { id: "adherence_rate", label: "Adherence Rate (%)" },
  { id: "missed_dose_rate", label: "Missed Dose Rate (%)" },
] as const;

export const ALLOWED_GROUP_BY = [
  { id: "medicine", label: "Medicine" },
  { id: "dosage_form", label: "Dosage Form" },
  { id: "month", label: "Month" },
  { id: "age_band", label: "Age Band" },
  { id: "region", label: "Region" },
  { id: "sex", label: "Sex" },
] as const;

export const ALLOWED_DOSAGE_FORMS = [
  "tablet",
  "capsule",
  "syrup",
  "inhaler",
  "injection",
] as const;

export const CreateDataRequestInputSchema = z
  .object({
    medicines: z.array(z.string()).default([]),
    dosage_forms: z.array(z.string()).default([]),
    metrics: z
      .array(
        z.enum([
          "patient_count",
          "dose_count",
          "adherence_rate",
          "missed_dose_rate",
        ])
      )
      .min(1, "Select at least one metric."),
    group_by: z
      .array(
        z.enum(["medicine", "dosage_form", "month", "age_band", "region", "sex"])
      )
      .min(1, "Select at least one grouping dimension."),
    date_from: z.string().min(10, "Start date is required."),
    date_to: z.string().min(10, "End date is required."),
    regions: z.array(z.string()).default([]),
    purpose: z
      .string()
      .trim()
      .min(20, "Describe your research or operational purpose (at least 20 characters)."),
    format: z.enum(["CSV", "XLSX"]).default("CSV"),
  })
  .refine((d) => d.date_to >= d.date_from, {
    message: "End date must be on or after start date.",
    path: ["date_to"],
  });

export type CreateDataRequestInput = z.infer<
  typeof CreateDataRequestInputSchema
>;
