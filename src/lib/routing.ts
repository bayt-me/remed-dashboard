import type { Role } from "./data/schemas";

const PUBLIC_EXACT_PATHS = ["/"];
const PUBLIC_PREFIX_PATHS = ["/login", "/signup"];

/**
 * Returns true if the pathname is accessible without an authenticated session.
 * Root "/" is matched strictly so protected paths like "/admin" stay gated.
 */
export function isPublicPathname(pathname: string): boolean {
  if (PUBLIC_EXACT_PATHS.includes(pathname)) {
    return true;
  }

  return PUBLIC_PREFIX_PATHS.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}

/**
 * Resolves the destination route for a visitor's "Go to Dashboard" action.
 */
export function getDashboardHome(
  role?: Role | null
): "/admin" | "/client" | "/login" {
  if (role === "ADMIN") return "/admin";
  if (role === "CLIENT") return "/client";
  return "/login";
}
