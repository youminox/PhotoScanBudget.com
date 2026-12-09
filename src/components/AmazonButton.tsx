"use client";

import { useEffect, useState } from "react";
import {
  AmazonStoreRegion,
  buildAmazonUrl,
  detectUserAmazonRegion,
} from "@/lib/amazon";

interface AmazonButtonProps {
  queryUS: string;
  queryES: string;
  asinUS?: string;
  asinES?: string;
  label?: string;
  className?: string;
}

export default function AmazonButton({
  queryUS,
  queryES,
  asinUS,
  asinES,
  label = "Check Price on Amazon",
  className = "",
}: AmazonButtonProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const href = buildAmazonUrl({ queryUS, queryES, asinUS, asinES }, region);
  const storeSuffix = region === "ES" ? "Amazon.es" : "Amazon.com";

  return (
    <a
      href={href}
      target="_blank"
      rel="nofollow sponsored noopener"
      className={`inline-flex items-center justify-center gap-2 rounded-xl bg-[#c85a2b] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#b04a1e] hover:shadow-md ${className}`}
    >
      <span>
        {label} ({storeSuffix})
      </span>
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        aria-hidden="true"
      >
        <path d="M7 17L17 7M17 7H8M17 7v9" />
      </svg>
    </a>
  );
}
