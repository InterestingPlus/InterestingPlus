import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildQuoteUrl,
  buildWhatsAppInquiryUrl,
  filterServices,
  filterWorkItems,
  getCaseStudyBySlug,
  getProductBySlug,
  getServiceBySlug,
  getServiceCategories,
  getWorkByServiceSlug,
  services,
  validateInquiryForm,
} from './dataHelpers';

test('contains all 9 core services with use-case ideas', () => {
  assert.equal(services.length, 9);
  for (const service of services) {
    assert.ok(service.useCaseIdeas.length >= 4, `${service.slug} should have at least 4 use cases`);
    assert.ok(service.deliverables.length >= 3, `${service.slug} should have deliverables`);
  }
});

test('relational lookup maps custom-web-applications to A.F. Infosys proof and samples', () => {
  const result = getWorkByServiceSlug('custom-web-applications');
  assert.equal(result.totalClientsServed, 1);
  assert.equal(result.proofs[0]?.slug, 'af-infosys-govtech-ecosystem');
  assert.ok(result.samples.length >= 2);
});

test('getServiceBySlug, getCaseStudyBySlug, and getProductBySlug return exact matches', () => {
  assert.equal(getServiceBySlug('mobile-app-development')?.shortTitle, 'Mobile Apps');
  assert.equal(getServiceBySlug('nonexistent-service'), undefined);
  assert.equal(getCaseStudyBySlug('af-infosys-govtech-ecosystem')?.client, 'A.F. Infosys');
  assert.equal(getProductBySlug('plusfolio')?.name, 'PlusFolio');
  assert.equal(getProductBySlug('mr-darji')?.name, 'Mr. Darji');
});

test('filterServices narrows by category and use-case keyword', () => {
  const categories = getServiceCategories();
  assert.equal(categories[0], 'All');

  const billingMatches = filterServices(services, 'All', 'billing');
  assert.ok(billingMatches.some((s) => s.slug === 'custom-web-applications'));
  assert.ok(billingMatches.some((s) => s.slug === 'windows-desktop-software'));

  const coreOnly = filterServices(services, 'Core Systems', '');
  assert.equal(coreOnly.length, 2);

  const empty = filterServices(services, 'All', 'xyznonexistentkeyword');
  assert.equal(empty.length, 0);
});

test('filterWorkItems respects tab and service filter', () => {
  const all = filterWorkItems('all', 'all');
  assert.ok(all.proofs.length >= 1 && all.samples.length >= 6);

  const caseStudiesOnly = filterWorkItems('case-studies', 'mobile-app-development');
  assert.equal(caseStudiesOnly.samples.length, 0);
  assert.equal(caseStudiesOnly.proofs.length, 1);

  const desktopCaseStudies = filterWorkItems('case-studies', 'windows-desktop-software');
  assert.equal(desktopCaseStudies.proofs.length, 0);
});

test('buildQuoteUrl and buildWhatsAppInquiryUrl encode parameters cleanly', () => {
  const quoteUrl = buildQuoteUrl('custom-web-applications', 'Stock & Inventory Management');
  assert.equal(
    quoteUrl,
    '/contact?service=custom-web-applications&idea=Stock+%26+Inventory+Management'
  );

  const waUrl = buildWhatsAppInquiryUrl({
    name: 'Rajesh',
    serviceTitle: 'Custom Web Apps',
    ideaLabel: 'Billing System',
  });
  assert.ok(waUrl.startsWith('https://wa.me/917201840095?text='));
  assert.ok(waUrl.includes('Rajesh'));
  assert.ok(waUrl.includes('Billing%20System'));
});

test('validateInquiryForm catches invalid input and accepts complete briefs', () => {
  const invalid = validateInquiryForm({
    name: 'A',
    phone: '123',
    email: 'not-an-email',
    businessName: '',
    serviceSlug: '',
    ideaLabel: '',
    budget: '',
    timeline: '',
    message: 'Hi',
  });
  assert.ok(invalid.name);
  assert.ok(invalid.phone);
  assert.ok(invalid.email);
  assert.ok(invalid.message);

  const valid = validateInquiryForm({
    name: 'Kirit Patel',
    phone: '+91 98765 43210',
    email: 'kirit@example.com',
    businessName: 'Patel Traders',
    serviceSlug: 'custom-web-applications',
    ideaLabel: 'Inventory Management',
    budget: '₹10,000 – ₹25,000',
    timeline: 'Standard (3–6 weeks)',
    message: 'Need a stock and billing portal for 3 staff members.',
  });
  assert.deepEqual(valid, {});
});
