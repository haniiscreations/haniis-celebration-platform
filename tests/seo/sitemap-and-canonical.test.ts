import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import sitemap from '../../src/app/sitemap';
import robots from '../../src/app/robots';
import { CANONICAL_ORIGIN, absoluteUrl, CELEBRATION_TYPES, SERVICE_CATEGORIES } from '../../src/lib/config';

describe('Production Sitemap & Canonical SEO Validation', () => {
  it('should enforce https://www.bookthecelebrations.com as the canonical origin', () => {
    assert.equal(CANONICAL_ORIGIN, 'https://www.bookthecelebrations.com');
    assert.equal(absoluteUrl('/'), 'https://www.bookthecelebrations.com');
    assert.equal(absoluteUrl(''), 'https://www.bookthecelebrations.com');
    assert.equal(absoluteUrl('/services'), 'https://www.bookthecelebrations.com/services');
    assert.equal(absoluteUrl('celebrations'), 'https://www.bookthecelebrations.com/celebrations');
  });

  it('should generate an XML sitemap with exactly 28 verified public routes', () => {
    const entries = sitemap();
    assert.equal(entries.length, 28, 'Sitemap must contain exactly 28 verified public indexable routes');
  });

  it('should ensure all sitemap URLs strictly use the canonical www production origin', () => {
    const entries = sitemap();
    for (const entry of entries) {
      assert.ok(
        entry.url.startsWith('https://www.bookthecelebrations.com'),
        `URL must start with canonical origin: ${entry.url}`
      );
      assert.ok(
        !entry.url.includes('haniiscreations.com'),
        `URL must not contain old domain: ${entry.url}`
      );
      assert.ok(
        !entry.url.includes('//www.bookthecelebrations.com//'),
        `URL must not contain double slashes: ${entry.url}`
      );
    }
  });

  it('should omit artificial lastModified, priority, and changeFrequency timestamps per guidelines', () => {
    const entries = sitemap();
    for (const entry of entries) {
      assert.equal(entry.lastModified, undefined, `lastModified should be omitted if not genuine: ${entry.url}`);
      assert.equal(entry.priority, undefined, `priority should be omitted: ${entry.url}`);
      assert.equal(entry.changeFrequency, undefined, `changeFrequency should be omitted: ${entry.url}`);
    }
  });

  it('should include all 8 core static public pages', () => {
    const urls = sitemap().map((e) => e.url);
    const expectedStatic = [
      'https://www.bookthecelebrations.com',
      'https://www.bookthecelebrations.com/celebrations',
      'https://www.bookthecelebrations.com/services',
      'https://www.bookthecelebrations.com/packages',
      'https://www.bookthecelebrations.com/gallery',
      'https://www.bookthecelebrations.com/plan',
      'https://www.bookthecelebrations.com/contact',
      'https://www.bookthecelebrations.com/about',
    ];

    for (const url of expectedStatic) {
      assert.ok(urls.includes(url), `Sitemap must include static page: ${url}`);
    }
  });

  it('should include all 13 dynamic celebration occasion routes', () => {
    const urls = sitemap().map((e) => e.url);
    assert.equal(CELEBRATION_TYPES.length, 13);
    for (const ct of CELEBRATION_TYPES) {
      const expectedUrl = `https://www.bookthecelebrations.com/celebrations/${ct.id}`;
      assert.ok(urls.includes(expectedUrl), `Sitemap must include celebration: ${expectedUrl}`);
    }
  });

  it('should include all 7 dynamic service category routes', () => {
    const urls = sitemap().map((e) => e.url);
    assert.equal(SERVICE_CATEGORIES.length, 7);
    for (const sc of SERVICE_CATEGORIES) {
      const expectedUrl = `https://www.bookthecelebrations.com/services/${sc.id}`;
      assert.ok(urls.includes(expectedUrl), `Sitemap must include service category: ${expectedUrl}`);
    }
  });

  it('should strictly exclude private, admin, login, duplicate and quote routes from sitemap', () => {
    const urls = sitemap().map((e) => e.url);
    const forbiddenPaths = [
      '/admin',
      '/dashboard',
      '/leads',
      '/events',
      '/quotations',
      '/activity',
      '/quote',
      '/login',
      '/plan-your-celebration',
      '/api',
    ];

    for (const path of forbiddenPaths) {
      const forbiddenUrl = `https://www.bookthecelebrations.com${path}`;
      assert.ok(
        !urls.includes(forbiddenUrl),
        `Sitemap must NOT include private or duplicate route: ${forbiddenUrl}`
      );
    }
  });

  it('should validate robots.txt rules and canonical sitemap reference', () => {
    const robotsConfig = robots();
    assert.equal(
      robotsConfig.sitemap,
      'https://www.bookthecelebrations.com/sitemap.xml',
      'Robots sitemap must point to canonical XML sitemap'
    );

    const rules = Array.isArray(robotsConfig.rules) ? robotsConfig.rules : [robotsConfig.rules];
    for (const rule of rules) {
      assert.equal(rule.allow, '/');
      const disallows = Array.isArray(rule.disallow) ? rule.disallow : [rule.disallow];
      assert.ok(disallows.includes('/admin/'), 'Robots must disallow /admin/');
      assert.ok(disallows.includes('/api/'), 'Robots must disallow /api/');
      assert.ok(disallows.includes('/dashboard/'), 'Robots must disallow /dashboard/');
      assert.ok(disallows.includes('/leads/'), 'Robots must disallow /leads/');
      assert.ok(disallows.includes('/quote/'), 'Robots must disallow /quote/');
      assert.ok(disallows.includes('/login'), 'Robots must disallow /login');
    }
  });
});
