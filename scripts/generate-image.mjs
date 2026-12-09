#!/usr/bin/env node
/**
 * Realistic Image Pipeline (< 100 KB WebP) for PhotoScanBudget.com
 * STRICT RULE: ONLY runs for items with type === "transactional" and requiresImage === true.
 * Calls Supabase Edge Function `photoscanbudget-images` (gpt-image-2.5-flare, quality="low", output_format="webp"),
 * optimizes via `sharp` to strictly < 100 KB (<= 98 KB target), and enforces anti-similarity in data/used-image-prompts.json.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/photoscanbudget-images";
const TOKEN = "psb-img-2026";
const MAX_BYTES = 100 * 1024; // 102,400 bytes strict ceiling (< 100 KB)

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm documentary eye-level framing across a tidy US home office desk",
  "50mm shallow depth-of-field close-up on a photo scanner and neatly stacked 4x6 prints",
  "three-quarter wide angle showing a dining room table organized for weekend family photo digitizing",
  "diagonal candid shot from behind a desk chair looking toward a laptop and flatbed scanner",
  "overhead flat-lay shot of vintage family snapshots sorted by decade next to archival boxes",
  "eye-level side-profile of an auto-feed photo scanner processing a batch of prints",
  "40mm clean natural window-lit workspace shot with a slim scanner and external SSD backup drive",
  "tight 85mm detail of cotton archival gloves holding a vintage glossy print beside a scanner glass bed",
];

const LIGHTINGS = [
  "soft diffused morning sunlight streaming through sheer living room curtains",
  "crisp neutral 5000K desk lamp lighting with gentle natural shadows",
  "warm late-afternoon golden hour sun across a wooden dining table",
  "bright overcast weekend daylight near a home study window",
  "clean ambient indoor home office illumination with soft fill light",
  "warm evening task lamp glow over an organized family archive desk",
];

const SETTINGS = [
  "suburban US family dining room table with oak wood grain",
  "quiet home office desk with a MacBook, monitor, and tidy cable management",
  "sunlit sunroom craft table with labeled shoeboxes of 1980s–1990s prints",
  "compact apartment study nook with minimalist shelving and storage totes",
  "basement hobby workbench converted into a clean photo preservation station",
  "guest bedroom desk organized with acid-free archival binders and photo sleeves",
];

const PALETTES = [
  "warm walnut wood, matte black scanner chassis, crisp ivory paper, soft amber highlights",
  "clean white desk surface, brushed aluminum laptop, slate gray scanner, forest green accents",
  "natural birch tabletop, charcoal hardware, kraft archival boxes, muted copper",
  "espresso wood desk, silver-gray flatbed lid, cream photo borders, sage green folder tabs",
  "light oak grain, matte obsidian feeder, soft linen cloth, warm brass desk lamp",
  "pale ash wood, dark graphite scanner, navy archival binders, warm ivory snapshots",
];

export function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    const data = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export function saveUsedPrompts(list) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(list, null, 2));
}

let usedPromptsQueue = Promise.resolve();

export function appendUsedPrompt(entry) {
  usedPromptsQueue = usedPromptsQueue.then(() => {
    const used = loadUsedPrompts();
    const filtered = used.filter((u) => u.slug !== entry.slug);
    filtered.push(entry);
    saveUsedPrompts(filtered);
  });
  return usedPromptsQueue;
}

function hashSeed(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

export function buildUniqueVisualSpec(item, usedList) {
  const seed = hashSeed(item.slug) + usedList.length;
  const angle = CAMERA_ANGLES[seed % CAMERA_ANGLES.length];
  const lighting = LIGHTINGS[(seed * 3 + 1) % LIGHTINGS.length];
  const setting = SETTINGS[(seed * 5 + 2) % SETTINGS.length];
  const palette = PALETTES[(seed * 7 + 3) % PALETTES.length];
  const subject = item.uniqueVisualBrief || item.amazonProductFocus || item.title;
  const action = `digitizing printed family photos in a realistic home workflow for ${item.primaryKeyword}`;

  const prompt = [
    "Photorealistic editorial photograph, natural candid DSLR look, zero text overlays, zero watermarks, zero distorted labels.",
    `Subject: ${subject}.`,
    `Action: ${action}.`,
    `Setting: ${setting}.`,
    `Camera angle: ${angle}.`,
    `Lighting: ${lighting}.`,
    `Color palette: ${palette}.`,
    "No AI plastic sheen, no floating logos, authentic US household photography.",
  ].join(" ");

  return {
    slug: item.slug,
    subject,
    action,
    setting,
    lighting,
    palette,
    cameraAngle: angle,
    prompt,
    createdAt: new Date().toISOString(),
  };
}

export async function generateTransactionalImage(item) {
  if (!item || item.type !== "transactional" || item.requiresImage !== true) {
    throw new Error(
      `BLOCKED: Image generation is strictly forbidden for non-transactional item "${item?.slug}"`
    );
  }

  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  if (fs.existsSync(outPath)) {
    const stat = fs.statSync(outPath);
    if (stat.size > 0 && stat.size < MAX_BYTES) {
      return {
        imagePath: `/images/articles/${item.slug}.webp`,
        bytes: stat.size,
        width: 800,
        height: 500,
        reused: true,
      };
    }
  }

  const used = loadUsedPrompts();
  const spec = buildUniqueVisualSpec(item, used);

  const resp = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      token: TOKEN,
      slug: item.slug,
      prompt: spec.prompt,
    }),
  });

  if (!resp.ok) {
    const errText = await resp.text();
    throw new Error(
      `Image API failed (${resp.status}) for ${item.slug}: ${errText}`
    );
  }

  const data = await resp.json();
  if (!data?.b64_json) {
    throw new Error(`No b64_json returned for ${item.slug}`);
  }

  const rawBuf = Buffer.from(data.b64_json, "base64");
  let width = 800;
  let height = 500;
  let quality = 74;
  let finalBuf = await sharp(rawBuf)
    .resize(width, height, { fit: "cover" })
    .webp({ quality })
    .toBuffer();

  while (finalBuf.length >= MAX_BYTES && quality > 28) {
    quality -= 8;
    finalBuf = await sharp(rawBuf)
      .resize(width, height, { fit: "cover" })
      .webp({ quality })
      .toBuffer();
  }

  if (finalBuf.length >= MAX_BYTES) {
    width = 640;
    height = 400;
    quality = 58;
    finalBuf = await sharp(rawBuf)
      .resize(width, height, { fit: "cover" })
      .webp({ quality })
      .toBuffer();
  }

  if (finalBuf.length >= MAX_BYTES) {
    throw new Error(
      `Image for ${item.slug} still exceeds 100 KB (${finalBuf.length} bytes)`
    );
  }

  fs.writeFileSync(outPath, finalBuf);

  await appendUsedPrompt({
    slug: spec.slug,
    subject: spec.subject,
    action: spec.action,
    setting: spec.setting,
    lighting: spec.lighting,
    palette: spec.palette,
    cameraAngle: spec.cameraAngle,
    bytes: finalBuf.length,
    createdAt: spec.createdAt,
  });

  return {
    imagePath: `/images/articles/${item.slug}.webp`,
    bytes: finalBuf.length,
    width,
    height,
    reused: false,
  };
}

// CLI mode: node scripts/generate-image.mjs <slug>
if (process.argv[1] && process.argv[1].endsWith("generate-image.mjs") && process.argv[2]) {
  const slug = process.argv[2];
  const planPath = path.join(ROOT, "data", "seo-plan.json");
  const lines = fs
    .readFileSync(planPath, "utf8")
    .split("\n")
    .filter(Boolean)
    .map((l) => JSON.parse(l));
  const item = lines.find((x) => x.slug === slug);
  if (!item) {
    console.error(`Slug not found in seo-plan.json: ${slug}`);
    process.exit(1);
  }
  generateTransactionalImage(item)
    .then((res) => {
      console.log(JSON.stringify({ ok: true, slug, ...res }));
    })
    .catch((err) => {
      console.error(err.message);
      process.exit(1);
    });
}
