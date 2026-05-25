import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Briefcase,
  Kanban,
  UserCircle,
  Zap,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";

const features = [
  {
    icon: Kanban,
    title: "Kanban Board",
    description:
      "Visualize your pipeline — Saved, Applied, Interview, Rejected, Offer. Update status with one click.",
  },
  {
    icon: UserCircle,
    title: "Smart Profile",
    description:
      "Store your resume data once. Name, CGPA, skills, LinkedIn, GitHub — all in one place.",
  },
  {
    icon: Zap,
    title: "Chrome Extension",
    description:
      "Autofill internship application forms instantly using your saved profile data.",
  },
  {
    icon: Briefcase,
    title: "Application Stats",
    description:
      "See your progress at a glance. How many applied, interviews, and your offer rate.",
  },
];

const statuses = [
  { label: "Saved", color: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300" },
  { label: "Applied", color: "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300" },
  { label: "Interview", color: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300" },
  { label: "Offer", color: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300" },
  { label: "Rejected", color: "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-300" },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[--background] text-[--foreground]">
      {/* Nav */}
      <nav className="border-b border-neutral-200 dark:border-neutral-800 bg-white/80 dark:bg-neutral-950/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-neutral-900 dark:bg-neutral-100 flex items-center justify-center">
              <Briefcase className="w-3.5 h-3.5 text-white dark:text-neutral-900" />
            </div>
            <span className="font-semibold text-sm tracking-tight">ApplyPilot</span>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/login">Sign in</Link>
            </Button>
            <Button size="sm" asChild>
              <Link href="/signup">Get started</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 pt-24 pb-20 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 px-3 py-1 text-xs text-neutral-500 mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Built for B.Tech students chasing internships
        </div>

        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 leading-tight mb-5">
          Stop losing track of
          <br />
          your applications
        </h1>

        <p className="text-lg text-neutral-500 dark:text-neutral-400 max-w-xl mx-auto mb-10 leading-relaxed">
          ApplyPilot helps you organize every internship application in one clean
          Kanban board — from saved to offer received.
        </p>

        <div className="flex items-center justify-center gap-3 flex-wrap">
          <Button size="lg" asChild>
            <Link href="/signup">
              Start tracking free
              <ChevronRight className="w-4 h-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/login">Sign in</Link>
          </Button>
        </div>

        {/* Status pills */}
        <div className="flex flex-wrap justify-center gap-2 mt-12">
          {statuses.map((s) => (
            <span
              key={s.label}
              className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${s.color}`}
            >
              {s.label}
            </span>
          ))}
        </div>
      </section>

      {/* Feature grid */}
      <section className="max-w-5xl mx-auto px-6 pb-20">
        <div className="grid sm:grid-cols-2 gap-4">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-6 hover:shadow-sm transition-shadow"
              >
                <div className="w-8 h-8 rounded-lg bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center mb-4">
                  <Icon className="w-4 h-4 text-neutral-700 dark:text-neutral-300" />
                </div>
                <h3 className="font-semibold text-sm text-neutral-900 dark:text-neutral-100 mb-1.5">
                  {feature.title}
                </h3>
                <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA banner */}
      <section className="max-w-5xl mx-auto px-6 pb-24">
        <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 p-10 text-center">
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100 mb-3">
            Ready to take control?
          </h2>
          <p className="text-neutral-500 dark:text-neutral-400 text-sm mb-6">
            Free forever. No credit card needed.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            {["Kanban board", "Profile autofill", "Application stats", "Chrome extension"].map(
              (item) => (
                <span
                  key={item}
                  className="flex items-center gap-1.5 text-sm text-neutral-500 dark:text-neutral-400"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                  {item}
                </span>
              )
            )}
          </div>
          <Button size="lg" asChild>
            <Link href="/signup">
              Create your account
              <ChevronRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-neutral-200 dark:border-neutral-800 py-8">
        <div className="max-w-5xl mx-auto px-6 flex items-center justify-between text-xs text-neutral-400">
          <span>ApplyPilot — Internship Tracker</span>
          <span>Built with Next.js + Supabase</span>
        </div>
      </footer>
    </div>
  );
}
