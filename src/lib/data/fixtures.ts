import type {
  AdminOverview,
  ClientOverview,
  ContractsData,
  DataRequestItem,
  InviteCheck,
  MiningData,
  PipelineStatus,
  RequestExport,
  SessionUser,
  SubscriptionsData,
  UsersInvitesData,
} from "./schemas";

const DEMO_REGIONS = [
  "NCR",
  "Region IV-A",
  "Region III",
  "Region VII",
  "Region VI",
  "Region XI",
  "Region I",
  "Region V",
  "Region X",
  "CAR",
];

const DEMO_MEDICINES = [
  "Amlodipine",
  "Losartan",
  "Metformin",
  "Atorvastatin",
  "Paracetamol",
  "Amoxicillin",
  "Salbutamol",
  "Omeprazole",
  "Metoprolol",
  "Gliclazide",
  "Simvastatin",
  "Cetirizine",
  "Ibuprofen",
  "Mefenamic acid",
  "Losartan+HCTZ",
  "Insulin glargine",
  "Carvedilol",
  "Clopidogrel",
  "Aspirin",
  "Furosemide",
];

export function getFixtureUser(): SessionUser {
  const role =
    (process.env.DEMO_ROLE || "admin").toUpperCase() === "CLIENT"
      ? "CLIENT"
      : "ADMIN";

  if (role === "CLIENT") {
    return {
      user_id: "00000000-0000-0000-0000-000000000002",
      email: "partner@mercuryhealth.ph",
      full_name: "Dr. Elena Santos",
      role: "CLIENT",
      is_active: true,
      org_id: "11111111-1111-1111-1111-111111111101",
      org_name: "Mercury Health Analytics",
      client_type: "BUSINESS_SUBSCRIBER",
    };
  }

  return {
    user_id: "00000000-0000-0000-0000-000000000001",
    email: "admin@remed.ph",
    full_name: "REMED Platform Admin",
    role: "ADMIN",
    is_active: true,
    org_id: null,
    org_name: null,
    client_type: null,
  };
}

const MONTHLY_TREND = [
  { month: "2026-09", patients: 268, doses: 14120, adherence_rate: 79.4 },
  { month: "2026-10", patients: 289, doses: 15890, adherence_rate: 81.1 },
  { month: "2026-11", patients: 296, doses: 16440, adherence_rate: 82.6 },
];

const TOP_MEDS = [
  { medicine: "Amlodipine", patients: 76, doses: 5620, adherence_rate: 84.2 },
  { medicine: "Losartan", patients: 71, doses: 5210, adherence_rate: 83.1 },
  { medicine: "Metformin", patients: 68, doses: 4980, adherence_rate: 79.6 },
  { medicine: "Atorvastatin", patients: 61, doses: 4320, adherence_rate: 85.0 },
  { medicine: "Paracetamol", patients: 54, doses: 3640, adherence_rate: 76.8 },
  { medicine: "Omeprazole", patients: 49, doses: 3410, adherence_rate: 81.5 },
  { medicine: "Metoprolol", patients: 44, doses: 3090, adherence_rate: 82.4 },
  { medicine: "Gliclazide", patients: 41, doses: 2870, adherence_rate: 78.9 },
  { medicine: "Amoxicillin", patients: 38, doses: 2510, adherence_rate: 74.3 },
  { medicine: "Salbutamol", patients: 34, doses: 2290, adherence_rate: 77.2 },
];

export function getFixtureOverview(role: "ADMIN" | "CLIENT"): AdminOverview | ClientOverview {
  if (role === "CLIENT") {
    return {
      role: "CLIENT",
      active_patients_30d: 296,
      doses_tracked: 46450,
      avg_adherence: 81.2,
      avg_trust_score: 96.4,
      org_requests: {
        total: 3,
        pending: 1,
        approved: 1,
        fulfilled: 0,
        rejected: 1,
      },
      monthly_trend: MONTHLY_TREND,
      top_medicines: TOP_MEDS.slice(0, 6),
      hidden_groups: 4,
      recent_org_requests: [
        {
          id: "22222222-2222-2222-2222-222222222201",
          status: "PENDING",
          format: "CSV",
          date_from: "2026-09-01",
          date_to: "2026-11-30",
          created_at: "2026-11-29T08:15:00Z",
        },
        {
          id: "22222222-2222-2222-2222-222222222202",
          status: "APPROVED",
          format: "XLSX",
          date_from: "2026-09-01",
          date_to: "2026-11-30",
          created_at: "2026-11-27T11:30:00Z",
        },
      ],
    };
  }

  return {
    role: "ADMIN",
    active_patients_30d: 296,
    doses_tracked: 46450,
    avg_adherence: 81.2,
    avg_trust_score: 96.4,
    pending_requests: 1,
    pro_users: 74,
    est_mrr_php: 11026,
    active_contracts: 5,
    monthly_trend: MONTHLY_TREND,
    top_medicines: TOP_MEDS.slice(0, 6),
    hidden_groups: 4,
    recent_pending_requests: [
      {
        id: "22222222-2222-2222-2222-222222222201",
        org_name: "Mercury Health Analytics",
        client_type: "BUSINESS_SUBSCRIBER",
        medicines_count: 4,
        format: "CSV",
        date_from: "2026-09-01",
        date_to: "2026-11-30",
        created_at: "2026-11-29T08:15:00Z",
      },
    ],
  };
}

export function getFixtureMining(params?: {
  from?: string;
  to?: string;
  regions?: string[];
  medicines?: string[];
}): MiningData {
  const medFilter = params?.medicines?.length ? new Set(params.medicines) : null;
  const regFilter = params?.regions?.length ? new Set(params.regions) : null;

  const filteredMeds = medFilter
    ? TOP_MEDS.filter((m) => medFilter.has(m.medicine))
    : TOP_MEDS;

  const allRegions = [
    { region: "NCR", patients: 91, doses: 14120, adherence_rate: 83.4 },
    { region: "Region IV-A", patients: 61, doses: 9420, adherence_rate: 81.8 },
    { region: "Region III", patients: 48, doses: 7310, adherence_rate: 80.5 },
    { region: "Region VII", patients: 28, doses: 4290, adherence_rate: 82.1 },
    { region: "Region VI", patients: 21, doses: 3260, adherence_rate: 79.7 },
    { region: "Region XI", patients: 18, doses: 2790, adherence_rate: 80.2 },
    { region: "Region I", patients: 12, doses: 1840, adherence_rate: 78.6 },
    { region: "Region V", patients: 9, doses: 1390, adherence_rate: 77.9 },
    { region: "Region X", patients: 7, doses: 1090, adherence_rate: 79.1 },
    { region: "CAR", patients: 5, doses: 940, adherence_rate: 76.5 },
  ];

  const filteredRegions = regFilter
    ? allRegions.filter((r) => regFilter.has(r.region))
    : allRegions;

  const missedHeatmap: MiningData["missed_heatmap"] = [];
  const activeHours = [7, 8, 9, 19, 20, 21, 22];
  for (let dow = 0; dow < 7; dow++) {
    for (const hour of activeHours) {
      const isEvening = hour >= 19;
      const isWeekend = dow === 0 || dow === 6;
      const baseRate = isEvening ? 21.5 : 9.2;
      const rate = Number(
        (baseRate + (isWeekend ? 3.4 : 0) + ((dow + hour) % 4) * 0.8).toFixed(1)
      );
      const total = isEvening ? 420 : 680;
      missedHeatmap.push({
        dow,
        hour,
        patients: isEvening ? 58 : 84,
        total_count: total,
        missed_count: Math.round((total * rate) / 100),
        missed_rate: rate,
      });
    }
  }

  return {
    date_from: params?.from || "2026-09-01",
    date_to: params?.to || "2026-11-30",
    top_medicines: filteredMeds,
    dosage_forms: [
      { dosage_form: "tablet", patients: 282, doses: 34210 },
      { dosage_form: "capsule", patients: 141, doses: 7890 },
      { dosage_form: "syrup", patients: 46, doses: 2110 },
      { dosage_form: "inhaler", patients: 34, doses: 1380 },
      { dosage_form: "injection", patients: 19, doses: 860 },
    ],
    monthly: [
      { month: "2026-09", patients: 268, prescriptions: 492, doses: 14120, adherence_rate: 79.4 },
      { month: "2026-10", patients: 289, prescriptions: 534, doses: 15890, adherence_rate: 81.1 },
      { month: "2026-11", patients: 296, prescriptions: 548, doses: 16440, adherence_rate: 82.6 },
    ],
    adherence_by_medicine: filteredMeds.map((m) => ({
      ...m,
      missed_rate: Number((100 - m.adherence_rate - 5.5).toFixed(1)),
    })),
    adherence_by_age_band: [
      { age_band: "18-29", patients: 42, doses: 6180, adherence_rate: 76.2 },
      { age_band: "30-44", patients: 61, doses: 9410, adherence_rate: 79.8 },
      { age_band: "45-59", patients: 90, doses: 14230, adherence_rate: 82.9 },
      { age_band: "60-74", patients: 72, doses: 11380, adherence_rate: 84.1 },
      { age_band: "75+", patients: 35, doses: 5250, adherence_rate: 80.7 },
    ],
    adherence_by_region: filteredRegions,
    missed_heatmap: missedHeatmap,
    hidden_groups: 7,
    avg_trust_score: 96.4,
    available_regions: DEMO_REGIONS,
    available_medicines: DEMO_MEDICINES,
  };
}

export function getFixturePipeline(): PipelineStatus {
  const latest = {
    id: "33333333-3333-3333-3333-333333333301",
    started_at: "2026-11-30T08:00:00Z",
    finished_at: "2026-11-30T08:00:03Z",
    stage_counts: {
      collect: 47290,
      deidentify: 47290,
      verify_passed: 47150,
      validate_passed: 46590,
      scored: 46590,
      protected_groups_suppressed: 18,
      protected_rows_suppressed: 642,
    },
    failure_reasons: {
      future_timestamp: 180,
      too_old: 90,
      logged_before_scheduled: 120,
      empty_dose: 150,
      duplicate: 160,
      unverified_medicine: 140,
    },
    catalog_fallback: false,
  };

  return {
    latest,
    runs: [
      latest,
      {
        ...latest,
        id: "33333333-3333-3333-3333-333333333300",
        started_at: "2026-11-29T08:00:00Z",
        finished_at: "2026-11-29T08:00:02Z",
      },
    ],
  };
}

export const FIXTURE_REQUESTS: DataRequestItem[] = [
  {
    id: "22222222-2222-2222-2222-222222222201",
    org_id: "11111111-1111-1111-1111-111111111101",
    org_name: "Mercury Health Analytics",
    client_type: "BUSINESS_SUBSCRIBER",
    requested_by_name: "Dr. Elena Santos",
    medicines: ["Amlodipine", "Losartan", "Metformin", "Atorvastatin"],
    dosage_forms: ["tablet"],
    metrics: ["patient_count", "dose_count", "adherence_rate", "missed_dose_rate"],
    group_by: ["medicine", "region"],
    date_from: "2026-09-01",
    date_to: "2026-11-30",
    regions: ["NCR", "Region IV-A", "Region III"],
    purpose:
      "Quarterly chronic-care refill and regional adherence benchmark study for Metro Manila and Luzon pharmacy branches.",
    format: "CSV",
    status: "PENDING",
    admin_note: null,
    reviewed_at: null,
    fulfilled_at: null,
    created_at: "2026-11-29T08:15:00Z",
  },
  {
    id: "22222222-2222-2222-2222-222222222202",
    org_id: "11111111-1111-1111-1111-111111111101",
    org_name: "PhilHealth Research Unit (Demo)",
    client_type: "DATA_BUYER",
    requested_by_name: "Demo Partner",
    medicines: ["Metformin", "Gliclazide", "Amlodipine", "Losartan"],
    dosage_forms: ["tablet"],
    metrics: ["patient_count", "dose_count", "adherence_rate"],
    group_by: ["medicine", "month", "age_band"],
    date_from: "2026-09-01",
    date_to: "2026-11-30",
    regions: [],
    purpose:
      "Evaluation of outpatient maintenance medication adherence rates across age bands for benefit package planning.",
    format: "XLSX",
    status: "APPROVED",
    admin_note:
      "Approved under k>=5 de-identification policy for Q4 outpatient adherence review.",
    reviewed_at: "2026-11-28T06:00:00Z",
    fulfilled_at: null,
    created_at: "2026-11-27T11:30:00Z",
  },
  {
    id: "22222222-2222-2222-2222-222222222203",
    org_id: "11111111-1111-1111-1111-111111111102",
    org_name: "Unilab Formulary Insights",
    client_type: "BUSINESS_SUBSCRIBER",
    requested_by_name: "Demo Partner",
    medicines: ["Lagundi", "Salbutamol"],
    dosage_forms: ["syrup", "inhaler"],
    metrics: ["patient_count", "missed_dose_rate"],
    group_by: ["medicine", "region", "age_band", "sex"],
    date_from: "2026-11-01",
    date_to: "2026-11-30",
    regions: ["CAR"],
    purpose:
      "Granular CAR respiratory utilization breakdown across sex and age groups for seasonal stocking.",
    format: "CSV",
    status: "REJECTED",
    admin_note:
      "Rejected: narrow region + 4-way grouping produces too few cohorts clearing k>=5 privacy threshold. Please broaden date range or regions.",
    reviewed_at: "2026-11-25T09:10:00Z",
    fulfilled_at: null,
    created_at: "2026-11-24T14:20:00Z",
  },
];

export function getFixtureRequestExport(id: string): RequestExport {
  const req = FIXTURE_REQUESTS.find((r) => r.id === id) ?? FIXTURE_REQUESTS[1];
  return {
    request_id: req.id,
    format: req.format,
    columns: ["medicine", "region", "patient_count", "dose_count", "adherence_rate"],
    rows: [
      { medicine: "Amlodipine", region: "NCR", patient_count: 26, dose_count: 1920, adherence_rate: 84.5 },
      { medicine: "Amlodipine", region: "Region IV-A", patient_count: 18, dose_count: 1340, adherence_rate: 83.2 },
      { medicine: "Losartan", region: "NCR", patient_count: 24, dose_count: 1790, adherence_rate: 83.8 },
      { medicine: "Metformin", region: "NCR", patient_count: 22, dose_count: 1610, adherence_rate: 79.9 },
      { medicine: "Metformin", region: "Region III", patient_count: 11, dose_count: 820, adherence_rate: 78.4 },
    ],
    row_count: 5,
    hidden_groups: 3,
  };
}

export function getFixtureUsersInvites(): UsersInvitesData {
  return {
    users: [
      {
        user_id: "00000000-0000-0000-0000-000000000001",
        email: "admin@remed.ph",
        full_name: "REMED Platform Admin",
        role: "ADMIN",
        is_active: true,
        org_id: null,
        org_name: null,
        client_type: null,
        created_at: "2026-11-01T08:00:00Z",
      },
      {
        user_id: "00000000-0000-0000-0000-000000000002",
        email: "partner@mercuryhealth.ph",
        full_name: "Dr. Elena Santos",
        role: "CLIENT",
        is_active: true,
        org_id: "11111111-1111-1111-1111-111111111101",
        org_name: "Mercury Health Analytics",
        client_type: "BUSINESS_SUBSCRIBER",
        created_at: "2026-11-12T10:20:00Z",
      },
      {
        user_id: "00000000-0000-0000-0000-000000000003",
        email: "research@philhealth-demo.gov.ph",
        full_name: "Marco Reyes",
        role: "CLIENT",
        is_active: true,
        org_id: "11111111-1111-1111-1111-111111111103",
        org_name: "PhilHealth Research Unit (Demo)",
        client_type: "DATA_BUYER",
        created_at: "2026-11-18T14:45:00Z",
      },
    ],
    invites: [
      {
        id: "44444444-4444-4444-4444-444444444401",
        email: "analyst@unilab-demo.ph",
        role: "CLIENT",
        org_id: "11111111-1111-1111-1111-111111111102",
        org_name: "Unilab Formulary Insights",
        client_type: "BUSINESS_SUBSCRIBER",
        token: "demo-invite-token-sample-0001",
        expires_at: "2026-12-07T08:00:00Z",
        accepted_at: null,
        created_at: "2026-11-30T08:00:00Z",
      },
    ],
    organizations: [
      { id: "11111111-1111-1111-1111-111111111101", name: "Mercury Health Analytics", client_type: "BUSINESS_SUBSCRIBER" },
      { id: "11111111-1111-1111-1111-111111111102", name: "Unilab Formulary Insights", client_type: "BUSINESS_SUBSCRIBER" },
      { id: "11111111-1111-1111-1111-111111111103", name: "PhilHealth Research Unit (Demo)", client_type: "DATA_BUYER" },
      { id: "11111111-1111-1111-1111-111111111104", name: "DOH Epidemiology Data Desk (Demo)", client_type: "DATA_BUYER" },
    ],
  };
}

export function getFixtureInviteCheck(token: string): InviteCheck {
  if (!token) {
    return { valid: false, reason: "Missing invite token." };
  }
  return {
    valid: true,
    email: "analyst@unilab-demo.ph",
    role: "CLIENT",
    org_name: "Unilab Formulary Insights",
    client_type: "BUSINESS_SUBSCRIBER",
    expires_at: "2026-12-07T08:00:00Z",
  };
}

export function getFixtureSubscriptions(): SubscriptionsData {
  return {
    free_users: 206,
    pro_users: 74,
    total_users: 280,
    real_free_users: 0,
    real_pro_users: 0,
    conversion_rate: 26.4,
    pro_price_php: 149,
    est_mrr_php: 11026,
    monthly_trend: [
      { month: "2025-12", signups: 18, upgrades: 4, downgrades: 0, net_pro_change: 4 },
      { month: "2026-01", signups: 22, upgrades: 6, downgrades: 1, net_pro_change: 5 },
      { month: "2026-02", signups: 20, upgrades: 7, downgrades: 1, net_pro_change: 6 },
      { month: "2026-03", signups: 25, upgrades: 9, downgrades: 2, net_pro_change: 7 },
      { month: "2026-04", signups: 24, upgrades: 8, downgrades: 2, net_pro_change: 6 },
      { month: "2026-05", signups: 27, upgrades: 10, downgrades: 2, net_pro_change: 8 },
      { month: "2026-06", signups: 23, upgrades: 8, downgrades: 3, net_pro_change: 5 },
      { month: "2026-07", signups: 26, upgrades: 9, downgrades: 2, net_pro_change: 7 },
      { month: "2026-08", signups: 28, upgrades: 11, downgrades: 3, net_pro_change: 8 },
      { month: "2026-09", signups: 24, upgrades: 9, downgrades: 3, net_pro_change: 6 },
      { month: "2026-10", signups: 22, upgrades: 9, downgrades: 2, net_pro_change: 7 },
      { month: "2026-11", signups: 21, upgrades: 8, downgrades: 3, net_pro_change: 5 },
    ],
  };
}

export function getFixtureContracts(): ContractsData {
  return {
    contracts: [
      {
        id: "55555555-5555-5555-5555-555555555501",
        partner_name: "DOH Epidemiology Data Desk (Demo)",
        partner_type: "B2G",
        org_id: "11111111-1111-1111-1111-111111111104",
        org_name: "DOH Epidemiology Data Desk (Demo)",
        value_php: 3000000,
        start_date: "2026-10-01",
        end_date: "2027-10-01",
        status: "ACTIVE",
        is_demo: true,
      },
      {
        id: "55555555-5555-5555-5555-555555555502",
        partner_name: "PhilHealth Research Unit (Demo)",
        partner_type: "B2G",
        org_id: "11111111-1111-1111-1111-111111111103",
        org_name: "PhilHealth Research Unit (Demo)",
        value_php: 2850000,
        start_date: "2026-04-04",
        end_date: "2027-01-14",
        status: "ACTIVE",
        is_demo: true,
      },
      {
        id: "55555555-5555-5555-5555-555555555503",
        partner_name: "Unilab Formulary Insights",
        partner_type: "B2B",
        org_id: "11111111-1111-1111-1111-111111111102",
        org_name: "Unilab Formulary Insights",
        value_php: 2200000,
        start_date: "2026-09-01",
        end_date: "2027-09-01",
        status: "ACTIVE",
        is_demo: true,
      },
      {
        id: "55555555-5555-5555-5555-555555555504",
        partner_name: "Mercury Health Analytics",
        partner_type: "B2B",
        org_id: "11111111-1111-1111-1111-111111111101",
        org_name: "Mercury Health Analytics",
        value_php: 1450000,
        start_date: "2026-06-03",
        end_date: "2027-06-03",
        status: "ACTIVE",
        is_demo: true,
      },
      {
        id: "55555555-5555-5555-5555-555555555505",
        partner_name: "Southstar Pharmacy Network",
        partner_type: "B2B",
        org_id: null,
        org_name: null,
        value_php: 780000,
        start_date: "2026-02-03",
        end_date: "2026-12-25",
        status: "ACTIVE",
        is_demo: true,
      },
      {
        id: "55555555-5555-5555-5555-555555555506",
        partner_name: "MakatiMed Clinical Pharmacy",
        partner_type: "B2B",
        org_id: null,
        org_name: null,
        value_php: 520000,
        start_date: "2026-12-15",
        end_date: "2027-12-15",
        status: "DRAFT",
        is_demo: true,
      },
      {
        id: "55555555-5555-5555-5555-555555555507",
        partner_name: "QC Local Health Office Pilot",
        partner_type: "B2G",
        org_id: null,
        org_name: null,
        value_php: 360000,
        start_date: "2025-10-06",
        end_date: "2026-10-06",
        status: "EXPIRED",
        is_demo: true,
      },
      {
        id: "55555555-5555-5555-5555-555555555508",
        partner_name: "Visayas Generic Pharma Co.",
        partner_type: "B2B",
        org_id: null,
        org_name: null,
        value_php: 250000,
        start_date: "2025-11-15",
        end_date: "2026-08-02",
        status: "TERMINATED",
        is_demo: true,
      },
    ],
    totals: {
      total_count: 8,
      active_count: 5,
      active_value_php: 10280000,
      b2b_active_value_php: 4430000,
      b2g_active_value_php: 5850000,
      expiring_60d_count: 2,
    },
  };
}
