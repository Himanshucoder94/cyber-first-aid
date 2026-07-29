import { AppShell } from "@/components/AppShell";
import { IncidentHistory } from "@/components/IncidentHistory";
import { localDemoIncidents } from "@/lib/local-demo-data";

export default function HistoryPage() {
  return (
    <AppShell>
      <section className="mb-6">
        <p className="text-sm font-bold uppercase tracking-normal text-blue-800">
          Local demonstration
        </p>
        <h1 className="mt-3 text-4xl font-bold text-slate-950">Incident history</h1>
        <p className="mt-3 max-w-2xl text-lg leading-8 text-slate-600">
          These records are sample local incidents. They are not saved to a
          database in Phase 1.
        </p>
      </section>
      <IncidentHistory incidents={localDemoIncidents} />
    </AppShell>
  );
}
