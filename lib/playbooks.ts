import type { Playbook } from "./types";

export const categoryLabels = {
  act_immediately: "Act immediately",
  secure_your_money: "Secure your money",
  secure_your_accounts: "Secure your accounts",
  secure_your_device: "Secure your device",
  preserve_evidence: "Preserve evidence",
  report_the_incident: "Report the incident",
  monitor_next_steps: "Monitor what happens next"
} as const;

export const playbooks: Record<Playbook["id"], Playbook> = {
  money_transferred: {
    id: "money_transferred",
    title: "Money transferred",
    summary: "Money may have left your account. Act quickly and keep records.",
    severity: "urgent",
    confidence: "high",
    actions: [
      {
        id: "money-call-bank",
        title: "Call your bank or payment app support now",
        description:
          "Ask them to block further transactions and record a complaint reference number.",
        category: "act_immediately",
        severity: "urgent",
        priority: 1,
        urgent: true
      },
      {
        id: "money-change-upi-pin",
        title: "Change UPI PINs and banking passwords",
        description:
          "Use a different device if you suspect your phone was controlled or infected.",
        category: "secure_your_money",
        severity: "urgent",
        priority: 2,
        urgent: true
      },
      {
        id: "money-save-transaction",
        title: "Save the transaction details",
        description:
          "Keep UTR, transaction ID, amount, time, phone numbers, chats and screenshots together.",
        category: "preserve_evidence",
        severity: "high",
        priority: 3,
        urgent: true
      },
      {
        id: "money-check-other-accounts",
        title: "Check other linked bank accounts and cards",
        description:
          "Look for small test transactions, new beneficiaries, mandates or unusual activity.",
        category: "secure_your_money",
        severity: "high",
        priority: 4,
        urgent: false
      },
      {
        id: "money-report-channel",
        title: "Prepare to report with your evidence",
        description:
          "Use your saved details when you contact official reporting channels or local police.",
        category: "report_the_incident",
        severity: "high",
        priority: 5,
        urgent: false
      },
      {
        id: "money-monitor",
        title: "Monitor statements for the next few weeks",
        description:
          "Check SMS, email and bank statements for new transfers, mandates or alerts.",
        category: "monitor_next_steps",
        severity: "moderate",
        priority: 6,
        urgent: false
      }
    ]
  },
  otp_shared: {
    id: "otp_shared",
    title: "OTP shared",
    summary: "An OTP can approve login, payment or account changes.",
    severity: "high",
    confidence: "high",
    actions: [
      {
        id: "otp-stop-contact",
        title: "Stop sharing codes immediately",
        description: "Do not share any new OTP, approval prompt, PIN or password.",
        category: "act_immediately",
        severity: "urgent",
        priority: 1,
        urgent: true
      },
      {
        id: "otp-check-bank",
        title: "Check bank and payment app activity",
        description: "Look for transfers, card use, new beneficiaries or failed login alerts.",
        category: "secure_your_money",
        severity: "high",
        priority: 2,
        urgent: true
      },
      {
        id: "otp-change-passwords",
        title: "Change passwords on affected accounts",
        description: "Start with banking, email, UPI, WhatsApp and shopping accounts.",
        category: "secure_your_accounts",
        severity: "high",
        priority: 3,
        urgent: true
      },
      {
        id: "otp-log-out",
        title: "Log out unknown sessions",
        description: "Use account settings to remove devices you do not recognise.",
        category: "secure_your_accounts",
        severity: "moderate",
        priority: 4,
        urgent: false
      }
    ]
  },
  credentials_or_pin_shared: {
    id: "credentials_or_pin_shared",
    title: "PIN, password or CVV shared",
    summary: "Private credentials may allow payments or account access.",
    severity: "urgent",
    confidence: "high",
    actions: [
      {
        id: "cred-block-card-upi",
        title: "Block or reset the affected payment method",
        description: "Use your bank or payment app to block the card, reset UPI PINs or disable risky access.",
        category: "act_immediately",
        severity: "urgent",
        priority: 1,
        urgent: true
      },
      {
        id: "cred-change-password",
        title: "Change the shared password or PIN",
        description: "Do this from a trusted device and avoid reusing the old password anywhere.",
        category: "secure_your_accounts",
        severity: "urgent",
        priority: 2,
        urgent: true
      },
      {
        id: "cred-check-transactions",
        title: "Check for unauthorised activity",
        description: "Review recent payments, saved cards, beneficiaries and login alerts.",
        category: "secure_your_money",
        severity: "high",
        priority: 3,
        urgent: true
      },
      {
        id: "cred-preserve-chat",
        title: "Save messages and call details",
        description: "Keep screenshots, phone numbers, profile links and any payment references.",
        category: "preserve_evidence",
        severity: "moderate",
        priority: 4,
        urgent: false
      }
    ]
  },
  remote_access_app_installed: {
    id: "remote_access_app_installed",
    title: "Remote access allowed",
    summary: "Someone may have seen or controlled your phone screen.",
    severity: "urgent",
    confidence: "high",
    actions: [
      {
        id: "remote-disconnect",
        title: "Disconnect internet on the device",
        description: "Turn off mobile data and Wi-Fi on the device that may be controlled.",
        category: "act_immediately",
        severity: "urgent",
        priority: 1,
        urgent: true
      },
      {
        id: "remote-uninstall",
        title: "Remove the remote-access app",
        description: "Uninstall the app only after noting its name and saving relevant evidence.",
        category: "secure_your_device",
        severity: "urgent",
        priority: 2,
        urgent: true
      },
      {
        id: "remote-bank-lock",
        title: "Use another device to secure money accounts",
        description: "Change passwords, UPI PINs and banking access from a trusted phone or computer.",
        category: "secure_your_money",
        severity: "urgent",
        priority: 3,
        urgent: true
      },
      {
        id: "remote-review-apps",
        title: "Review recently installed apps and permissions",
        description: "Remove apps you do not recognise and revoke accessibility or screen-sharing permissions.",
        category: "secure_your_device",
        severity: "high",
        priority: 4,
        urgent: false
      },
      {
        id: "remote-preserve",
        title: "Save app name and contact details",
        description: "Keep screenshots of the app, chats, caller ID and instructions you were given.",
        category: "preserve_evidence",
        severity: "moderate",
        priority: 5,
        urgent: false
      }
    ]
  },
  suspicious_app_installed: {
    id: "suspicious_app_installed",
    title: "Suspicious application installed",
    summary: "An installed app may be risky or unwanted.",
    severity: "high",
    confidence: "medium",
    actions: [
      {
        id: "app-stop-using",
        title: "Stop using the suspicious app",
        description: "Do not enter OTPs, passwords, PINs or card details in it.",
        category: "act_immediately",
        severity: "high",
        priority: 1,
        urgent: true
      },
      {
        id: "app-save-name",
        title: "Save the app name and source",
        description: "Take a screenshot of the app name, icon, permissions and where it came from.",
        category: "preserve_evidence",
        severity: "moderate",
        priority: 2,
        urgent: true
      },
      {
        id: "app-remove",
        title: "Uninstall the app and review permissions",
        description: "Remove the app and check accessibility, notification and SMS permissions.",
        category: "secure_your_device",
        severity: "high",
        priority: 3,
        urgent: true
      },
      {
        id: "app-change-passwords",
        title: "Change passwords entered after installing it",
        description: "Use a trusted device and begin with banking, email and payment apps.",
        category: "secure_your_accounts",
        severity: "high",
        priority: 4,
        urgent: false
      }
    ]
  },
  whatsapp_compromised: {
    id: "whatsapp_compromised",
    title: "WhatsApp account may be compromised",
    summary: "Someone may be using your WhatsApp account or trying to move it.",
    severity: "high",
    confidence: "medium",
    actions: [
      {
        id: "wa-register",
        title: "Try to register WhatsApp again on your phone",
        description: "Use your phone number and complete the verification steps shown by WhatsApp.",
        category: "act_immediately",
        severity: "high",
        priority: 1,
        urgent: true
      },
      {
        id: "wa-warn-contacts",
        title: "Warn close contacts through another channel",
        description: "Ask them not to send money or codes to messages claiming to be from you.",
        category: "act_immediately",
        severity: "high",
        priority: 2,
        urgent: true
      },
      {
        id: "wa-enable-pin",
        title: "Enable two-step verification",
        description: "Set a WhatsApp PIN after you regain access.",
        category: "secure_your_accounts",
        severity: "high",
        priority: 3,
        urgent: true
      },
      {
        id: "wa-save-evidence",
        title: "Save screenshots from contacts",
        description: "Collect fake payment requests, phone numbers and profile screenshots.",
        category: "preserve_evidence",
        severity: "moderate",
        priority: 4,
        urgent: false
      }
    ]
  },
  identity_document_shared: {
    id: "identity_document_shared",
    title: "Identity document shared",
    summary: "Shared ID documents can be misused later, so monitoring matters.",
    severity: "moderate",
    confidence: "high",
    actions: [
      {
        id: "id-stop-sharing",
        title: "Do not send more identity documents",
        description: "Stop the conversation if pressure continues.",
        category: "act_immediately",
        severity: "moderate",
        priority: 1,
        urgent: true
      },
      {
        id: "id-save-context",
        title: "Save where and why it was shared",
        description: "Keep chats, forms, phone numbers, links and the exact document type.",
        category: "preserve_evidence",
        severity: "moderate",
        priority: 2,
        urgent: true
      },
      {
        id: "id-monitor",
        title: "Watch for new account or loan alerts",
        description: "Pay attention to SMS, email and credit or bank alerts you do not recognise.",
        category: "monitor_next_steps",
        severity: "moderate",
        priority: 3,
        urgent: true
      },
      {
        id: "id-report-if-misused",
        title: "Report quickly if misuse appears",
        description: "Use your saved evidence when contacting official reporting channels.",
        category: "report_the_incident",
        severity: "moderate",
        priority: 4,
        urgent: false
      }
    ]
  },
  suspicious_message_no_confirmed_action: {
    id: "suspicious_message_no_confirmed_action",
    title: "Suspicious message, no confirmed action",
    summary: "You noticed something suspicious before confirming a risky action.",
    severity: "low",
    confidence: "insufficient_information",
    actions: [
      {
        id: "msg-do-not-click",
        title: "Do not click links or share codes",
        description: "Avoid links, attachments, QR codes, payment requests and OTP sharing.",
        category: "act_immediately",
        severity: "moderate",
        priority: 1,
        urgent: true
      },
      {
        id: "msg-save-message",
        title: "Save the message",
        description: "Keep screenshots, sender details, links and the time received.",
        category: "preserve_evidence",
        severity: "low",
        priority: 2,
        urgent: true
      },
      {
        id: "msg-check-accounts",
        title: "Check accounts if you interacted with it",
        description: "If you clicked, replied or scanned anything, review relevant accounts.",
        category: "secure_your_accounts",
        severity: "moderate",
        priority: 3,
        urgent: true
      },
      {
        id: "msg-block",
        title: "Block or report the sender in the app",
        description: "Use the app's built-in controls if available.",
        category: "monitor_next_steps",
        severity: "low",
        priority: 4,
        urgent: false
      }
    ]
  }
};
