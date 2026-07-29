import { describe, expect, it } from "vitest";
import { routePlaybook, shouldShowUrgentWarning } from "./playbook-routing";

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

  it("routes remote access above other high-risk answers", () => {
    const result = routePlaybook({
      transferredMoney: true,
      allowedScreenSharingOrRemoteAccess: true
    });
    expect(result.incidentType).toBe("remote_access_app_installed");
    expect(result.severity).toBe("urgent");
    expect(result.confidence).toBe("high");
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

  it("keeps urgent warning logic independent from route confidence", () => {
    expect(shouldShowUrgentWarning({ transferredMoney: true })).toBe(true);
    expect(shouldShowUrgentWarning({ sharedIdentityDocument: true })).toBe(false);
  });
});
