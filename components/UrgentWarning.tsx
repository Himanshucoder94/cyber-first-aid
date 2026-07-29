import { AlertTriangle } from "lucide-react";

export function UrgentWarning() {
  return (
    <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-amber-950 shadow-sm">
      <div className="flex gap-3">
        <AlertTriangle className="mt-1 h-6 w-6 flex-none" aria-hidden="true" />
        <div>
          <p className="text-base font-bold">Urgent action may be required.</p>
          <p className="mt-1 text-sm leading-6">
            Continue answering if you can, but start preserving evidence and be
            ready to secure affected money or accounts.
          </p>
        </div>
      </div>
    </div>
  );
}
