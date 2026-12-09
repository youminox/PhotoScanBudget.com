import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_DOMAIN}, operated by ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/privacy-policy/` },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 space-y-6">
      <h1 className="font-display text-3xl font-bold text-[#171a1c]">
        Privacy Policy
      </h1>
      <p className="text-sm text-[#52595f]">Last updated: December 8, 2026</p>

      <div className="space-y-4 text-sm leading-relaxed text-[#2b3034]">
        <p>
          <strong>{SITE_DOMAIN}</strong> ({SITE_URL}) is owned and operated by{" "}
          <strong>{LEGAL_OWNER.name}</strong>, domiciled in{" "}
          <strong>{LEGAL_OWNER.location}</strong>. For any privacy-related
          questions, contact{" "}
          <a
            href={`mailto:${LEGAL_OWNER.email}`}
            className="font-semibold text-[#173a2c] underline"
          >
            {LEGAL_OWNER.email}
          </a>
          .
        </p>

        <h2 className="font-display text-xl font-bold text-[#171a1c] pt-2">
          1. Information We Collect
        </h2>
        <p>
          Our interactive DIY vs. Photo Scanning Service calculator runs locally
          in your web browser and does not store your photo counts or personal
          budget inputs on our servers. When you voluntarily use our online AI
          Scan Advisor chat, we store your conversation messages, an anonymous
          visitor identifier, and the page URL in order to provide answers and
          improve support quality.
        </p>

        <h2 className="font-display text-xl font-bold text-[#171a1c] pt-2">
          2. Cookies, Advertising &amp; Affiliate Links
        </h2>
        <p>
          We use Google AdSense Auto Ads (publisher ID{" "}
          <code>pub-1070738569472471</code>), which may use cookies or device
          identifiers to display relevant advertisements. We also participate in
          the Amazon Services LLC Associates Program (USA tag{" "}
          <code>photoscanbudget-20</code> and Spain tag{" "}
          <code>photoscanbudget-21</code>). Clicking an affiliate link routes you
          to Amazon, where Amazon&apos;s own privacy policy applies.
        </p>

        <h2 className="font-display text-xl font-bold text-[#171a1c] pt-2">
          3. Your Rights
        </h2>
        <p>
          You may request access to or deletion of any chat session records
          associated with your visitor ID by emailing{" "}
          <a
            href={`mailto:${LEGAL_OWNER.email}`}
            className="font-semibold text-[#173a2c] underline"
          >
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
