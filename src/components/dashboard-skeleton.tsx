import { Skeleton } from "@/components/ui/skeleton";

function PageHeaderSkeleton({
  actions = 0,
}: {
  actions?: number;
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="space-y-2">
        <Skeleton className="h-7 w-56" />
        <Skeleton className="h-4 w-80 max-w-full" />
      </div>
      {actions > 0 && (
        <div className="flex flex-wrap items-center gap-2.5">
          {Array.from({ length: actions }).map((_, idx) => (
            <Skeleton key={idx} className="h-9 w-32 rounded-lg" />
          ))}
        </div>
      )}
    </div>
  );
}

function KpiGridSkeleton({
  count,
  columnsClass,
}: {
  count: number;
  columnsClass: string;
}) {
  return (
    <div className={`grid gap-4 ${columnsClass}`}>
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="space-y-3 rounded-xl border border-border bg-card p-5"
        >
          <div className="flex items-center justify-between">
            <Skeleton className="h-3.5 w-28" />
            <Skeleton className="h-8 w-8 rounded-lg" />
          </div>
          <Skeleton className="h-8 w-24" />
          <Skeleton className="h-3 w-40" />
        </div>
      ))}
    </div>
  );
}

function ChartCardSkeleton({
  heightClass = "h-64",
  className = "",
}: {
  heightClass?: string;
  className?: string;
}) {
  return (
    <div className={`rounded-xl border border-border bg-card p-6 ${className}`}>
      <div className="mb-4 space-y-1.5">
        <Skeleton className="h-5 w-48" />
        <Skeleton className="h-3.5 w-64 max-w-full" />
      </div>
      <Skeleton className={`w-full rounded-lg ${heightClass}`} />
    </div>
  );
}

function TableCardSkeleton({
  rows = 5,
  columns = 5,
  withTabs = false,
}: {
  rows?: number;
  columns?: number;
  withTabs?: boolean;
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-6 space-y-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1.5">
          <Skeleton className="h-5 w-48" />
          <Skeleton className="h-3.5 w-72 max-w-full" />
        </div>
        {withTabs && <Skeleton className="h-8 w-72 rounded-lg" />}
      </div>

      <div className="space-y-3">
        <div
          className="grid gap-4 border-b border-border pb-3"
          style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: columns }).map((_, idx) => (
            <Skeleton key={idx} className="h-3.5 w-20" />
          ))}
        </div>
        {Array.from({ length: rows }).map((_, rIdx) => (
          <div
            key={rIdx}
            className="grid items-center gap-4 py-2"
            style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
          >
            {Array.from({ length: columns }).map((_, cIdx) => (
              <Skeleton
                key={cIdx}
                className={`h-4 ${cIdx === 0 ? "w-32" : "w-20"}`}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function OverviewSkeleton() {
  return (
    <div className="space-y-6">
      <PageHeaderSkeleton actions={2} />
      <KpiGridSkeleton count={6} columnsClass="sm:grid-cols-2 lg:grid-cols-3" />
      <div className="grid gap-6 lg:grid-cols-2">
        <ChartCardSkeleton heightClass="h-64" />
        <ChartCardSkeleton heightClass="h-64" />
      </div>
      <div className="rounded-xl border border-border bg-card p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="space-y-1.5">
            <Skeleton className="h-5 w-44" />
            <Skeleton className="h-3.5 w-64" />
          </div>
          <Skeleton className="h-8 w-28 rounded-lg" />
        </div>
        <div className="divide-y divide-border">
          {Array.from({ length: 3 }).map((_, idx) => (
            <div
              key={idx}
              className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="space-y-1.5">
                <Skeleton className="h-4 w-48" />
                <Skeleton className="h-3 w-56" />
              </div>
              <Skeleton className="h-8 w-24 rounded-lg" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function MiningSkeleton() {
  return (
    <div className="space-y-6">
      <PageHeaderSkeleton actions={1} />

      <div className="rounded-xl border border-border bg-card p-4">
        <div className="flex flex-wrap items-end gap-3">
          <div className="space-y-1.5">
            <Skeleton className="h-3 w-10" />
            <Skeleton className="h-9 w-36 rounded-lg" />
          </div>
          <div className="space-y-1.5">
            <Skeleton className="h-3 w-8" />
            <Skeleton className="h-9 w-36 rounded-lg" />
          </div>
          <div className="space-y-1.5">
            <Skeleton className="h-3 w-14" />
            <Skeleton className="h-9 w-28 rounded-lg" />
          </div>
          <div className="space-y-1.5">
            <Skeleton className="h-3 w-16" />
            <Skeleton className="h-9 w-28 rounded-lg" />
          </div>
          <div className="flex items-center gap-2 sm:ml-auto">
            <Skeleton className="h-9 w-20 rounded-lg" />
            <Skeleton className="h-9 w-20 rounded-lg" />
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <ChartCardSkeleton heightClass="h-80" className="lg:col-span-2" />
        <ChartCardSkeleton heightClass="h-80" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <ChartCardSkeleton heightClass="h-72" />
        <ChartCardSkeleton heightClass="h-72" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <ChartCardSkeleton heightClass="h-64" />
        <ChartCardSkeleton heightClass="h-64" />
      </div>

      <ChartCardSkeleton heightClass="h-56" />
    </div>
  );
}

export function PipelineSkeleton() {
  return (
    <div className="space-y-6">
      <PageHeaderSkeleton actions={1} />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className="space-y-3 rounded-xl border border-border bg-card p-5"
          >
            <div className="flex items-center justify-between">
              <Skeleton className="h-5 w-16 rounded-md" />
              <Skeleton className="h-4 w-4 rounded" />
            </div>
            <Skeleton className="h-5 w-24" />
            <Skeleton className="h-3 w-32" />
            <Skeleton className="h-7 w-20" />
            <Skeleton className="h-3 w-16" />
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="rounded-xl border border-border bg-card p-6 space-y-4 lg:col-span-2">
          <div className="space-y-1.5">
            <Skeleton className="h-5 w-52" />
            <Skeleton className="h-3.5 w-64" />
          </div>
          <div className="divide-y divide-border">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div key={idx} className="flex items-center justify-between py-2.5">
                <div className="space-y-1">
                  <Skeleton className="h-4 w-40" />
                  <Skeleton className="h-3 w-28" />
                </div>
                <Skeleton className="h-5 w-10 rounded-md" />
              </div>
            ))}
          </div>
        </div>
        <div className="lg:col-span-3">
          <TableCardSkeleton rows={5} columns={5} />
        </div>
      </div>
    </div>
  );
}

export function AdminRequestsSkeleton() {
  return (
    <div className="space-y-6">
      <PageHeaderSkeleton />
      <TableCardSkeleton rows={6} columns={6} withTabs />
    </div>
  );
}

export function UsersSkeleton() {
  return (
    <div className="space-y-6">
      <PageHeaderSkeleton actions={1} />
      <TableCardSkeleton rows={5} columns={5} />
      <TableCardSkeleton rows={3} columns={5} />
    </div>
  );
}

export function SubscriptionsSkeleton() {
  return (
    <div className="space-y-6">
      <PageHeaderSkeleton actions={1} />
      <KpiGridSkeleton count={4} columnsClass="sm:grid-cols-2 lg:grid-cols-4" />
      <ChartCardSkeleton heightClass="h-72" />
    </div>
  );
}

export function ContractsSkeleton() {
  return (
    <div className="space-y-6">
      <PageHeaderSkeleton actions={1} />
      <KpiGridSkeleton count={4} columnsClass="sm:grid-cols-2 lg:grid-cols-4" />
      <TableCardSkeleton rows={6} columns={6} />
    </div>
  );
}

export function ClientRequestFormSkeleton() {
  return (
    <div className="space-y-6">
      <PageHeaderSkeleton />
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-6 space-y-5">
          <div className="space-y-1.5">
            <Skeleton className="h-5 w-48" />
            <Skeleton className="h-3.5 w-72 max-w-full" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Skeleton className="h-10 w-full rounded-lg" />
            <Skeleton className="h-10 w-full rounded-lg" />
          </div>
          <div className="flex flex-wrap gap-2">
            {Array.from({ length: 4 }).map((_, idx) => (
              <Skeleton key={idx} className="h-8 w-24 rounded-lg" />
            ))}
          </div>
          <Skeleton className="h-36 w-full rounded-lg" />
          <Skeleton className="h-44 w-full rounded-lg" />
        </div>

        <div className="rounded-xl border border-border bg-card p-6 space-y-5">
          <div className="space-y-1.5">
            <Skeleton className="h-5 w-52" />
            <Skeleton className="h-3.5 w-72 max-w-full" />
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            {Array.from({ length: 4 }).map((_, idx) => (
              <Skeleton key={idx} className="h-9 w-full rounded-lg" />
            ))}
          </div>
          <div className="grid gap-2 sm:grid-cols-3">
            {Array.from({ length: 6 }).map((_, idx) => (
              <Skeleton key={idx} className="h-9 w-full rounded-lg" />
            ))}
          </div>
          <Skeleton className="h-24 w-full rounded-lg" />
          <Skeleton className="h-10 w-44 rounded-lg" />
        </div>
      </div>
    </div>
  );
}

export function ClientRequestsSkeleton() {
  return (
    <div className="space-y-6">
      <PageHeaderSkeleton actions={1} />
      <TableCardSkeleton rows={5} columns={6} />
    </div>
  );
}

export function DashboardSkeleton() {
  return <OverviewSkeleton />;
}

const ROUTE_SKELETON_MAP: Record<string, () => React.ReactElement> = {
  "/admin": OverviewSkeleton,
  "/admin/mining": MiningSkeleton,
  "/admin/pipeline": PipelineSkeleton,
  "/admin/requests": AdminRequestsSkeleton,
  "/admin/users": UsersSkeleton,
  "/admin/subscriptions": SubscriptionsSkeleton,
  "/admin/contracts": ContractsSkeleton,
  "/client": OverviewSkeleton,
  "/client/mining": MiningSkeleton,
  "/client/request": ClientRequestFormSkeleton,
  "/client/requests": ClientRequestsSkeleton,
};

function normalizeRoutePath(pathname: string): string {
  const withoutQueryOrHash = pathname.split(/[?#]/)[0] ?? pathname;
  if (withoutQueryOrHash.length > 1 && withoutQueryOrHash.endsWith("/")) {
    return withoutQueryOrHash.slice(0, -1);
  }
  return withoutQueryOrHash;
}

export function RouteSkeleton({ pathname }: { pathname: string }) {
  const normalized = normalizeRoutePath(pathname);
  const Component = ROUTE_SKELETON_MAP[normalized] ?? OverviewSkeleton;
  return <Component />;
}
