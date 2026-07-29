import { routePlaybook } from "./playbook-routing";
import type { Incident, QuestionnaireAnswers } from "./types";

export const defaultDemoAnswers: QuestionnaireAnswers = {
  transferredMoney: true,
  sharedOtp: false,
  sharedCredentialOrPin: false,
  sharedCardOrBankDetails: true,
  installedApplication: false,
  allowedScreenSharingOrRemoteAccess: false,
  sharedIdentityDocument: false,
  scannedQrOrApprovedPaymentRequest: true,
  stillBeingContacted: true,
  affectedAssets: ["bank_account", "upi", "phone"],
  happenedAt: "today",
  evidence: ["screenshots", "transaction_id", "phone_number"]
};

export function createLocalIncident(
  answers: QuestionnaireAnswers = defaultDemoAnswers,
  id = "demo-incident-1"
): Incident {
  const result = routePlaybook(answers);

  return {
    id,
    createdAt: "2026-07-29T09:00:00.000Z",
    title: result.playbook.title,
    answers,
    selectedPlaybookId: result.incidentType,
    severity: result.severity,
    confidence: result.confidence,
    status: "open"
  };
}

export const localDemoIncidents: Incident[] = [
  createLocalIncident(),
  createLocalIncident(
    {
      sharedOtp: true,
      affectedAssets: ["whatsapp", "email"],
      happenedAt: "yesterday",
      evidence: ["messages", "phone_number"]
    },
    "demo-incident-2"
  ),
  createLocalIncident(
    {
      installedApplication: true,
      affectedAssets: ["phone", "not_sure"],
      happenedAt: "this_week",
      evidence: ["app_name", "screenshots"]
    },
    "demo-incident-3"
  )
];
