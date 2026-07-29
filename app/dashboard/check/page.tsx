import { Search } from "lucide-react";
import { AppShell } from "@/components/AppShell";

export default function CheckPage() {
  return (
    <AppShell>
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-900">
          <Search className="h-7 w-7" aria-hidden="true" />
        </span>
        <p className="mt-6 text-sm font-bold uppercase tracking-normal text-amber-900">
          Coming in the next phase
        </p>
        <h1 className="mt-3 text-4xl font-bold leading-tight text-slate-950">
          Check something suspicious
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
          This Phase 1 build focuses on the “I may have been scammed” incident
          journey. Suspicious message checking will be added later without using
          fake safety claims.
        </p>
      </section>
    </AppShell>
  );
}
