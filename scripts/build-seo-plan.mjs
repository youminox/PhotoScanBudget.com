#!/usr/bin/env node
/**
 * Generates data/seo-plan.json (1 compact JSON object per line)
 * EXACT TARGETS:
 * - 5,000 transactional (requiresImage: true, minWords: 1100, targetWords: "1200-1800")
 * - 100 informational (requiresImage: false, minWords: 850, targetWords: "900-1300")
 * - Total: 5,100 items across 10 semantic clusters with 0% cannibalization.
 */
import fs from "node:fs";
import path from "node:path";

const OUT_PATH = path.join(process.cwd(), "data", "seo-plan.json");
fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const usedSlugs = new Set();
const usedKeywords = new Set();
const plan = [];

function addItem({
  type,
  cluster,
  primaryKeyword,
  title,
  searchIntentSummary,
  targetTransactionalSlug,
  amazonProductFocus,
  uniqueVisualBrief,
}) {
  const slug = slugify(primaryKeyword);
  const normKw = primaryKeyword.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  if (usedSlugs.has(slug) || usedKeywords.has(normKw)) {
    return false;
  }
  usedSlugs.add(slug);
  usedKeywords.add(normKw);

  const id = `${type === "transactional" ? "tx" : "in"}-${String(plan.length + 1).padStart(4, "0")}`;
  plan.push({
    id,
    type,
    cluster,
    slug,
    primaryKeyword: normKw,
    searchIntentSummary,
    title,
    targetTransactionalSlug,
    amazonProductFocus,
    minWords: type === "transactional" ? 1100 : 850,
    targetWords: type === "transactional" ? "1200-1800" : "900-1300",
    requiresImage: type === "transactional",
    uniqueVisualBrief: type === "transactional" ? uniqueVisualBrief : null,
    status: "pending",
  });
  return true;
}

// ============================================================================
// 1. 100 INFORMATIONAL GUIDES (exact cluster quotas summing to 100)
// ============================================================================
const INFO_SPECS = [
  // auto-feed-scanners (12)
  ["auto-feed-scanners", "how to clean auto feed photo scanner rollers", "Step-by-step roller cleaning guide to prevent streaks and jams", "epson fastfoto ff-680w"],
  ["auto-feed-scanners", "auto feed photo scanner jam prevention checklist", "How to fan, inspect, and sort loose prints before batch feeding", "plustek ephoto z300"],
  ["auto-feed-scanners", "300 dpi vs 600 dpi for auto feed photo scanners", "Speed, file size, and print enlargement math for batch scanning", "epson fastfoto ff-680w"],
  ["auto-feed-scanners", "how to scan back of printed photos automatically", "Capturing handwritten dates and names on print backs efficiently", "epson fastfoto ff-680w"],
  ["auto-feed-scanners", "are sheet fed photo scanners safe for glossy prints", "Understanding roller friction and when glossy prints need carrier sheets", "plustek ephoto z300"],
  ["auto-feed-scanners", "how many photos per hour can an auto feed scanner digitize", "Real-world throughput benchmarks including sorting and folder naming", "epson fastfoto ff-680w"],
  ["auto-feed-scanners", "using carrier sheets in sheet fed photo scanners", "Protecting torn or thin prints inside protective scanner sleeves", "epson fastfoto ff-680w"],
  ["auto-feed-scanners", "how to fix vertical lines on auto feed photo scans", "Diagnosing dust on the duplex sensor glass and cleaning it safely", "plustek ephoto z300"],
  ["auto-feed-scanners", "tiff vs jpeg for high speed batch photo scanning", "Storage footprint and archival quality tradeoffs for 5,000+ prints", "epson fastfoto ff-680w"],
  ["auto-feed-scanners", "how to sort 5000 loose photos before batch scanning", "Color-coded bin workflow for fast chronological family scanning", "epson fastfoto ff-680w"],
  ["auto-feed-scanners", "wireless vs usb scanning speed on fastfoto scanners", "Transfer latency comparison between Wi-Fi and USB 3.0 batches", "epson fastfoto ff-680w"],
  ["auto-feed-scanners", "reselling an auto feed photo scanner after digitizing", "How much resale value US families recover on used photo feeders", "epson fastfoto ff-680w"],

  // flatbed-scanners (12)
  ["flatbed-scanners", "how to scan multiple photos at once on a flatbed", "Spacing, auto-cropping, and batch naming workflow on flatbed glass", "epson perfection v600"],
  ["flatbed-scanners", "ccd vs cis sensor photo scanner differences explained", "Depth of field, color dynamic range, and textured paper handling", "epson perfection v600"],
  ["flatbed-scanners", "what dpi resolution to scan 4x6 and 8x10 family prints", "Exact pixel dimensions for reprints, framing, and 4K TV slideshows", "canon canoscan lide 400"],
  ["flatbed-scanners", "how to eliminate newton rings on flatbed photo scans", "Preventing glass-contact interference patterns on glossy snapshots", "epson perfection v600"],
  ["flatbed-scanners", "cleaning flatbed scanner glass without streaks", "Microfiber and isopropyl-free glass prep for dust-free photo scans", "epson perfection v39 ii"],
  ["flatbed-scanners", "how to scan curled vintage photos on a flatbed", "Using acid-free glass weights and safe flattening without creasing", "epson perfection v600"],
  ["flatbed-scanners", "digital ice dust removal on flatbed scanners explained", "How infrared dust detection works and when it fails on black and white", "epson perfection v600"],
  ["flatbed-scanners", "how to scan polaroid instant prints on a flatbed", "Avoiding glare and framing thick white instant film borders cleanly", "epson perfection v39 ii"],
  ["flatbed-scanners", "scanning textured matte and silk finish photos", "Reducing micro-glare on 1970s honeycomb and linen print surfaces", "epson perfection v600"],
  ["flatbed-scanners", "how fast can you scan 1000 photos on a flatbed", "Realistic time-motion study for 4-up flatbed batching over a weekend", "canon canoscan lide 400"],
  ["flatbed-scanners", "scanning framed photos without removing glass", "Managing reflections and deciding when to unframe delicate prints", "epson perfection v39 ii"],
  ["flatbed-scanners", "flatbed color calibration for faded 1970s prints", "Setting 48-bit color vs post-scan white balance restoration", "epson perfection v600"],

  // scanner-comparisons (8)
  ["scanner-comparisons", "auto feed vs flatbed photo scanner which should you buy", "Comparing speed, print safety, and break-even cost for family archives", "epson fastfoto ff-680w"],
  ["scanner-comparisons", "single pass vs dual pass photo scanners explained", "How duplex sensors save hours when photos have handwritten notes", "epson fastfoto ff-680w"],
  ["scanner-comparisons", "dedicated photo scanner vs all in one printer scanner", "Optical sharpness, color accuracy, and speed vs multifunction units", "plustek ephoto z300"],
  ["scanner-comparisons", "smartphone photo scanning apps vs dedicated scanners", "Glare, perspective distortion, and resolution comparison at 1,000+ prints", "epson perfection v39 ii"],
  ["scanner-comparisons", "overhead camera scanner vs flatbed for family photos", "Comparing edge sharpness, speed, and album safety", "czur shine ultra"],
  ["scanner-comparisons", "renting a photo scanner vs buying and reselling", "Total net cost math for 14-day rentals vs used resale", "epson fastfoto ff-680w"],
  ["scanner-comparisons", "portable wand scanner vs compact sheet feeder", "Image stability and color fidelity on handheld vs desktop feeders", "plustek ephoto z300"],
  ["scanner-comparisons", "budget 100 dollar scanner vs 600 dollar fastfoto math", "Calculating hourly labor savings across 2,000 to 5,000 prints", "epson fastfoto ff-680w"],

  // budget-volume-guides (10)
  ["budget-volume-guides", "how to calculate photo scanning break even point", "Step-by-step formula comparing scanner cost, service rate, and time", "epson fastfoto ff-680w"],
  ["budget-volume-guides", "how much does it cost to scan 1000 family photos", "Comparing DIY flatbed, DIY auto-feed, and US mail-in service totals", "plustek ephoto z300"],
  ["budget-volume-guides", "how much does it cost to scan 5000 family photos", "Budget breakdown for large multi-box family collections", "epson fastfoto ff-680w"],
  ["budget-volume-guides", "is buying a photo scanner worth it for 500 photos", "When mail-in services beat buying dedicated scanning hardware", "canon canoscan lide 400"],
  ["budget-volume-guides", "hidden fees in mail in photo scanning services", "Return shipping, box prep, TIFF upgrades, and USB drive markups", "epson fastfoto ff-680w"],
  ["budget-volume-guides", "splitting photo scanner cost with siblings and relatives", "Family co-op budgeting model for multi-household photo archives", "epson fastfoto ff-680w"],
  ["budget-volume-guides", "valuing your weekend time when scanning photos at home", "How hourly time value shifts the DIY vs service break-even threshold", "plustek ephoto z300"],
  ["budget-volume-guides", "budgeting storage and backup drives for 10000 scans", "Calculating gigabytes per DPI and external SSD cost per 1,000 prints", "samsung t7 1tb ssd"],
  ["budget-volume-guides", "how long does a weekend photo scanning marathon take", "Realistic pacing plan for 2,000 prints without burnout", "plustek ephoto z300"],
  ["budget-volume-guides", "cost of scanning mixed prints slides and albums together", "Why hybrid collections often favor a flatbed plus feeder strategy", "epson perfection v600"],

  // photo-condition-sizes (12)
  ["photo-condition-sizes", "how to prepare dusty and smudged prints for scanning", "Safe dry-brush, air-blower, and cotton-glove handling workflow", "archival photo storage kit"],
  ["photo-condition-sizes", "how to safely separate photos stuck together", "Humidity and distilled-water risks vs dry-scan preservation", "epson perfection v600"],
  ["photo-condition-sizes", "how to flatten curled family prints without damage", "Safe archival pressing methods before flatbed or feeder scanning", "epson perfection v600"],
  ["photo-condition-sizes", "best resolution for scanning wallet size and 3x5 prints", "Calculating optical DPI needed to enlarge small vintage snapshots", "epson perfection v600"],
  ["photo-condition-sizes", "how to scan panoramic photos larger than 8x10", "Stitching overlapping flatbed passes seamlessly in free software", "canon canoscan lide 400"],
  ["photo-condition-sizes", "scanning tintypes and cabinet cards safely", "Zero-pressure flatbed placement for rigid 19th-century portraits", "epson perfection v600"],
  ["photo-condition-sizes", "how to preserve faded magenta cast 1970s color prints", "Scanning raw unadjusted files before digital color restoration", "epson perfection v600"],
  ["photo-condition-sizes", "scanning black and white silver gelatin prints", "16-bit grayscale vs 48-bit color settings for classic monochrome tones", "epson perfection v600"],
  ["photo-condition-sizes", "how to handle torn or taped vintage photographs", "Securing fragile edges in archival sleeves before digitizing", "archival photo storage kit"],
  ["photo-condition-sizes", "scanning 110 pocket camera small square prints", "Optical sharpness tips for tiny 1970s–1980s drugstore prints", "epson perfection v600"],
  ["photo-condition-sizes", "how to remove sticky residue from photo backs safely", "Preventing adhesive transfer onto scanner glass and rollers", "archival photo storage kit"],
  ["photo-condition-sizes", "scanning glossy vs matte prints color profile guide", "Adjusting exposure and contrast for different Kodak paper finishes", "epson perfection v600"],

  // album-scrapbook-scanners (10)
  ["album-scrapbook-scanners", "how to remove photos from sticky magnetic albums safely", "Dental floss technique and when to leave prints glued in place", "czur shine ultra"],
  ["album-scrapbook-scanners", "when to scan photo albums without removing prints", "Overhead scanning vs ungluing delicate 1970s–1990s album pages", "czur shine ultra"],
  ["album-scrapbook-scanners", "how to avoid glare on plastic album page sleeves", "Angled lighting and overhead camera positioning for glossy sleeves", "czur shine ultra"],
  ["album-scrapbook-scanners", "digitizing spiral bound scrapbooks with mixed memorabilia", "Capturing ticket stubs, captions, and 3D keepsakes on one spread", "czur shine ultra"],
  ["album-scrapbook-scanners", "preserving handwritten captions next to album photos", "Organizing full-page context scans alongside individual cropped prints", "czur shine ultra"],
  ["album-scrapbook-scanners", "how to flatten thick scrapbook pages under a scanner", "Using detachable flatbed lids vs overhead book-curve correction", "epson perfection v39 ii"],
  ["album-scrapbook-scanners", "best lighting angle for overhead photo album scanning", "Eliminating overhead lamp reflections on glossy prints", "czur shine ultra"],
  ["album-scrapbook-scanners", "how to crop individual photos from full album page scans", "Batch auto-crop tools and naming workflows for album spreads", "czur shine ultra"],
  ["album-scrapbook-scanners", "dealing with yellowing acidic glue in vintage albums", "Stopping chemical damage after digitizing bound family albums", "archival photo storage kit"],
  ["album-scrapbook-scanners", "organizing scanned album pages by family event and year", "Folder hierarchy that keeps both full spreads and single crops", "samsung t7 1tb ssd"],

  // slide-negative-scanners (10)
  ["slide-negative-scanners", "how to tell 35mm slides from 126 and 110 film formats", "Identifying vintage film strips and mounted slide frames before buying", "kodak slide n scan"],
  ["slide-negative-scanners", "what dpi to scan 35mm slides and negatives", "Understanding 22MP CMOS interpolation vs true optical 3200+ DPI", "kodak slide n scan"],
  ["slide-negative-scanners", "how to clean dusty 35mm slides before scanning", "Air blower and anti-static brush steps without scratching emulsion", "archival photo storage kit"],
  ["slide-negative-scanners", "scanning kodachrome vs ektachrome slides", "Color profile challenges and infrared dust removal compatibility", "epson perfection v600"],
  ["slide-negative-scanners", "how to load curled 35mm negative strips cleanly", "Flattening film strips in archival sleeves before tray insertion", "epson perfection v600"],
  ["slide-negative-scanners", "standalone sd card film scanner vs pc flatbed unit", "Speed vs archival detail for 500 to 3,000 family slides", "kodak slide n scan"],
  ["slide-negative-scanners", "how to invert orange mask color negatives accurately", "Software settings for clean skin tones on C-41 color negative film", "epson perfection v600"],
  ["slide-negative-scanners", "scanning medium format 120 film at home", "Why 120 film requires a flatbed transparency unit over 35mm feeders", "epson perfection v600"],
  ["slide-negative-scanners", "how fast can you digitize 1000 35mm slides at home", "Realistic tray-loading speed benchmarks for family slide carousels", "kodak slide n scan"],
  ["slide-negative-scanners", "storing 35mm slides and negatives after digitizing", "Acid-free archival binder pages vs metal carousel boxes", "archival photo storage kit"],

  // service-vs-diy-gear (10)
  ["service-vs-diy-gear", "diy photo scanning vs legacybox cost comparison", "Comparing per-box pricing, turnaround time, and print counts", "epson fastfoto ff-680w"],
  ["service-vs-diy-gear", "diy photo scanning vs scancafe quality and price", "Overseas shipping vs domestic DIY control for heirloom photos", "epson perfection v600"],
  ["service-vs-diy-gear", "diy photo scanning vs capture and imemories", "Touchless album handling vs per-photo pricing at 1,500+ prints", "epson fastfoto ff-680w"],
  ["service-vs-diy-gear", "how to pack physical photos safely for mail in services", "Waterproof bagging, rigid boxes, and shipping insurance checklist", "archival photo storage kit"],
  ["service-vs-diy-gear", "how long do mail in photo scanning services take", "Turnaround timelines vs a single-weekend DIY scanning sprint", "plustek ephoto z300"],
  ["service-vs-diy-gear", "what resolution do photo scanning services deliver", "Comparing standard 300 DPI vs paid 600 DPI service upgrades", "epson fastfoto ff-680w"],
  ["service-vs-diy-gear", "local photo shop scanning vs mail in vs home scanner", "Evaluating neighborhood print shop rates per image vs DIY hardware", "plustek ephoto z300"],
  ["service-vs-diy-gear", "privacy risks of mailing family photo archives", "Keeping irreplaceable originals in your own home during digitization", "epson fastfoto ff-680w"],
  ["service-vs-diy-gear", "when hiring a photo scanning service makes financial sense", "Low-volume thresholds and high hourly time-value scenarios", "canon canoscan lide 400"],
  ["service-vs-diy-gear", "combining diy scanning with a service for slides only", "Hybrid strategy: scan prints at home and outsource film reels", "epson fastfoto ff-680w"],

  // archival-storage-backup (8)
  ["archival-storage-backup", "how to organize scanned family photos by year and event", "Clean YYYY-MM-DD folder and filename convention for decades of prints", "samsung t7 1tb ssd"],
  ["archival-storage-backup", "3 2 1 backup strategy for digitized family photos", "Combining local SSD, off-site relative drive, and cloud storage", "samsung t7 1tb ssd"],
  ["archival-storage-backup", "how to add dates and metadata to scanned jpeg files", "Batch-editing EXIF Date Taken tags so phone galleries sort correctly", "samsung t7 1tb ssd"],
  ["archival-storage-backup", "how much cloud storage do 5000 scanned photos need", "Exact GB estimates at 300 DPI and 600 DPI JPEG vs TIFF", "samsung t7 1tb ssd"],
  ["archival-storage-backup", "ssd vs hdd for long term family photo archiving", "Reliability, bit rot, and periodic refresh schedules for external drives", "samsung t7 1tb ssd"],
  ["archival-storage-backup", "how to store original printed photos after scanning", "Acid-free boxes, temperature, and humidity guidelines for closets", "archival photo storage kit"],
  ["archival-storage-backup", "sharing digitized family photo archives with relatives", "Low-cost USB stick gifting vs shared cloud album permissions", "samsung t7 1tb ssd"],
  ["archival-storage-backup", "should you keep or discard physical prints after scanning", "Decision framework for heirlooms vs blurry duplicates", "archival photo storage kit"],

  // workflow-accessories (8)
  ["workflow-accessories", "setting up an ergonomic home photo scanning station", "Desk layout, lighting, sorting bins, and cable routing for long sessions", "epson fastfoto ff-680w"],
  ["workflow-accessories", "mac vs windows software compatibility for photo scanners", "Checking TWAIN, ICA, and Apple Silicon driver support before buying", "epson fastfoto ff-680w"],
  ["workflow-accessories", "how to scan photos on a chromebook without drivers", "Using web-compatible USB scanners and SD-card standalone workflows", "kodak slide n scan"],
  ["workflow-accessories", "using cotton gloves and air blowers during photo scanning", "Keeping fingerprints and dust off both prints and optical glass", "archival photo storage kit"],
  ["workflow-accessories", "usb c hub requirements for high speed photo scanners", "Avoiding power-drop disconnects on bus-powered flatbed scanners", "canon canoscan lide 400"],
  ["workflow-accessories", "best free software for cropping and naming photo scans", "Batch-renaming and color-correcting family archives on Mac and PC", "epson perfection v600"],
  ["workflow-accessories", "how to label and track scanned vs unscanned photo boxes", "Simple sticky-note and inventory sheet system for multi-month projects", "archival photo storage kit"],
  ["workflow-accessories", "lighting setup for glare free photo copy stand work", "45-degree dual LED positioning for oversized posters and albums", "czur shine ultra"],
];

// ============================================================================
// 2. 5,000 TRANSACTIONAL GUIDES (exact cluster quotas summing to 5,000)
// ============================================================================
const TX_QUOTAS = {
  "auto-feed-scanners": 750,
  "flatbed-scanners": 700,
  "scanner-comparisons": 850,
  "budget-volume-guides": 650,
  "photo-condition-sizes": 500,
  "album-scrapbook-scanners": 400,
  "slide-negative-scanners": 400,
  "service-vs-diy-gear": 300,
  "archival-storage-backup": 250,
  "workflow-accessories": 200,
};

const clusterFirstTxSlug = {};

function addTx(cluster, kw, title, intent, focus, brief) {
  const ok = addItem({
    type: "transactional",
    cluster,
    primaryKeyword: kw,
    title,
    searchIntentSummary: intent,
    targetTransactionalSlug: slugify(kw),
    amazonProductFocus: focus,
    uniqueVisualBrief: brief,
  });
  if (ok && !clusterFirstTxSlug[cluster]) {
    clusterFirstTxSlug[cluster] = slugify(kw);
  }
  return ok;
}

// Generator helpers per cluster ensuring unique 1-to-1 commercial intents
const AUTO_FEED_MODELS = [
  ["Epson FastFoto FF-680W", "epson fastfoto ff-680w"],
  ["Plustek ePhoto Z300", "plustek ephoto z300"],
  ["Kodak Picture Saver PS50", "kodak picture saver"],
  ["Kodak ScanMate i1150", "kodak scanmate"],
  ["Brother ADS-1700W", "brother ads-1700w"],
  ["Canon imageFORMULA R40", "canon imageformula r40"],
  ["Fujitsu ScanSnap iX1600", "scansnap ix1600"],
  ["Epson ES-580W", "epson es-580w"],
  ["Plustek SmartOffice PS186", "plustek ps186"],
  ["Doxie Pro DX400", "doxie pro"],
];
const VOLUMES = ["500 photos", "1000 photos", "1500 photos", "2000 photos", "2500 photos", "3000 photos", "4000 photos", "5000 photos", "7500 photos", "10000 photos", "15000 photos", "20000 photos"];
const BUDGETS = ["under 100", "under 150", "under 200", "under 250", "under 300", "under 400", "under 500", "under 650", "under 800"];
const OS_LIST = ["for mac", "for windows 11", "for windows 10", "for macbook air", "for imac", "for chromebook", "for pc laptop", "for ipad"];
const PRINT_SIZES = ["4x6 prints", "3x5 prints", "5x7 prints", "8x10 portraits", "wallet size photos", "polaroid instant prints", "panoramic prints", "square instagram prints", "postcards", "greeting cards"];
const PRINT_CONDS = ["glossy photos", "matte photos", "curled photos", "faded 1970s photos", "vintage 1980s photos", "1990s drugstore prints", "black and white prints", "fragile thin prints", "sticky backed photos", "handwritten back photos"];

function fillClusterTx(cluster, targetCount, generatorFn) {
  let count = 0;
  for (const spec of generatorFn()) {
    if (count >= targetCount) break;
    if (addTx(cluster, spec.kw, spec.title, spec.intent, spec.focus, spec.brief)) {
      count++;
    }
  }
  if (count < targetCount) {
    throw new Error(`Cluster ${cluster} only generated ${count}/${targetCount} items`);
  }
}

// 1. auto-feed-scanners (750)
fillClusterTx("auto-feed-scanners", TX_QUOTAS["auto-feed-scanners"], function* () {
  for (const [mName, mFocus] of AUTO_FEED_MODELS) {
    yield {
      kw: `${mName.toLowerCase()} review for family photos`,
      title: `${mName} Review: Real Speed, Print Safety & Value for Families`,
      intent: `Commercial buyer review of ${mName} for home photo scanning`,
      focus: mFocus,
      brief: `${mName} auto-feed photo scanner on a wooden desk scanning 4x6 family prints`,
    };
    for (const vol of VOLUMES) {
      yield {
        kw: `best auto feed photo scanner for ${vol} ${mName.toLowerCase()}`,
        title: `Best Auto-Feed Photo Scanner for ${vol.replace(" photos", " Prints")}: ${mName}`,
        intent: `Volume-matched auto-feed scanner buying guide for ${vol} using ${mName}`,
        focus: mFocus,
        brief: `Stack of ${vol} sorted beside ${mName} on a home dining table`,
      };
    }
    for (const os of OS_LIST) {
      yield {
        kw: `${mName.toLowerCase()} ${os} buyer guide`,
        title: `${mName} ${os.toUpperCase()} Setup & Buying Guide`,
        intent: `OS-specific purchase guide for ${mName} ${os}`,
        focus: mFocus,
        brief: `${mName} connected to a modern computer setup ${os}`,
      };
    }
    for (const sz of PRINT_SIZES) {
      yield {
        kw: `best batch photo scanner for ${sz} ${mName.toLowerCase()}`,
        title: `Best Batch Scanner for ${sz}: ${mName}`,
        intent: `Print-size auto-feed buying guide for ${sz} with ${mName}`,
        focus: mFocus,
        brief: `Batch of ${sz} feeding smoothly through ${mName}`,
      };
    }
    for (const cond of PRINT_CONDS) {
      yield {
        kw: `auto feed scanner for ${cond} ${mName.toLowerCase()}`,
        title: `Best Auto-Feed Scanner for ${cond}: ${mName}`,
        intent: `Print-condition feeder buying guide for ${cond} with ${mName}`,
        focus: mFocus,
        brief: `Carefully sorted ${cond} next to ${mName} feeder tray`,
      };
    }
    for (const vol of VOLUMES.slice(0, 6)) {
      for (const sz of PRINT_SIZES.slice(0, 6)) {
        yield {
          kw: `${mName.toLowerCase()} for ${vol} ${sz}`,
          title: `${mName} Buying Guide for ${vol} (${sz})`,
          intent: `Combined volume and size buying guide for ${mName}`,
          focus: mFocus,
          brief: `${mName} digitizing ${vol} of ${sz} on a family desk`,
        };
      }
    }
  }
  const useCases = ["seniors", "genealogy", "family reunions", "estate cleanouts", "shoebox archives", "duplex back notes", "home office", "small business", "photo organizers", "quick weekend projects"];
  for (const uc of useCases) {
    for (const b of BUDGETS) {
      yield {
        kw: `best auto feed photo scanner for ${uc} ${b} dollars`,
        title: `Best Auto-Feed Photo Scanner for ${uc} (${b.replace("under ", "Under $")})`,
        intent: `Use-case and budget auto-feed buyer guide for ${uc} ${b}`,
        focus: "epson fastfoto ff-680w",
        brief: `Auto-feed scanner set up for ${uc} on a tidy US home desk`,
      };
    }
  }
});

// 2. flatbed-scanners (700)
const FLATBED_MODELS = [
  ["Epson Perfection V600", "epson perfection v600"],
  ["Epson Perfection V39 II", "epson perfection v39 ii"],
  ["Epson Perfection V850 Pro", "epson perfection v850"],
  ["Canon CanoScan LiDE 400", "canon canoscan lide 400"],
  ["Canon CanoScan LiDE 300", "canon canoscan lide 300"],
  ["Plustek OpticSlim 2610", "plustek opticslim"],
  ["HP ScanJet Pro 2600", "hp scanjet"],
  ["Brother DS-640", "brother ds-640"],
];
fillClusterTx("flatbed-scanners", TX_QUOTAS["flatbed-scanners"], function* () {
  for (const [mName, mFocus] of FLATBED_MODELS) {
    yield {
      kw: `${mName.toLowerCase()} photo scanner review`,
      title: `${mName} Photo Scanner Review: Sharpness, Speed & Price`,
      intent: `Detailed buyer review of ${mName} flatbed scanner`,
      focus: mFocus,
      brief: `${mName} flatbed scanner with open lid showing family prints on glass`,
    };
    for (const sz of PRINT_SIZES) {
      for (const os of OS_LIST) {
        yield {
          kw: `${mName.toLowerCase()} for ${sz} ${os}`,
          title: `Best Flatbed Setup: ${mName} for ${sz} (${os})`,
          intent: `Flatbed buying guide for ${mName} scanning ${sz} ${os}`,
          focus: mFocus,
          brief: `${mName} flatbed scanning ${sz} beside laptop ${os}`,
        };
      }
    }
    for (const cond of PRINT_CONDS) {
      for (const b of BUDGETS.slice(0, 5)) {
        yield {
          kw: `best flatbed scanner for ${cond} ${b} ${mName.toLowerCase()}`,
          title: `Best Flatbed Scanner for ${cond} (${b.replace("under ", "Under $")}): ${mName}`,
          intent: `Budget flatbed recommendation for ${cond} ${b} with ${mName}`,
          focus: mFocus,
          brief: `${mName} flatbed preserving delicate ${cond} on glass bed`,
        };
      }
    }
  }
});

// 3. scanner-comparisons (850)
const COMP_PAIRS = [
  ["Epson FastFoto FF-680W", "Epson Perfection V600"],
  ["Epson FastFoto FF-680W", "Plustek ePhoto Z300"],
  ["Epson Perfection V600", "Canon CanoScan LiDE 400"],
  ["Epson Perfection V39 II", "Canon CanoScan LiDE 400"],
  ["Plustek ePhoto Z300", "Canon CanoScan LiDE 400"],
  ["Epson FastFoto FF-680W", "Fujitsu ScanSnap iX1600"],
  ["Epson FastFoto FF-680W", "Canon imageFORMULA R40"],
  ["Epson Perfection V600", "Epson Perfection V850 Pro"],
  ["Kodak Slide N Scan", "Epson Perfection V600"],
  ["CZUR Shine Ultra", "Epson Perfection V39 II"],
  ["Plustek ePhoto Z300", "Epson Perfection V39 II"],
  ["Brother ADS-1700W", "Plustek ePhoto Z300"],
];
const COMP_ANGLES = [
  "for family photos",
  "for 1000 prints",
  "for 3000 prints",
  "for 5000 prints",
  "for vintage glossy prints",
  "for curled snapshots",
  "for handwritten photo backs",
  "for mac users",
  "for windows 11",
  "for budget buyers",
  "for speed vs quality",
  "for polaroids and 4x6",
  "for 600 dpi archiving",
  "for beginners",
  "for seniors",
  "for resale value",
  "for small desks",
  "for heirloom portraits",
  "for 8x10 enlargements",
  "for weekend projects",
  "for estate archives",
  "for color restoration",
  "for dust removal",
  "for fragile 1970s prints",
];
fillClusterTx("scanner-comparisons", TX_QUOTAS["scanner-comparisons"], function* () {
  for (const [a, b] of COMP_PAIRS) {
    for (const ang of COMP_ANGLES) {
      yield {
        kw: `${a.toLowerCase()} vs ${b.toLowerCase()} ${ang}`,
        title: `${a} vs ${b} ${ang.replace("for ", "for ")}: Which Should You Buy?`,
        intent: `Head-to-head comparison of ${a} vs ${b} ${ang}`,
        focus: a.toLowerCase(),
        brief: `Side-by-side comparison desk featuring ${a} and ${b} scanning family photos`,
      };
    }
  }
  const extraPairs = [
    ["Epson FastFoto FF-680W", "Kodak Picture Saver PS50"],
    ["Epson Perfection V600", "Plustek OpticFilm 8200i"],
    ["Canon CanoScan LiDE 400", "Canon CanoScan LiDE 300"],
    ["CZUR Shine Ultra", "CZUR Aura Pro"],
    ["Kodak Slide N Scan", "Wolverine Titan 8-in-1"],
    ["Epson ES-580W", "Epson FastFoto FF-680W"],
    ["Plustek ePhoto Z300", "Doxie Pro DX400"],
    ["Epson Perfection V39 II", "HP ScanJet Pro 2600"],
    ["Fujitsu ScanSnap iX1600", "Brother ADS-1700W"],
    ["Plustek OpticFilm 8200i", "Kodak Slide N Scan"],
    ["Epson Perfection V600", "Epson Perfection V39 II"],
    ["Plustek ePhoto Z300", "Epson ES-580W"],
    ["Canon CanoScan LiDE 400", "HP ScanJet Pro 2600"],
    ["Epson FastFoto FF-680W", "Doxie Pro DX400"],
    ["Canon imageFORMULA R40", "Fujitsu ScanSnap iX1600"],
    ["Epson Perfection V39 II", "Plustek OpticSlim 2610"],
    ["CZUR Shine Ultra", "Canon CanoScan LiDE 400"],
    ["Wolverine Titan 8-in-1", "Epson Perfection V600"],
    ["Brother ADS-1700W", "Canon imageFORMULA R40"],
    ["Kodak Picture Saver PS50", "Fujitsu ScanSnap iX1600"],
  ];
  for (const [a, b] of extraPairs) {
    for (const ang of COMP_ANGLES) {
      yield {
        kw: `${a.toLowerCase()} vs ${b.toLowerCase()} ${ang}`,
        title: `${a} vs ${b} ${ang}: Full Specs & Price Comparison`,
        intent: `Head-to-head buyer comparison of ${a} vs ${b} ${ang}`,
        focus: a.toLowerCase(),
        brief: `Comparison of ${a} and ${b} on a US home office table`,
      };
    }
  }
  for (const vol of VOLUMES) {
    for (const b of BUDGETS) {
      yield {
        kw: `flatbed vs auto feed scanner for ${vol} ${b}`,
        title: `Flatbed vs Auto-Feed Photo Scanner for ${vol} (${b.replace("under ", "Under $")})`,
        intent: `Category vs category buying guide for ${vol} ${b}`,
        focus: "epson fastfoto ff-680w",
        brief: `Flatbed and auto-feed photo scanners side by side with ${vol}`,
      };
    }
  }
});

// 4. budget-volume-guides (650)
const HOUSEHOLD_TYPES = ["families", "parents", "grandparents", "genealogists", "siblings", "home archivists", "retirees", "scrapbookers", "collectors"];
fillClusterTx("budget-volume-guides", TX_QUOTAS["budget-volume-guides"], function* () {
  for (const vol of VOLUMES) {
    for (const b of BUDGETS) {
      for (const h of HOUSEHOLD_TYPES) {
        yield {
          kw: `best photo scanner for ${vol} ${b} for ${h}`,
          title: `Best Photo Scanner for ${vol} (${b.replace("under ", "Under $")}) for ${h}`,
          intent: `Budget and volume scanner buyer guide for ${h} with ${vol}`,
          focus: vol.includes("500 ") ? "canon canoscan lide 400" : "epson fastfoto ff-680w",
          brief: `Family photo scanning station sized for ${vol} within a ${b} budget`,
        };
      }
    }
  }
});

// 5. photo-condition-sizes (500)
const DECADES = ["1940s", "1950s", "1960s", "1970s", "1980s", "1990s", "2000s"];
fillClusterTx("photo-condition-sizes", TX_QUOTAS["photo-condition-sizes"], function* () {
  for (const cond of PRINT_CONDS) {
    for (const sz of PRINT_SIZES) {
      for (const b of BUDGETS.slice(0, 6)) {
        yield {
          kw: `best scanner for ${cond} ${sz} ${b}`,
          title: `Best Photo Scanner for ${cond} ${sz} (${b.replace("under ", "Under $")})`,
          intent: `Commercial recommendation for ${cond} in ${sz} size ${b}`,
          focus: "epson perfection v600",
          brief: `Digitizing ${cond} in ${sz} format on a careful home scanning desk`,
        };
      }
    }
  }
  for (const dec of DECADES) {
    for (const sz of PRINT_SIZES) {
      yield {
        kw: `best photo scanner for ${dec} ${sz}`,
        title: `Best Photo Scanner for ${dec} ${sz} & Vintage Prints`,
        intent: `Era-specific photo scanner guide for ${dec} ${sz}`,
        focus: "epson perfection v600",
        brief: `Sorting and scanning ${dec} ${sz} family snapshots`,
      };
    }
  }
});

// 6. album-scrapbook-scanners (400)
const ALBUM_TYPES = [
  "magnetic photo albums",
  "sticky adhesive albums",
  "plastic sleeve photo albums",
  "spiral bound scrapbooks",
  "leather heirloom albums",
  "12x12 scrapbook pages",
  "polaroid photo albums",
  "wedding photo albums",
  "baby memory books",
  "grandma photo albums",
];
const ALBUM_SCANNERS = ["CZUR Shine Ultra", "CZUR Aura Pro", "Epson Perfection V39 II", "Canon CanoScan LiDE 400", "Doxie Flip", "overhead book scanner", "portable wand scanner", "flatbed Z-lid scanner"];
fillClusterTx("album-scrapbook-scanners", TX_QUOTAS["album-scrapbook-scanners"], function* () {
  for (const alb of ALBUM_TYPES) {
    for (const sc of ALBUM_SCANNERS) {
      for (const b of BUDGETS.slice(0, 5)) {
        yield {
          kw: `best ${sc.toLowerCase()} for ${alb} ${b}`,
          title: `Best ${sc} for ${alb} (${b.replace("under ", "Under $")})`,
          intent: `Album scanner buying guide for ${alb} using ${sc}`,
          focus: "czur shine ultra",
          brief: `Overhead scanner capturing open ${alb} on a sunlit wooden table`,
        };
      }
    }
  }
});

// 7. slide-negative-scanners (400)
const FILM_FORMATS = ["35mm slides", "35mm color negatives", "black and white negatives", "126 instamatic slides", "110 pocket film", "super 8 frames", "medium format 120 film", "kodachrome slides", "ektachrome carousels", "mounted cardboard slides"];
const FILM_SCANNERS = ["Kodak Slide N Scan", "Plustek OpticFilm 8200i", "Epson Perfection V600", "Wolverine Titan 8-in-1", "Magnasonic Film Scanner", "Nikon Coolscan", "combo print and slide scanner", "standalone sd film scanner"];
fillClusterTx("slide-negative-scanners", TX_QUOTAS["slide-negative-scanners"], function* () {
  for (const ff of FILM_FORMATS) {
    for (const fsName of FILM_SCANNERS) {
      for (const b of BUDGETS.slice(0, 5)) {
        yield {
          kw: `best ${fsName.toLowerCase()} for ${ff} ${b}`,
          title: `Best ${fsName} for ${ff} (${b.replace("under ", "Under $")})`,
          intent: `Film and slide scanner buyer guide for ${ff}`,
          focus: "kodak slide n scan",
          brief: `Slide and negative scanner digitizing ${ff} on a tidy desk`,
        };
      }
    }
  }
});

// 8. service-vs-diy-gear (300)
const SERVICES = ["legacybox", "scancafe", "capture", "imemories", "everpresent", "costco photo center", "walgreens photo", "local print shop"];
fillClusterTx("service-vs-diy-gear", TX_QUOTAS["service-vs-diy-gear"], function* () {
  for (const srv of SERVICES) {
    for (const vol of VOLUMES) {
      for (const b of BUDGETS.slice(0, 4)) {
        yield {
          kw: `best diy photo scanner alternative to ${srv} for ${vol} ${b}`,
          title: `Best DIY Scanner Alternative to ${srv.toUpperCase()} for ${vol} (${b.replace("under ", "Under $")})`,
          intent: `Commercial DIY hardware alternative to ${srv} for ${vol}`,
          focus: "epson fastfoto ff-680w",
          brief: `Home photo scanner beating ${srv} mail-in box costs for ${vol}`,
        };
      }
    }
  }
});

// 9. archival-storage-backup (250)
const BACKUP_ITEMS = ["external ssd", "portable hard drive", "acid free photo box", "archival photo sleeves", "m-disc archival blu ray", "dual drive backup kit", "usb flash drive bundle", "cotton gloves and blower kit", "fireproof photo safe box", "nas family photo server"];
const ARCHIVE_SIZES = ["1000 photos", "2500 photos", "5000 photos", "10000 photos", "20000 photos", "family estate"];
fillClusterTx("archival-storage-backup", TX_QUOTAS["archival-storage-backup"], function* () {
  for (const bi of BACKUP_ITEMS) {
    for (const asz of ARCHIVE_SIZES) {
      for (const b of BUDGETS.slice(0, 5)) {
        yield {
          kw: `best ${bi} for ${asz} ${b}`,
          title: `Best ${bi} for ${asz} (${b.replace("under ", "Under $")})`,
          intent: `Archival storage and backup buying guide for ${asz}`,
          focus: "samsung t7 1tb ssd",
          brief: `Organized ${bi} protecting ${asz} in a clean US home archive`,
        };
      }
    }
  }
});

// 10. workflow-accessories (200)
const WORKFLOW_GEAR = ["glare free copy stand", "usb c scanner hub", "carrier sheet sleeves", "anti static brush and blower", "cotton archival gloves", "5000k cri 95 led desk lamp", "padded scanner travel case", "adjustable laptop riser"];
fillClusterTx("workflow-accessories", TX_QUOTAS["workflow-accessories"], function* () {
  for (const wg of WORKFLOW_GEAR) {
    for (const os of OS_LIST) {
      for (const b of BUDGETS.slice(0, 4)) {
        yield {
          kw: `best ${wg} for photo scanning ${os} ${b}`,
          title: `Best ${wg} for Photo Scanning (${os}, ${b.replace("under ", "Under $")})`,
          intent: `Workflow accessory buying guide for ${wg} ${os}`,
          focus: "archival photo storage kit",
          brief: `Ergonomic photo scanning desk featuring ${wg} ${os}`,
        };
      }
    }
  }
});

// Add all 100 informational guides pointing to their cluster's pillar transactional slug
for (const [cluster, kw, intent, focus] of INFO_SPECS) {
  const title = kw
    .split(" ")
    .map((w) => (w.length > 2 ? w[0].toUpperCase() + w.slice(1) : w))
    .join(" ");
  addItem({
    type: "informational",
    cluster,
    primaryKeyword: kw,
    title,
    searchIntentSummary: intent,
    targetTransactionalSlug: clusterFirstTxSlug[cluster],
    amazonProductFocus: focus,
    uniqueVisualBrief: null,
  });
}

fs.writeFileSync(
  OUT_PATH,
  plan.map((item) => JSON.stringify(item)).join("\n") + "\n"
);

const txCount = plan.filter((p) => p.type === "transactional").length;
const inCount = plan.filter((p) => p.type === "informational").length;
console.log(
  JSON.stringify({
    generated: true,
    transactional: txCount,
    informational: inCount,
    total: plan.length,
    path: OUT_PATH,
  })
);
