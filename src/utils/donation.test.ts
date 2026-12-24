import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  buildDemoDonationReceipt,
  DONATION_PRESETS_NPR,
  formatNprAmount,
  generateDemoReference,
  MAX_DEMO_DONATION_NPR,
  MIN_DEMO_DONATION_NPR,
  validateDemoDonationAmount,
  validateDemoDonationInput,
} from './donation.ts';

describe('demonstration-only donation utilities', () => {
  it('exposes the exact agreed NPR preset amounts', () => {
    assert.deepEqual(DONATION_PRESETS_NPR, [250, 500, 1000, 2500, 5000]);
  });

  it('validates custom NPR amounts cleanly across bounds and invalid inputs', () => {
    assert.deepEqual(validateDemoDonationAmount(''), {
      valid: false,
      amountNpr: null,
      errorCode: 'amountRequired',
    });
    assert.deepEqual(validateDemoDonationAmount('0'), {
      valid: false,
      amountNpr: null,
      errorCode: 'belowMinimum',
    });
    assert.deepEqual(validateDemoDonationAmount(String(MIN_DEMO_DONATION_NPR - 1)), {
      valid: false,
      amountNpr: null,
      errorCode: 'belowMinimum',
    });
    assert.deepEqual(validateDemoDonationAmount(String(MAX_DEMO_DONATION_NPR + 1)), {
      valid: false,
      amountNpr: null,
      errorCode: 'aboveMaximum',
    });
    assert.deepEqual(validateDemoDonationAmount('-500'), {
      valid: false,
      amountNpr: null,
      errorCode: 'invalidNumber',
    });
    assert.deepEqual(validateDemoDonationAmount('500.75'), {
      valid: false,
      amountNpr: null,
      errorCode: 'wholeNprRequired',
    });
    assert.deepEqual(validateDemoDonationAmount('abc'), {
      valid: false,
      amountNpr: null,
      errorCode: 'invalidNumber',
    });

    assert.deepEqual(validateDemoDonationAmount('1,500'), {
      valid: true,
      amountNpr: 1500,
    });
    assert.deepEqual(validateDemoDonationAmount(2500), {
      valid: true,
      amountNpr: 2500,
    });
  });

  it('validates full simulation input including campaign selection and optional note length', () => {
    const missingCampaign = validateDemoDonationInput({
      campaignSlug: '   ',
      amountRaw: '500',
    });
    assert.equal(missingCampaign.valid, false);
    assert.equal(missingCampaign.fieldErrors.campaign, 'campaignRequired');

    const longNote = validateDemoDonationInput({
      campaignSlug: 'bagmati-reading-2026',
      amountRaw: '1000',
      supporterNote: 'x'.repeat(241),
    });
    assert.equal(longNote.valid, false);
    assert.equal(longNote.fieldErrors.supporterNote, 'noteTooLong');

    const validResult = validateDemoDonationInput({
      campaignSlug: 'bagmati-reading-2026',
      amountRaw: '1000',
      supporterNote: 'Best wishes for local reading corners',
    });
    assert.equal(validResult.valid, true);
    assert.equal(validResult.amountNpr, 1000);
    assert.deepEqual(validResult.fieldErrors, {});
  });

  it('generates fictional DEMO-prefixed references and clearly stamped session receipts', () => {
    const refA = generateDemoReference();
    const refB = generateDemoReference();
    assert.match(refA, /^DEMO-NSAP-[A-Z2-9]{4}-[A-Z2-9]{4}$/);
    assert.match(refB, /^DEMO-NSAP-[A-Z2-9]{4}-[A-Z2-9]{4}$/);
    assert.notEqual(refA, refB);

    const receipt = buildDemoDonationReceipt({
      campaignSlug: 'safe-schools-2026',
      campaignTitles: {
        en: 'Safe Schools Campaign',
        ne: 'सुरक्षित विद्यालय अभियान',
      },
      categorySlug: 'child-rights',
      organizationName: 'Community Education Nepal',
      amountNpr: 1000,
      supporterNote: '  Supporting student libraries  ',
    });

    assert.equal(receipt.isDemo, true);
    assert.ok(receipt.referenceId.startsWith('DEMO-'));
    assert.equal(receipt.campaignTitles.en, 'Safe Schools Campaign');
    assert.equal(receipt.campaignTitles.ne, 'सुरक्षित विद्यालय अभियान');
    assert.equal(receipt.amountNpr, 1000);
    assert.equal(receipt.supporterNote, 'Supporting student libraries');
    assert.ok(Date.parse(receipt.createdAtIso) > 0);
  });

  it('formats NPR values in English and Nepali numerals', () => {
    assert.equal(formatNprAmount(1000, 'en'), 'NPR 1,000');
    assert.equal(formatNprAmount(1000, 'ne'), 'रु १,०००');
  });
});
