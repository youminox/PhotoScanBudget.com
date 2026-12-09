import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service for ${SITE_DOMAIN}, owned by ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/terms-of-service/` },
};

export default function TermsOfServicePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 space-y-6">
      <h1 className="font-display text-3xl font-bold text-[#171a1c]">
        Terms of Service
      </h1>
      <p className="text-sm text-[#52595f]">Last updated: December 8, 2026</p>

      <div className="space-y-4 text-sm leading-relaxed text-[#2b3034]">
        <p>
          By accessing <strong>{SITE_DOMAIN}</strong>, owned by{" "}
          <strong>{LEGAL_OWNER.name}</strong> ({LEGAL_OWNER.location}, email:{" "}
          <a
            href={`mailto:${LEGAL_OWNER.email}`}
            className="font-semibold text-[#173a2c] underline"
          >
            {LEGAL_OWNER.email}
          </a>
          ), you agree to these Terms of Service.
        </p>

        <h2 className="font-display text-xl font-bold text-[#171a1c] pt-2">
          1. Informational &amp; Budgeting Purpose
        </h2>
        <p>
          All break-even calculations, scanner speeds, per-photo service
          benchmarks, and hardware reviews on {SITE_DOMAIN} are provided for
          informational and household budgeting purposes. Actual retail prices,
          shipping rates, and Amazon availability change frequently; always
          verify final pricing directly on the merchant&apos;s website before
          purchasing.
        </p>

        <h2 className="font-display text-xl font-bold text-[#171a1c] pt-2">
          2. Intellectual Property
        </h2>
        <p>
          All original articles, calculator logic, comparison tables, and
          editorial materials published on {SITE_DOMAIN} are the property of{" "}
          {LEGAL_OWNER.name}. Automated scraping or bulk republication without
          written consent is prohibited.
        </p>

        <h2 className="font-display text-xl font-bold text-[#171a1c] pt-2">
          3. Limitation of Liability
        </h2>
        <p>
          {SITE_DOMAIN} and {LEGAL_OWNER.name} are not liable for any damage to
          physical prints, slides, or storage media resulting from third-party
          scanners or mail-in digitizing services. Always test fragile prints on
          a flatbed scanner before feeding them through any automatic document
          or photo feeder.
        </p>
      </div>
    </div>
  );
}
