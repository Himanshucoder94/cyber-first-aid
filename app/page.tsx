import { ArrowRight, ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <section className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-5 py-10 sm:px-8">
        <div className="mb-8 inline-flex w-fit items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-900">
          <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          Cyber First-Aid
        </div>
        <div className="max-w-3xl">
          <h1 className="text-5xl font-bold leading-tight tracking-normal text-slate-950 sm:text-7xl">
            Something suspicious happened?
          </h1>
          <p className="mt-6 text-xl leading-8 text-slate-700 sm:text-2xl">
            Understand the risk, stop further damage and take the right next
            steps-in simple language.
          </p>
        </div>
        <div className="mt-10 grid gap-4 sm:flex">
          <Link
            href="/dashboard/incidents/new"
            className="inline-flex min-h-14 items-center justify-center gap-3 rounded-2xl bg-blue-700 px-6 py-4 text-lg font-bold text-white shadow-sm transition hover:bg-blue-800"
          >
            I May Have Been Scammed
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
          <Link
            href="/dashboard/check"
            className="inline-flex min-h-14 items-center justify-center rounded-2xl border border-slate-300 bg-white px-6 py-4 text-lg font-bold text-slate-900 shadow-sm transition hover:border-blue-300 hover:text-blue-800"
          >
            Check Something Suspicious
          </Link>
        </div>
        <p className="mt-8 max-w-2xl text-base leading-7 text-slate-600">
          Phase 1 uses local demonstration data and deterministic curated
          playbooks. It does not contact banks, police authorities, government
          portals or external services.
        </p>
      </section>
    </main>
  );
}
