import { playbooks } from "./playbooks";
import type {
  Confidence,
  IncidentType,
  Playbook,
  PlaybookAction,
  PlaybookRouteResult,
  QuestionnaireAnswers,
  Severity
} from "./types";

const hasAffectedAsset = (
  answers: QuestionnaireAnswers,
  asset: NonNullable<QuestionnaireAnswers["affectedAssets"]>[number]
) => answers.affectedAssets?.includes(asset) ?? false;

export function shouldShowUrgentWarning(answers: QuestionnaireAnswers) {
  return Boolean(
    answers.transferredMoney ||
      answers.sharedCredentialOrPin ||
      answers.sharedCardOrBankDetails ||
      answers.allowedScreenSharingOrRemoteAccess ||
      answers.sharedOtp ||
      answers.scannedQrOrApprovedPaymentRequest
  );
}

export function getOrderedUniqueActions(playbook: Playbook): PlaybookAction[] {
  const uniqueActions = new Map<string, PlaybookAction>();

  for (const action of playbook.actions) {
    if (!uniqueActions.has(action.id)) {
      uniqueActions.set(action.id, action);
    }
  }

  return [...uniqueActions.values()].sort((a, b) => {
    if (a.priority !== b.priority) {
      return a.priority - b.priority;
    }

    return a.id.localeCompare(b.id);
  });
}

export function getTopUrgentActions(playbook: Playbook, count = 3) {
  return getOrderedUniqueActions(playbook).slice(0, count);
}

export function routePlaybook(
  answers: QuestionnaireAnswers
): PlaybookRouteResult {
  let incidentType: IncidentType = "suspicious_message_no_confirmed_action";
  let severity: Severity = "low";
  let confidence: Confidence = "insufficient_information";

  if (answers.allowedScreenSharingOrRemoteAccess) {
    incidentType = "remote_access_app_installed";
    severity = "urgent";
    confidence = "high";
  } else if (answers.transferredMoney || answers.scannedQrOrApprovedPaymentRequest) {
    incidentType = "money_transferred";
    severity = "urgent";
    confidence = answers.transferredMoney ? "high" : "medium";
  } else if (answers.sharedCredentialOrPin || answers.sharedCardOrBankDetails) {
    incidentType = "credentials_or_pin_shared";
    severity = answers.sharedCredentialOrPin ? "urgent" : "high";
    confidence = answers.sharedCredentialOrPin ? "high" : "low";
  } else if (answers.sharedOtp) {
    incidentType = "otp_shared";
    severity = "high";
    confidence = "high";
  } else if (hasAffectedAsset(answers, "whatsapp")) {
    incidentType = "whatsapp_compromised";
    severity = "high";
    confidence = "medium";
  } else if (answers.installedApplication) {
    incidentType = "suspicious_app_installed";
    severity = "high";
    confidence = "medium";
  } else if (answers.sharedIdentityDocument) {
    incidentType = "identity_document_shared";
    severity = "moderate";
    confidence = "high";
  }

  const playbook = playbooks[incidentType];

  return {
    incidentType,
    severity,
    confidence,
    playbook: {
      ...playbook,
      severity,
      confidence
    },
    urgentWarning: shouldShowUrgentWarning(answers)
  };
}
