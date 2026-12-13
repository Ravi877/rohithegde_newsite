import fs from 'fs';
import path from 'path';

// Optional local utility dependency: run `npm install --no-save sharp` before executing this script.
let sharp;
try {
  ({ default: sharp } = await import('sharp'));
} catch {
  console.error('Missing `sharp`. Run `npm install --no-save sharp` locally before running optimize-images.mjs.');
  process.exit(1);
}

const root = process.cwd();
const imagesRoot = path.join(root, 'public', 'images');
const tripsDir = path.join(imagesRoot, 'trips');
const galleryDir = path.join(imagesRoot, 'gallery');
const ogDir = path.join(imagesRoot, 'og');

fs.mkdirSync(ogDir, { recursive: true });

const manifest = {};
const report = {
  originalsBytes: 0,
  optimizedBytes: 0,
  ogBytes: 0,
  files: [],
};

async function convertPhoto(inputPath, outFullPath, outSmallPath, fullMaxW, smallMaxW, fullQ = 82, smallQ = 80) {
  const origStat = fs.statSync(inputPath);
  report.originalsBytes += origStat.size;

  const fullInfo = await sharp(inputPath)
    .rotate()
    .resize({ width: fullMaxW, height: fullMaxW, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: fullQ, effort: 6 })
    .toFile(outFullPath);

  const smallInfo = await sharp(inputPath)
    .rotate()
    .resize({ width: smallMaxW, height: smallMaxW, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: smallQ, effort: 6 })
    .toFile(outSmallPath);

  const relFull = '/' + path.relative(path.join(root, 'public'), outFullPath).replace(/\\/g, '/');
  const relSmall = '/' + path.relative(path.join(root, 'public'), outSmallPath).replace(/\\/g, '/');

  manifest[relFull] = {
    width: fullInfo.width,
    height: fullInfo.height,
    smallSrc: relSmall,
    smallWidth: smallInfo.width,
    fullWidth: fullInfo.width,
  };

  report.optimizedBytes += fullInfo.size + smallInfo.size;
  report.files.push({
    source: path.basename(inputPath),
    origKB: +(origStat.size / 1024).toFixed(1),
    fullKB: +(fullInfo.size / 1024).toFixed(1),
    smallKB: +(smallInfo.size / 1024).toFixed(1),
    dims: `${fullInfo.width}x${fullInfo.height}`,
    smallDims: `${smallInfo.width}x${smallInfo.height}`,
  });
}

async function createHomeOgImage() {
  const bgPath = path.join(tripsDir, 'kedarkantha-summit.jpg');
  const outPath = path.join(ogDir, 'home.jpg');

  const svgOverlay = Buffer.from(`
    <svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="shade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#071936" stop-opacity="0.78" />
          <stop offset="55%" stop-color="#0B2347" stop-opacity="0.62" />
          <stop offset="100%" stop-color="#071936" stop-opacity="0.92" />
        </linearGradient>
      </defs>
      <rect width="1200" height="630" fill="url(#shade)" />
      <rect x="72" y="72" width="1056" height="486" rx="22" fill="none" stroke="#58BDCA" stroke-opacity="0.35" stroke-width="2" />
      <rect x="96" y="138" width="10" height="10" rx="5" fill="#F27D42" />
      <text x="122" y="150" font-family="Arial, Helvetica, sans-serif" font-size="20" font-weight="700" letter-spacing="4" fill="#96FFFF">HIMALAYAN TRAVEL JOURNAL</text>
      <text x="96" y="255" font-family="Georgia, serif" font-size="76" font-weight="700" fill="#FFFFFF">Hello, I'm Rohit.</text>
      <text x="96" y="328" font-family="Arial, Helvetica, sans-serif" font-size="30" fill="#C8EFF9">Collecting mountains, memories and stories,</text>
      <text x="96" y="370" font-family="Arial, Helvetica, sans-serif" font-size="30" fill="#C8EFF9">one journey at a time.</text>
      <rect x="96" y="428" width="460" height="58" rx="29" fill="#F27D42" fill-opacity="0.95" />
      <text x="326" y="465" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="22" font-weight="700" fill="#FFFFFF">Kedarkantha • Himachal • Sikkim</text>
      <text x="1088" y="518" text-anchor="end" font-family="Arial, Helvetica, sans-serif" font-size="20" font-weight="600" fill="#96FFFF">rohithegde.in</text>
    </svg>
  `);

  const info = await sharp(bgPath)
    .rotate()
    .resize(1200, 630, { fit: 'cover', position: 'centre' })
    .composite([{ input: svgOverlay, blend: 'over' }])
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(outPath);

  report.ogBytes += info.size;
}

async function createTripOgImage(coverFilename, outSlug) {
  const srcPath = path.join(tripsDir, coverFilename);
  const outPath = path.join(ogDir, `${outSlug}.jpg`);
  const info = await sharp(srcPath)
    .rotate()
    .resize(1200, 630, { fit: 'cover', position: 'attention' })
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(outPath);

  report.ogBytes += info.size;
}

async function main() {
  // 1. Convert trip cover & story images
  const tripFiles = fs.readdirSync(tripsDir).filter((f) => /\.(jpe?g|png)$/i.test(f));
  for (const file of tripFiles) {
    const base = path.basename(file, path.extname(file));
    await convertPhoto(
      path.join(tripsDir, file),
      path.join(tripsDir, `${base}.webp`),
      path.join(tripsDir, `${base}-sm.webp`),
      1600,
      800,
      82,
      80
    );
  }

  // 2. Convert gallery images
  const galleryFiles = fs.readdirSync(galleryDir).filter((f) => /\.(jpe?g|png)$/i.test(f));
  for (const file of galleryFiles) {
    const base = path.basename(file, path.extname(file));
    await convertPhoto(
      path.join(galleryDir, file),
      path.join(galleryDir, `${base}.webp`),
      path.join(galleryDir, `${base}-thumb.webp`),
      1400,
      640,
      82,
      80
    );
  }

  // 3. Convert profile portrait
  const profileSrc = path.join(imagesRoot, 'profile.jpg');
  if (fs.existsSync(profileSrc)) {
    await convertPhoto(
      profileSrc,
      path.join(imagesRoot, 'profile.webp'),
      path.join(imagesRoot, 'profile-sm.webp'),
      800,
      400,
      84,
      82
    );
  }

  // 4. Generate 1200x630 JPG Open Graph previews (for WhatsApp / Facebook / Twitter compatibility)
  await createHomeOgImage();
  await createTripOgImage('kedarkantha-cover.jpg', 'kedarkantha-december-2025');
  await createTripOgImage('himachal-cover.jpg', 'himachal-pradesh-2026');
  await createTripOgImage('sikkim-darjeeling-cover.jpg', 'sikkim-darjeeling-2026');

  // 5. Write media metadata lookup module so components share dimensions & srcSet cleanly
  const mediaHelperContent = `// Auto-generated image variant manifest (dimensions & responsive srcSet paths)
export const IMAGE_VARIANTS = ${JSON.stringify(manifest, null, 2)};

/**
 * Returns srcSet, width, height, and fallback src for an image path.
 * Gracefully falls back when future images are added without variant generation.
 */
export function getResponsiveImageProps(src) {
  const entry = IMAGE_VARIANTS[src];
  if (!entry) {
    return { src };
  }
  return {
    src,
    srcSet: \`\${entry.smallSrc} \${entry.smallWidth}w, \${src} \${entry.fullWidth}w\`,
    width: entry.width,
    height: entry.height,
  };
}

export function getThumbnailSrc(src) {
  const entry = IMAGE_VARIANTS[src];
  return entry ? entry.smallSrc : src;
}
`;
  fs.writeFileSync(path.join(root, 'lib', 'media.js'), mediaHelperContent, 'utf8');

  console.log(`Processed ${report.files.length} source images.`);
  console.log(`Original image size: ${(report.originalsBytes / (1024 * 1024)).toFixed(2)} MB (${report.originalsBytes} bytes)`);
  console.log(`Optimized WebP size (all variants): ${(report.optimizedBytes / (1024 * 1024)).toFixed(2)} MB (${report.optimizedBytes} bytes)`);
  console.log(`OG JPG previews size: ${(report.ogBytes / 1024).toFixed(1)} KB (${report.ogBytes} bytes)`);
  console.log(`Total optimized + OG size: ${((report.optimizedBytes + report.ogBytes) / (1024 * 1024)).toFixed(2)} MB`);
  console.table(report.files);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
