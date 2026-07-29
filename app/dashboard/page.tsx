import { AlertTriangle, ArrowRight, History } from "lucide-react";
import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { localDemoIncidents } from "@/lib/local-demo-data";

export default function DashboardPage() {
  const latest = localDemoIncidents[0];

  return (
    <AppShell>
      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          <p className="text-sm font-bold uppercase tracking-normal text-blue-800">
            Emergency triage
          </p>
          <h1 className="mt-3 text-4xl font-bold leading-tight text-slate-950 sm:text-5xl">
            Start with what happened.
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
            Answer simple questions and get a deterministic action plan from
            curated playbooks. This Phase 1 dashboard uses local demonstration
            data only.
          </p>
          <div className="mt-8 grid gap-3 sm:flex">
            <Link
              href="/dashboard/incidents/new"
              className="inline-flex min-h-14 items-center justify-center gap-3 rounded-2xl bg-blue-700 px-5 text-base font-bold text-white hover:bg-blue-800"
            >
              <AlertTriangle className="h-5 w-5" aria-hidden="true" />
              I may have been scammed
            </Link>
            <Link
              href="/dashboard/history"
              className="inline-flex min-h-14 items-center justify-center gap-3 rounded-2xl border border-slate-300 bg-white px-5 text-base font-bold text-slate-900 hover:border-blue-300"
            >
              <History className="h-5 w-5" aria-hidden="true" />
              View history
            </Link>
          </div>
        </section>
        <aside className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-bold uppercase tracking-normal text-slate-500">
            Latest local incident
          </p>
          <h2 className="mt-3 text-2xl font-bold text-slate-950">{latest.title}</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Severity: {latest.severity}. Confidence:{" "}
            {latest.confidence.replaceAll("_", " ")}.
          </p>
          <Link
            href={`/dashboard/incidents/${latest.id}/actions?type=${latest.selectedPlaybookId}`}
            className="mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-slate-950 px-4 text-sm font-bold text-white"
          >
            Open action plan
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </aside>
      </div>
    </AppShell>
  );
}
