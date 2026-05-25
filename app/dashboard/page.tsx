import { createClient } from "@/lib/supabase/server";
import { KanbanStatus } from "@/types";

const STATUS_CONFIG: Record<KanbanStatus, { label: string; color: string; bg: string }> = {
  saved: { label: "Saved", color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-50 dark:bg-blue-900/20" },
  applied: { label: "Applied", color: "text-violet-600 dark:text-violet-400", bg: "bg-violet-50 dark:bg-violet-900/20" },
  interview: { label: "Interview", color: "text-amber-600 dark:text-amber-400", bg: "bg-amber-50 dark:bg-amber-900/20" },
  rejected: { label: "Rejected", color: "text-red-500 dark:text-red-400", bg: "bg-red-50 dark:bg-red-900/20" },
  offer: { label: "Offer", color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-50 dark:bg-emerald-900/20" },
};

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data: applications } = await supabase
    .from("applications")
    .select("*")
    .eq("user_id", user?.id ?? "");

  const apps = applications ?? [];
  const total = apps.length;

  const counts = (Object.keys(STATUS_CONFIG) as KanbanStatus[]).reduce(
    (acc, status) => {
      acc[status] = apps.filter((a) => a.status === status).length;
      return acc;
    },
    {} as Record<KanbanStatus, number>
  );

  const offerRate = counts.applied > 0
    ? Math.round((counts.offer / counts.applied) * 100)
    : 0;

  const recent = [...apps]
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    .slice(0, 5);

  return (
    <div className="p-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">Overview</h1>
        <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-0.5">
          Your internship application dashboard
        </p>
      </div>

      {/* Top summary cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
        <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5">
          <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">{total}</p>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">Total tracked</p>
        </div>
        <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5">
          <p className="text-2xl font-bold text-violet-600 dark:text-violet-400">{counts.applied}</p>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">Applied</p>
        </div>
        <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5">
          <p className="text-2xl font-bold text-amber-600 dark:text-amber-400">{counts.interview}</p>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">Interviews</p>
        </div>
        <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5">
          <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">{counts.offer}</p>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">Offers</p>
        </div>
      </div>

      {/* Status breakdown */}
      <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-6 mb-6">
        <h2 className="text-sm font-medium text-neutral-900 dark:text-neutral-100 mb-4">
          Status breakdown
        </h2>
        <div className="space-y-3">
          {(Object.keys(STATUS_CONFIG) as KanbanStatus[]).map((status) => {
            const cfg = STATUS_CONFIG[status];
            const count = counts[status];
            const pct = total > 0 ? Math.round((count / total) * 100) : 0;
            return (
              <div key={status} className="flex items-center gap-3">
                <span className={`text-xs font-medium w-16 ${cfg.color}`}>{cfg.label}</span>
                <div className="flex-1 h-2 bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${cfg.bg} transition-all`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span className="text-xs text-neutral-400 w-6 text-right">{count}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent activity */}
      <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-6">
        <h2 className="text-sm font-medium text-neutral-900 dark:text-neutral-100 mb-4">
          Recent applications
        </h2>
        {recent.length === 0 ? (
          <p className="text-sm text-neutral-400 dark:text-neutral-500 text-center py-6">
            No applications yet.{" "}
            <a href="/dashboard/board" className="underline hover:text-neutral-600">
              Add your first one →
            </a>
          </p>
        ) : (
          <div className="space-y-2">
            {recent.map((app) => {
              const cfg = STATUS_CONFIG[app.status as KanbanStatus];
              return (
                <div
                  key={app.id}
                  className="flex items-center justify-between py-2 border-b border-neutral-100 dark:border-neutral-800 last:border-0"
                >
                  <div>
                    <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                      {app.role}
                    </p>
                    <p className="text-xs text-neutral-500">{app.company}</p>
                  </div>
                  <span
                    className={`text-xs font-medium px-2 py-0.5 rounded-full ${cfg.color} ${cfg.bg}`}
                  >
                    {cfg.label}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
