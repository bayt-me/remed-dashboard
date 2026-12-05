"use client";

import { useState } from "react";
import Link, { useLinkStatus } from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  Briefcase,
  CreditCard,
  Database,
  FileCheck2,
  FilePlus2,
  LayoutDashboard,
  Loader2,
  LogOut,
  Pill,
  Search,
  ShieldCheck,
  Users,
} from "lucide-react";
import type { SessionUser } from "@/lib/data/schemas";
import { signOutAction } from "@/lib/actions/auth";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";

interface NavItem {
  title: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

const ADMIN_NAV: NavItem[] = [
  { title: "Overview", href: "/admin", icon: LayoutDashboard },
  { title: "Medication Mining", href: "/admin/mining", icon: Pill },
  { title: "Data Trust Pipeline", href: "/admin/pipeline", icon: ShieldCheck },
  { title: "Data Requests", href: "/admin/requests", icon: FileCheck2 },
  { title: "Users & Invites", href: "/admin/users", icon: Users },
  { title: "Subscriptions", href: "/admin/subscriptions", icon: CreditCard },
  { title: "Contracts", href: "/admin/contracts", icon: Briefcase },
];

const CLIENT_NAV: NavItem[] = [
  { title: "Overview", href: "/client", icon: LayoutDashboard },
  { title: "Medication Mining", href: "/client/mining", icon: Pill },
  { title: "Request Data", href: "/client/request", icon: FilePlus2 },
  { title: "My Requests", href: "/client/requests", icon: Database },
];

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("") || "RM";
}

function formatClientType(ct: SessionUser["client_type"]): string {
  if (ct === "BUSINESS_SUBSCRIBER") return "Business Subscriber";
  if (ct === "DATA_BUYER") return "Data Buyer";
  return "Partner";
}

function NavLinkPendingIndicator() {
  const { pending } = useLinkStatus();
  return (
    <Loader2
      aria-hidden
      className={`ml-auto h-3.5 w-3.5 shrink-0 animate-spin text-primary transition-opacity duration-150 ${
        pending ? "opacity-100" : "opacity-0"
      }`}
    />
  );
}

function AppSidebarNav({
  navItems,
  pathname,
  effectivePath,
  onNavigate,
}: {
  navItems: NavItem[];
  pathname: string;
  effectivePath: string;
  onNavigate: (href: string) => void;
}) {
  const { isMobile, setOpenMobile } = useSidebar();

  return (
    <SidebarMenu className="gap-1">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isRoot = item.href === "/admin" || item.href === "/client";
        const active = isRoot
          ? effectivePath === item.href
          : effectivePath === item.href ||
            effectivePath.startsWith(`${item.href}/`);
        return (
          <SidebarMenuItem key={item.href}>
            <SidebarMenuButton
              isActive={active}
              render={
                <Link
                  href={item.href}
                  onClick={() => {
                    if (isMobile) setOpenMobile(false);
                    if (item.href !== pathname) onNavigate(item.href);
                  }}
                />
              }
              className="h-9 rounded-lg px-3 font-medium"
            >
              <Icon className="h-4 w-4" />
              <span>{item.title}</span>
              <NavLinkPendingIndicator />
            </SidebarMenuButton>
          </SidebarMenuItem>
        );
      })}
    </SidebarMenu>
  );
}

export function AppShell({
  user,
  fixturesMode,
  children,
}: {
  user: SessionUser;
  fixturesMode?: boolean;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [navTarget, setNavTarget] = useState<{
    from: string;
    to: string;
  } | null>(null);
  const navItems = user.role === "ADMIN" ? ADMIN_NAV : CLIENT_NAV;

  // Clear optimistic highlight automatically once pathname updates.
  const isNavigating =
    navTarget !== null &&
    navTarget.from === pathname &&
    navTarget.to !== pathname;
  const effectivePath = isNavigating ? navTarget.to : pathname;

  function handleNavigate(href: string) {
    setNavTarget({ from: pathname, to: href });
  }

  return (
    <SidebarProvider>
      <Sidebar className="border-r border-border bg-sidebar">
        <SidebarHeader className="px-4 py-4">
          <Link
            href={user.role === "ADMIN" ? "/admin" : "/client"}
            onClick={() => {
              const homeHref = user.role === "ADMIN" ? "/admin" : "/client";
              if (homeHref !== pathname) handleNavigate(homeHref);
            }}
            className="flex items-center gap-2.5"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-xs">
              <Activity className="h-5 w-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-base font-bold tracking-tight text-foreground">
                REMED
              </span>
              <span className="text-[11px] font-medium text-muted-foreground">
                Medication Intelligence
              </span>
            </div>
          </Link>
        </SidebarHeader>

        <Separator />

        <SidebarContent className="px-2 py-3">
          <SidebarGroup>
            <SidebarGroupLabel className="px-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              {user.role === "ADMIN" ? "Administration" : "Partner Portal"}
            </SidebarGroupLabel>
            <SidebarGroupContent className="mt-1">
              <AppSidebarNav
                navItems={navItems}
                pathname={pathname}
                effectivePath={effectivePath}
                onNavigate={handleNavigate}
              />
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>

        <SidebarFooter className="border-t border-border p-3">
          <div className="rounded-lg bg-muted/60 px-3 py-2.5 text-xs">
            <div className="flex items-center gap-1.5 font-semibold text-foreground">
              <ShieldCheck className="h-3.5 w-3.5 text-primary" />
              <span>k-Anonymity Active</span>
            </div>
            <p className="mt-0.5 text-[11px] text-muted-foreground">
              All cohorts enforce k &ge; 5 distinct patients. No PII exposed.
            </p>
          </div>
        </SidebarFooter>
      </Sidebar>

      <SidebarInset className="flex min-h-screen flex-col bg-background">
        <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-border bg-card/95 px-6 backdrop-blur-xs">
          {isNavigating && (
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-0.5 overflow-hidden bg-primary/15"
            >
              <div className="remed-nav-progress-bar h-full w-1/2 bg-primary" />
            </div>
          )}
          <div className="flex flex-1 items-center gap-3">
            <SidebarTrigger className="-ml-1" />
            <div className="relative hidden w-full max-w-sm md:block">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search medicines, regions, requests..."
                className="h-9 rounded-lg bg-muted/50 pl-9 text-sm"
                aria-label="Search dashboard"
              />
            </div>
            {fixturesMode && (
              <Badge
                variant="outline"
                className="border-warning/40 bg-warning-container text-warning"
              >
                Fixtures Mode
              </Badge>
            )}
          </div>

          <div className="flex items-center gap-3">
            {user.org_name && (
              <div className="hidden text-right sm:block">
                <p className="text-xs font-semibold text-foreground">
                  {user.org_name}
                </p>
                <p className="text-[11px] text-muted-foreground">
                  {formatClientType(user.client_type)}
                </p>
              </div>
            )}

            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <button
                    type="button"
                    className="flex items-center gap-2.5 rounded-xl border border-border bg-card px-2.5 py-1.5 text-left transition-colors hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                }
              >
                <Avatar className="h-7 w-7">
                  <AvatarFallback className="bg-primary-container text-xs font-semibold text-on-primary-container">
                    {getInitials(user.full_name)}
                  </AvatarFallback>
                </Avatar>
                <div className="hidden flex-col sm:flex">
                  <span className="text-xs font-semibold leading-none text-foreground">
                    {user.full_name}
                  </span>
                  <span className="mt-1 text-[10px] font-medium uppercase tracking-wide text-primary">
                    {user.role}
                  </span>
                </div>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuGroup>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-semibold text-foreground">
                        {user.full_name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {user.email}
                      </p>
                      <div className="pt-1">
                        <Badge
                          variant="secondary"
                          className="bg-primary-container text-[10px] text-on-primary-container"
                        >
                          {user.role}
                          {user.client_type
                            ? ` · ${formatClientType(user.client_type)}`
                            : ""}
                        </Badge>
                      </div>
                    </div>
                  </DropdownMenuLabel>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  variant="destructive"
                  onClick={() => {
                    void signOutAction();
                  }}
                >
                  <LogOut className="h-4 w-4" />
                  <span>Sign out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <main className="flex-1 px-6 py-6">
          <div className="mx-auto w-full max-w-7xl space-y-6">{children}</div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
