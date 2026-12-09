export const AMAZON_TAG_US = "photoscanbudget-20";
export const AMAZON_TAG_ES = "photoscanbudget-21";

export type AmazonStoreRegion = "US" | "ES";

export interface AmazonProductRecommendation {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  priceEstimate: string;
  features: string[];
  categoryType:
    | "autofeed"
    | "flatbed"
    | "album"
    | "film"
    | "storage"
    | "accessory";
  asinUS?: string;
  asinES?: string;
  queryUS: string;
  queryES: string;
  ctaLabel: string;
}

/**
 * Generates an official Amazon Affiliate link with automatic geolocation store support:
 * - USA & Americas (US): amazon.com with tag=photoscanbudget-20
 * - Spain & Europe (ES): amazon.es with tag=photoscanbudget-21
 */
export function buildAmazonUrl(
  product: Pick<
    AmazonProductRecommendation,
    "asinUS" | "asinES" | "queryUS" | "queryES"
  >,
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    if (product.asinES) {
      return `https://www.amazon.es/dp/${product.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    const q = encodeURIComponent(product.queryES);
    return `https://www.amazon.es/s?k=${q}&tag=${AMAZON_TAG_ES}`;
  }

  if (product.asinUS) {
    return `https://www.amazon.com/dp/${product.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  const q = encodeURIComponent(product.queryUS);
  return `https://www.amazon.com/s?k=${q}&tag=${AMAZON_TAG_US}`;
}

/**
 * Detects whether the user is browsing from Spain/Europe or USA/Americas.
 * SSR defaults to "US" for our primary US family audience.
 */
export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") {
    return "US";
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();

    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      lang === "es-es" ||
      tz.startsWith("Europe/")
    ) {
      return "ES";
    }

    return "US";
  } catch {
    return "US";
  }
}

export const CATALOG: Record<string, AmazonProductRecommendation> = {
  EPSON_FASTFOTO_FF680W: {
    id: "epson-fastfoto-ff680w",
    badge: "Best High-Volume Auto-Feed",
    title: "Epson FastFoto FF-680W Wireless High-Speed Photo Scanner",
    subtitle:
      "Scans up to 1 photo per second in 36-photo batches with automatic back-of-photo handwriting capture.",
    priceEstimate: "$549 – $629",
    features: [
      "Up to 600 DPI optical resolution with auto-crop, red-eye fix, and color restore",
      "Dual-sided capture saves handwritten dates and notes on print backs",
      "Strong used resale value on eBay/Facebook after your family project finishes",
    ],
    categoryType: "autofeed",
    asinUS: "B07DLX26BB",
    asinES: "B07L4L112P",
    queryUS: "Epson FastFoto FF-680W wireless photo scanner",
    queryES: "Epson FastFoto FF-680W escaner fotos",
    ctaLabel: "Check Price on Amazon",
  },
  PLUSTEK_EPHOTO_Z300: {
    id: "plustek-ephoto-z300",
    badge: "Best Budget Fast Scanner",
    title: "Plustek ePhoto Z300 Photo & Document Scanner",
    subtitle:
      "Gentle single-sheet roller feeder that digitizes 4x6 prints in ~2 seconds without harsh bends.",
    priceEstimate: "$179 – $219",
    features: [
      "CCD sensor delivers richer tonal depth than budget CIS document rollers",
      "Handles 3x5, 4x6, 5x7, and 8x10 prints up to 600 DPI",
      "Ideal break-even pick for 500 to 3,000 family prints under $220",
    ],
    categoryType: "autofeed",
    asinUS: "B01M27J51V",
    asinES: "B01M27J51V",
    queryUS: "Plustek ePhoto Z300 photo scanner",
    queryES: "Plustek ePhoto Z300 escaner fotos",
    ctaLabel: "Check Price on Amazon",
  },
  EPSON_V600: {
    id: "epson-perfection-v600",
    badge: "Best Flatbed for Fragile Prints & Film",
    title: "Epson Perfection V600 Color Photo & Film Flatbed Scanner",
    subtitle:
      "6400 DPI CCD flatbed with Digital ICE dust removal for delicate prints, Polaroids, and 35mm negatives.",
    priceEstimate: "$299 – $349",
    features: [
      "Zero mechanical rollers — safe for brittle, cracked, curled, or taped photos",
      "Built-in transparency unit scans 35mm slides, negatives, and medium format film",
      "Scan 3–4 prints per bed pass with automatic multi-photo cropping",
    ],
    categoryType: "flatbed",
    asinUS: "B002OEBMRU",
    asinES: "B002OEBMRU",
    queryUS: "Epson Perfection V600 photo scanner",
    queryES: "Epson Perfection V600 escaner",
    ctaLabel: "Check Price on Amazon",
  },
  CANON_LIDE_400: {
    id: "canon-canoscan-lide-400",
    badge: "Best Slim Flatbed Under $100",
    title: "Canon CanoScan LiDE 400 Slim Photo Flatbed Scanner",
    subtitle:
      "USB-C powered 4800 DPI flatbed that stores vertically and digitizes small family collections affordably.",
    priceEstimate: "$89 – $109",
    features: [
      "Single USB-C cable powers and transfers scans on Mac, Windows, and Linux",
      "Z-lid hinge expands to accommodate thick album pages or mounted prints",
      "Lowest upfront hardware cost for 300 to 1,500 fragile prints",
    ],
    categoryType: "flatbed",
    asinUS: "B07G5JJZ4X",
    asinES: "B07G5JJZ4X",
    queryUS: "Canon CanoScan LiDE 400 scanner",
    queryES: "Canon CanoScan LiDE 400 escaner",
    ctaLabel: "Check Price on Amazon",
  },
  EPSON_V39_II: {
    id: "epson-perfection-v39-ii",
    badge: "Compact Entry Flatbed",
    title: "Epson Perfection V39 II Color Photo & Document Scanner",
    subtitle:
      "Lightweight 4800 DPI USB-powered flatbed with detachable lid for bulky scrapbooks and photo frames.",
    priceEstimate: "$99 – $129",
    features: [
      "4800 x 4800 DPI optical sensor with Easy Photo Fix color restoration",
      "Removable lid lays flat over mounted photos and bound albums",
      "Built-in kickstand saves desk space during multi-weekend sorting",
    ],
    categoryType: "flatbed",
    asinUS: "B0BW35J69S",
    asinES: "B0BW35J69S",
    queryUS: "Epson Perfection V39 II photo scanner",
    queryES: "Epson Perfection V39 II escaner",
    ctaLabel: "Check Price on Amazon",
  },
  CZUR_SHINE_ULTRA: {
    id: "czur-shine-ultra",
    badge: "Best for Glued Albums",
    title: "CZUR Shine Ultra Overhead Book & Photo Album Scanner",
    subtitle:
      "Contactless overhead camera digitizes sticky magnetic album pages in 1 second without peeling prints.",
    priceEstimate: "$139 – $169",
    features: [
      "13MP overhead lens captures full open scrapbook spreads without touching prints",
      "Auto-flatten curve correction and foot-pedal hands-free capture",
      "Prevents tearing fragile 1970s–1990s prints glued to acidic album pages",
    ],
    categoryType: "album",
    queryUS: "CZUR Shine Ultra overhead scanner",
    queryES: "CZUR Shine Ultra escaner libros",
    ctaLabel: "Check Price on Amazon",
  },
  KODAK_SLIDE_N_SCAN: {
    id: "kodak-slide-n-scan",
    badge: "Best Easy Slide & Negative Digitizer",
    title: "Kodak Slide N Scan 22MP Digital Film & Slide Scanner",
    subtitle:
      "Standalone SD-card digitizer for 35mm, 126, and 110 slides and negatives with quick-feed trays.",
    priceEstimate: "$159 – $189",
    features: [
      "5-inch LCD screen lets families preview and edit slides without a computer",
      "Speed-load adapters handle mounted 35mm slides and film strips rapidly",
      "Saves directly to SD card for easy sharing across family members",
    ],
    categoryType: "film",
    asinUS: "B08411W5Q2",
    asinES: "B08411W5Q2",
    queryUS: "Kodak Slide N Scan film scanner",
    queryES: "Kodak Slide N Scan escaner negativos",
    ctaLabel: "Check Price on Amazon",
  },
  SAMSUNG_T7_SSD: {
    id: "samsung-t7-1tb-ssd",
    badge: "Essential 3-2-1 Family Backup",
    title: "Samsung T7 Portable SSD 1TB — Archival Photo Backup Drive",
    subtitle:
      "Shock-resistant USB 3.2 external SSD for storing master TIFF/JPEG family archives safely.",
    priceEstimate: "$89 – $119",
    features: [
      "1TB holds over 50,000 high-resolution 600 DPI archival photo scans",
      "No spinning platter — durable for safe-deposit boxes or gifting copies to relatives",
      "Hardware AES 256-bit encryption protects private family archives",
    ],
    categoryType: "storage",
    asinUS: "B0874XN4D8",
    asinES: "B0874XN4D8",
    queryUS: "Samsung T7 1TB portable SSD",
    queryES: "Samsung T7 1TB SSD externo",
    ctaLabel: "Check Price on Amazon",
  },
  ARCHIVAL_BOX_KIT: {
    id: "archival-photo-storage-kit",
    badge: "Print Preservation Kit",
    title: "Acid-Free Archival Photo Storage Box + Cotton Gloves & Blower",
    subtitle:
      "Lignin-free museum-grade storage boxes and lint-free cotton gloves to protect originals after scanning.",
    priceEstimate: "$24 – $39",
    features: [
      "Acid-free, lignin-free archival board prevents future yellowing of original prints",
      "Includes dividers for organizing by decade, family branch, and scan status",
      "Anti-static blower and cotton gloves keep scanner glass dust-free",
    ],
    categoryType: "accessory",
    queryUS: "acid free archival photo storage box cotton gloves",
    queryES: "caja archivo fotografias libre acido guantes algodon",
    ctaLabel: "Check Price on Amazon",
  },
};

export function getProductsForCluster(
  cluster: string
): [
  AmazonProductRecommendation,
  AmazonProductRecommendation,
  AmazonProductRecommendation,
] {
  switch (cluster) {
    case "auto-feed-scanners":
      return [
        CATALOG.EPSON_FASTFOTO_FF680W,
        CATALOG.PLUSTEK_EPHOTO_Z300,
        CATALOG.SAMSUNG_T7_SSD,
      ];
    case "flatbed-scanners":
      return [
        CATALOG.EPSON_V600,
        CATALOG.CANON_LIDE_400,
        CATALOG.EPSON_V39_II,
      ];
    case "album-scrapbook-scanners":
      return [
        CATALOG.CZUR_SHINE_ULTRA,
        CATALOG.EPSON_V39_II,
        CATALOG.ARCHIVAL_BOX_KIT,
      ];
    case "slide-negative-scanners":
      return [
        CATALOG.KODAK_SLIDE_N_SCAN,
        CATALOG.EPSON_V600,
        CATALOG.SAMSUNG_T7_SSD,
      ];
    case "archival-storage-backup":
      return [
        CATALOG.SAMSUNG_T7_SSD,
        CATALOG.ARCHIVAL_BOX_KIT,
        CATALOG.EPSON_FASTFOTO_FF680W,
      ];
    case "photo-condition-sizes":
      return [
        CATALOG.EPSON_V600,
        CATALOG.CZUR_SHINE_ULTRA,
        CATALOG.ARCHIVAL_BOX_KIT,
      ];
    default:
      return [
        CATALOG.EPSON_FASTFOTO_FF680W,
        CATALOG.PLUSTEK_EPHOTO_Z300,
        CATALOG.EPSON_V600,
      ];
  }
}
