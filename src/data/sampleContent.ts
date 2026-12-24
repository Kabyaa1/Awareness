import type {
  ContentArticleRecord,
  ContentPosterRecord,
  ContentTag,
} from '../types/content';
import { EDUCATION_LITERACY_ARTICLES } from './sampleArticles/educationLiteracy';
import { WOMENS_RIGHTS_ARTICLES } from './sampleArticles/womensRights';
import { CHILD_RIGHTS_ARTICLES } from './sampleArticles/childRights';
import { ENVIRONMENT_CLIMATE_ARTICLES } from './sampleArticles/environmentClimate';
import { CIVIC_RIGHTS_ARTICLES } from './sampleArticles/civicRights';

/** Shared preview tag definitions aligned with seeded PostgreSQL taxonomy tags. */
export const PREVIEW_TAGS: readonly ContentTag[] = [
  { id: 'tag-literacy', slug: 'literacy', label: { en: 'Literacy', ne: 'साक्षरता' } },
  {
    id: 'tag-digital-safety',
    slug: 'digital-safety',
    label: { en: 'Digital Safety', ne: 'डिजिटल सुरक्षा' },
  },
  { id: 'tag-rights', slug: 'rights', label: { en: 'Equal Rights', ne: 'समान अधिकार' } },
  { id: 'tag-safety', slug: 'safety', label: { en: 'Safety', ne: 'सुरक्षा' } },
  { id: 'tag-climate', slug: 'climate', label: { en: 'Climate', ne: 'जलवायु' } },
  { id: 'tag-water', slug: 'water', label: { en: 'Water & Forests', ne: 'पानी र वन' } },
  { id: 'tag-governance', slug: 'governance', label: { en: 'Civic Duty', ne: 'नागरिक दायित्व' } },
  { id: 'tag-community', slug: 'community', label: { en: 'Community Care', ne: 'सामुदायिक हेरचाह' } },
];

/**
 * 50 realistic bilingual sample articles (10 published per each of the 5 primary categories)
 * marked with `isInitialSample: true` for transparent administrator identification in CMS,
 * plus 1 internal unpublished draft entry preserved for visibility-filtering verification.
 */
export const PREVIEW_ARTICLES: readonly ContentArticleRecord[] = [
  ...EDUCATION_LITERACY_ARTICLES,
  ...WOMENS_RIGHTS_ARTICLES,
  ...CHILD_RIGHTS_ARTICLES,
  ...ENVIRONMENT_CLIMATE_ARTICLES,
  ...CIVIC_RIGHTS_ARTICLES,

  // Internal unpublished test guard (never shown publicly; verifies published-only enforcement)
  {
    id: 'preview-art-draft-hidden',
    slug: 'internal-unpublished-draft',
    categorySlug: 'child-rights',
    tagSlugs: ['safety'],
    authorName: 'Internal Editor',
    authorRole: { en: 'Editorial Draft', ne: 'सम्पादकीय मस्यौदा' },
    isFeatured: false,
    coverImagePath: null,
    coverImageAlt: null,
    status: 'draft',
    publishedAt: null,
    isPreviewSample: true,
    isInitialSample: false,
    translations: {
      en: {
        locale: 'en',
        title: 'Unpublished Draft Article',
        summary: 'Must never appear in public listings or detail routes.',
        blocks: [],
        readingTimeMinutes: 1,
      },
    },
  },
];

/** Clearly marked preview sample educational posters including one non-downloadable asset. */
export const PREVIEW_POSTERS: readonly ContentPosterRecord[] = [
  {
    id: 'preview-poster-1',
    slug: 'safe-schools-and-daily-reading',
    categorySlug: 'education-literacy',
    tagSlugs: ['literacy'],
    title: {
      en: 'Read Together Every Day',
      ne: 'हरेक दिन सँगै पढौं',
    },
    description: {
      en: 'Bilingual family reminder encouraging calm reading time and safe digital habits at home.',
      ne: 'घरमै पढ्ने बानी र सुरक्षित डिजिटल अभ्यासलाई प्रोत्साहन गर्ने द्विभाषी पोस्टर।',
    },
    altText: {
      en: 'Educational poster illustration featuring an open book, brass inkwell, and Himalayan hills framed by a school window.',
      ne: 'विद्यालयको झ्याल, खुला किताब र मसीदानी देखिने शैक्षिक पोस्टर चित्रण।',
    },
    imagePath: '/src/assets/images/cat_education_literacy_1798090214009.jpg',
    thumbnailPath: '/src/assets/images/cat_education_literacy_1798090214009.jpg',
    mimeType: 'image/jpeg',
    fileSizeBytes: 245760,
    aspectRatio: '4:3',
    localeCode: 'bilingual',
    allowPublicDownload: true,
    status: 'published',
    publishedAt: '2026-11-10T04:00:00Z',
    isPreviewSample: true,
  },
  {
    id: 'preview-poster-2',
    slug: 'dignity-and-equal-opportunity',
    categorySlug: 'womens-rights',
    tagSlugs: ['rights'],
    title: {
      en: 'Equal Rights, Shared Strength',
      ne: 'समान अधिकार, साझा शक्ति',
    },
    description: {
      en: 'Community hall poster highlighting mutual respect, equal opportunity, and women’s participation.',
      ne: 'आपसी सम्मान, समान अवसर र महिला सहभागिता प्रवर्द्धन गर्ने सामुदायिक पोस्टर।',
    },
    altText: {
      en: 'Poster artwork showing balanced scales and blooming rhododendrons framed by a Nepali dhaka pattern.',
      ne: 'ढाका बुट्टाको किनाराभित्र सन्तुलित तराजु र लालीगुराँस देखिने पोस्टर चित्रण।',
    },
    imagePath: '/src/assets/images/cat_womens_rights_1798090214138.jpg',
    thumbnailPath: '/src/assets/images/cat_womens_rights_1798090214138.jpg',
    mimeType: 'image/jpeg',
    fileSizeBytes: 286720,
    aspectRatio: '4:3',
    localeCode: 'bilingual',
    allowPublicDownload: true,
    status: 'published',
    publishedAt: '2026-11-05T04:00:00Z',
    isPreviewSample: true,
  },
  {
    id: 'preview-poster-3',
    slug: 'safe-childhood-community-pledge',
    categorySlug: 'child-rights',
    tagSlugs: ['safety', 'rights'],
    title: {
      en: 'Every Child Deserves Safety',
      ne: 'हरेक बालबालिकालाई सुरक्षित वातावरण',
    },
    description: {
      en: 'Visual guide reminding communities to nurture safe, caring learning and family environments for children.',
      ne: 'बालबालिकाका लागि सुरक्षित र स्नेहपूर्ण पारिवारिक तथा विद्यालय वातावरण निर्माण गर्ने सन्देशमूलक पोस्टर।',
    },
    altText: {
      en: 'Poster artwork depicting a traditional Nepali roof sheltering a paper kite, young plant, and protective hands.',
      ne: 'परम्परागत नेपाली छानामुनि चङ्गा, बिरुवा र सुरक्षात्मक हात देखिने पोस्टर चित्रण।',
    },
    imagePath: '/src/assets/images/cat_child_protection_1798090214479.jpg',
    thumbnailPath: '/src/assets/images/cat_child_protection_1798090214479.jpg',
    mimeType: 'image/jpeg',
    fileSizeBytes: 235520,
    aspectRatio: '4:3',
    localeCode: 'bilingual',
    allowPublicDownload: true,
    status: 'published',
    publishedAt: '2026-10-28T04:00:00Z',
    isPreviewSample: true,
  },
  {
    id: 'preview-poster-4',
    slug: 'protect-watersheds-preview-only',
    categorySlug: 'environment-climate',
    tagSlugs: ['climate'],
    title: {
      en: 'Care for Rivers and Forests',
      ne: 'नदी र वनको संरक्षण गरौं',
    },
    description: {
      en: 'Preview-only watershed conservation poster demonstrating download permission gating before final print approval.',
      ne: 'अन्तिम छपाइ स्वीकृतिअघि डाउनलोड अनुमति नियन्त्रण देखाउने पूर्वावलोकन-मात्र पोस्टर।',
    },
    altText: {
      en: 'Poster illustration showing terraced hillsides, evergreen pines, and a clean flowing mountain river.',
      ne: 'हिमाली कान्ला, सल्लाका रुख र सफा बग्दो नदी देखिने पोस्टर चित्रण।',
    },
    imagePath: '/src/assets/images/cat_environment_climate_1798090215320.jpg',
    thumbnailPath: '/src/assets/images/cat_environment_climate_1798090215320.jpg',
    mimeType: 'image/jpeg',
    fileSizeBytes: 262144,
    aspectRatio: '4:3',
    localeCode: 'bilingual',
    allowPublicDownload: false,
    status: 'published',
    publishedAt: '2026-10-22T04:00:00Z',
    isPreviewSample: true,
  },
];
