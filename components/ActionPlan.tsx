"use client";

import { CheckCircle2, Circle } from "lucide-react";
import { useState } from "react";
import { getOrderedUniqueActions, getTopUrgentActions } from "@/lib/playbook-routing";
import { categoryLabels } from "@/lib/playbooks";
import type { Playbook, PlaybookAction } from "@/lib/types";

const categoryOrder = [
  "act_immediately",
  "secure_your_money",
  "secure_your_accounts",
  "secure_your_device",
  "preserve_evidence",
  "report_the_incident",
  "monitor_next_steps"
] as const;

export function ActionPlan({ playbook }: { playbook: Playbook }) {
  const [completed, setCompleted] = useState<string[]>([]);
  const orderedActions = getOrderedUniqueActions(playbook);
  const urgentActions = getTopUrgentActions(playbook);

  function toggleAction(id: string) {
    setCompleted((current) =>
      current.includes(id)
        ? current.filter((actionId) => actionId !== id)
        : [...current, id]
    );
  }

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
        <p className="text-sm font-bold uppercase tracking-normal text-blue-800">
          {playbook.title}
        </p>
        <h1 className="mt-3 text-4xl font-bold leading-tight text-slate-950 sm:text-5xl">
          Do these three things now
        </h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">
          {playbook.summary} These actions are local, deterministic guidance for
          the Phase 1 demo. Completion marks are kept only in this browser view
          and reset on refresh.
        </p>
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {urgentActions.map((action) => (
            <ActionCard
              key={action.id}
              action={action}
              complete={completed.includes(action.id)}
              onToggle={() => toggleAction(action.id)}
              prominent
            />
          ))}
        </div>
      </section>
      {categoryOrder.map((category) => {
        const actions = orderedActions
          .filter((action) => action.category === category)
          .sort((a, b) => a.priority - b.priority);
        if (actions.length === 0) {
          return null;
        }

        return (
          <section key={category} className="space-y-3">
            <h2 className="text-2xl font-bold text-slate-950">
              {categoryLabels[category]}
            </h2>
            <div className="grid gap-3">
              {actions.map((action) => (
                <ActionCard
                  key={action.id}
                  action={action}
                  complete={completed.includes(action.id)}
                  onToggle={() => toggleAction(action.id)}
                />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

function ActionCard({
  action,
  complete,
  onToggle,
  prominent = false
}: {
  action: PlaybookAction;
  complete: boolean;
  onToggle: () => void;
  prominent?: boolean;
}) {
  const urgent = action.severity === "urgent";

  return (
    <button
      type="button"
      onClick={onToggle}
      className={`flex min-h-24 w-full gap-4 rounded-3xl border p-4 text-left shadow-sm transition ${
        complete
          ? "border-green-200 bg-green-50"
          : urgent
            ? "border-red-200 bg-red-50"
            : "border-slate-200 bg-white hover:border-blue-300"
      } ${prominent ? "sm:min-h-48 sm:p-5" : ""}`}
    >
      <span className="mt-1 flex-none">
        {complete ? (
          <CheckCircle2 className="h-7 w-7 text-green-700" aria-hidden="true" />
        ) : (
          <Circle className="h-7 w-7 text-slate-400" aria-hidden="true" />
        )}
      </span>
      <span>
        <span className="block text-lg font-bold leading-7 text-slate-950">
          {action.title}
        </span>
        <span className="mt-2 block text-sm leading-6 text-slate-600">
          {action.description}
        </span>
        <span className="mt-3 inline-flex rounded-full bg-white px-3 py-1 text-xs font-bold capitalize text-slate-700">
          {action.severity}
        </span>
      </span>
    </button>
  );
}
