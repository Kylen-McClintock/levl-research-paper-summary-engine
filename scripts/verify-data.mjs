import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const srcDir = path.join(rootDir, 'src');
const dataDir = path.join(srcDir, 'data');

const VALID_TIERS = new Set([
  'Tier 1: Human RCT / Biobank',
  'Tier 2: Mammalian Lifespan',
  'Tier 3: Preclinical / Mechanistic',
]);

const VALID_CATEGORIES = new Set([
  'Biomarkers & Multi-Omics',
  'Cellular Clearance & Senolytics',
  'Nutrient Sensing & Autophagy',
  'Metabolic & Mitochondrial',
  'Systemic & Epigenetic Rejuvenation',
]);

const VALID_ACCENTS = new Set([
  'blue',
  'fuchsia',
  'emerald',
  'rose',
  'amber',
  'red',
  'indigo',
  'orange',
  'cyan',
  'yellow',
  'slate',
  'teal',
]);

const VALID_HALLMARKS = new Set([
  'Nutrient Sensing',
  'Inflammaging',
  'Cellular Senescence',
  'Mitochondrial & Redox',
  'Epigenetic & Clocks',
  'Stem Cell & Neurogenesis',
  'Proteostasis & Autophagy',
  'Systemic & Vascular',
]);

const errors = [];

const hubData = JSON.parse(fs.readFileSync(path.join(dataDir, 'hubData.json'), 'utf8'));
const routerSrc = fs.readFileSync(path.join(srcDir, 'Router.tsx'), 'utf8');

// 1. Collect all detail JSONs indexed by lowercase DOI
const detailByDoi = new Map();
for (const file of fs.readdirSync(dataDir)) {
  if (!file.endsWith('.json') || file === 'hubData.json' || file === 'infographicData.json') continue;
  const parsed = JSON.parse(fs.readFileSync(path.join(dataDir, file), 'utf8'));
  const doi = parsed?.titleBlock?.doi?.toLowerCase();
  if (!doi) {
    errors.push(`[${file}] Missing titleBlock.doi`);
    continue;
  }
  detailByDoi.set(doi, { file, data: parsed });
}

// 2. Validate every hubData entry
const seenIds = new Set();
const seenPaths = new Set();
const hubIds = new Set(hubData.map((p) => p.id));

for (const paper of hubData) {
  if (seenIds.has(paper.id)) errors.push(`[hubData] Duplicate id: ${paper.id}`);
  seenIds.add(paper.id);

  if (seenPaths.has(paper.path)) errors.push(`[hubData] Duplicate path: ${paper.path}`);
  seenPaths.add(paper.path);

  if (!VALID_TIERS.has(paper.evidenceTier)) {
    errors.push(`[${paper.id}] Invalid evidenceTier: ${paper.evidenceTier}`);
  }
  if (!VALID_CATEGORIES.has(paper.category)) {
    errors.push(`[${paper.id}] Invalid category: ${paper.category}`);
  }
  if (!VALID_ACCENTS.has(paper.accentColor)) {
    errors.push(`[${paper.id}] Invalid accentColor: ${paper.accentColor}`);
  }
  if (!/^10\.\d{4,9}\/.+/.test(paper.doi || '')) {
    errors.push(`[${paper.id}] Invalid DOI format: ${paper.doi}`);
  }
  if (!/^\d{7,9}$/.test(String(paper.pmid || ''))) {
    errors.push(`[${paper.id}] Invalid PMID format: ${paper.pmid}`);
  }
  if (!routerSrc.includes(`path="${paper.path}"`)) {
    errors.push(`[${paper.id}] Route path="${paper.path}" missing in src/Router.tsx`);
  }

  for (const relId of paper.relatedIds || []) {
    if (!hubIds.has(relId)) {
      errors.push(`[${paper.id}] Broken relatedId reference: ${relId}`);
    }
  }

  if (!Array.isArray(paper.hallmarks) || paper.hallmarks.length === 0) {
    errors.push(`[${paper.id}] Missing hallmarks array in hubData.json`);
  } else {
    for (const h of paper.hallmarks) {
      if (!VALID_HALLMARKS.has(h)) {
        errors.push(`[${paper.id}] Invalid hallmark "${h}" in hubData.json`);
      }
    }
  }

  const matched = detailByDoi.get((paper.doi || '').toLowerCase());
  if (!matched) {
    errors.push(`[${paper.id}] No matching src/data/*Data.json found for DOI ${paper.doi}`);
  } else {
    const { file, data } = matched;
    if (String(data?.titleBlock?.pmid || '') !== String(paper.pmid)) {
      errors.push(
        `[${paper.id}] PMID mismatch between hubData (${paper.pmid}) and ${file} (${data?.titleBlock?.pmid})`
      );
    }
    if (!Array.isArray(data.limitations) || data.limitations.length < 2) {
      errors.push(`[${file}] Missing or incomplete limitations array (need >= 2 items)`);
    }
  }
}

// 3. Scan src/ for dynamic Tailwind color interpolations
const DYNAMIC_TW_REGEX = /(?:border|text|bg|from|to|via|ring)-\$\{/;
function scanDir(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      scanDir(full);
    } else if (entry.name.endsWith('.tsx') || entry.name.endsWith('.ts')) {
      const content = fs.readFileSync(full, 'utf8');
      if (DYNAMIC_TW_REGEX.test(content)) {
        errors.push(`[${path.relative(rootDir, full)}] Forbidden dynamic Tailwind color class interpolation detected`);
      }
    }
  }
}
scanDir(srcDir);

if (errors.length > 0) {
  console.error(`\n[verify-data] FAILED with ${errors.length} error(s):`);
  for (const err of errors) console.error(`  - ${err}`);
  process.exit(1);
}

console.log(
  `[verify-data] OK — Verified ${hubData.length} studies, routes, DOI/PMID sync, relatedIds, hallmarks, limitations, and static Tailwind classes.`
);
