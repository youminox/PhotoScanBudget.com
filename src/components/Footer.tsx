import Link from "next/link";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-[#e5dfd3] bg-[#142e24] text-[#e8e4da]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <p className="font-display text-xl font-bold text-white">
              {SITE_DOMAIN}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#c6d1cb]">
              Independent break-even math, scanner comparisons, and photo preservation guides for US families digitizing printed memories.
            </p>
            <p className="mt-4 text-xs text-[#9cb0a6]">
              As an Amazon Associate, we earn from qualifying purchases at no extra cost to you.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Tools &amp; Hubs
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#c6d1cb]">
              <li>
                <Link href="/calculator/" className="hover:text-white">
                  DIY vs Service Calculator
                </Link>
              </li>
              <li>
                <Link href="/scanners/" className="hover:text-white">
                  All Scanner Reviews
                </Link>
              </li>
              <li>
                <Link href="/guides/" className="hover:text-white">
                  Photo Prep &amp; DPI Guides
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Scanner Categories
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#c6d1cb]">
              {CLUSTERS.slice(0, 6).map((c) => (
                <li key={c.id}>
                  <Link href={`/category/${c.id}/`} className="hover:text-white">
                    {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Legal &amp; Policies
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#c6d1cb]">
              <li>
                <Link href="/carlos-eden-lingan-borja/" className="hover:text-white">
                  Site Owner
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy/" className="hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service/" className="hover:text-white">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/affiliate-disclosure/" className="hover:text-white">
                  Amazon Affiliate Disclosure
                </Link>
              </li>
              <li>
                <Link href="/legal-notice/" className="hover:text-white">
                  Legal Notice
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#264d3d] pt-6 text-xs text-[#9cb0a6] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SITE_DOMAIN} — This website is owned by{" "}
            <Link
              href="/carlos-eden-lingan-borja/"
              className="font-semibold text-white underline decoration-[#9cb0a6]/60 underline-offset-2 hover:text-[#fdf1eb]"
            >
              CARLOS EDEN LINGAN BORJA
            </Link>
            . ({LEGAL_OWNER.location})
          </p>
          <p>
            Contact:{" "}
            <a
              href={`mailto:${LEGAL_OWNER.email}`}
              className="underline hover:text-white"
            >
              {LEGAL_OWNER.email}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
