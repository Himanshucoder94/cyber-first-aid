import { z } from "zod";

export const severitySchema = z.enum(["urgent", "high", "moderate", "low"]);

export const confidenceSchema = z.enum([
  "high",
  "medium",
  "low",
  "insufficient_information"
]);

export const actionCategorySchema = z.enum([
  "act_immediately",
  "secure_your_money",
  "secure_your_accounts",
  "secure_your_device",
  "preserve_evidence",
  "report_the_incident",
  "monitor_next_steps"
]);

export const affectedAssetSchema = z.enum([
  "bank_account",
  "upi",
  "card",
  "whatsapp",
  "email",
  "phone",
  "social_media",
  "identity_documents",
  "not_sure"
]);

export const evidenceTypeSchema = z.enum([
  "screenshots",
  "messages",
  "transaction_id",
  "phone_number",
  "app_name",
  "none_yet"
]);

export const questionnaireAnswersSchema = z.object({
  transferredMoney: z.boolean().optional(),
  sharedOtp: z.boolean().optional(),
  sharedCredentialOrPin: z.boolean().optional(),
  sharedCardOrBankDetails: z.boolean().optional(),
  installedApplication: z.boolean().optional(),
  allowedScreenSharingOrRemoteAccess: z.boolean().optional(),
  sharedIdentityDocument: z.boolean().optional(),
  scannedQrOrApprovedPaymentRequest: z.boolean().optional(),
  stillBeingContacted: z.boolean().optional(),
  affectedAssets: z.array(affectedAssetSchema).optional(),
  happenedAt: z
    .enum(["just_now", "today", "yesterday", "this_week", "earlier", "not_sure"])
    .optional(),
  evidence: z.array(evidenceTypeSchema).optional()
});

export const incidentSchema = z.object({
  id: z.string(),
  createdAt: z.string().datetime(),
  title: z.string(),
  answers: questionnaireAnswersSchema,
  selectedPlaybookId: z.enum([
    "money_transferred",
    "otp_shared",
    "credentials_or_pin_shared",
    "remote_access_app_installed",
    "suspicious_app_installed",
    "whatsapp_compromised",
    "identity_document_shared",
    "suspicious_message_no_confirmed_action"
  ]),
  severity: severitySchema,
  confidence: confidenceSchema,
  status: z.enum(["open", "actions_started", "completed"])
});
