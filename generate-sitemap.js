import fs from 'fs';
import path from 'path';

const domain = 'https://thepinkrealty.com';
const distPath = path.resolve('./dist');

function generateSpaShell() {
  const distIndexPath = path.join(distPath, 'index.html');
  const templatePath = path.resolve('./index.html');
  if (!fs.existsSync(distIndexPath) || !fs.existsSync(templatePath)) return;

  const distHtml = fs.readFileSync(distIndexPath, 'utf8');
  const headMatch = distHtml.match(/<head>([\s\S]*?)<\/head>/i);
  const headHtml = headMatch ? headMatch[1] : '';

  const assetTags = headHtml.match(
    /<(?:script\b[^>]*src="\/assets\/[^"]+"[^>]*><\/script>|link\b[^>]*href="\/assets\/[^"]+"[^>]*>)/gi
  ) || [];

  let spaHtml = fs.readFileSync(templatePath, 'utf8');
  spaHtml = spaHtml.replace('<!--head-tags-->', assetTags.join('\n    '));
  spaHtml = spaHtml.replace(/<script\b[^>]*src="\/src\/main\.jsx"[^>]*><\/script>\s*/i, '');

  fs.writeFileSync(path.join(distPath, 'spa.html'), spaHtml);
}

function copyManifestFallback() {
  const manifestFiles = fs.readdirSync(distPath).filter(
    f => f.startsWith('static-loader-data-manifest-') && f.endsWith('.json') && f !== 'static-loader-data-manifest-undefined.json'
  );
  if (manifestFiles.length > 0) {
    fs.copyFileSync(
      path.join(distPath, manifestFiles[0]),
      path.join(distPath, 'static-loader-data-manifest-undefined.json')
    );
  }
}

async function generate() {
  if (fs.existsSync(distPath)) {
    generateSpaShell();
    copyManifestFallback();
  }

  let propertySlugs = [];
  const useMock = process.env.VITE_USE_MOCK === 'true';

  if (!useMock) {
    try {
      const res = await fetch('http://localhost:5000/api/properties?limit=1000');
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.data) {
          propertySlugs = data.data.properties.map(p => `/property/${p.slug}`);
        }
      } else {
        console.warn('API returned non-ok status for sitemap generation');
      }
    } catch (e) {
      console.warn('Could not fetch real properties for sitemap. Generating without properties.');
    }
  }

  const routes = [
    '',
    '/about-us',
    '/services',
    '/property-list',
    '/contact-us',
    '/privacy-policy',
    '/terms',
    '/refer-and-earn',
    ...propertySlugs
  ];

  if (process.env.SITE_ENV === 'staging' || process.env.VITE_SITE_ENV === 'staging') {
    const stagingRobots = `User-agent: *\nDisallow: /`;
    if (fs.existsSync(distPath)) {
      fs.writeFileSync(path.join(distPath, 'robots.txt'), stagingRobots);
      console.log('Staging mode: wrote blocking robots.txt and omitted sitemap.');
    }
    return;
  }

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map(route => `  <url>
    <loc>${domain}${route}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
  </url>`).join('\n')}
</urlset>`;

  const robotsTxt = `User-agent: *
Disallow: /admin
Allow: /

Sitemap: ${domain}/sitemap.xml`;

  if (fs.existsSync(distPath)) {
    fs.writeFileSync(path.join(distPath, 'sitemap.xml'), sitemap);
    fs.writeFileSync(path.join(distPath, 'robots.txt'), robotsTxt);
    console.log('Sitemap and robots.txt generated successfully.');
  } else {
    console.error('dist directory not found.');
  }
}

generate();
