import fs from 'node:fs';
import path from 'node:path';
import { test, expect } from '@playwright/test';

const SCREENSHOT_DIR =
  'C:\\Users\\nirma\\.gemini\\antigravity\\scratch\\teamwork_tmp\\1a99020a-d713-4575-9c0b-4cea844eed85\\screenshots';

const ROUTES = [
  { name: 'home', path: '/', title: 'Finius Growth — Where Wealth Thinks Ahead' },
  { name: 'about', path: '/about/', title: 'About Us — Finius Growth' },
  { name: 'who-we-serve', path: '/who-we-serve/', title: 'Who We Serve — Finius Growth' },
  { name: 'what-we-do', path: '/what-we-do/', title: 'What We Do — Finius Growth' },
  { name: 'insights', path: '/insights/', title: 'Insights — Finius Growth' },
  { name: 'contact', path: '/contact/', title: 'Contact — Finius Growth' },
];

const VIEWPORTS = [
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'mobile', width: 390, height: 844 },
];

const SERVICE_CAPABILITIES = [
  { key: 'wealth-management', index: '01 / 07', icon: 'account_balance', title: 'Wealth Management' },
  { key: 'mutual-funds', index: '02 / 07', icon: 'monitoring', title: 'Mutual Fund Investments' },
  { key: 'financial-planning', index: '03 / 07', icon: 'architecture', title: 'Strategic Financial Planning' },
  { key: 'portfolio-structuring', index: '04 / 07', icon: 'pie_chart', title: 'Portfolio Structuring' },
  { key: 'wealth-creation', index: '05 / 07', icon: 'trending_up', title: 'Long-Term Wealth Creation' },
  { key: 'nri-oci', index: '06 / 07', icon: 'public', title: 'NRI & OCI Investment Solutions' },
  { key: 'family-wealth', index: '07 / 07', icon: 'diversity_3', title: 'Family Wealth Planning' },
];

const APPROACH_STEPS = [
  { step: '0', kicker: 'Step 01 Deliverable', cadence: 'Phase 01' },
  { step: '1', kicker: 'Step 02 Deliverable', cadence: 'Phase 02' },
  { step: '2', kicker: 'Step 03 Deliverable', cadence: 'Phase 03' },
  { step: '3', kicker: 'Step 04 Deliverable', cadence: 'Phase 04' },
];

function trackPageDiagnostics(page) {
  const httpErrors = [];
  const failedRequests = [];
  const consoleErrors = [];
  const pageErrors = [];

  page.on('response', (res) => {
    if (res.status() >= 400) {
      httpErrors.push(`${res.status()} ${res.url()}`);
    }
  });
  page.on('requestfailed', (req) => {
    const errText = req.failure()?.errorText || 'failed';
    if (errText === 'net::ERR_ABORTED' && req.url().endsWith('.mp4')) return;
    failedRequests.push(`${errText} ${req.url()}`);
  });
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });
  page.on('pageerror', (err) => {
    pageErrors.push(String(err));
  });

  return () => {
    expect(httpErrors, 'HTTP 4xx/5xx responses').toEqual([]);
    expect(failedRequests, 'Failed network requests').toEqual([]);
    expect(consoleErrors, 'Browser console.error messages').toEqual([]);
    expect(pageErrors, 'Uncaught page errors').toEqual([]);
  };
}

async function assertWhoWeServePyramid(page) {
  const tabFamilies = page.locator('#tab-families');
  const tabIndividuals = page.locator('#tab-individuals');
  const tabFounders = page.locator('#tab-founders');
  const sliderTrack = page.locator('#serve-slider-track');

  await expect(tabFamilies).toHaveAttribute('aria-selected', 'true');
  await expect(tabIndividuals).toHaveAttribute('aria-selected', 'false');
  await expect(tabFounders).toHaveAttribute('aria-selected', 'false');

  await tabIndividuals.click();
  await expect(tabIndividuals).toHaveAttribute('aria-selected', 'true');
  await expect(tabFamilies).toHaveAttribute('aria-selected', 'false');
  await expect(tabIndividuals).toHaveClass(/bg-gold/);
  expect(await sliderTrack.evaluate((el) => el.style.transform)).toContain('translateX(-100%)');

  await tabFounders.click();
  await expect(tabFounders).toHaveAttribute('aria-selected', 'true');
  await expect(tabIndividuals).toHaveAttribute('aria-selected', 'false');
  await expect(tabFounders).toHaveClass(/bg-gold/);
  expect(await sliderTrack.evaluate((el) => el.style.transform)).toContain('translateX(-200%)');

  await tabFamilies.click();
  await expect(tabFamilies).toHaveAttribute('aria-selected', 'true');
  expect(await sliderTrack.evaluate((el) => el.style.transform)).toMatch(/translateX\(-?0%\)/);
}

async function assertWhatWeDoTabs(page) {
  const detailIcon = page.locator('#service-detail-icon');
  const detailIndex = page.locator('#service-detail-index');
  const detailTitle = page.locator('#service-detail-title');
  const detailDesc = page.locator('#service-detail-desc');
  const detailPoints = page.locator('#service-detail-points li');

  for (const item of SERVICE_CAPABILITIES) {
    const tab = page.locator(`.service-tab[data-service-tab="${item.key}"]`);
    await tab.click();
    await expect(tab).toHaveAttribute('aria-selected', 'true');
    await expect(detailIndex).toHaveText(item.index);
    await expect(detailIcon).toHaveText(item.icon);
    await expect(detailTitle).toHaveText(item.title);
    await expect(detailDesc).not.toBeEmpty();
    await expect(detailPoints).toHaveCount(3);
  }
}

async function assertOurApproachPodium(page) {
  const kicker = page.locator('#approach-focus-kicker');
  const detail = page.locator('#approach-focus-detail');
  const cadence = page.locator('#approach-focus-cadence');
  const wheelBtn = page.locator('#process-wheel-btn');
  const wheelLabel = page.locator('#process-wheel-label');

  await expect(wheelLabel).toHaveText('00 / 04');

  for (const stepInfo of APPROACH_STEPS) {
    await wheelBtn.click();
    const btn = page.locator(`.approach-step[data-approach-step="${stepInfo.step}"]`);
    await expect(wheelLabel).toHaveText(`0${Number(stepInfo.step) + 1} / 04`);
    await expect(btn).toHaveAttribute('aria-pressed', 'true');
    await expect(btn).toHaveClass(/border-gold/);
    await expect(btn.locator('.step-detail')).toBeVisible();
    await expect(kicker).toContainText(stepInfo.kicker);
    await expect(cadence).toContainText(stepInfo.cadence);
    await expect(detail).not.toBeEmpty();
  }

  // 5th click resets all bars back to flat (00 / 04)
  await wheelBtn.click();
  await expect(wheelLabel).toHaveText('00 / 04');
  await expect(kicker).toContainText('Click the rotating logo to raise each step');
  await expect(cadence).toContainText('00 / 04 · Ready');

  // Direct bar click still raises up to that step
  for (const stepInfo of APPROACH_STEPS) {
    const btn = page.locator(`.approach-step[data-approach-step="${stepInfo.step}"]`);
    await btn.click();
    await expect(btn).toHaveAttribute('aria-pressed', 'true');
    await expect(btn).toHaveClass(/border-gold/);
    await expect(kicker).toContainText(stepInfo.kicker);
    await expect(cadence).toContainText(stepInfo.cadence);
    await expect(detail).not.toBeEmpty();
  }
}

test.describe('Finius Growth Website — Runtime, Assets, Typography & Screenshots', () => {
  test.beforeAll(() => {
    fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
  });

  for (const viewport of VIEWPORTS) {
    test.describe(`${viewport.name} (${viewport.width}x${viewport.height})`, () => {
      test.use({ viewport: { width: viewport.width, height: viewport.height } });

      for (const route of ROUTES) {
        test(`${route.name} loads cleanly with assets, fonts, icon sizes, zero overflow, and screenshot`, async ({
          page,
        }) => {
          const assertNoErrors = trackPageDiagnostics(page);

          const response = await page.goto(route.path, { waitUntil: 'load' });
          expect(response, `Response for ${route.path}`).not.toBeNull();
          expect(response.status()).toBe(200);
          await expect(page).toHaveTitle(route.title);

          // Ensure all self-hosted fonts finish loading
          const fontFamiliesLoaded = await page.evaluate(async () => {
            await document.fonts.ready;
            const loaded = new Set();
            for (const face of document.fonts) {
              if (face.status === 'loaded') {
                loaded.add(face.family.replace(/['"]/g, '').trim());
              }
            }
            return Array.from(loaded);
          });

          expect(fontFamiliesLoaded).toContain('Cormorant Garamond');
          expect(fontFamiliesLoaded).toContain('PT Sans');
          expect(fontFamiliesLoaded).toContain('Material Symbols Outlined');

          // Verify all non-hidden images load cleanly
          const imageResults = await page.evaluate(() => {
            const imgs = Array.from(document.querySelectorAll('img')).filter((img) => {
              if (img.closest('[hidden]')) return false;
              const style = window.getComputedStyle(img);
              return style.display !== 'none' && style.visibility !== 'hidden';
            });
            return imgs.map((img) => ({
              src: img.getAttribute('src'),
              complete: img.complete,
              naturalWidth: img.naturalWidth,
            }));
          });

          expect(imageResults.length).toBeGreaterThan(0);
          for (const img of imageResults) {
            expect(img.complete, `Image complete: ${img.src}`).toBe(true);
            expect(img.naturalWidth, `Image naturalWidth > 0: ${img.src}`).toBeGreaterThan(0);
          }

          // Verify Material Symbols respect Tailwind utility font sizes (16px / 18px / 28px, never 24px fallback)
          const iconChecks = await page.evaluate(() => {
            const icons = Array.from(document.querySelectorAll('.material-symbols-outlined')).filter((el) => {
              if (el.closest('[hidden]')) return false;
              const style = window.getComputedStyle(el);
              return style.display !== 'none' && style.visibility !== 'hidden';
            });
            return icons.map((el) => {
              const style = window.getComputedStyle(el);
              return {
                text: (el.textContent || '').trim(),
                className: el.className,
                fontSize: style.fontSize,
                fontFamily: style.fontFamily,
              };
            });
          });

          expect(iconChecks.length).toBeGreaterThan(0);
          for (const icon of iconChecks) {
            expect(icon.fontFamily).toContain('Material Symbols Outlined');
            if (icon.className.includes('text-title-md')) {
              expect(icon.fontSize, `Icon ${icon.text} (.text-title-md)`).toBe('16px');
            }
            if (icon.className.includes('text-title-lg')) {
              expect(icon.fontSize, `Icon ${icon.text} (.text-title-lg)`).toBe('18px');
            }
            if (icon.className.includes('text-headline-md')) {
              expect(icon.fontSize, `Icon ${icon.text} (.text-headline-md)`).toBe('28px');
            }
          }

          // Verify zero horizontal overflow
          const overflow = await page.evaluate(() => ({
            scrollWidth: document.documentElement.scrollWidth,
            innerWidth: window.innerWidth,
          }));
          expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.innerWidth);

          // Ensure top-of-page state before capturing full-page screenshot
          await page.evaluate(() => window.scrollTo(0, 0));
          await expect(page.locator('#site-header')).not.toHaveClass(/is-scrolled/);
          await page.screenshot({
            path: path.join(SCREENSHOT_DIR, `${viewport.name}-${route.name}.png`),
            fullPage: true,
          });

          assertNoErrors();
        });
      }
    });
  }
});

test.describe('Navigation, Anchors & Mobile Drawer', () => {
  test('Desktop primary nav and header CTA work cleanly', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    const assertNoErrors = trackPageDiagnostics(page);

    await page.goto('/', { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);

    const nav = page.locator('#site-header nav[aria-label^="Primary navigation"]');
    await expect(nav).toHaveCount(2);
    await expect(nav.first()).toBeVisible();
    await expect(nav.last()).toBeVisible();

    for (const route of ROUTES) {
      const link = nav.locator(`a[href="${route.path}"]`);
      await expect(link).toBeVisible();
      await Promise.all([
        page.waitForURL((url) => url.pathname === route.path),
        link.click(),
      ]);
      await page.waitForLoadState('networkidle');
      await expect(page).toHaveTitle(route.title);
    }

    // Header CTA ("Let's Connect") navigates to /contact/ from Home, and #contact-form on Contact
    await page.goto('/', { waitUntil: 'load' });
    await Promise.all([
      page.waitForURL((url) => url.pathname === '/contact/'),
      page.locator('#site-header').getByRole('link', { name: "Let's Connect" }).click(),
    ]);
    await page.waitForLoadState('load');
    await expect(page).toHaveTitle('Contact — Finius Growth');

    await page.locator('#site-header').getByRole('link', { name: "Let's Connect" }).click();
    expect(new URL(page.url()).hash).toBe('#contact-form');

    assertNoErrors();
  });

  test('Footer nav links resolve cleanly to all 6 pages', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    const assertNoErrors = trackPageDiagnostics(page);

    await page.goto('/', { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);

    for (const route of ROUTES) {
      const footerLink = page.locator(`footer a[href="${route.path}"]`).first();
      await expect(footerLink).toBeVisible();
      await Promise.all([
        page.waitForURL((url) => url.pathname === route.path),
        footerLink.click(),
      ]);
      await page.waitForLoadState('networkidle');
      await expect(page).toHaveTitle(route.title);
    }

    assertNoErrors();
  });

  test('Home hero CTAs and About Us /#our-approach anchor navigate cleanly', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    const assertNoErrors = trackPageDiagnostics(page);

    await page.goto('/', { waitUntil: 'load' });
    await page.locator('main a[href="#our-approach"]').click();
    expect(page.url()).toContain('#our-approach');
    await expect(page.locator('#our-approach')).toBeInViewport();

    await Promise.all([
      page.waitForURL((url) => url.pathname === '/about/'),
      page.locator('main a[href="/about/"]').first().click(),
    ]);
    await page.waitForLoadState('load');

    const aboutApproachLink = page.locator('main a[href="/#our-approach"]');
    await expect(aboutApproachLink).toBeVisible();
    await Promise.all([
      page.waitForURL((url) => url.pathname === '/' && url.hash === '#our-approach'),
      aboutApproachLink.click(),
    ]);
    await page.waitForLoadState('load');
    await expect(page.locator('#our-approach')).toBeInViewport();

    assertNoErrors();
  });

  test('Tablet (768x1024) has zero horizontal overflow across all 6 routes', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    const assertNoErrors = trackPageDiagnostics(page);

    for (const route of ROUTES) {
      const response = await page.goto(route.path, { waitUntil: 'networkidle' });
      expect(response, `Response for ${route.path}`).not.toBeNull();
      expect(response.status()).toBe(200);
      await page.evaluate(() => document.fonts.ready);

      const overflow = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      }));
      expect(overflow.scrollWidth, `Tablet overflow on ${route.path}`).toBeLessThanOrEqual(overflow.innerWidth);
    }

    assertNoErrors();
  });

  test('Mobile drawer opens, navigates, and closes on Escape restoring focus', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const assertNoErrors = trackPageDiagnostics(page);

    await page.goto('/', { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);

    const toggle = page.locator('#mobile-menu-toggle');
    const drawer = page.locator('#mobile-nav-drawer');

    await expect(toggle).toBeVisible();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(drawer).toBeHidden();

    // Open drawer
    await toggle.click();
    await expect(drawer).toBeVisible();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');

    // Escape closes drawer and restores focus to toggle button
    await page.keyboard.press('Escape');
    await expect(drawer).toBeHidden();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(toggle).toBeFocused();

    // Open drawer and navigate via drawer link
    await toggle.click();
    await expect(drawer).toBeVisible();
    await Promise.all([
      page.waitForURL((url) => url.pathname === '/insights/'),
      drawer.locator('a[href="/insights/"]').click(),
    ]);
    await page.waitForLoadState('load');
    await expect(page.locator('#mobile-nav-drawer')).toBeHidden();

    assertNoErrors();
  });
});

test.describe('Interactive UI States Across All Pages', () => {
  test('Header scroll-squeeze and #scroll-progress update on scroll', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/', { waitUntil: 'load' });

    const header = page.locator('#site-header');
    const progress = page.locator('#scroll-progress');

    await expect(header).not.toHaveClass(/is-scrolled/);

    await page.evaluate(() => window.scrollTo(0, 600));
    await expect(header).toHaveClass(/is-scrolled/);

    const scaleValue = await progress.evaluate((el) => {
      const m = el.style.transform.match(/scaleX\(([^)]+)\)/);
      return m ? parseFloat(m[1]) : 0;
    });
    expect(scaleValue).toBeGreaterThan(0);
    expect(scaleValue).toBeLessThanOrEqual(1);

    await page.evaluate(() => window.scrollTo(0, 0));
    await expect(header).not.toHaveClass(/is-scrolled/);
  });

  test('Home interactive controls: Who We Serve, What We Do, Our Approach, and Insights carousel', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    const assertNoErrors = trackPageDiagnostics(page);

    await page.goto('/', { waitUntil: 'load' });

    await assertWhoWeServePyramid(page);
    await assertWhatWeDoTabs(page);
    await assertOurApproachPodium(page);

    // Home Insights carousel prev/next + 4 quick picks
    const counter = page.locator('#insight-counter');
    const title = page.locator('#insight-title');
    const prev = page.locator('#insight-prev');
    const next = page.locator('#insight-next');

    await expect(counter).toHaveText('01 / 04');
    await next.click();
    await expect(counter).toHaveText('02 / 04');
    await expect(title).toHaveText('Asset Allocation Over Market Timing');

    await next.click();
    await expect(counter).toHaveText('03 / 04');
    await next.click();
    await expect(counter).toHaveText('04 / 04');
    await next.click();
    await expect(counter).toHaveText('01 / 04');

    await prev.click();
    await expect(counter).toHaveText('04 / 04');

    const picks = [
      { idx: '1', counter: '02 / 04', title: 'Asset Allocation Over Market Timing' },
      { idx: '3', counter: '04 / 04', title: 'Compounding Without Interruption' },
      { idx: '2', counter: '03 / 04', title: 'Cross-Border Clarity for NRIs & OCIs' },
      { idx: '0', counter: '01 / 04', title: 'Separating Personal Balance Sheets From Enterprise Risk' },
    ];

    for (const pick of picks) {
      await page.locator(`.insight-pick[data-insight-index="${pick.idx}"]`).click();
      await expect(counter).toHaveText(pick.counter);
      await expect(title).toHaveText(pick.title);
    }

    assertNoErrors();
  });

  test('Who We Serve page pyramid tabs and slider work', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    const assertNoErrors = trackPageDiagnostics(page);

    await page.goto('/who-we-serve/', { waitUntil: 'load' });
    await assertWhoWeServePyramid(page);

    assertNoErrors();
  });

  test('What We Do page 7 capability tabs and 4-step podium work', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    const assertNoErrors = trackPageDiagnostics(page);

    await page.goto('/what-we-do/', { waitUntil: 'load' });
    await assertWhatWeDoTabs(page);
    await assertOurApproachPodium(page);

    assertNoErrors();
  });

  test('About Us page 3D founder cuboid flips to video and returns cleanly', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    const assertNoErrors = trackPageDiagnostics(page);

    await page.goto('/about/', { waitUntil: 'load' });
    const cuboid = page.locator('#founder-cuboid');
    const trigger = page.locator('#founder-cuboid-trigger');
    const videoPanel = page.locator('#founder-video-panel');
    const closeBtn = page.locator('#founder-video-close');

    await expect(cuboid).toBeVisible();
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await trigger.click();
    await expect(cuboid).toHaveClass(/is-flipped/);
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await expect(videoPanel).toHaveAttribute('aria-hidden', 'false');

    await page.waitForTimeout(900);
    await closeBtn.click({ force: true });
    await expect(cuboid).not.toHaveClass(/is-flipped/);
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await expect(videoPanel).toHaveAttribute('aria-hidden', 'true');

    assertNoErrors();
  });

  test('Midnight Wealth Dark Mode toggle switches theme, persists across reload, and restores light mode', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    const assertNoErrors = trackPageDiagnostics(page);

    await page.goto('/', { waitUntil: 'networkidle' });
    const html = page.locator('html');
    const toggle = page.locator('#theme-toggle');
    const icon = page.locator('#theme-toggle-icon');
    const logoFull = page.locator('#logo-full');
    const heroEmblem = page.locator('#hero-emblem-img');

    await expect(html).not.toHaveClass(/\bdark\b/);
    await expect(icon).toHaveText('dark_mode');
    await expect(logoFull).toHaveAttribute('src', '/images/logo-full.png');
    await expect(heroEmblem).toHaveAttribute('src', '/images/logo-sign.png');

    await toggle.click();
    await expect(html).toHaveClass(/\bdark\b/);
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
    await expect(icon).toHaveText('light_mode');
    await expect(logoFull).toHaveAttribute('src', '/images/logo-footer.png');
    await expect(heroEmblem).toHaveAttribute('src', '/images/emblem-watermark.png');

    await page.reload({ waitUntil: 'networkidle' });
    await expect(html).toHaveClass(/\bdark\b/);
    await expect(icon).toHaveText('light_mode');

    await toggle.click();
    await expect(html).not.toHaveClass(/\bdark\b/);
    await expect(toggle).toHaveAttribute('aria-pressed', 'false');
    await expect(icon).toHaveText('dark_mode');

    assertNoErrors();
  });

  test('Golden Orbit scroll intro centers website sphere and lands in exact Hero slot', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    const assertNoErrors = trackPageDiagnostics(page);

    await page.goto('/', { waitUntil: 'networkidle' });
    const range = await page.evaluate(() => {
      const t = document.getElementById('orbit-intro-track');
      return t.offsetHeight - window.innerHeight;
    });
    expect(range).toBeGreaterThan(2000);

    // Scene 1: sphere centered (non-zero horizontal offset from right column) and fully opaque
    await expect(page.locator('#hero-3d-stage')).toHaveCSS('opacity', '1');
    const s1Transform = await page.locator('#hero-3d-stage').evaluate((el) => el.style.transform);
    expect(s1Transform).not.toContain('translate3d(0px, 0px, 0px)');

    // Scene 3: orbiting word labels active
    await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'auto' }), range * 0.42);
    await page.waitForTimeout(800);
    const activeLabels = await page.evaluate(() =>
      Array.from(document.querySelectorAll('#orbit-labels-layer .orbit-label')).filter(
        (el) => parseFloat(el.style.opacity || '0') > 0.1
      ).length
    );
    expect(activeLabels).toBeGreaterThan(5);

    // Scene 7 end: sphere settles at exact Hero resting slot (0px, 0px, scale 1) and hero copy visible
    await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'auto' }), range);
    await page.waitForTimeout(950);
    const endState = await page.evaluate(() => {
      const stage = document.getElementById('hero-3d-stage');
      const left = document.getElementById('orbit-hero-left');
      return { transform: stage?.style.transform || '', leftOpacity: parseFloat(left?.style.opacity || '0') };
    });
    expect(endState.transform).toMatch(/translate3d\(0px, 0px, 0px\)\s*scale\(1\)/);
    expect(endState.leftOpacity).toBeGreaterThan(0.95);
    await expect(page.locator('#orbit-replay-btn')).toBeVisible();

    assertNoErrors();
  });

  test('Home interactive visuals: Compounding Lab, Balance-Sheet toggle, and Corridor Map work cleanly', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    const assertNoErrors = trackPageDiagnostics(page);

    await page.goto('/', { waitUntil: 'networkidle' });

    // Compounding Horizon Explorer
    const total = page.locator('#compound-total');
    const initialTotal = await total.textContent();
    await page.locator('.compound-rate-btn[data-compound-rate="15"]').click();
    await expect(page.locator('.compound-rate-btn[data-compound-rate="15"]')).toHaveAttribute('aria-pressed', 'true');
    const higherTotal = await total.textContent();
    expect(higherTotal).not.toBe(initialTotal);

    await page.locator('#compound-capital').fill('10');
    await page.locator('#compound-capital').dispatchEvent('input');
    await expect(page.locator('#compound-capital-val')).toHaveText('₹10.0 Cr');

    // Balance-Sheet Separation Toggle
    const caption = page.locator('#bs-status-caption');
    await page.locator('#bs-toggle-concentrated').click();
    await expect(page.locator('#bs-toggle-concentrated')).toHaveAttribute('aria-pressed', 'true');
    await expect(caption).toContainText('Concentrated');
    await page.locator('#bs-toggle-separated').click();
    await expect(caption).toContainText('Separated');

    // Beyond Borders Corridor Map
    await page.locator('.corridor-btn[data-corridor="uk"]').click();
    await expect(page.locator('#corridor-kicker')).toHaveText('UK & Europe → India');
    await page.locator('.corridor-btn[data-corridor="us"]').click();
    await expect(page.locator('#corridor-kicker')).toHaveText('US & Canada → India');

    // Verify slow & silky rising bar transition duration (> 1s)
    const barDuration = await page.locator('.approach-step').first().evaluate((el) =>
      getComputedStyle(el).transitionDuration
    );
    expect(barDuration).toContain('1.35s');

    assertNoErrors();
  });

  for (const viewport of VIEWPORTS) {
    test(`Insights topic filters and bounded essay modal work on ${viewport.name}`, async ({ page }) => {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      const assertNoErrors = trackPageDiagnostics(page);

      await page.goto('/insights/', { waitUntil: 'load' });

      const countEl = page.locator('#insight-count');
      await expect(countEl).toHaveText('Showing 6 essays');
      await expect(page.locator('.insight-card:not([hidden])')).toHaveCount(6);

      for (const topic of ['investment', 'planning', 'stewardship', 'all']) {
        const filterBtn = page.locator(`.insight-filter[data-filter="${topic}"]`);
        await filterBtn.click();
        await expect(filterBtn).toHaveAttribute('aria-selected', 'true');
        await expect(filterBtn).toHaveClass(/bg-gold/);

        const expectedCount =
          topic === 'all'
            ? await page.locator('.insight-card').count()
            : await page.locator(`.insight-card[data-category="${topic}"]`).count();

        expect(expectedCount).toBeGreaterThan(0);
        await expect(page.locator('.insight-card:not([hidden])')).toHaveCount(expectedCount);
        const expectedLabel = `Showing ${expectedCount} ${expectedCount === 1 ? 'essay' : 'essays'}`;
        await expect(countEl).toHaveText(expectedLabel);
      }

      const modal = page.locator('#essay-modal');
      const modalPanel = page.locator('#essay-modal-panel');
      const modalClose = page.locator('#essay-modal-close');

      // 1) Open featured essay -> verify viewport-bounded panel + close via close button
      const featuredTrigger = page.locator('.open-essay[data-essay-id="featured"]');
      await featuredTrigger.click();
      await expect(modal).toBeVisible();
      await expect(page.locator('#essay-modal-title')).toHaveText(
        'Separating Personal Balance Sheets From Enterprise Risk'
      );
      await expect(page.locator('#essay-modal-body p')).toHaveCount(2);
      await expect(page.locator('#essay-modal-takeaway')).not.toBeEmpty();
      await expect(modalClose).toBeFocused();

      const maxHeightPx = await modalPanel.evaluate((el) =>
        parseFloat(window.getComputedStyle(el).maxHeight)
      );
      expect(
        Math.abs(maxHeightPx - viewport.height * 0.88),
        `#essay-modal-panel computed max-height (${maxHeightPx}px) must match 88vh (${viewport.height * 0.88}px)`
      ).toBeLessThanOrEqual(2);

      const box = await modalPanel.boundingBox();
      expect(box).not.toBeNull();
      expect(box.height).toBeLessThanOrEqual(Math.ceil(viewport.height * 0.88) + 2);
      expect(box.y).toBeGreaterThanOrEqual(0);
      expect(box.y + box.height).toBeLessThanOrEqual(viewport.height + 2);

      await modalClose.click();
      await expect(modal).toBeHidden();
      await expect(featuredTrigger).toBeFocused();

      // 2) Open grid essay -> close via backdrop click
      const allocationTrigger = page.locator('.open-essay[data-essay-id="allocation"]');
      await allocationTrigger.click();
      await expect(modal).toBeVisible();
      await modal.click({ position: { x: 4, y: 4 } });
      await expect(modal).toBeHidden();
      await expect(allocationTrigger).toBeFocused();

      // 3) Open stewardship essay -> close via Escape key
      const governanceTrigger = page.locator('.open-essay[data-essay-id="governance"]');
      await governanceTrigger.click();
      await expect(modal).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(modal).toBeHidden();
      await expect(governanceTrigger).toBeFocused();

      assertNoErrors();
    });
  }

  test('Contact priority pills sync, validation errors, and valid submission feedback work', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    const assertNoErrors = trackPageDiagnostics(page);

    await page.goto('/contact/', { waitUntil: 'load' });

    const select = page.locator('#contact-interest');
    const nameInput = page.locator('#contact-name');
    const emailInput = page.locator('#contact-email');
    const phoneInput = page.locator('#contact-phone');
    const messageInput = page.locator('#contact-message');
    const formError = page.locator('#form-error');
    const formFeedback = page.locator('#form-feedback');
    const submitBtn = page.locator('#contact-form button[type="submit"]');

    await expect(formError).toBeHidden();
    await expect(formFeedback).toBeHidden();
    await expect(select).toHaveValue('Wealth Management');

    // Pill -> Select sync
    const founderPill = page.locator('.priority-pill[data-priority="Founder Wealth Strategy"]');
    await founderPill.click();
    await expect(select).toHaveValue('Founder Wealth Strategy');
    await expect(founderPill).toHaveClass(/bg-gold/);

    // Select -> Pill sync
    await select.selectOption('NRI & OCI Investment Solutions');
    const nriPill = page.locator('.priority-pill[data-priority="NRI & OCI Investment Solutions"]');
    await expect(nriPill).toHaveClass(/bg-gold/);
    await expect(founderPill).not.toHaveClass(/bg-gold/);

    // Invalid submission (empty name + invalid email)
    await nameInput.fill('');
    await emailInput.fill('not-an-email');
    await submitBtn.click();

    await expect(formError).toBeVisible();
    await expect(formFeedback).toBeHidden();
    await expect(nameInput).toHaveAttribute('aria-invalid', 'true');
    await expect(emailInput).toHaveAttribute('aria-invalid', 'true');
    await expect(nameInput).toBeFocused();

    // Editing name clears its aria-invalid; submitting with invalid email focuses email
    await nameInput.fill('Arjun Mehta');
    await expect(nameInput).not.toHaveAttribute('aria-invalid', 'true');
    await submitBtn.click();
    await expect(formError).toBeVisible();
    await expect(emailInput).toBeFocused();

    // Valid submission
    await founderPill.click();
    await emailInput.fill('arjun@company.com');
    await phoneInput.fill('+91 98200 00000');
    await messageInput.fill('Seeking structured founder liquidity planning.');
    await submitBtn.click();

    await expect(formError).toBeHidden();
    await expect(formFeedback).toBeVisible();
    await expect(formFeedback).toContainText(
      'Thank you, Arjun Mehta. Your inquiry regarding Founder Wealth Strategy has been received, and our advisory desk will connect with you within one business day.'
    );

    // Form and pills reset cleanly
    await expect(nameInput).toHaveValue('');
    await expect(emailInput).toHaveValue('');
    await expect(select).toHaveValue('Wealth Management');
    const defaultPill = page.locator('.priority-pill[data-priority="Wealth Management"]');
    await expect(defaultPill).toHaveClass(/bg-gold/);
    await expect(founderPill).not.toHaveClass(/bg-gold/);

    assertNoErrors();
  });
});
