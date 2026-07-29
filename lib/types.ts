export type Severity = "urgent" | "high" | "moderate" | "low";

export type Confidence =
  | "high"
  | "medium"
  | "low"
  | "insufficient_information";

export type ActionCategory =
  | "act_immediately"
  | "secure_your_money"
  | "secure_your_accounts"
  | "secure_your_device"
  | "preserve_evidence"
  | "report_the_incident"
  | "monitor_next_steps";

export type IncidentStatus = "open" | "actions_started" | "completed";

export type EvidenceType =
  | "screenshots"
  | "messages"
  | "transaction_id"
  | "phone_number"
  | "app_name"
  | "none_yet";

export type AffectedAsset =
  | "bank_account"
  | "upi"
  | "card"
  | "whatsapp"
  | "email"
  | "phone"
  | "social_media"
  | "identity_documents"
  | "not_sure";

export type IncidentType =
  | "money_transferred"
  | "otp_shared"
  | "credentials_or_pin_shared"
  | "remote_access_app_installed"
  | "suspicious_app_installed"
  | "whatsapp_compromised"
  | "identity_document_shared"
  | "suspicious_message_no_confirmed_action";

export type QuestionnaireAnswers = {
  transferredMoney?: boolean;
  sharedOtp?: boolean;
  sharedCredentialOrPin?: boolean;
  sharedCardOrBankDetails?: boolean;
  installedApplication?: boolean;
  allowedScreenSharingOrRemoteAccess?: boolean;
  sharedIdentityDocument?: boolean;
  scannedQrOrApprovedPaymentRequest?: boolean;
  stillBeingContacted?: boolean;
  affectedAssets?: AffectedAsset[];
  happenedAt?: "just_now" | "today" | "yesterday" | "this_week" | "earlier" | "not_sure";
  evidence?: EvidenceType[];
};

export type PlaybookAction = {
  id: string;
  title: string;
  description: string;
  category: ActionCategory;
  severity: Severity;
  priority: number;
  urgent: boolean;
};

export type Playbook = {
  id: IncidentType;
  title: string;
  summary: string;
  severity: Severity;
  confidence: Confidence;
  actions: PlaybookAction[];
};

export type Incident = {
  id: string;
  createdAt: string;
  title: string;
  answers: QuestionnaireAnswers;
  selectedPlaybookId: IncidentType;
  severity: Severity;
  confidence: Confidence;
  status: IncidentStatus;
};

export type PlaybookRouteResult = {
  incidentType: IncidentType;
  severity: Severity;
  confidence: Confidence;
  playbook: Playbook;
  urgentWarning: boolean;
};
