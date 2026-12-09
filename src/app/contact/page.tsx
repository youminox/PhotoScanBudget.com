import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${SITE_DOMAIN} and owner ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/contact/` },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 space-y-6">
      <h1 className="font-display text-3xl font-bold text-[#171a1c]">
        Contact {SITE_DOMAIN}
      </h1>
      <p className="text-base leading-relaxed text-[#52595f]">
        Have a question about photo scanner compatibility, break-even
        assumptions, editorial corrections, or partnership inquiries? Reach out
        directly.
      </p>

      <div className="rounded-2xl border border-[#e5dfd3] bg-white p-6 space-y-3 text-sm text-[#2b3034]">
        <p>
          <strong>Site Owner:</strong> {LEGAL_OWNER.name}
        </p>
        <p>
          <strong>Location:</strong> {LEGAL_OWNER.location}
        </p>
        <p>
          <strong>Email:</strong>{" "}
          <a
            href={`mailto:${LEGAL_OWNER.email}`}
            className="font-semibold text-[#173a2c] underline"
          >
            {LEGAL_OWNER.email}
          </a>
        </p>
      </div>
    </div>
  );
}
