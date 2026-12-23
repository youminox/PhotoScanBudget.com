import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

const CANONICAL_URL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: "Carlos Eden Lingan Borja (Charlie Lingan) — Site Owner & Publisher",
  description:
    "Official ownership, editorial mission, business track record, and direct contact details for Carlos Eden Lingan Borja (Charlie Lingan), founder of PhotoScanBudget.com.",
  alternates: { canonical: CANONICAL_URL },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: CANONICAL_URL,
    siteName: SITE_DOMAIN,
    title: `Carlos Eden Lingan Borja (Charlie Lingan) — Owner of ${SITE_DOMAIN}`,
    description:
      "Meet the legal owner and editorial director behind PhotoScanBudget.com's DIY photo scanner comparisons and break-even cost calculators.",
  },
};

const profileSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${CANONICAL_URL}#profilepage`,
  url: CANONICAL_URL,
  name: `Carlos Eden Lingan Borja (Charlie Lingan) — Owner of ${SITE_DOMAIN}`,
  inLanguage: "en-US",
  mainEntity: {
    "@type": "Person",
    name: "Carlos Eden Lingan Borja",
    alternateName: "Charlie Lingan",
    email: "info@charlielingan.com",
    url: "https://charlielingan.com",
    sameAs: ["https://charlielingan.com"],
    jobTitle: `Founder, Legal Owner & Editorial Director of ${SITE_DOMAIN}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lima",
      addressCountry: "PE",
    },
    knowsAbout: [
      "High-speed sheet-fed photo scanners",
      "DIY vs mail-in photo digitizing break-even analysis",
      "Archival photo preservation workflows",
      "Digital publishing and brand building",
    ],
  },
};

const VENTURES = [
  {
    name: "You Minox",
    category: "Digital Media Portfolio",
    detail:
      "Independent publishing operation building data-driven consumer tools, break-even calculators, and product research hubs with long-term reader utility.",
  },
  {
    name: "Venzzio",
    category: "Commercial Brand",
    detail:
      "Brand-building venture focused on clear positioning, trustworthy customer communication, and disciplined commercial execution.",
  },
  {
    name: "Proflimsa",
    category: "Operating Business",
    detail:
      "Established operational enterprise grounding Charlie Lingan's publishing standards in practical reliability, accountability, and service quality.",
  },
];

export default function CarlosEdenLinganBorjaPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
      />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[#52595f]">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="hover:text-[#173a2c] hover:underline">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="font-semibold text-[#171a1c]" aria-current="page">
            Carlos Eden Lingan Borja
          </li>
        </ol>
      </nav>

      {/* Variant 3: Archival Magazine Masthead Banner */}
      <section className="overflow-hidden rounded-3xl border border-[#e5dfd3] bg-white shadow-sm">
        <div className="bg-[#142e24] px-6 py-8 text-[#faf8f4] sm:px-10 sm:py-11">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#2d5b49] bg-[#1b3d30] px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[#e8e4da]">
            Official Ownership &amp; E-E-A-T Statement
          </p>
          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            CARLOS EDEN LINGAN BORJA
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#d4ded8] sm:text-lg">
            Better known as{" "}
            <strong className="text-white">Charlie Lingan</strong> — Founder,
            Legal Owner, and Editorial Director of{" "}
            <strong className="text-white">{SITE_DOMAIN}</strong>.
          </p>
        </div>

        {/* Credential Strip */}
        <div className="grid divide-y divide-[#e5dfd3] bg-[#faf8f4] text-sm sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="px-6 py-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#52595f]">
              Publisher &amp; Legal Owner
            </p>
            <p className="mt-1 font-semibold text-[#171a1c]">
              CARLOS EDEN LINGAN BORJA
            </p>
          </div>
          <div className="px-6 py-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#52595f]">
              Operating Domicile
            </p>
            <p className="mt-1 font-semibold text-[#171a1c]">
              {LEGAL_OWNER.location}
            </p>
          </div>
          <div className="px-6 py-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#52595f]">
              Official Direct Email
            </p>
            <p className="mt-1">
              <a
                href="mailto:info@charlielingan.com"
                className="font-semibold text-[#173a2c] underline decoration-[#c85a2b]/60 underline-offset-4 hover:text-[#c85a2b]"
              >
                info@charlielingan.com
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Section 1: Full-width Niche Mission & Real Purpose */}
      <section className="mt-10 rounded-3xl border border-[#e5dfd3] bg-white p-7 sm:p-10">
        <span className="text-xs font-bold uppercase tracking-widest text-[#c85a2b]">
          Archival Mission &amp; Reader Focus
        </span>
        <h2 className="mt-2 font-display text-2xl font-bold text-[#171a1c] sm:text-3xl">
          Why PhotoScanBudget.com Exists for High-Volume Home Photo Digitizing
        </h2>
        <div className="mt-5 grid gap-6 text-base leading-relaxed text-[#2b3034] md:grid-cols-2">
          <div className="space-y-4">
            <p>
              Families staring at closets full of shoeboxes often face a
              confusing financial decision: pay a mail-in digitizing company per
              print plus two-way insured shipping, or invest in a fast home
              scanner and complete the archive themselves. Most product reviews
              ignore real-world throughput, jam rates on curled 1980s prints,
              and the exact photo count where owning hardware beats outsourcing.
            </p>
            <p>
              <strong>{SITE_NAME}</strong> was built to replace guesswork with
              transparent household math. Our interactive break-even calculator
              and equipment guides compare high-speed sheet-fed scanners such as
              the Epson FastFoto FF-680W, Plustek ePhoto Z300, and Kodak batch
              feeders—engineered for 1,000 to 20,000+ loose prints—alongside
              flatbed units for fragile heirlooms and magnetic scrapbooks.
            </p>
          </div>
          <div className="space-y-4">
            <p>
              Every comparison breaks down total project cost, realistic batch
              speed in prints per minute, DPI tradeoffs between 300 and 600 DPI,
              operating system compatibility, and the archival 3-2-1 backup gear
              needed so digitized memories stay protected for decades.
            </p>
            <p>
              Whether you are preserving 1,200 family snapshots on a modest
              budget or tackling an inherited 15,000-print estate archive, our
              goal is to help you select reliable scanning hardware once, avoid
              overpaying for mail-in add-ons, and finish the project with
              confidence.
            </p>
          </div>
        </div>
      </section>

      {/* Section 2: Ownership & Compliance Standards */}
      <section className="mt-8 rounded-3xl border border-[#e5dfd3] bg-[#f2eee6]/70 p-7 sm:p-10">
        <span className="text-xs font-bold uppercase tracking-widest text-[#173a2c]">
          Accountability &amp; Monetization Transparency
        </span>
        <h2 className="mt-2 font-display text-2xl font-bold text-[#171a1c] sm:text-3xl">
          Ownership, Publishing Standards &amp; Editorial Independence at
          PhotoScanBudget.com
        </h2>
        <div className="mt-5 space-y-4 text-base leading-relaxed text-[#2b3034]">
          <p>
            <strong>{SITE_DOMAIN}</strong> is legally owned and editorially
            directed by <strong>CARLOS EDEN LINGAN BORJA</strong>, better known
            as <strong>Charlie Lingan</strong>. He assumes full responsibility
            for site governance, break-even calculator formulas, scanner
            methodology, and advertising disclosures published across this
            domain.
          </p>
          <p>
            This dedicated publisher profile exists to uphold full transparency
            under <strong>Google AdSense</strong> program policies, the{" "}
            <strong>Amazon Associates Operating Agreement</strong>, and Google{" "}
            <strong>E-E-A-T</strong> (Experience, Expertise, Authoritativeness,
            and Trustworthiness) standards. Revenue from display ads and
            qualifying Amazon purchases funds ongoing calculator maintenance and
            scanner research without adding any cost to readers or influencing
            which scanner wins a head-to-head comparison.
          </p>
        </div>
      </section>

      {/* Section 3: Two-Column Bottom Grid — Business Trajectory + Founder Site & Contact */}
      <div className="mt-8 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Business Trajectory Credential Card */}
        <section className="rounded-3xl border border-[#1d4435] bg-[#142e24] p-7 text-[#e8e4da] sm:p-9">
          <span className="inline-block rounded-full border border-[#2d5b49] bg-[#1b3d30] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#fdf1eb]">
            Entrepreneurial Background
          </span>
          <h2 className="mt-4 font-display text-2xl font-bold text-white">
            Business Track Record Supporting PhotoScanBudget.com
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#c6d1cb]">
            Charlie Lingan is a digital entrepreneur and brand builder whose
            editorial discipline is backed by hands-on leadership across
            established companies and commercial brands:
          </p>
          <div className="mt-6 space-y-4">
            {VENTURES.map((venture) => (
              <div
                key={venture.name}
                className="rounded-2xl border border-[#264d3d] bg-[#19382c] p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-display text-lg font-bold text-white">
                    {venture.name}
                  </span>
                  <span className="rounded-full bg-[#c85a2b]/25 px-2.5 py-0.5 text-xs font-semibold text-[#f8cbb7]">
                    {venture.category}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#c6d1cb]">
                  {venture.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Right Stack: Founder Official Website + Direct Contact */}
        <div className="flex flex-col gap-8">
          <section className="rounded-3xl border border-[#e5dfd3] bg-[#fdf1eb]/70 p-7">
            <span className="text-xs font-bold uppercase tracking-widest text-[#c85a2b]">
              Founder Reference
            </span>
            <h2 className="mt-2 font-display text-xl font-bold text-[#171a1c] sm:text-2xl">
              Founder Portfolio Beyond PhotoScanBudget.com
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#2b3034]">
              Readers, press contacts, and industry partners who want a broader
              look at Carlos Eden Lingan Borja&apos;s digital publishing
              principles, biography, and independent business initiatives can{" "}
              <a
                href="https://charlielingan.com"
                className="font-semibold text-[#173a2c] underline decoration-[#c85a2b] underline-offset-4 hover:text-[#c85a2b]"
              >
                learn more about Charlie Lingan
              </a>{" "}
              directly on his personal website.
            </p>
          </section>

          <section className="flex-1 rounded-3xl border border-[#e5dfd3] bg-white p-7">
            <span className="text-xs font-bold uppercase tracking-widest text-[#173a2c]">
              Direct Communication
            </span>
            <h2 className="mt-2 font-display text-xl font-bold text-[#171a1c] sm:text-2xl">
              Direct Editorial &amp; Partnership Contact for PhotoScanBudget.com
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#2b3034]">
              Spotted a discontinued scanner spec, updated mail-in service rate,
              or broken calculator assumption? Have a question, suggestion,
              editorial correction, or commercial inquiry? Email the publisher
              directly:
            </p>
            <div className="mt-5 rounded-2xl border border-[#e5dfd3] bg-[#faf8f4] p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#52595f]">
                Verified Publisher Inbox
              </p>
              <a
                href="mailto:info@charlielingan.com"
                className="mt-1 inline-block font-display text-lg font-bold text-[#173a2c] underline decoration-[#c85a2b]/60 underline-offset-4 hover:text-[#c85a2b]"
              >
                info@charlielingan.com
              </a>
            </div>
            <div className="mt-5 flex flex-wrap gap-2 text-xs font-medium">
              <Link
                href="/affiliate-disclosure/"
                className="rounded-full border border-[#e5dfd3] px-3 py-1.5 text-[#171a1c] hover:border-[#173a2c] hover:text-[#173a2c]"
              >
                Affiliate Disclosure
              </Link>
              <Link
                href="/legal-notice/"
                className="rounded-full border border-[#e5dfd3] px-3 py-1.5 text-[#171a1c] hover:border-[#173a2c] hover:text-[#173a2c]"
              >
                Legal Notice
              </Link>
              <Link
                href="/privacy-policy/"
                className="rounded-full border border-[#e5dfd3] px-3 py-1.5 text-[#171a1c] hover:border-[#173a2c] hover:text-[#173a2c]"
              >
                Privacy Policy
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
