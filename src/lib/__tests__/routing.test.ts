import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { getDashboardHome, isPublicPathname } from "../routing.ts";

describe("isPublicPathname", () => {
  it("allows exact root path without opening protected routes", () => {
    assert.equal(isPublicPathname("/"), true);
    assert.equal(isPublicPathname("/admin"), false);
    assert.equal(isPublicPathname("/admin/mining"), false);
    assert.equal(isPublicPathname("/client"), false);
    assert.equal(isPublicPathname("/client/requests"), false);
  });

  it("allows /login and /signup exact and nested paths only", () => {
    assert.equal(isPublicPathname("/login"), true);
    assert.equal(isPublicPathname("/login/callback"), true);
    assert.equal(isPublicPathname("/signup"), true);
    assert.equal(isPublicPathname("/signup/step-2"), true);
    assert.equal(isPublicPathname("/login-evil"), false);
    assert.equal(isPublicPathname("/signup-test"), false);
  });
});

describe("getDashboardHome", () => {
  it("routes by role or falls back to /login", () => {
    assert.equal(getDashboardHome("ADMIN"), "/admin");
    assert.equal(getDashboardHome("CLIENT"), "/client");
    assert.equal(getDashboardHome(null), "/login");
    assert.equal(getDashboardHome(undefined), "/login");
  });
});
