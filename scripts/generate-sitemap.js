const fs = require('fs');
const path = require('path');

const BASE_URL = 'https://rohithegde.in';
const tripsFile = fs.readFileSync(path.join(process.cwd(), 'data', 'trips.js'), 'utf8');
const slugMatches = [...tripsFile.matchAll(/slug:\s*['"]([^'"]+)['"]/g)].map((m) => m[1]);

const staticRoutes = [
  '/',
  '/journeys/',
  '/travel-map/',
  '/expenses/',
  '/about/',
  ...slugMatches.map((s) => `/journeys/${s}/`),
];
const today = new Date().toISOString().split('T')[0];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${staticRoutes
  .map(
    (route) => `  <url>
    <loc>${BASE_URL}${route}</loc>
    <lastmod>${today}</lastmod>
  </url>`
  )
  .join('\n')}
</urlset>
`;

fs.writeFileSync(path.join(process.cwd(), 'public', 'sitemap.xml'), xml, 'utf8');
console.log(`Generated sitemap.xml with ${staticRoutes.length} routes.`);
