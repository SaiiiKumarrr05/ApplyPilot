"use client";

import { useEffect, useState } from "react";
import { Plus, X, Loader2, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { createClient } from "@/lib/supabase/client";
import { Application, KanbanStatus } from "@/types";

const COLUMNS: { status: KanbanStatus; label: string; color: string; dot: string }[] = [
  { status: "saved", label: "Saved", color: "text-blue-600 dark:text-blue-400", dot: "bg-blue-400" },
  { status: "applied", label: "Applied", color: "text-violet-600 dark:text-violet-400", dot: "bg-violet-400" },
  { status: "interview", label: "Interview", color: "text-amber-600 dark:text-amber-400", dot: "bg-amber-400" },
  { status: "rejected", label: "Rejected", color: "text-red-500 dark:text-red-400", dot: "bg-red-400" },
  { status: "offer", label: "Offer", color: "text-emerald-600 dark:text-emerald-400", dot: "bg-emerald-400" },
];

const BADGE_STYLE: Record<KanbanStatus, string> = {
  saved: "bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
  applied: "bg-violet-50 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300",
  interview: "bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
  rejected: "bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-300",
  offer: "bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",
};

type NewApp = {
  company: string;
  role: string;
  location: string;
  link: string;
  notes: string;
};

const EMPTY: NewApp = { company: "", role: "", location: "", link: "", notes: "" };

export default function BoardPage() {
  const [apps, setApps] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState<KanbanStatus | null>(null);
  const [form, setForm] = useState<NewApp>(EMPTY);
  const [saving, setSaving] = useState(false);

  const supabase = createClient();

  async function load() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    const { data } = await supabase
      .from("applications")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });
    setApps(data ?? []);
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  async function handleAdd(status: KanbanStatus) {
    if (!form.company || !form.role) return;
    setSaving(true);
    const { data: { user } } = await supabase.auth.getUser();
    const { data } = await supabase
      .from("applications")
      .insert({ ...form, status, user_id: user?.id })
      .select()
      .single();
    if (data) setApps((prev) => [data, ...prev]);
    setForm(EMPTY);
    setAdding(null);
    setSaving(false);
  }

  async function handleDelete(id: string) {
    await supabase.from("applications").delete().eq("id", id);
    setApps((prev) => prev.filter((a) => a.id !== id));
  }

  async function handleStatusChange(id: string, status: KanbanStatus) {
    await supabase.from("applications").update({ status }).eq("id", id);
    setApps((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
  }

  const byStatus = (status: KanbanStatus) => apps.filter((a) => a.status === status);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full py-32">
        <Loader2 className="w-5 h-5 animate-spin text-neutral-400" />
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">Board</h1>
        <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-0.5">
          Manage your internship applications
        </p>
      </div>

      {/* Kanban columns */}
      <div className="flex gap-4 overflow-x-auto pb-4">
        {COLUMNS.map(({ status, label, color, dot }) => {
          const colApps = byStatus(status);
          return (
            <div key={status} className="flex-shrink-0 w-64">
              {/* Column header */}
              <div className="flex items-center gap-2 mb-3 px-1">
                <span className={`w-2 h-2 rounded-full ${dot}`} />
                <span className={`text-xs font-semibold uppercase tracking-wide ${color}`}>
                  {label}
                </span>
                <span className="ml-auto text-xs text-neutral-400 font-medium">
                  {colApps.length}
                </span>
              </div>

              {/* Cards */}
              <div className="space-y-2 min-h-[120px]">
                {colApps.map((app) => (
                  <div
                    key={app.id}
                    className="rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3.5 group hover:shadow-sm transition-shadow"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100 truncate">
                          {app.role}
                        </p>
                        <p className="text-xs text-neutral-500 mt-0.5 truncate">{app.company}</p>
                        {app.location && (
                          <p className="text-xs text-neutral-400 mt-0.5">{app.location}</p>
                        )}
                      </div>
                      <button
                        onClick={() => handleDelete(app.id)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity p-0.5 rounded hover:bg-neutral-100 dark:hover:bg-neutral-800"
                      >
                        <X className="w-3 h-3 text-neutral-400" />
                      </button>
                    </div>

                    {app.link && (
                      <a
                        href={app.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-neutral-400 hover:text-neutral-600 mt-2"
                      >
                        <ExternalLink className="w-3 h-3" />
                        Link
                      </a>
                    )}

                    {/* Move to */}
                    <div className="mt-2.5">
                      <select
                        value={app.status}
                        onChange={(e) => handleStatusChange(app.id, e.target.value as KanbanStatus)}
                        className="text-xs w-full border-0 bg-neutral-50 dark:bg-neutral-800 rounded px-1.5 py-1 text-neutral-500 dark:text-neutral-400 cursor-pointer focus:outline-none"
                      >
                        {COLUMNS.map((c) => (
                          <option key={c.status} value={c.status}>
                            {c.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                ))}

                {/* Add form inline */}
                {adding === status ? (
                  <div className="rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3.5 space-y-2.5">
                    <Input
                      placeholder="Company *"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      className="text-xs h-7"
                    />
                    <Input
                      placeholder="Role *"
                      value={form.role}
                      onChange={(e) => setForm({ ...form, role: e.target.value })}
                      className="text-xs h-7"
                    />
                    <Input
                      placeholder="Location"
                      value={form.location}
                      onChange={(e) => setForm({ ...form, location: e.target.value })}
                      className="text-xs h-7"
                    />
                    <Input
                      placeholder="Job link"
                      value={form.link}
                      onChange={(e) => setForm({ ...form, link: e.target.value })}
                      className="text-xs h-7"
                    />
                    <Textarea
                      placeholder="Notes"
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      className="text-xs min-h-[56px] resize-none"
                    />
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        className="flex-1 h-7 text-xs"
                        onClick={() => handleAdd(status)}
                        disabled={saving || !form.company || !form.role}
                      >
                        {saving && <Loader2 className="w-3 h-3 animate-spin" />}
                        Add
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-7 text-xs"
                        onClick={() => { setAdding(null); setForm(EMPTY); }}
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={() => { setAdding(status); setForm(EMPTY); }}
                    className="w-full flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 hover:text-neutral-600 dark:hover:text-neutral-300 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add card
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
