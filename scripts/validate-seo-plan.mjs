#!/usr/bin/env node
/**
 * Validates data/seo-plan.json for:
 * - Exact counts: 5,000 transactional + 100 informational = 5,100 total
 * - 0 duplicate ids, 0 duplicate slugs, 0 duplicate normalized primaryKeywords
 * - Strict image rules (requiresImage === false for informational, true for transactional)
 * - Valid targetTransactionalSlug links
 */
import fs from "node:fs";
import path from "node:path";

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");
if (!fs.existsSync(PLAN_PATH)) {
  console.error("Missing data/seo-plan.json");
  process.exit(1);
}

const rawLines = fs
  .readFileSync(PLAN_PATH, "utf8")
  .split("\n")
  .map((l) => l.trim())
  .filter(Boolean);

const items = rawLines.map((l, idx) => {
  try {
    return JSON.parse(l);
  } catch (err) {
    throw new Error(`Invalid JSON on line ${idx + 1}: ${err.message}`);
  }
});

let transactionalCount = 0;
let informationalCount = 0;
const ids = new Set();
const slugs = new Set();
const keywords = new Set();
const transactionalSlugs = new Set();

for (const item of items) {
  if (item.type === "transactional") {
    transactionalCount++;
    transactionalSlugs.add(item.slug);
  } else if (item.type === "informational") {
    informationalCount++;
  } else {
    throw new Error(`Unknown type "${item.type}" for ${item.slug}`);
  }

  if (ids.has(item.id)) throw new Error(`Duplicate id: ${item.id}`);
  ids.add(item.id);

  if (slugs.has(item.slug)) throw new Error(`Duplicate slug: ${item.slug}`);
  slugs.add(item.slug);

  const normKw = String(item.primaryKeyword || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
  if (!normKw) throw new Error(`Empty primaryKeyword for ${item.slug}`);
  if (keywords.has(normKw)) {
    throw new Error(`Duplicate primaryKeyword "${normKw}" on ${item.slug}`);
  }
  keywords.add(normKw);

  if (item.type === "informational") {
    if (item.requiresImage !== false || item.uniqueVisualBrief !== null) {
      throw new Error(`Informational item ${item.slug} must have requiresImage:false and uniqueVisualBrief:null`);
    }
    if (item.minWords !== 850) {
      throw new Error(`Informational item ${item.slug} must have minWords:850`);
    }
  } else {
    if (item.requiresImage !== true || !item.uniqueVisualBrief) {
      throw new Error(`Transactional item ${item.slug} must have requiresImage:true and uniqueVisualBrief`);
    }
    if (item.minWords !== 1100) {
      throw new Error(`Transactional item ${item.slug} must have minWords:1100`);
    }
  }
}

for (const item of items) {
  if (!transactionalSlugs.has(item.targetTransactionalSlug)) {
    throw new Error(
      `Invalid targetTransactionalSlug "${item.targetTransactionalSlug}" on ${item.slug}`
    );
  }
}

if (transactionalCount !== 5000 || informationalCount !== 100 || items.length !== 5100) {
  throw new Error(
    `Count mismatch: got ${transactionalCount} transactional, ${informationalCount} informational, ${items.length} total. Expected 5000 / 100 / 5100.`
  );
}

console.log(
  JSON.stringify(
    {
      valid: true,
      transactionalCount,
      informationalCount,
      total: items.length,
      uniqueSlugs: slugs.size,
      uniqueKeywords: keywords.size,
    },
    null,
    2
  )
);
