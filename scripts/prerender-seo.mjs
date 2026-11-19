import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const dataDir = path.join(rootDir, 'src', 'data');

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const hubData = JSON.parse(
  fs.readFileSync(path.join(dataDir, 'hubData.json'), 'utf8')
);

// Index detailed study JSON files by lowercase DOI
const detailByDoi = new Map();
for (const file of fs.readdirSync(dataDir)) {
  if (!file.endsWith('.json') || file === 'hubData.json') continue;
  const parsed = JSON.parse(fs.readFileSync(path.join(dataDir, file), 'utf8'));
  const doi = parsed?.titleBlock?.doi?.toLowerCase();
  if (doi) detailByDoi.set(doi, parsed);
}

const baseHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

// 1. Enhance dist/index.html with CollectionPage + ItemList JSON-LD and semantic study directory
const hubSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  '@id': 'https://www.levlhealth.com/research/#collection',
  name: 'LEVL Research Hub | Peer-Reviewed Longevity Study Breakdowns',
  description:
    'Structured, citation-verified breakdowns of landmark peer-reviewed longevity clinical trials, Pace of Aging clocks, senolytics, and cellular rejuvenation studies by LEVL Health.',
  url: 'https://www.levlhealth.com/research/',
  isPartOf: { '@id': 'https://www.levlhealth.com/#website' },
  publisher: {
    '@type': 'MedicalOrganization',
    '@id': 'https://www.levlhealth.com/#organization',
    name: 'Longevity Escape Velocity Labs (LEVL)',
    url: 'https://www.levlhealth.com/',
    founder: { '@id': 'https://kylen.vc/#kylen' },
    parentOrganization: { '@id': 'https://kylen.vc/#hyperabundance' },
  },
  mainEntity: {
    '@type': 'ItemList',
    numberOfItems: hubData.length,
    itemListElement: hubData.map((item, idx) => {
      const slug = item.path.replace(/^\/+|\/+$/g, '');
      return {
        '@type': 'ListItem',
        position: idx + 1,
        url: `https://www.levlhealth.com/research/${slug}/`,
        name: item.title,
      };
    }),
  },
};

const hubDirectoryHtml = `
<main class="max-w-5xl mx-auto px-6 py-12">
  <header>
    <h1>LEVL Research Hub: Peer-Reviewed Longevity Literature Breakdowns</h1>
    <p>Citation-verified analyses of ${hubData.length} landmark aging biology studies, clinical trials, and biomarker clocks curated by Longevity Escape Velocity Labs.</p>
  </header>
  <section aria-label="Study Directory">
    <ul>
      ${hubData
        .map((item) => {
          const slug = item.path.replace(/^\/+|\/+$/g, '');
          return `<li>
            <article>
              <h2><a href="/research/${slug}/">${escapeHtml(item.title)}</a></h2>
              <p><strong>${escapeHtml(item.journal)} (${escapeHtml(item.year)})</strong> | DOI: ${escapeHtml(item.doi)}${item.pmid ? ` | PMID: ${escapeHtml(item.pmid)}` : ''}</p>
              <p>${escapeHtml(item.summary)}</p>
            </article>
          </li>`;
        })
        .join('\n')}
    </ul>
  </section>
</main>`;

const enhancedHubHtml = baseHtml
  .replace(
    '</head>',
    `    <script type="application/ld+json">${JSON.stringify(hubSchema)}</script>\n  </head>`
  )
  .replace('<div id="root"></div>', `<div id="root">${hubDirectoryHtml}</div>`);

fs.writeFileSync(path.join(distDir, 'index.html'), enhancedHubHtml, 'utf8');

// 2. Prerender static dist/<slug>/index.html for all 21 individual study routes
let generatedCount = 0;
for (const item of hubData) {
  const slug = item.path.replace(/^\/+|\/+$/g, '');
  const detail = detailByDoi.get((item.doi || '').toLowerCase()) || {};
  const tb = detail.titleBlock || {};

  const headline = tb.headline || item.title;
  const summary = tb.summary || item.summary;
  const journal = tb.journal || item.journal;
  const year = String(tb.year || item.year || '');
  const doi = tb.doi || item.doi || '';
  const pmid = tb.pmid || item.pmid || '';
  const pmcid = tb.pmcid || '';
  const authors = tb.authors || item.authors || '';

  const canonicalUrl = `https://www.levlhealth.com/research/${slug}/`;
  const pageTitle = `${item.title} (${journal}, ${year}) | LEVL Research`;
  const metaDesc = summary.length > 260 ? `${summary.slice(0, 257)}...` : summary;

  const identifiers = [];
  if (doi) {
    identifiers.push({
      '@type': 'PropertyValue',
      propertyID: 'DOI',
      value: doi,
      url: `https://doi.org/${doi}`,
    });
  }
  if (pmid) {
    identifiers.push({
      '@type': 'PropertyValue',
      propertyID: 'PMID',
      value: String(pmid),
      url: `https://pubmed.ncbi.nlm.nih.gov/${pmid}/`,
    });
  }
  if (pmcid) {
    identifiers.push({
      '@type': 'PropertyValue',
      propertyID: 'PMCID',
      value: pmcid,
    });
  }

  const articleSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MedicalWebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: pageTitle,
        description: summary,
        isPartOf: { '@id': 'https://www.levlhealth.com/research/#collection' },
        publisher: { '@id': 'https://www.levlhealth.com/#organization' },
        reviewedBy: {
          '@type': 'Organization',
          name: 'LEVL Research & Formulation Team',
          parentOrganization: { '@id': 'https://www.levlhealth.com/#organization' },
        },
        mainEntity: { '@id': `${canonicalUrl}#study` },
      },
      {
        '@type': 'ScholarlyArticle',
        '@id': `${canonicalUrl}#study`,
        headline,
        name: item.title,
        description: summary,
        datePublished: year,
        isPartOf: {
          '@type': 'Periodical',
          name: journal,
        },
        identifier: identifiers,
        sameAs: doi ? `https://doi.org/${doi}` : item.url,
        author: {
          '@type': 'Organization',
          name: authors,
        },
        publisher: {
          '@id': 'https://www.levlhealth.com/#organization',
        },
      },
    ],
  };

  const overviewBlocks = Array.isArray(detail.studyOverview)
    ? detail.studyOverview
        .map(
          (sec) =>
            `<section><h2>${escapeHtml(sec.title)}</h2><p>${escapeHtml(sec.content)}</p></section>`
        )
        .join('\n')
    : '';

  const speciesBlocks = Array.isArray(detail.speciesModels)
    ? `<section><h2>Model Systems &amp; Quantitative Outcomes</h2>${detail.speciesModels
        .map(
          (sm) =>
            `<div><h3>${escapeHtml(sm.species)} (${escapeHtml(sm.dose || '')})</h3><p><strong>${escapeHtml(sm.primaryMetric || '')}:</strong> ${escapeHtml(sm.metricLabel || '')}</p>${
              Array.isArray(sm.findings)
                ? `<ul>${sm.findings.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}</ul>`
                : ''
            }</div>`
        )
        .join('\n')}</section>`
    : '';

  const findingsList = Array.isArray(detail.keyFindings)
    ? `<section><h2>Key Findings</h2><ul>${detail.keyFindings
        .map((kf) =>
          typeof kf === 'string'
            ? `<li>${escapeHtml(kf)}</li>`
            : `<li><strong>${escapeHtml(kf.title || kf.label || '')}:</strong> ${escapeHtml(kf.desc || kf.detail || kf.description || kf.content || '')}</li>`
        )
        .join('')}</ul></section>`
    : '';

  const limitationsList = Array.isArray(detail.limitations)
    ? `<section><h2>Critical Appraisal &amp; Study Limitations</h2><ul>${detail.limitations
        .map(
          (lim) =>
            `<li><strong>${escapeHtml(lim.title || '')}:</strong> ${escapeHtml(lim.detail || lim.content || '')}</li>`
        )
        .join('')}</ul></section>`
    : '';

  const conclusionsList = Array.isArray(detail.conclusions)
    ? `<section><h2>Key Takeaways &amp; Conclusions</h2><ul>${detail.conclusions
        .map((c) =>
          typeof c === 'string'
            ? `<li>${escapeHtml(c)}</li>`
            : `<li><strong>${escapeHtml(c.title || '')}:</strong> ${escapeHtml(c.content || c.desc || '')}</li>`
        )
        .join('')}</ul></section>`
    : '';

  const hallmarkList = Array.isArray(detail.hallmarksImpacted)
    ? `<section><h2>Hallmarks of Aging Impacted</h2><ul>${detail.hallmarksImpacted
        .map(
          (h) =>
            `<li><strong>${escapeHtml(h.hallmark || h.name || '')}:</strong> ${escapeHtml(h.mechanism || h.detail || '')}</li>`
        )
        .join('')}</ul></section>`
    : '';

  const articleHtml = `
<article class="max-w-4xl mx-auto px-6 py-12">
  <nav aria-label="Breadcrumb"><a href="/research/">LEVL Research Hub</a> / <span>${escapeHtml(item.category || 'Longevity Research')}</span></nav>
  <header>
    <h1>${escapeHtml(headline)}</h1>
    <p>${escapeHtml(item.subtitle || '')}</p>
    <p><strong>Journal:</strong> ${escapeHtml(journal)} (${escapeHtml(year)}) | <strong>Evidence Tier:</strong> ${escapeHtml(item.evidenceTier || '')} | <strong>Sample / Model:</strong> ${escapeHtml(item.sampleSize || item.modelSystem || '')}</p>
    <p>
      ${doi ? `<a href="https://doi.org/${escapeHtml(doi)}">DOI: ${escapeHtml(doi)}</a>` : ''}
      ${pmid ? ` | <a href="https://pubmed.ncbi.nlm.nih.gov/${escapeHtml(pmid)}/">PMID: ${escapeHtml(pmid)}</a>` : ''}
      ${pmcid ? ` | PMCID: ${escapeHtml(pmcid)}` : ''}
    </p>
  </header>
  <section>
    <h2>Executive Summary</h2>
    <p>${escapeHtml(summary)}</p>
  </section>
  ${overviewBlocks}
  ${speciesBlocks}
  ${findingsList}
  ${hallmarkList}
  ${limitationsList}
  ${conclusionsList}
  <footer>
    <p>Educational research summary curated by <a href="https://www.levlhealth.com/">Longevity Escape Velocity Labs (LEVL)</a>. Not medical advice.</p>
  </footer>
</article>`;

  let pageHtml = baseHtml
    .replace(
      /<title>.*?<\/title>/s,
      `<title>${escapeHtml(pageTitle)}</title>`
    )
    .replace(
      /<meta name="description" content=".*?" \/>/,
      `<meta name="description" content="${escapeHtml(metaDesc)}" />`
    )
    .replace(
      /<link rel="canonical" href=".*?" \/>/,
      `<link rel="canonical" href="${canonicalUrl}" />`
    )
    .replace(
      /<meta property="og:title" content=".*?" \/>/,
      `<meta property="og:title" content="${escapeHtml(pageTitle)}" />`
    )
    .replace(
      /<meta property="og:description" content=".*?" \/>/,
      `<meta property="og:description" content="${escapeHtml(metaDesc)}" />`
    )
    .replace(
      /<meta property="og:url" content=".*?" \/>/,
      `<meta property="og:url" content="${canonicalUrl}" />`
    )
    .replace(
      '<meta property="og:type" content="website" />',
      '<meta property="og:type" content="article" />'
    )
    .replace(
      '</head>',
      `    <script type="application/ld+json">${JSON.stringify(articleSchema)}</script>\n  </head>`
    )
    .replace('<div id="root"></div>', `<div id="root">${articleHtml}</div>`);

  const outDir = path.join(distDir, slug);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), pageHtml, 'utf8');
  generatedCount += 1;
}

// 3. Auto-generate public/llms.txt + dist/llms.txt and public/sitemap.xml + dist/sitemap.xml from hubData.json
const publicDir = path.join(rootDir, 'public');
fs.mkdirSync(publicDir, { recursive: true });

const llmsLines = [
  '# LEVL Research Hub (https://www.levlhealth.com/research/)',
  '',
  '> Peer-reviewed longevity clinical trial and aging biology study breakdowns curated by Longevity Escape Velocity Labs (`https://www.levlhealth.com/#organization`), founded by Kylen McClintock (`https://kylen.vc/#kylen`).',
  '',
  '## Indexed Study Breakdowns',
  ...hubData.map((item) => {
    const slug = item.path.replace(/^\/+|\/+$/g, '');
    const pmidPart = item.pmid ? ` | PMID: ${item.pmid}` : '';
    return `- [${item.title}](https://www.levlhealth.com/research/${slug}/): ${item.journal} (${item.year}) | ${item.evidenceTier} | DOI: ${item.doi}${pmidPart}`;
  }),
  '',
];
const llmsContent = llmsLines.join('\n');
fs.writeFileSync(path.join(publicDir, 'llms.txt'), llmsContent, 'utf8');
fs.writeFileSync(path.join(distDir, 'llms.txt'), llmsContent, 'utf8');

const todayIso = new Date().toISOString().slice(0, 10);
const sitemapUrls = [
  `  <url>\n    <loc>https://www.levlhealth.com/research/</loc>\n    <lastmod>${todayIso}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>1.0</priority>\n  </url>`,
  ...hubData.map((item) => {
    const slug = item.path.replace(/^\/+|\/+$/g, '');
    return `  <url>\n    <loc>https://www.levlhealth.com/research/${slug}/</loc>\n    <lastmod>${todayIso}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>`;
  }),
];
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls.join('\n')}\n</urlset>\n`;
fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf8');
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');

console.log(
  `[prerender-seo] Prerendered hub + ${generatedCount} static study HTML routes + synced llms.txt & sitemap.xml.`
);
