"use client";

import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { routePlaybook, shouldShowUrgentWarning } from "@/lib/playbook-routing";
import type { QuestionnaireAnswers } from "@/lib/types";
import { UrgentWarning } from "./UrgentWarning";

type Question = {
  key: keyof QuestionnaireAnswers;
  title: string;
  helper?: string;
  kind: "boolean" | "multi" | "single";
  options?: { label: string; value: string }[];
};

const questions: Question[] = [
  { key: "transferredMoney", title: "Did you transfer money?", kind: "boolean" },
  { key: "sharedOtp", title: "Did you share an OTP?", kind: "boolean" },
  {
    key: "sharedCredentialOrPin",
    title: "Did you share a UPI PIN, password, ATM PIN, card PIN or CVV?",
    kind: "boolean"
  },
  {
    key: "sharedCardOrBankDetails",
    title: "Did you share card or bank-account details?",
    kind: "boolean"
  },
  { key: "installedApplication", title: "Did you install an application?", kind: "boolean" },
  {
    key: "allowedScreenSharingOrRemoteAccess",
    title: "Did you allow screen sharing or remote access?",
    kind: "boolean"
  },
  {
    key: "sharedIdentityDocument",
    title: "Did you share Aadhaar, PAN or another identity document?",
    kind: "boolean"
  },
  {
    key: "scannedQrOrApprovedPaymentRequest",
    title: "Did you scan a QR code or approve a payment request?",
    kind: "boolean"
  },
  { key: "stillBeingContacted", title: "Is the person still contacting you?", kind: "boolean" },
  {
    key: "affectedAssets",
    title: "Which accounts or devices may be affected?",
    helper: "Choose all that apply.",
    kind: "multi",
    options: [
      { label: "Bank account", value: "bank_account" },
      { label: "UPI", value: "upi" },
      { label: "Card", value: "card" },
      { label: "WhatsApp", value: "whatsapp" },
      { label: "Email", value: "email" },
      { label: "Phone", value: "phone" },
      { label: "Social media", value: "social_media" },
      { label: "Identity documents", value: "identity_documents" },
      { label: "Not sure", value: "not_sure" }
    ]
  },
  {
    key: "happenedAt",
    title: "When did this happen?",
    kind: "single",
    options: [
      { label: "Just now", value: "just_now" },
      { label: "Today", value: "today" },
      { label: "Yesterday", value: "yesterday" },
      { label: "This week", value: "this_week" },
      { label: "Earlier", value: "earlier" },
      { label: "Not sure", value: "not_sure" }
    ]
  },
  {
    key: "evidence",
    title: "What evidence do you have?",
    helper: "Choose what you can find. You can add more later.",
    kind: "multi",
    options: [
      { label: "Screenshots", value: "screenshots" },
      { label: "Messages", value: "messages" },
      { label: "Transaction ID", value: "transaction_id" },
      { label: "Phone number", value: "phone_number" },
      { label: "App name", value: "app_name" },
      { label: "None yet", value: "none_yet" }
    ]
  }
];

export function EmergencyQuestionnaire() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<QuestionnaireAnswers>({});
  const [storageReady, setStorageReady] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const question = questions[step];
  const result = useMemo(() => routePlaybook(answers), [answers]);
  const warning = shouldShowUrgentWarning(answers);

  function setBoolean(value: boolean) {
    setAnswers((current) => ({ ...current, [question.key]: value }));
  }

  function toggleMulti(value: string) {
    setAnswers((current) => {
      const existing = (current[question.key] as string[] | undefined) ?? [];
      const next = existing.includes(value)
        ? existing.filter((item) => item !== value)
        : [...existing, value];
      return { ...current, [question.key]: next };
    });
  }

  function setSingle(value: string) {
    setAnswers((current) => ({ ...current, [question.key]: value }));
  }

  const canGoNext = step < questions.length - 1;
  const actionHref = `/dashboard/incidents/demo-${result.incidentType}/actions?type=${result.incidentType}`;

  useEffect(() => {
    const saved = window.sessionStorage.getItem("cyber-first-aid-questionnaire");
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as {
          step?: number;
          answers?: QuestionnaireAnswers;
        };
        if (typeof parsed.step === "number") {
          setStep(Math.min(Math.max(parsed.step, 0), questions.length - 1));
        }
        if (parsed.answers && typeof parsed.answers === "object") {
          setAnswers(parsed.answers);
        }
      } catch {
        window.sessionStorage.removeItem("cyber-first-aid-questionnaire");
      }
    }
    setStorageReady(true);
  }, []);

  useEffect(() => {
    if (!storageReady) {
      return;
    }
    window.sessionStorage.setItem(
      "cyber-first-aid-questionnaire",
      JSON.stringify({ step, answers })
    );
  }, [answers, step, storageReady]);

  useEffect(() => {
    headingRef.current?.focus();
  }, [step]);

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_360px]">
      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
        <div className="mb-6 flex items-center justify-between gap-4">
          <p className="text-sm font-bold text-blue-800">
            Question {step + 1} of {questions.length}
          </p>
          <p className="text-sm font-semibold text-slate-500">
            {Math.round(((step + 1) / questions.length) * 100)}%
          </p>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-blue-700 transition-all"
            style={{ width: `${((step + 1) / questions.length) * 100}%` }}
          />
        </div>
        <h1
          ref={headingRef}
          tabIndex={-1}
          className="mt-8 text-3xl font-bold leading-tight text-slate-950 outline-none sm:text-5xl"
        >
          {question.title}
        </h1>
        {question.helper ? (
          <p className="mt-3 text-lg leading-7 text-slate-600">{question.helper}</p>
        ) : null}
        <div className="mt-8 grid gap-3">
          {question.kind === "boolean" ? (
            <>
              <button
                type="button"
                onClick={() => setBoolean(true)}
                className="flex min-h-16 items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-5 text-left text-lg font-bold text-slate-950 hover:border-blue-300 hover:bg-blue-50"
              >
                Yes
                {answers[question.key] === true ? <CheckCircle2 className="h-6 w-6 text-green-700" /> : null}
              </button>
              <button
                type="button"
                onClick={() => setBoolean(false)}
                className="flex min-h-16 items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-5 text-left text-lg font-bold text-slate-950 hover:border-blue-300 hover:bg-blue-50"
              >
                No
                {answers[question.key] === false ? <CheckCircle2 className="h-6 w-6 text-green-700" /> : null}
              </button>
            </>
          ) : null}
          {question.kind === "multi"
            ? question.options?.map((option) => {
                const selected = ((answers[question.key] as string[] | undefined) ?? []).includes(option.value);
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => toggleMulti(option.value)}
                    className="flex min-h-14 items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-5 text-left text-base font-bold text-slate-950 hover:border-blue-300 hover:bg-blue-50"
                  >
                    {option.label}
                    {selected ? <CheckCircle2 className="h-5 w-5 text-green-700" /> : null}
                  </button>
                );
              })
            : null}
          {question.kind === "single"
            ? question.options?.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setSingle(option.value)}
                  className="flex min-h-14 items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-5 text-left text-base font-bold text-slate-950 hover:border-blue-300 hover:bg-blue-50"
                >
                  {option.label}
                  {answers[question.key] === option.value ? <CheckCircle2 className="h-5 w-5 text-green-700" /> : null}
                </button>
              ))
            : null}
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-between">
          <button
            type="button"
            disabled={step === 0}
            onClick={() => setStep((current) => Math.max(0, current - 1))}
            className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl border border-slate-300 bg-white px-5 text-base font-bold text-slate-800 disabled:opacity-40"
          >
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            Back
          </button>
          {canGoNext ? (
            <button
              type="button"
              onClick={() => setStep((current) => Math.min(questions.length - 1, current + 1))}
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-blue-700 px-5 text-base font-bold text-white hover:bg-blue-800"
            >
              Next
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
          ) : (
            <a
              href={actionHref}
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-blue-700 px-5 text-base font-bold text-white hover:bg-blue-800"
            >
              Show my action plan
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </a>
          )}
        </div>
        <p className="mt-4 text-sm leading-6 text-slate-500">
          This local demo saves questionnaire progress only in this browser tab.
          It is not stored in a database, and action completion resets if the
          action-plan page is refreshed.
        </p>
      </section>
      <aside className="space-y-4">
        {warning ? <UrgentWarning /> : null}
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-bold uppercase tracking-normal text-slate-500">
            Current local routing
          </p>
          <h2 className="mt-3 text-2xl font-bold text-slate-950">
            {result.playbook.title}
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            {result.playbook.summary}
          </p>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            If information is incomplete, the app keeps guidance cautious and
            avoids claiming that the situation is safe.
          </p>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <StatusPill label="Severity" value={result.severity} />
            <StatusPill label="Confidence" value={result.confidence} />
          </div>
        </div>
      </aside>
    </div>
  );
}

function StatusPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-slate-100 p-3">
      <p className="text-xs font-bold text-slate-500">{label}</p>
      <p className="mt-1 text-sm font-bold capitalize text-slate-950">
        {value.replaceAll("_", " ")}
      </p>
    </div>
  );
}
