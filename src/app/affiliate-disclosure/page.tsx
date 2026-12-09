import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Amazon Affiliate Disclosure",
  description: `Official Amazon Associates disclosure for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/affiliate-disclosure/` },
};

export default function AffiliateDisclosurePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 space-y-6">
      <h1 className="font-display text-3xl font-bold text-[#171a1c]">
        Amazon Affiliate Disclosure
      </h1>

      <div className="space-y-4 text-sm leading-relaxed text-[#2b3034]">
        <div className="rounded-2xl border border-[#e5dfd3] bg-[#fdfaf4] p-5 font-medium text-[#171a1c]">
          As an Amazon Associate, {SITE_DOMAIN} earns from qualifying purchases.
        </div>

        <p>
          <strong>{SITE_DOMAIN}</strong>, owned by{" "}
          <strong>{LEGAL_OWNER.name}</strong> ({LEGAL_OWNER.location} —{" "}
          <a
            href={`mailto:${LEGAL_OWNER.email}`}
            className="font-semibold text-[#173a2c] underline"
          >
            {LEGAL_OWNER.email}
          </a>
          ), participates in the Amazon Services LLC Associates Program and
          regional Amazon affiliate programs designed to provide a means for
          sites to earn advertising fees by advertising and linking to{" "}
          <code>amazon.com</code> (tracking ID <code>photoscanbudget-20</code>)
          and <code>amazon.es</code> (tracking ID{" "}
          <code>photoscanbudget-21</code>).
        </p>

        <p>
          When you click a scanner, SSD, or archival supply link on our site and
          make a purchase on Amazon, we may earn a small commission at{" "}
          <strong>no additional cost to you</strong>. Affiliate commissions help
          keep our break-even calculator and family photo digitizing guides free
          to use.
        </p>
      </div>
    </div>
  );
}
