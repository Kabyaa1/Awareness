import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import type { CampaignFormInput, CampaignRecord } from '../types/campaigns';
import {
  aggregatePlatformImpactDashboard,
  calculateActivityCompletionPercent,
  computeCampaignImpactSummary,
  isCampaignEligibleToJoin,
  isValidCampaignImageSrc,
  queryPublicCampaigns,
  validateCampaignFormInput,
  validateCampaignImageFile,
  validateImpactMeasurementInput,
} from './campaigns.ts';

function makeValidForm(overrides: Partial<CampaignFormInput> = {}): CampaignFormInput {
  return {
    slug: 'koshi-clean-rivers-2026',
    categorySlug: 'environment-climate',
    status: 'active',
    startDate: '2026-11-01',
    endDate: '2026-12-15',
    locationProvince: 'Koshi',
    locationDistrict: 'Morang',
    locationSummary: 'Biratnagar Ward 4 Community Hall',
    isOnline: false,
    participationRequiresVerification: true,
    maxParticipants: '120',
    coverImagePath: '/src/assets/images/cat_environment_climate_1798090215320.jpg',
    titleEn: 'Koshi Clean Rivers Community Drive',
    titleNe: 'कोशी स्वच्छ नदी सामुदायिक अभियान',
    descriptionEn: 'Coordinated watershed cleanup and waste segregation workshops with local wards.',
    descriptionNe: 'स्थानीय वडाहरूसँग समन्वय गरी जलाधार सरसफाइ तथा फोहोर वर्गीकरण कार्यशाला।',
    objectivesEn: 'Remove plastic waste from ward canals\nTrain 60 households in composting',
    objectivesNe: 'वडाका नहरबाट प्लास्टिक हटाउने\n६० परिवारलाई कम्पोस्ट तालिम दिने',
    participationInfoEn: 'Bring reusable gloves and meet at the ward courtyard at 7:30 AM.',
    participationInfoNe: 'पुनःप्रयोग हुने पञ्जा ल्याई बिहान ७:३० बजे वडा प्राङ्गणमा भेला हुनुहोस्।',
    coverImageAltEn: 'Terraced hills and flowing river illustration.',
    coverImageAltNe: 'पहाडी कान्ला र नदीको चित्रण।',
    ...overrides,
  };
}

function makeCampaign(overrides: Partial<CampaignRecord> = {}): CampaignRecord {
  return {
    id: 'camp-1',
    slug: 'koshi-clean-rivers-2026',
    categoryId: 'environmentClimate',
    categorySlug: 'environment-climate',
    organizationId: 'org-1',
    organizationName: 'Sagarmatha Civic Collective',
    createdBy: 'user-1',
    coverImagePath: '/src/assets/images/cat_environment_climate_1798090215320.jpg',
    startDate: '2026-11-01',
    endDate: '2026-12-15',
    locationProvince: 'Koshi',
    locationDistrict: 'Morang',
    locationSummary: 'Biratnagar Ward 4',
    isOnline: false,
    status: 'active',
    participationRequiresVerification: true,
    maxParticipants: 100,
    publishedAt: '2026-10-25T04:00:00Z',
    createdAt: '2026-10-20T04:00:00Z',
    translations: {
      en: {
        locale: 'en',
        title: 'Koshi Clean Rivers Community Drive',
        description: 'Watershed conservation campaign.',
        objectives: ['Clear drainage canals'],
        participationInfo: 'Meet at Ward 4 courtyard.',
        coverImageAlt: 'Mountain river illustration',
      },
      ne: {
        locale: 'ne',
        title: 'कोशी स्वच्छ नदी अभियान',
        description: 'जलाधार संरक्षण अभियान।',
        objectives: ['नाली तथा नदी सफा राख्ने'],
        participationInfo: 'वडा ४ प्राङ्गणमा भेला हुने।',
        coverImageAlt: 'पहाडी नदीको चित्रण',
      },
    },
    resources: [],
    activities: [],
    updates: [],
    impactRecords: [],
    impactSummary: {
      registeredParticipants: 24,
      verifiedParticipants: 18,
      totalActivities: 2,
      completedActivities: 1,
      activityCompletionPercent: 50,
      materialsDistributed: 150,
      verifiedMaterialsDistributed: 150,
      recordedContributions: 4,
      verifiedContributions: 4,
      estimatedReach: 500,
    },
    ...overrides,
  };
}

describe('campaign validation and media safety', () => {
  it('validates campaign cover image paths and file uploads strictly', () => {
    assert.equal(isValidCampaignImageSrc('/src/assets/images/cat_civic_rights_1798090215646.jpg'), true);
    assert.equal(isValidCampaignImageSrc('https://cdn.example.org/cover.jpg'), true);
    assert.equal(isValidCampaignImageSrc('http://insecure.example.org/cover.jpg'), false);
    assert.equal(isValidCampaignImageSrc('javascript:alert(1)'), false);
    assert.equal(isValidCampaignImageSrc('', true), true);
    assert.equal(isValidCampaignImageSrc('', false), false);

    assert.equal(validateCampaignImageFile('image/webp', 1024).valid, true);
    assert.equal(validateCampaignImageFile('image/svg+xml', 1024).valid, false);
    assert.equal(validateCampaignImageFile('image/png', 6 * 1024 * 1024).valid, false);
  });

  it('rejects reversed dates, invalid slugs, missing province on offline campaigns, and unsafe images', () => {
    assert.deepEqual(validateCampaignFormInput(makeValidForm()), {});

    const bad = validateCampaignFormInput(
      makeValidForm({
        slug: 'Invalid Slug!',
        endDate: '2026-10-01',
        locationProvince: '',
        isOnline: false,
        coverImagePath: 'javascript:alert(1)',
        maxParticipants: '-5',
      }),
    );
    assert.ok(bad.slug);
    assert.ok(bad.endDate);
    assert.ok(bad.locationProvince);
    assert.ok(bad.coverImagePath);
    assert.ok(bad.maxParticipants);

    const onlineWithoutProvince = validateCampaignFormInput(
      makeValidForm({ isOnline: true, locationProvince: '' }),
    );
    assert.equal(onlineWithoutProvince.locationProvince, undefined);
  });
});

describe('impact honesty and three-tier separation', () => {
  it('forbids estimated_reach from claiming independently_verified tier', () => {
    const blocked = validateImpactMeasurementInput({
      metricType: 'estimated_reach',
      evidenceTier: 'independently_verified',
      numericValue: 2000,
      sourceSummary: 'Social estimate',
    });
    assert.equal(blocked.evidenceTier, 'reachCannotBeVerified');

    const negative = validateImpactMeasurementInput({
      metricType: 'materials_distributed',
      evidenceTier: 'actual_recorded',
      numericValue: -10,
      sourceSummary: 'Printed booklets',
    });
    assert.equal(negative.numericValue, 'negativeMetric');
  });

  it('returns null activity completion when zero activities exist rather than fabricating 0% or 100%', () => {
    assert.equal(calculateActivityCompletionPercent([]), null);
    assert.equal(
      calculateActivityCompletionPercent([
        { isCompleted: true },
        { isCompleted: false },
        { isCompleted: true },
      ]),
      67,
    );
  });

  it('keeps estimatedReach strictly isolated from verified materials and verified contributions', () => {
    const summary = computeCampaignImpactSummary(
      32,
      21,
      [
        {
          id: 'act-1',
          campaignId: 'camp-1',
          title: { en: 'Workshop', ne: 'कार्यशाला' },
          description: { en: 'Desc', ne: 'विवरण' },
          activityDate: '2026-11-05',
          locationText: 'Biratnagar',
          isCompleted: true,
          materialsDistributedCount: 80,
          verifiedAttendanceCount: 21,
        },
        {
          id: 'act-2',
          campaignId: 'camp-1',
          title: { en: 'Cleanup', ne: 'सरसफाइ' },
          description: { en: 'Desc', ne: 'विवरण' },
          activityDate: '2026-11-20',
          locationText: 'Biratnagar',
          isCompleted: false,
          materialsDistributedCount: 0,
          verifiedAttendanceCount: 0,
        },
      ],
      [
        {
          id: 'imp-1',
          campaignId: 'camp-1',
          metricType: 'estimated_reach',
          evidenceTier: 'estimated_reach',
          numericValue: 1800,
          unitLabel: { en: 'listeners', ne: 'श्रोता' },
          sourceSummary: 'FM radio broadcast coverage',
          verificationStatus: 'pending',
          recordedAt: '2026-11-06T00:00:00Z',
        },
        {
          id: 'imp-2',
          campaignId: 'camp-1',
          metricType: 'materials_distributed',
          evidenceTier: 'independently_verified',
          numericValue: 80,
          unitLabel: { en: 'booklets', ne: 'पुस्तिका' },
          sourceSummary: 'Ward receipt signed',
          verificationStatus: 'verified',
          recordedAt: '2026-11-06T00:00:00Z',
        },
        {
          id: 'imp-3',
          campaignId: 'camp-1',
          metricType: 'materials_distributed',
          evidenceTier: 'actual_recorded',
          numericValue: 500,
          unitLabel: { en: 'booklets', ne: 'पुस्तिका' },
          sourceSummary: 'Unverified rejected claim',
          verificationStatus: 'rejected',
          recordedAt: '2026-11-07T00:00:00Z',
        },
      ],
    );

    assert.equal(summary.registeredParticipants, 32);
    assert.equal(summary.verifiedParticipants, 21);
    assert.equal(summary.activityCompletionPercent, 50);
    assert.equal(summary.materialsDistributed, 80);
    assert.equal(summary.verifiedMaterialsDistributed, 80);
    assert.equal(summary.estimatedReach, 1800);
  });
});

describe('public filtering, join eligibility, and impact dashboard aggregation', () => {
  it('excludes draft and cancelled campaigns from public queries and aggregates only public impact', () => {
    const active = makeCampaign({ id: 'c1', slug: 'c1', status: 'active' });
    const draft = makeCampaign({ id: 'c2', slug: 'c2', status: 'draft' });
    const cancelled = makeCampaign({ id: 'c3', slug: 'c3', status: 'cancelled' });
    const completed = makeCampaign({
      id: 'c4',
      slug: 'c4',
      status: 'completed',
      categoryId: 'educationLiteracy',
      categorySlug: 'education-literacy',
      locationProvince: 'Bagmati',
    });

    const result = queryPublicCampaigns([active, draft, cancelled, completed], {}, 'en', 'preview');
    assert.equal(result.items.length, 2);
    assert.deepEqual(
      result.items.map((item) => item.id),
      ['c1', 'c4'],
    );

    const dashboard = aggregatePlatformImpactDashboard([active, draft, cancelled, completed], 'preview');
    assert.equal(dashboard.totals.publicCampaigns, 2);
    assert.equal(dashboard.totals.registeredParticipants, 48);
    assert.equal(dashboard.byProvince.length, 2);
  });

  it('enforces join eligibility for upcoming/active status, duplicate prevention, and capacity limits', () => {
    const open = makeCampaign({ status: 'upcoming', maxParticipants: 30 });
    assert.equal(isCampaignEligibleToJoin(open, false).eligible, true);
    assert.equal(isCampaignEligibleToJoin(open, true).reason, 'alreadyJoined');

    const full = makeCampaign({
      status: 'active',
      maxParticipants: 24,
    });
    assert.equal(isCampaignEligibleToJoin(full, false).reason, 'capacityReached');

    const completed = makeCampaign({ status: 'completed' });
    assert.equal(isCampaignEligibleToJoin(completed, false).reason, 'closed');
  });
});
