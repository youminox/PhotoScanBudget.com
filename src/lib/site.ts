export const SITE_NAME = "PhotoScanBudget";
export const SITE_DOMAIN = "PhotoScanBudget.com";
export const SITE_URL = "https://photoscanbudget.com";
export const SITE_TAGLINE =
  "US Family Photo Digitizing Break-Even Calculator & Scanner Reviews";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  location: "Lima, Peru",
  email: "info@charlielingan.com",
};

export interface ClusterDef {
  id: string;
  name: string;
  shortName: string;
  description: string;
  transactionalTarget: number;
  informationalTarget: number;
}

export const CLUSTERS: ClusterDef[] = [
  {
    id: "auto-feed-scanners",
    name: "Auto-Feed Photo Scanners",
    shortName: "Auto-Feed",
    description:
      "High-speed sheet-fed photo scanners like Epson FastFoto FF-680W, Plustek ePhoto Z300, and Kodak batch feeders built for 1,000 to 20,000+ loose prints.",
    transactionalTarget: 750,
    informationalTarget: 12,
  },
  {
    id: "flatbed-scanners",
    name: "Flatbed Photo Scanners",
    shortName: "Flatbed Scanners",
    description:
      "CCD and CIS flatbed scanners including Epson Perfection V600, V39 II, and Canon CanoScan LiDE 400 for fragile, curled, Polaroid, and heirloom prints.",
    transactionalTarget: 700,
    informationalTarget: 12,
  },
  {
    id: "scanner-comparisons",
    name: "Scanner Head-to-Head Comparisons",
    shortName: "Comparisons",
    description:
      "Direct Model-vs-Model and Auto-Feed vs Flatbed matchups across speed, color accuracy, dust removal, and total project cost.",
    transactionalTarget: 850,
    informationalTarget: 8,
  },
  {
    id: "budget-volume-guides",
    name: "Budget & Photo Volume Guides",
    shortName: "Budget & Volume",
    description:
      "Hardware recommendations matched to exact family photo counts (500 to 15,000+ prints) and realistic equipment budgets from $100 to $700+.",
    transactionalTarget: 650,
    informationalTarget: 10,
  },
  {
    id: "photo-condition-sizes",
    name: "Photo Condition & Print Size Gear",
    shortName: "Condition & Sizes",
    description:
      "Specialized scanners for stuck, curled, matte, glossy, panoramic, 8x10 portraits, Polaroids, and vintage 1950s–1990s prints.",
    transactionalTarget: 500,
    informationalTarget: 12,
  },
  {
    id: "album-scrapbook-scanners",
    name: "Album & Scrapbook Scanners",
    shortName: "Album Scanners",
    description:
      "Overhead book-edge and handheld wand scanners (CZUR, Doxie) for magnetic-page albums and glued scrapbooks you cannot peel apart.",
    transactionalTarget: 400,
    informationalTarget: 10,
  },
  {
    id: "slide-negative-scanners",
    name: "Slide & Negative Scanners",
    shortName: "Slides & Film",
    description:
      "Dedicated 35mm, 126, and 110 film digitizers and print-plus-film combo units (Kodak Slide N Scan, Plustek OpticFilm, Wolverine).",
    transactionalTarget: 400,
    informationalTarget: 10,
  },
  {
    id: "service-vs-diy-gear",
    name: "Scanning Service vs DIY Equipment",
    shortName: "Service vs DIY",
    description:
      "Break-even hardware alternatives to Legacybox, ScanCafe, Capture, and iMemories based on per-photo rates, insured shipping, and time value.",
    transactionalTarget: 300,
    informationalTarget: 10,
  },
  {
    id: "archival-storage-backup",
    name: "Archival Storage & Family Backups",
    shortName: "Backup & Storage",
    description:
      "External SSDs, 3-2-1 backup drives, acid-free archival photo boxes, cotton handling gloves, and anti-static cleaning kits.",
    transactionalTarget: 250,
    informationalTarget: 8,
  },
  {
    id: "workflow-accessories",
    name: "Workflow, OS & Desk Accessories",
    shortName: "Workflow Gear",
    description:
      "Mac, Windows, and Chromebook compatibility hubs, glare-free copy stands, carrier sheets, and ergonomic scanning desk setups.",
    transactionalTarget: 200,
    informationalTarget: 8,
  },
];

export function getClusterById(id: string): ClusterDef | undefined {
  return CLUSTERS.find((c) => c.id === id);
}
