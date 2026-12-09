import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Legal Notice",
  description: `Legal ownership and publisher details for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/legal-notice/` },
};

export default function LegalNoticePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 space-y-6">
      <h1 className="font-display text-3xl font-bold text-[#171a1c]">
        Legal Notice
      </h1>

      <div className="rounded-2xl border border-[#e5dfd3] bg-white p-6 text-sm leading-relaxed text-[#2b3034] space-y-3">
        <p>
          <strong>Website:</strong> {SITE_DOMAIN} ({SITE_URL})
        </p>
        <p>
          <strong>Owner &amp; Publisher:</strong> {LEGAL_OWNER.name}
        </p>
        <p>
          <strong>Domicile:</strong> {LEGAL_OWNER.location}
        </p>
        <p>
          <strong>Contact Email:</strong>{" "}
          <a
            href={`mailto:${LEGAL_OWNER.email}`}
            className="font-semibold text-[#173a2c] underline"
          >
            {LEGAL_OWNER.email}
          </a>
        </p>
        <p>
          <strong>Monetization:</strong> Google AdSense (
          <code>pub-1070738569472471</code>) and Amazon Associates (US:{" "}
          <code>photoscanbudget-20</code>, ES: <code>photoscanbudget-21</code>).
        </p>
      </div>
    </div>
  );
}
