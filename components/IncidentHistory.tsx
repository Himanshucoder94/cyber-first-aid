import { Clock, FileText } from "lucide-react";
import Link from "next/link";
import type { Incident } from "@/lib/types";

export function IncidentHistory({ incidents }: { incidents: Incident[] }) {
  if (incidents.length === 0) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-bold text-slate-950">
          No local demo incidents yet
        </h2>
        <p className="mt-3 text-base leading-7 text-slate-600">
          Start the questionnaire to create a local demonstration incident. In
          Phase 1, incidents are not saved to a database.
        </p>
        <Link
          href="/dashboard/incidents/new"
          className="mt-5 inline-flex min-h-12 items-center justify-center rounded-2xl bg-blue-700 px-5 text-sm font-bold text-white"
        >
          Start questionnaire
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      {incidents.map((incident) => (
        <Link
          key={incident.id}
          href={`/dashboard/incidents/${incident.id}/actions?type=${incident.selectedPlaybookId}`}
          className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-300"
        >
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 flex-none items-center justify-center rounded-2xl bg-blue-50 text-blue-800">
              <FileText className="h-6 w-6" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl font-bold text-slate-950">{incident.title}</h2>
                <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-900">
                  {incident.severity}
                </span>
              </div>
              <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-slate-500">
                <Clock className="h-4 w-4" aria-hidden="true" />
                Local demo incident created {new Date(incident.createdAt).toLocaleDateString("en-IN")}
              </p>
              <p className="mt-3 text-sm font-semibold capitalize text-slate-600">
                Confidence: {incident.confidence.replaceAll("_", " ")}
              </p>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
