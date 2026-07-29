import { AppShell } from "@/components/AppShell";
import { ActionPlan } from "@/components/ActionPlan";
import { localDemoIncidents } from "@/lib/local-demo-data";
import { playbooks } from "@/lib/playbooks";
import type { IncidentType } from "@/lib/types";
import Link from "next/link";

const playbookIds = Object.keys(playbooks) as IncidentType[];

export default function ActionPlanPage({
  params,
  searchParams
}: {
  params: Promise<{ incidentId: string }>;
  searchParams: Promise<{ type?: string }>;
}) {
  return <ResolvedActionPlan params={params} searchParams={searchParams} />;
}

async function ResolvedActionPlan({
  params,
  searchParams
}: {
  params: Promise<{ incidentId: string }>;
  searchParams: Promise<{ type?: string }>;
}) {
  const routeParams = await params;
  const queryParams = await searchParams;
  const localIncident = localDemoIncidents.find(
    (incident) => incident.id === routeParams.incidentId
  );
  const typeFromQuery = playbookIds.includes(queryParams.type as IncidentType)
    ? (queryParams.type as IncidentType)
    : undefined;

  const type = typeFromQuery ?? localIncident?.selectedPlaybookId;

  if (!type) {
    return (
      <AppShell>
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <p className="text-sm font-bold uppercase tracking-normal text-amber-900">
            Local incident not found
          </p>
          <h1 className="mt-3 text-4xl font-bold leading-tight text-slate-950">
            We cannot show this action plan.
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
            This Phase 1 demo only opens local demonstration incidents or a
            valid local playbook route. Start the questionnaire again or return
            to history.
          </p>
          <div className="mt-6 grid gap-3 sm:flex">
            <Link
              href="/dashboard/incidents/new"
              className="inline-flex min-h-12 items-center justify-center rounded-2xl bg-blue-700 px-5 text-sm font-bold text-white"
            >
              Start questionnaire
            </Link>
            <Link
              href="/dashboard/history"
              className="inline-flex min-h-12 items-center justify-center rounded-2xl border border-slate-300 bg-white px-5 text-sm font-bold text-slate-900"
            >
              View history
            </Link>
          </div>
        </section>
      </AppShell>
    );
  }

  const playbook = playbooks[type];

  return (
    <AppShell>
      <ActionPlan playbook={playbook} />
    </AppShell>
  );
}
