import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeRoute, getRouteMeta } from './router';
import {
  AWARENESS_ARTICLES,
  filterArticlesByCategory,
  getFeaturedArticles,
} from './articles';
import {
  buildWhatsAppInquiryUrl,
  normalizePhoneDigits,
  validateContactForm,
} from './contactValidation';

test('normalizeRoute resolves valid routes and falls back safely to home', () => {
  assert.equal(normalizeRoute('/'), '/');
  assert.equal(normalizeRoute('/our-story/'), '/our-story');
  assert.equal(normalizeRoute('/services?ref=hero'), '/services');
  assert.equal(normalizeRoute('/Watch-And-Learn#guides'), '/watch-and-learn');
  assert.equal(normalizeRoute('/contact'), '/contact');
  assert.equal(normalizeRoute('/unknown-page'), '/');
  assert.equal(getRouteMeta('/services').label, 'What We Do');
});

test('filterArticlesByCategory filters accurately across all categories', () => {
  const all = filterArticlesByCategory(AWARENESS_ARTICLES, 'All');
  assert.equal(all.length, 6);

  const poultry = filterArticlesByCategory(AWARENESS_ARTICLES, 'Poultry Care');
  assert.equal(poultry.length, 1);
  assert.match(poultry[0].title, /Poultry Biosecurity/i);

  const preventive = filterArticlesByCategory(
    AWARENESS_ARTICLES,
    'Preventive Health'
  );
  assert.equal(preventive.length, 2);

  const featured = getFeaturedArticles(AWARENESS_ARTICLES, 2);
  assert.equal(featured.length, 2);
  assert.equal(featured[0].id, 'monsoon-vaccination-guide');
});

test('normalizePhoneDigits handles Indian country code and leading zero', () => {
  assert.equal(normalizePhoneDigits('+91 99667 74275'), '9966774275');
  assert.equal(normalizePhoneDigits('09966774275'), '9966774275');
  assert.equal(normalizePhoneDigits('99667-74275'), '9966774275');
});

test('validateContactForm rejects missing or invalid fields and accepts valid submissions', () => {
  const emptyResult = validateContactForm({
    fullName: '',
    phone: '',
    role: '',
    message: '',
  });
  assert.equal(emptyResult.isValid, false);
  assert.ok(emptyResult.errors.fullName);
  assert.ok(emptyResult.errors.phone);
  assert.ok(emptyResult.errors.role);
  assert.ok(emptyResult.errors.message);

  const badPhone = validateContactForm({
    fullName: 'Ramesh Patel',
    phone: '12345',
    role: 'Farmer',
    message: 'Need guidance on monsoon vaccination for 6 buffaloes.',
  });
  assert.equal(badPhone.isValid, false);
  assert.ok(badPhone.errors.phone);

  const valid = validateContactForm({
    fullName: 'Ramesh Patel',
    phone: '+91 99667 74275',
    role: 'Farmer',
    message: 'Need guidance on monsoon vaccination for 6 buffaloes.',
  });
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});

test('buildWhatsAppInquiryUrl formats prefilled inquiry link for 919966774275', () => {
  const url = buildWhatsAppInquiryUrl(
    {
      id: 'VV-123456',
      fullName: 'Ramesh Patel',
      phone: '+91 98765 43210',
      role: 'Farmer',
      message: 'Need guidance on dairy cattle feed.',
    },
    '919966774275'
  );
  assert.ok(url.startsWith('https://wa.me/919966774275?text='));
  const decodedText = decodeURIComponent(url.split('?text=')[1]);
  assert.match(decodedText, /VV-123456/);
  assert.match(decodedText, /Name: Ramesh Patel/);
  assert.match(decodedText, /Phone: \+91 98765 43210/);
  assert.match(decodedText, /Role: Farmer/);
  assert.match(decodedText, /Message: Need guidance on dairy cattle feed\./);
});
