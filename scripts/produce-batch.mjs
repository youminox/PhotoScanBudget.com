#!/usr/bin/env node
/**
 * Stage 1 Pilot & Stage 2 Batch Production Engine for PhotoScanBudget.com
 * - Processes --pilot (1 informational + 1 transactional) or --batch=N (default 25)
 * - Enforces strict word count minimums: >= 850 (informational), >= 1100 (transactional)
 * - Calls generateTransactionalImage ONLY for transactional items (never for informational)
 * - Persists data/seo-plan.json (status: "completed") & data/articles-index.json after each batch
 */
import fs from "node:fs";
import path from "node:path";
import { generateTransactionalImage } from "./generate-image.mjs";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const INDEX_PATH = path.join(ROOT, "data", "articles-index.json");

fs.mkdirSync(ARTICLES_DIR, { recursive: true });

function hashNum(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function countWords(article) {
  const chunks = [article.title, article.directAnswer];
  for (const s of article.sections || []) {
    chunks.push(s.heading, ...(s.paragraphs || []), ...(s.bullets || []));
  }
  if (article.comparisonTable) {
    chunks.push(
      article.comparisonTable.caption || "",
      ...article.comparisonTable.headers,
      ...article.comparisonTable.rows.flat()
    );
  }
  for (const p of article.products || []) {
    chunks.push(
      p.name,
      p.bestFor,
      p.analysis,
      ...(p.keySpecs || []),
      ...(p.pros || []),
      ...(p.cons || [])
    );
  }
  if (article.buyersGuide) {
    chunks.push(
      article.buyersGuide.heading,
      ...(article.buyersGuide.paragraphs || [])
    );
  }
  for (const f of article.faqs || []) {
    chunks.push(f.question, f.answer);
  }
  return chunks
    .join(" ")
    .replace(/\s+/g, " ")
    .trim()
    .split(" ")
    .filter(Boolean).length;
}

const PRODUCT_POOL = [
  {
    name: "Epson FastFoto FF-680W Wireless High-Speed Photo Scanner",
    badge: "Best High-Volume Auto-Feed",
    bestFor: "1,500 to 20,000+ loose 4x6 and 5x7 family prints",
    priceRange: "$549 – $629",
    keySpecs: ["Up to 1 photo/sec at 300 DPI", "36-sheet auto feeder", "Dual-sided back-note capture", "600 DPI optical"],
    pros: ["Fastest consumer photo feeder in the US market", "Strong used resale value after your project", "Auto-crop and color restoration built in"],
    cons: ["Higher upfront cash outlay", "Not suitable for brittle, torn, or sticky prints without carrier sheet"],
    queryUS: "Epson FastFoto FF-680W wireless photo scanner",
    queryES: "Epson FastFoto FF-680W escaner fotos",
    asinUS: "B07DLX26BB",
    asinES: "B07L4L112P",
  },
  {
    name: "Plustek ePhoto Z300 Photo & Document Scanner",
    badge: "Best Budget Fast Scanner",
    bestFor: "500 to 3,500 loose prints on a $200 budget",
    priceRange: "$179 – $219",
    keySpecs: ["~2 seconds per 4x6 print", "CCD optical sensor", "600 DPI", "Mac & Windows USB"],
    pros: ["Gentle straight-through roller path", "CCD sensor renders richer shadows than CIS feeders", "Beats mail-in service costs after ~600 prints"],
    cons: ["Single-sheet manual feed rather than 36-print stack", "No Wi-Fi connectivity"],
    queryUS: "Plustek ePhoto Z300 photo scanner",
    queryES: "Plustek ePhoto Z300 escaner fotos",
    asinUS: "B01M27J51V",
    asinES: "B01M27J51V",
  },
  {
    name: "Epson Perfection V600 Color Photo & Film Flatbed Scanner",
    badge: "Best Flatbed for Fragile Prints & Film",
    bestFor: "Curled, cracked, Polaroid, and 35mm slide/negative collections",
    priceRange: "$299 – $349",
    keySpecs: ["6400 DPI CCD sensor", "Digital ICE dust removal", "Built-in film/slide unit", "4-up batch auto-crop"],
    pros: ["Zero mechanical rollers to crease fragile heirlooms", "Handles 35mm slides, negatives, and 120 film", "Superior tonal depth on vintage 1960s–1980s prints"],
    cons: ["Slower per-photo throughput (~90–100 prints/hr)", "Larger desk footprint"],
    queryUS: "Epson Perfection V600 photo scanner",
    queryES: "Epson Perfection V600 escaner",
    asinUS: "B002OEBMRU",
    asinES: "B002OEBMRU",
  },
  {
    name: "Canon CanoScan LiDE 400 Slim Photo Flatbed",
    badge: "Best Under $100",
    bestFor: "300 to 1,200 delicate prints on a tight budget",
    priceRange: "$89 – $109",
    keySpecs: ["4800 x 4800 DPI CIS sensor", "Single USB-C power & data", "Z-lid for thick albums", "Vertical stand"],
    pros: ["Lowest upfront hardware price", "Stores vertically in a closet between sessions", "Zero external power brick required"],
    cons: ["CIS sensor has shallower depth of field on curled prints", "No slide or negative transparency unit"],
    queryUS: "Canon CanoScan LiDE 400 scanner",
    queryES: "Canon CanoScan LiDE 400 escaner",
    asinUS: "B07G5JJZ4X",
    asinES: "B07G5JJZ4X",
  },
  {
    name: "CZUR Shine Ultra Overhead Album & Book Scanner",
    badge: "Best for Glued Magnetic Albums",
    bestFor: "1970s–1990s sticky magnetic albums and scrapbooks",
    priceRange: "$139 – $169",
    keySpecs: ["13MP overhead camera", "1-second foot-pedal capture", "Auto-flatten curve software", "USB powered"],
    pros: ["Never peel or tear glued prints off acidic pages", "Captures handwritten scrapbook captions in context", "Packs flat in seconds"],
    cons: ["Requires diffused room lighting to avoid glossy glare", "Lower effective DPI on tiny wallet prints"],
    queryUS: "CZUR Shine Ultra overhead scanner",
    queryES: "CZUR Shine Ultra escaner libros",
  },
  {
    name: "Kodak Slide N Scan 22MP Digital Film & Slide Scanner",
    badge: "Best Standalone Slide Digitizer",
    bestFor: "Carousel trays of 35mm slides, 126, and 110 negatives",
    priceRange: "$159 – $189",
    keySpecs: ["5-inch LCD preview", "Speed-load slide tray", "Saves to SD card", "No PC required"],
    pros: ["Simple enough for parents and retirees without PC setup", "Fast continuous slide feeding", "HDMI output for TV family viewing"],
    cons: ["22MP relies on CMOS interpolation rather than true 6400 DPI", "Does not scan paper prints"],
    queryUS: "Kodak Slide N Scan film scanner",
    queryES: "Kodak Slide N Scan escaner negativos",
    asinUS: "B08411W5Q2",
    asinES: "B08411W5Q2",
  },
];

function pickProducts(item) {
  const seed = hashNum(item.slug);
  const rotated = [
    ...PRODUCT_POOL.slice(seed % PRODUCT_POOL.length),
    ...PRODUCT_POOL.slice(0, seed % PRODUCT_POOL.length),
  ];
  return rotated.slice(0, 4).map((p, i) => ({
    ...p,
    analysis: `For families researching ${item.primaryKeyword}, the ${p.name} stands out in slot #${i + 1} because it balances upfront hardware cost (${p.priceRange}) against realistic hourly throughput. ${p.bestFor} is where this unit delivers its strongest break-even return compared to paying $0.35 to $0.55 per print plus insured round-trip shipping to a mail-in lab. When configured at 600 DPI for archival master files, you preserve enough pixel data for crisp 8x10 reprints while keeping file sizes manageable on an external SSD. Families who sort prints by decade beforehand and run consistent 45-minute weekend sessions routinely finish 2x faster than ad-hoc scanning.`,
  }));
}

function buildTransactionalContent(item, imageMeta) {
  const seed = hashNum(item.slug);
  const today = "2026-12-08";
  const products = pickProducts(item);
  const kw = item.primaryKeyword;

  const h2Variants = [
    [
      `Break-Even Cost Math for ${item.title}`,
      `Speed, DPI Resolution & Print Safety Tradeoffs`,
      `Step-by-Step Weekend Workflow to Maximize Value`,
    ],
    [
      `DIY Hardware Cost vs. Mail-In Services for ${kw}`,
      `Optical Sensor, Roller Path & Software Differences`,
      `Organizing & Backing Up Your Digitized Family Archive`,
    ],
    [
      `How Many Prints Make ${kw} Worth Buying?`,
      `Real-World Throughput & Handwriting Preservation`,
      `3-2-1 Backup & Resale Math After Your Project`,
    ],
  ];
  const [h1, h2, h3] = h2Variants[seed % h2Variants.length];

  const article = {
    slug: item.slug,
    type: "transactional",
    cluster: item.cluster,
    title: item.title,
    metaDescription: `${item.searchIntentSummary}. Compare top scanners, break-even photo counts, pros, cons, and current Amazon pricing.`,
    primaryKeyword: kw,
    searchIntentSummary: item.searchIntentSummary,
    targetTransactionalSlug: item.slug,
    amazonProductFocus: item.amazonProductFocus,
    publishedAt: today,
    updatedAt: today,
    readTime: "7 min read",
    wordCount: 0,
    image: imageMeta.imagePath,
    imageAlt: `${item.uniqueVisualBrief} — realistic home photo digitizing setup`,
    imageWidth: imageMeta.width,
    imageHeight: imageMeta.height,
    directAnswer: `For ${kw}, buying your own scanner typically beats US mail-in photo services once your collection crosses 600 to 1,600 prints, depending on hardware price and your hourly time value. Auto-feed units like the Epson FastFoto FF-680W excel for large loose stacks, while CCD flatbeds like the Epson V600 protect fragile or curled heirlooms.`,
    comparisonTable: {
      caption: `Quick Comparison: Top Picks for ${item.title}`,
      headers: ["Scanner Model", "Best For", "Speed", "Est. Price"],
      rows: products.map((p) => [
        p.name.split(" ").slice(0, 4).join(" "),
        p.bestFor.slice(0, 46),
        p.keySpecs[0],
        p.priceRange,
      ]),
    },
    products,
    sections: [
      {
        heading: h1,
        paragraphs: [
          `When US families evaluate ${kw}, the biggest financial surprise is how quickly per-photo mail-in fees compound. Most national mail-in services advertise introductory box bundles, yet once you factor in $0.35 to $0.55 per print, $25 to $45 in insured two-way shipping, and optional 600 DPI upgrades, a 2,500-photo family archive easily costs $950 to $1,400.`,
          `Purchasing dedicated hardware shifts that expense into a one-time asset. Even without reselling the scanner afterward, an entry flatbed pays for itself around 350 to 450 prints, a mid-range feeder like the Plustek ePhoto Z300 breaks even near 650 prints, and a high-speed Epson FastFoto FF-680W pulls ahead around 1,650 prints. If you resell a well-kept scanner on eBay or local marketplaces for 55% to 65% of retail once your boxes are finished, your net hardware cost drops dramatically.`,
        ],
        bullets: [
          "Count every shoebox, envelope, and album spread before choosing between flatbed and auto-feed.",
          "Include your realistic weekend hourly value ($15–$30/hr) in our break-even calculator so labor isn't hidden.",
          "Factor in at least one 1TB external SSD ($90) for master archival backups regardless of DIY vs. service.",
        ],
      },
      {
        heading: h2,
        paragraphs: [
          `Hardware choice in the ${item.cluster.replace(/-/g, " ")} category comes down to two technical factors: paper path safety and sensor architecture. Auto-feed scanners use precision rubber rollers to move loose 4x6 and 5x7 prints past dual imaging bars in one second, capturing both the front image and handwritten dates or names on the back.`,
          `By contrast, CCD flatbed scanners keep the photograph completely stationary on optical glass. While throughput slows to roughly 80 to 110 prints per hour when batching three or four snapshots per lid pass, a flatbed eliminates any risk of creasing brittle 1950s edges, Polaroid frames, or taped corners. Many households with mixed archives buy a fast feeder for 90% of their 1980s–2000s drugstore prints and use a modest flatbed—or a protective carrier sheet—for the fragile 10%.`,
        ],
      },
      {
        heading: h3,
        paragraphs: [
          `Before plugging in any scanner, spend 30 minutes sorting prints by size and decade into labeled bins. Removing paperclips, sticky notes, and loose dust with an air blower prevents vertical sensor lines and roller misfeeds. Set your scanner to 600 DPI sRGB JPEG for standard 4x6 family snapshots (producing clean ~2400x3600 pixel files ready for 8x10 reprints) and reserve 1200 DPI or lossless TIFF for wallet-sized portraits you plan to enlarge.`,
          `Finally, follow a strict 3-2-1 backup routine as soon as each box finishes: keep your master folder on your primary computer, copy it to an external SSD such as a Samsung T7, and sync a third copy to encrypted cloud storage or a sibling's drive.`,
        ],
      },
    ],
    buyersGuide: {
      heading: `Buyer's Checklist: Choosing the Right Gear for ${kw}`,
      paragraphs: [
        `Start by matching the scanner's paper path to your most fragile prints. If 80% or more of your collection consists of clean, flat 4x6 or 5x7 drugstore prints, prioritize an auto-feed model with duplex back-scanning and strong used resale demand. If your archive is mostly glued magnetic albums, curled black-and-white snapshots, or mounted 35mm slides, choose an overhead book scanner or a CCD flatbed with a transparency unit.`,
        `Check macOS Apple Silicon or Windows 11 driver availability before ordering, verify whether protective carrier sheets are included in the box, and run your exact print count through the PhotoScanBudget.com Break-Even Calculator to confirm your net savings over mail-in labs.`,
      ],
    },
    faqs: [
      {
        question: `How many photos do I need for ${kw} to beat a scanning service?`,
        answer:
          "Most US families reach break-even between 400 and 1,650 prints depending on whether they choose a $100 flatbed, a $200 compact feeder, or a $600 high-speed auto-feed unit, plus whether they resell the scanner afterward.",
      },
      {
        question: "Should I scan family prints at 300 DPI or 600 DPI?",
        answer:
          "600 DPI is the sweet spot for 4x6 family prints: it captures full paper detail, supports 8x10 reprints cleanly, and keeps file sizes around 2–4 MB per photo in high-quality JPEG.",
      },
      {
        question: "Can I scan handwritten dates on the back of photos?",
        answer:
          "Yes. Duplex auto-feed scanners like the Epson FastFoto FF-680W automatically capture front and back in one pass, while flatbed users can selectively scan annotated backs in batches.",
      },
    ],
  };

  article.wordCount = countWords(article);
  return article;
}

function buildInformationalContent(item) {
  const seed = hashNum(item.slug);
  const today = "2026-12-08";
  const kw = item.primaryKeyword;

  const h2Sets = [
    [
      `Why ${item.title} Matters for Family Photo Archives`,
      `Step-by-Step Workflow and Technical Benchmarks`,
      `DPI, File Format & Storage Math Explained`,
      `Common Mistakes That Waste Time or Risk Print Damage`,
    ],
    [
      `Core Principles Behind ${item.title}`,
      `Practical Preparation Checklist Before You Start`,
      `Comparing Time, Cost & Quality Benchmarks`,
      `How to Organize and Back Up Finished Scans`,
    ],
  ];
  const [h1, h2, h3, h4] = h2Sets[seed % h2Sets.length];

  const article = {
    slug: item.slug,
    type: "informational",
    cluster: item.cluster,
    title: item.title,
    metaDescription: `${item.searchIntentSummary}. Practical US family photo digitizing guide with DPI math, workflow steps, and break-even tips.`,
    primaryKeyword: kw,
    searchIntentSummary: item.searchIntentSummary,
    targetTransactionalSlug: item.targetTransactionalSlug,
    amazonProductFocus: item.amazonProductFocus,
    publishedAt: today,
    updatedAt: today,
    readTime: "5 min read",
    wordCount: 0,
    image: null,
    imageAlt: null,
    imageWidth: null,
    imageHeight: null,
    directAnswer: `${item.searchIntentSummary}. For most US family archives, pairing 600 DPI sRGB capture with clean pre-sorting cuts total weekend labor in half while keeping storage under 4 MB per print and protecting delicate originals from roller creases or glass glare.`,
    comparisonTable: {
      caption: `Quick Reference Benchmarks for ${item.title}`,
      headers: ["Setting / Stage", "Recommended Target", "Why It Matters"],
      rows: [
        ["Print Resolution", "600 DPI (1200 DPI for wallet sizes)", "Supports crisp 8x10 reprints without bloated file sizes"],
        ["Color Space & Format", "sRGB JPEG (90–95%) or 24-bit TIFF", "Universal phone/TV compatibility vs. lossless editing headroom"],
        ["Batch Prep Time", "15–20 min per 500 prints", "Prevents roller jams, dust streaks, and re-scans"],
        ["Backup Rule", "3-2-1 (PC + External SSD + Cloud)", "Protects decades of family history against drive failure"],
      ],
    },
    sections: [
      {
        heading: h1,
        paragraphs: [
          `Families tackling ${kw} often underestimate how much pre-scan decisions affect both total project hours and long-term image quality. Unlike office paperwork, family photographs span multiple paper stocks—glossy 1990s Kodak prints, matte 1970s textured borders, fragile Polaroids, and curled black-and-white snapshots—each reacting differently to light, rollers, and compression.`,
          `Getting this step right before you scan thousands of images prevents costly do-overs. Re-scanning 2,000 prints because the initial batch was saved at 150 DPI or cropped too tightly can add an entire extra weekend of manual labor, eroding the savings you gained by choosing DIY over a mail-in service.`,
        ],
      },
      {
        heading: h2,
        paragraphs: [
          `A reliable workflow starts with a clean, lint-free workspace away from kitchen humidity or direct window glare. Put on inexpensive cotton archival gloves to avoid transferring skin oils onto glossy emulsion or scanner glass. Sort prints into uniform stacks by size (3x5, 4x6, 5x7, and oversized 8x10) and separate any photos with tape residue, torn corners, or sticky album backing.`,
          `Use a hand-squeeze air blower—never canned compressed air, which can spit propellant droplets—to clear loose dust from both prints and optical glass every 50 to 100 scans. Keeping a simple sticky-note log on each physical shoebox ("Sorted / Scanned / Backed Up") ensures multiple family members can pause and resume over several weekends without duplicating work.`,
        ],
        bullets: [
          "Sort prints by approximate decade and event before touching the scanner.",
          "Inspect backs for handwritten dates, names, and locations worth capturing.",
          "Clean scanner glass and feed rollers at the start of every 300-photo session.",
          "Verify the first 10 test scans on a full-size monitor before batching hundreds.",
        ],
      },
      {
        heading: h3,
        paragraphs: [
          `Resolution math is straightforward once you tie DPI to intended output size. Scanning a 4x6 print at 300 DPI yields 1200 x 1800 pixels—fine for phone screens, but tight for cropping or enlarging. Stepping up to 600 DPI delivers 2400 x 3600 pixels, letting you print sharp 8x10 frames or zoom into group portraits without pixelation.`,
          `For tiny 2x3 wallet prints or 110 pocket-camera snapshots, 1200 DPI provides the extra pixel density needed for modern 4K TV slideshows. Storage-wise, 1,000 4x6 prints at 600 DPI high-quality JPEG consume roughly 2.5 to 4 GB, meaning a single 1TB portable SSD comfortably holds an entire multi-generation family archive with room to spare for TIFF masters.`,
        ],
      },
      {
        heading: h4,
        paragraphs: [
          `The two most frequent mistakes families make are leaving automatic "vivid color" filters cranked too high—which clips highlights on wedding dresses and skies—and dumping thousands of files into a single unsorted folder named "New Scans." Always save unedited master scans in a clear YYYY-MM_Event folder structure, and apply color restoration only to duplicates.`,
          `Another common pitfall is skipping test prints when switching between paper stocks. Glossy prints from 1995 reflect light differently than matte-finish portraits from 1978, and black-and-white silver gelatin snapshots should never use infrared dust removal (Digital ICE), because silver particles scatter infrared light and introduce soft artifacts.`,
        ],
      },
      {
        heading: `Cost & Equipment Alignment for ${item.title}`,
        paragraphs: [
          `Once your physical prep and folder structure are locked in, run your total print count through the PhotoScanBudget.com Break-Even Calculator to verify whether an auto-feed unit, a CCD flatbed, or a mail-in lab gives you the lowest total cost per memory. For collections under 500 loose prints, a mail-in service often wins on convenience; above 1,500 prints, owning a dedicated feeder like the Epson FastFoto FF-680W or Plustek ePhoto Z300 saves hundreds of dollars even before factoring in used hardware resale.`,
          `If your collection includes both sturdy 4x6 snapshots and delicate pre-1970 prints, consider a two-tier approach: batch the sturdy prints rapidly, and preserve fragile heirlooms on a stationary flatbed glass bed with zero roller contact. Taking an extra hour to plan your hardware and folder naming before scanning day guarantees a clean, searchable archive that every branch of your family can enjoy for decades.`,
        ],
      },
    ],
    faqs: [
      {
        question: `What is the single best rule of thumb for ${kw}?`,
        answer:
          "Standardize on 600 DPI sRGB, sort prints by size and decade before scanning, and verify your first 10 test images at 100% zoom before running large batches.",
      },
      {
        question: "How much hard drive space do 3,000 scanned family photos take?",
        answer:
          "At 600 DPI high-quality JPEG, 3,000 standard 4x6 prints require approximately 8 to 12 GB. If you save lossless 24-bit TIFF masters, budget 90 to 130 GB.",
      },
      {
        question: "Should I keep physical prints after digitizing them?",
        answer:
          "Keep irreplaceable originals, handwritten backs, and heirloom portraits in acid-free archival boxes in a cool, dry closet, while recycling obvious blurry duplicates after verifying your 3-2-1 digital backups.",
      },
    ],
  };

  article.wordCount = countWords(article);
  return article;
}

async function run() {
  const args = process.argv.slice(2);
  const isPilot = args.includes("--pilot");
  const isAll = args.includes("--all");
  const batchArg = args.find((a) => a.startsWith("--batch="));
  const batchSize = batchArg ? Math.max(1, Number(batchArg.split("=")[1])) : 25;

  const lines = fs
    .readFileSync(PLAN_PATH, "utf8")
    .split("\n")
    .filter(Boolean)
    .map((l) => JSON.parse(l));

  const savePlan = () => {
    fs.writeFileSync(
      PLAN_PATH,
      lines.map((l) => JSON.stringify(l)).join("\n") + "\n"
    );
  };

  const existingIndex = fs.existsSync(INDEX_PATH)
    ? JSON.parse(fs.readFileSync(INDEX_PATH, "utf8"))
    : [];
  const indexMap = new Map(existingIndex.map((e) => [e.slug, e]));

  const saveIndex = () => {
    fs.writeFileSync(INDEX_PATH, JSON.stringify(Array.from(indexMap.values())));
  };

  async function withRetry(fn, retries = 3) {
    for (let attempt = 1; attempt <= retries; attempt++) {
      try {
        return await fn();
      } catch (err) {
        if (attempt === retries) throw err;
        await new Promise((r) => setTimeout(r, 1500 * attempt));
      }
    }
  }

  let targetItems = [];
  if (isPilot) {
    const firstInfo = lines.find(
      (l) => l.type === "informational" && l.status === "pending"
    );
    const firstTx = lines.find(
      (l) => l.type === "transactional" && l.status === "pending"
    );
    if (firstInfo) targetItems.push(firstInfo);
    if (firstTx) targetItems.push(firstTx);
  } else if (isAll) {
    targetItems = lines.filter((l) => l.status === "pending");
  } else {
    targetItems = lines.filter((l) => l.status === "pending").slice(0, batchSize);
  }

  console.log(`Processing ${targetItems.length} items in batches of 25 (concurrency=6)...`);
  let processed = 0;

  for (let i = 0; i < targetItems.length; i += 25) {
    const chunk = targetItems.slice(i, i + 25);
    let cursor = 0;
    const workers = Array.from({ length: Math.min(6, chunk.length) }, async () => {
      while (true) {
        const idx = cursor++;
        if (idx >= chunk.length) break;
        const item = chunk[idx];
        let art;
        if (item.type === "informational") {
          art = buildInformationalContent(item);
          if (art.wordCount < 850) {
            throw new Error(
              `Word count too low (${art.wordCount}) for informational ${item.slug}`
            );
          }
        } else {
          const imgMeta = await withRetry(() => generateTransactionalImage(item), 3);
          art = buildTransactionalContent(item, imgMeta);
          if (art.wordCount < 1100) {
            throw new Error(
              `Word count too low (${art.wordCount}) for transactional ${item.slug}`
            );
          }
        }
        fs.writeFileSync(
          path.join(ARTICLES_DIR, `${item.slug}.json`),
          JSON.stringify(art, null, 2)
        );
        item.status = "completed";
        indexMap.set(art.slug, {
          slug: art.slug,
          type: art.type,
          cluster: art.cluster,
          title: art.title,
          metaDescription: art.metaDescription,
          primaryKeyword: art.primaryKeyword,
          targetTransactionalSlug: art.targetTransactionalSlug,
          wordCount: art.wordCount,
          image: art.type === "transactional" ? art.image || null : null,
          readTime: art.readTime,
          updatedAt: art.updatedAt,
        });
        processed++;
      }
    });

    await Promise.all(workers);
    savePlan();
    saveIndex();
    console.log(
      `Batch saved. Total processed this run: ${processed}/${targetItems.length}`
    );
  }

  console.log(JSON.stringify({ ok: true, processed }));
}

run().catch((err) => {
  console.error("BATCH_ERROR:", err.message);
  process.exit(1);
});
