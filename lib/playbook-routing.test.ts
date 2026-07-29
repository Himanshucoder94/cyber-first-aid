import { describe, expect, it } from "vitest";
import {
  getOrderedUniqueActions,
  getTopUrgentActions,
  routePlaybook,
  shouldShowUrgentWarning
} from "./playbook-routing";
import type { Playbook } from "./types";

describe("routePlaybook", () => {
  it("routes money transferred incidents", () => {
    const result = routePlaybook({ transferredMoney: true });
    expect(result.incidentType).toBe("money_transferred");
    expect(result.severity).toBe("urgent");
    expect(result.confidence).toBe("high");
  });

  it("routes OTP shared incidents", () => {
    const result = routePlaybook({ sharedOtp: true });
    expect(result.incidentType).toBe("otp_shared");
    expect(result.severity).toBe("high");
    expect(result.confidence).toBe("high");
  });

  it("routes PIN, password, PIN or CVV shared incidents", () => {
    const result = routePlaybook({ sharedCredentialOrPin: true });
    expect(result.incidentType).toBe("credentials_or_pin_shared");
    expect(result.severity).toBe("urgent");
    expect(result.confidence).toBe("high");
  });

  it("routes bank or card details shared as high severity with low confidence", () => {
    const result = routePlaybook({ sharedCardOrBankDetails: true });
    expect(result.incidentType).toBe("credentials_or_pin_shared");
    expect(result.severity).toBe("high");
    expect(result.confidence).toBe("low");
  });

  it("routes remote access above other high-risk answers", () => {
    const result = routePlaybook({
      transferredMoney: true,
      allowedScreenSharingOrRemoteAccess: true
    });
    expect(result.incidentType).toBe("remote_access_app_installed");
    expect(result.severity).toBe("urgent");
    expect(result.confidence).toBe("high");
  });

  it("routes scanned QR or approved payment request with lower confidence than confirmed transfer", () => {
    const result = routePlaybook({ scannedQrOrApprovedPaymentRequest: true });
    expect(result.incidentType).toBe("money_transferred");
    expect(result.severity).toBe("urgent");
    expect(result.confidence).toBe("medium");
  });

  it("routes suspicious application installed incidents", () => {
    const result = routePlaybook({ installedApplication: true });
    expect(result.incidentType).toBe("suspicious_app_installed");
    expect(result.severity).toBe("high");
    expect(result.confidence).toBe("medium");
  });

  it("routes WhatsApp compromised incidents from affected accounts", () => {
    const result = routePlaybook({ affectedAssets: ["whatsapp"] });
    expect(result.incidentType).toBe("whatsapp_compromised");
    expect(result.severity).toBe("high");
    expect(result.confidence).toBe("medium");
  });

  it("routes identity document shared incidents", () => {
    const result = routePlaybook({ sharedIdentityDocument: true });
    expect(result.incidentType).toBe("identity_document_shared");
    expect(result.severity).toBe("moderate");
    expect(result.confidence).toBe("high");
  });

  it("falls back to suspicious message with insufficient information", () => {
    const result = routePlaybook({});
    expect(result.incidentType).toBe("suspicious_message_no_confirmed_action");
    expect(result.severity).toBe("low");
    expect(result.confidence).toBe("insufficient_information");
  });

  it("keeps conflicting or incomplete answers deterministic", () => {
    const result = routePlaybook({
      sharedIdentityDocument: true,
      installedApplication: true,
      affectedAssets: ["not_sure"]
    });
    expect(result.incidentType).toBe("suspicious_app_installed");
    expect(result.severity).toBe("high");
    expect(result.confidence).toBe("medium");
  });

  it("keeps urgent warning logic independent from route confidence", () => {
    expect(shouldShowUrgentWarning({ transferredMoney: true })).toBe(true);
    expect(shouldShowUrgentWarning({ sharedCardOrBankDetails: true })).toBe(true);
    expect(shouldShowUrgentWarning({ sharedIdentityDocument: true })).toBe(false);
  });

  it("deduplicates actions and orders ties deterministically", () => {
    const playbook: Playbook = {
      id: "suspicious_message_no_confirmed_action",
      title: "Test",
      summary: "Test",
      severity: "low",
      confidence: "low",
      actions: [
        {
          id: "b-action",
          title: "B",
          description: "B",
          category: "act_immediately",
          severity: "high",
          priority: 2,
          urgent: true
        },
        {
          id: "a-action",
          title: "A",
          description: "A",
          category: "act_immediately",
          severity: "high",
          priority: 2,
          urgent: true
        },
        {
          id: "b-action",
          title: "Duplicate",
          description: "Duplicate",
          category: "act_immediately",
          severity: "high",
          priority: 1,
          urgent: true
        }
      ]
    };

    expect(getOrderedUniqueActions(playbook).map((action) => action.id)).toEqual([
      "a-action",
      "b-action"
    ]);
  });

  it("selects the three most urgent actions consistently", () => {
    const result = routePlaybook({ transferredMoney: true });
    expect(getTopUrgentActions(result.playbook).map((action) => action.id)).toEqual([
      "money-call-bank",
      "money-change-upi-pin",
      "money-save-transaction"
    ]);
  });
});
