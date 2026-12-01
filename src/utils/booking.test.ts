import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppEnquiryMessage,
  buildWhatsAppUrl,
  validateBookingEnquiry,
} from './booking';

test('validateBookingEnquiry rejects empty required fields', () => {
  const res = validateBookingEnquiry({
    fullName: '',
    phone: '123',
    location: '',
    service: '',
    propertyNotes: '',
  });
  assert.equal(res.valid, false);
  assert.ok(res.errors.fullName);
  assert.ok(res.errors.phone);
  assert.ok(res.errors.location);
  assert.ok(res.errors.service);
});

test('validateBookingEnquiry accepts valid Lagos booking input', () => {
  const res = validateBookingEnquiry({
    fullName: 'Tunde Adeyemi',
    phone: '0813 736 1625',
    location: 'Lekki Phase 1, Lagos',
    service: 'Residential Deep Cleaning',
    propertyNotes: '3 bedroom duplex, post-renovation',
  });
  assert.equal(res.valid, true);
  assert.deepEqual(res.errors, {});
});

test('buildWhatsAppEnquiryMessage formats structured inquiry cleanly', () => {
  const msg = buildWhatsAppEnquiryMessage({
    fullName: 'Amaka Okafor',
    phone: '+2348012345678',
    location: 'Isolo, Lagos',
    service: 'Upholstery, Sofa & Area Rug Cleaning',
    propertyNotes: '5-seater fabric sofa and living room rug',
  });
  assert.match(msg, /Name: Amaka Okafor/);
  assert.match(msg, /Location: Isolo, Lagos/);
  assert.match(msg, /Service: Upholstery, Sofa & Area Rug Cleaning/);
  assert.match(msg, /Details: 5-seater fabric sofa/);
});

test('buildWhatsAppUrl targets verified business WhatsApp number', () => {
  const url = buildWhatsAppUrl('Hello DR. Q');
  assert.equal(url, 'https://wa.me/2348137361625?text=Hello%20DR.%20Q');
});
