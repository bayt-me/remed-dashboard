-- ============================================================================
-- cleanup_demo.sql
-- Removes all synthetic demo records (`is_demo = TRUE`) while preserving real
-- mobile app data, real dashboard users, real invites, and real requests.
-- Re-runs analytics.refresh_from_app() afterwards so counts reflect real data.
-- ============================================================================

DELETE FROM dashboard.data_requests WHERE is_demo = TRUE;
DELETE FROM dashboard.contracts WHERE is_demo = TRUE;
DELETE FROM analytics.subscription_events WHERE is_demo = TRUE;
DELETE FROM analytics.dose_events WHERE is_demo = TRUE;
DELETE FROM analytics.raw_dose_events WHERE is_demo = TRUE;
DELETE FROM analytics.patients WHERE is_demo = TRUE;
DELETE FROM analytics.medicines WHERE is_demo = TRUE;

-- Only remove demo organizations that have no real users or requests attached
DELETE FROM dashboard.organizations o
WHERE o.is_demo = TRUE
  AND NOT EXISTS (SELECT 1 FROM dashboard.dashboard_users du WHERE du.org_id = o.id)
  AND NOT EXISTS (SELECT 1 FROM dashboard.invites i WHERE i.org_id = o.id)
  AND NOT EXISTS (SELECT 1 FROM dashboard.data_requests r WHERE r.org_id = o.id);

SELECT analytics.refresh_from_app();
