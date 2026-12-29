import { copyText } from "./clipboard";

export type ReferralShareResult = "shared" | "copied" | "cancelled";

export const buildReferralLink = (referralCode: string) =>
  `${window.location.origin}/register?ref=${encodeURIComponent(referralCode)}`;

export const shareReferralInvitation = async (referralCode: string): Promise<ReferralShareResult> => {
  const url = buildReferralLink(referralCode);
  if (navigator.share) {
    try {
      await navigator.share({ title: "Join me", text: "Use my referral code when you sign up.", url });
      return "shared";
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return "cancelled";
    }
  }
  if (!(await copyText(url))) throw new Error("Referral link could not be copied");
  return "copied";
};
