import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { siteConfig } from '../src/data/siteConfig.js';

function makeProperties(count, showOnWebsite = true) {
  return Array.from({ length: count }, (_, i) => ({
    _id: `prop-${i + 1}`,
    slug: `test-property-${i + 1}`,
    title: `Test Property ${i + 1}`,
    listingType: 'sale',
    propertyType: 'apartment',
    price: 12500000,
    location: 'Navi Mumbai',
    bedrooms: 2,
    bathrooms: 2,
    areaSqft: 1100,
    showOnWebsite,
    featured: i < 3,
    isPremium: i === 0,
    images: [],
  }));
}

test.describe('TrustStrip & RERA gating', () => {
  for (const theme of ['light', 'dark']) {
    test(`renders valid cells in ${theme} theme, respects reraVerified, passes 320/768/1280 layout & axe AA`, async ({ page }) => {
      test.setTimeout(90000);
      const errors = [];
      page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
      page.on('console', (msg) => {
        if (msg.type() === 'error' && !msg.text().includes('401') && !msg.text().includes('404')) {
          errors.push(`console.error: ${msg.text()}`);
        }
        if (msg.text().toLowerCase().includes('hydration')) {
          errors.push(`hydration warning: ${msg.text()}`);
        }
      });

      await page.route(/^https?:\/\/(?!localhost|127\.0\.0\.1)/, (route) => route.fulfill({ status: 200, body: '' }));
      await page.route('**/api/public/properties*', async (route) => {
        const url = route.request().url();
        if (url.includes('isPremium=true')) {
          await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([makeProperties(1)[0]]) });
          return;
        }
        await route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify(makeProperties(8, true)),
        });
      });

      await page.addInitScript((t) => {
        localStorage.setItem('theme', t);
        sessionStorage.setItem('tpr_intro_seen', '1');
      }, theme);

      await page.setViewportSize({ width: 320, height: 800 });
      await page.goto('/', { waitUntil: 'domcontentloaded' });
      await page.evaluate((t) => {
        if (t === 'dark') document.documentElement.classList.add('dark');
        else document.documentElement.classList.remove('dark');
      }, theme);

      const section = page.locator('section[aria-label="Key trust indicators"]').first();
      await section.scrollIntoViewIfNeeded();
      await expect(section).toBeVisible();
      await expect(section).toContainText('25+');
      await expect(section).toContainText('Years of experience');
      await expect(section).toContainText('properties listed now');
      await expect(section).toContainText('8', { timeout: 5000 });
      await expect(section).toContainText('0%');
      await expect(section).toContainText('Brokerage');
      await expect(section).not.toContainText('*');

      if (siteConfig.reraVerified) {
        await expect(section).toContainText('MahaRERA');
        await expect(section).toContainText(`Registered agent · ${siteConfig.rera}`);
        await expect(section.locator('a')).toHaveCount(0);
        await expect(page.locator('footer')).toContainText(`MahaRERA registered agent: ${siteConfig.rera}`);
        await expect(page.locator('footer')).not.toContainText('Verify on MahaRERA');
      } else {
        await expect(page.locator('body')).not.toContainText(siteConfig.rera);
        await expect(section).not.toContainText('MahaRERA');
      }

      // Check 320px, 768px, 1280px viewports for horizontal overflow, layout geometry & WCAG AA contrast
      for (const width of [320, 768, 1280]) {
        await page.setViewportSize({ width, height: 800 });
        await page.waitForTimeout(150);
        const stripOverflow = await section.evaluate((sec) => {
          const iw = window.innerWidth;
          const secRect = sec.getBoundingClientRect();
          const offenders = [];
          if (sec.scrollWidth > sec.clientWidth + 1 || secRect.right > iw + 1 || secRect.left < -1) {
            offenders.push(`section rect=[${Math.round(secRect.left)},${Math.round(secRect.right)}] sw=${sec.scrollWidth} cw=${sec.clientWidth}`);
          }
          for (const el of sec.querySelectorAll('*')) {
            const r = el.getBoundingClientRect();
            const cs = getComputedStyle(el);
            if ((r.right > iw + 1 || r.left < -1) && cs.display !== 'none' && cs.visibility !== 'hidden') {
              offenders.push(`${el.tagName}.${String(el.className).slice(0, 50)} right=${Math.round(r.right)}`);
              if (offenders.length >= 3) break;
            }
          }
          return { overflow: offenders.length > 0, offenders };
        });
        expect(stripOverflow.overflow, `TrustStrip overflow at ${width}px in ${theme}: ${JSON.stringify(stripOverflow)}`).toBe(false);

        const geometry = await section.evaluate((sec) => {
          const card = sec.firstElementChild?.firstElementChild;
          const cardRect = card.getBoundingClientRect();
          const grid = card.querySelector('.grid');
          const cellInners = Array.from(grid.children).map((c) => c.firstElementChild);
          const cellRects = cellInners.map((el) => el.getBoundingClientRect());
          const values = cellInners.map((el) => {
            const valEl = el.querySelector('.font-heading');
            const rect = valEl.getBoundingClientRect();
            const lh = parseFloat(getComputedStyle(valEl).lineHeight);
            return { height: rect.height, lineHeight: lh };
          });
          return {
            cardWidth: cardRect.width,
            cellRects,
            values,
          };
        });

        expect(geometry.cardWidth).toBeLessThanOrEqual(1100);
        for (const v of geometry.values) {
          expect(v.height).toBeLessThanOrEqual(v.lineHeight * 1.4);
        }

        if (width < 640) {
          expect(geometry.cellRects[1].top).toBeGreaterThan(geometry.cellRects[0].top + 10);
        } else {
          const heights = geometry.cellRects.map((r) => Math.round(r.height));
          expect(Math.max(...heights) - Math.min(...heights)).toBeLessThanOrEqual(2);
          expect(Math.abs(geometry.cellRects[0].top - geometry.cellRects[1].top)).toBeLessThanOrEqual(2);
        }

        const axe = await new AxeBuilder({ page }).include('section[aria-label="Key trust indicators"]').analyze();
        expect(axe.violations, `Axe violations at ${width}px in ${theme}`).toEqual([]);
      }

      expect(errors).toEqual([]);
    });
  }

  test('hides live count cell when count < minListingsToShow or API fails/empty, without caching errors or empty results', async ({ page }) => {
    let mode = 'error';
    await page.route(/^https?:\/\/(?!localhost|127\.0\.0\.1)/, (route) => route.fulfill({ status: 200, body: '' }));
    await page.route('**/api/public/properties*', async (route) => {
      const url = route.request().url();
      if (url.includes('isPremium=true')) {
        await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([]) });
        return;
      }
      if (mode === 'error') {
        await route.fulfill({ status: 500, contentType: 'application/json', body: JSON.stringify({ message: 'Server error' }) });
      } else if (mode === 'empty') {
        await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([]) });
      } else if (mode === 'belowMin') {
        await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(makeProperties(4, true)) });
      } else {
        await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(makeProperties(9, true)) });
      }
    });

    await page.addInitScript(() => sessionStorage.setItem('tpr_intro_seen', '1'));
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    const section = page.locator('section[aria-label="Key trust indicators"]').first();
    await section.scrollIntoViewIfNeeded();
    await expect(section).toBeVisible();
    await expect(section).toContainText('25+');
    await expect(section).toContainText('0%');
    await expect(section).not.toContainText('properties listed now');

    mode = 'empty';
    await page.reload({ waitUntil: 'domcontentloaded' });
    await section.scrollIntoViewIfNeeded();
    await expect(section).not.toContainText('properties listed now');

    mode = 'belowMin';
    await page.reload({ waitUntil: 'domcontentloaded' });
    await section.scrollIntoViewIfNeeded();
    await expect(section).not.toContainText('properties listed now');

    mode = 'valid';
    await page.reload({ waitUntil: 'domcontentloaded' });
    await section.scrollIntoViewIfNeeded();
    await expect(section).toContainText('properties listed now');
    await expect(section).toContainText('9', { timeout: 5000 });
  });

  test('About and Terms pages respect reraVerified and have no hardcoded legacy stats', async ({ page }) => {
    await page.route(/^https?:\/\/(?!localhost|127\.0\.0\.1)/, (route) => route.fulfill({ status: 200, body: '' }));
    await page.route('**/api/public/properties*', async (route) => {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(makeProperties(7, true)) });
    });

    await page.goto('/about-us', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('body')).not.toContainText('10 years');
    await expect(page.locator('body')).not.toContainText('500+');
    await expect(page.locator('body')).not.toContainText('1000+');
    const aboutStrip = page.locator('section[aria-label="Key trust indicators"]').first();
    await aboutStrip.scrollIntoViewIfNeeded();
    await expect(aboutStrip).toContainText('25+');

    await page.goto('/terms', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('body')).not.toContainText('{{rera}}');
    if (siteConfig.reraVerified) {
      await expect(page.locator('body')).toContainText(`MahaRERA registered agent (Reg. No.: ${siteConfig.rera}).`);
    } else {
      await expect(page.locator('body')).not.toContainText(siteConfig.rera);
    }
  });
});
