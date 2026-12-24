import type {
  ContentArticleRecord,
  ContentPosterRecord,
  ContentTag,
} from '../types/content';
import { estimateReadingTime } from '../utils/content';

/** Shared preview tag definitions clearly flagged for pre-Supabase reading and filter checks. */
export const PREVIEW_TAGS: readonly ContentTag[] = [
  { id: 'tag-literacy', slug: 'literacy', label: { en: 'Literacy', ne: 'साक्षरता' } },
  { id: 'tag-rights', slug: 'rights', label: { en: 'Equal Rights', ne: 'समान अधिकार' } },
  { id: 'tag-safety', slug: 'safety', label: { en: 'Safety', ne: 'सुरक्षा' } },
  { id: 'tag-climate', slug: 'climate', label: { en: 'Climate', ne: 'जलवायु' } },
  { id: 'tag-governance', slug: 'governance', label: { en: 'Civic Duty', ne: 'नागरिक दायित्व' } },
];

const educationEnBlocks = [
  {
    type: 'paragraph' as const,
    text: 'Foundational literacy gives families practical independence when reading public notices, school updates, health instructions, and digital messages.',
  },
  {
    type: 'heading' as const,
    level: 2 as const,
    text: 'Three practical habits for home learning',
  },
  {
    type: 'list' as const,
    ordered: true,
    items: [
      'Set aside fifteen quiet minutes each evening to read aloud together in Nepali or your mother tongue.',
      'Practice verifying unfamiliar online links with a trusted teacher or parent before forwarding messages.',
      'Keep a small notebook for household letters, school calendars, and community announcements.',
    ],
  },
  {
    type: 'quote' as const,
    text: 'Reading is not only a classroom skill; it is the doorway to informed participation in community life.',
    attribution: 'Preview Editorial Guide',
  },
  {
    type: 'image' as const,
    src: '/src/assets/images/cat_education_literacy_1798090214009.jpg',
    alt: 'Flat woodblock illustration of an open book, brass inkwell, and foothills visible through a school window.',
    caption: 'Fig. 1 — Flat archival illustration representing foundational literacy.',
  },
];

const educationNeBlocks = [
  {
    type: 'paragraph' as const,
    text: 'आधारभूत साक्षरताले परिवारहरूलाई सार्वजनिक सूचना, विद्यालयको खबर, स्वास्थ्य निर्देशन र डिजिटल सन्देश बुझ्न व्यावहारिक आत्मनिर्भरता दिन्छ।',
  },
  {
    type: 'heading' as const,
    level: 2 as const,
    text: 'घरमै सिकाइका तीन व्यावहारिक अभ्यास',
  },
  {
    type: 'list' as const,
    ordered: true,
    items: [
      'प्रत्येक साँझ पन्ध्र मिनेट नेपाली वा मातृभाषामा सँगै पढ्ने समय छुट्याउनुहोस्।',
      'अपरिचित अनलाइन लिंक वा सन्देश अगाडि पठाउनुअघि शिक्षक वा अभिभावकसँग पुष्टि गर्नुहोस्।',
      'विद्यालयको पात्रो र सामुदायिक सूचनाहरू राख्न एउटा सानो नोटबुक प्रयोग गर्नुहोस्।',
    ],
  },
  {
    type: 'quote' as const,
    text: 'पढाइ कक्षाकोठामा सीमित सीप होइन; यो सचेत सामुदायिक सहभागिताको प्रवेशद्वार हो।',
    attribution: 'नमूना सम्पादकीय मार्गदर्शिका',
  },
  {
    type: 'image' as const,
    src: '/src/assets/images/cat_education_literacy_1798090214009.jpg',
    alt: 'हिमाली फेदी देखिने विद्यालयको झ्याल, खुला किताब र मसीदानीको समतल चित्रण।',
    caption: 'चित्र १ — आधारभूत साक्षरताको प्रतीक समतल चित्रण।',
  },
];

const womensEnBlocks = [
  {
    type: 'paragraph' as const,
    text: 'Fair access to citizenship records, education, economic opportunity, and community decision-making strengthens every household across Nepal.',
  },
  {
    type: 'heading' as const,
    level: 2 as const,
    text: 'Supporting dignity and equal voice',
  },
  {
    type: 'list' as const,
    ordered: false,
    items: [
      'Encourage equal participation of women and men in ward-level meetings and school committees.',
      'Share clear, accurate information on workplace fairness and legal protections.',
      'Challenge everyday stereotypes respectfully within families and local groups.',
    ],
  },
  {
    type: 'quote' as const,
    text: 'Inclusive communities make stronger decisions when every voice is heard with equal respect.',
    attribution: 'Preview Civic Brief',
  },
];

const womensNeBlocks = [
  {
    type: 'paragraph' as const,
    text: 'नागरिकता, शिक्षा, आर्थिक अवसर र सामुदायिक निर्णय प्रक्रियामा समान पहुँचले नेपालका हरेक परिवारलाई सबल बनाउँछ।',
  },
  {
    type: 'heading' as const,
    level: 2 as const,
    text: 'सम्मान र समान आवाजको प्रवर्द्धन',
  },
  {
    type: 'list' as const,
    ordered: false,
    items: [
      'वडा तहका बैठक र विद्यालय समितिहरूमा महिला तथा पुरुषको समान सहभागिता प्रोत्साहित गर्नुहोस्।',
      'कार्यस्थल समानता र कानुनी सुरक्षासम्बन्धी स्पष्ट र सही जानकारी साझा गर्नुहोस्।',
      'परिवार र समुदायभित्र हुने विभेदपूर्ण धारणामा मर्यादित संवादमार्फत सुधार ल्याउनुहोस्।',
    ],
  },
  {
    type: 'quote' as const,
    text: 'हरेक आवाजलाई समान सम्मानका साथ सुन्दा समुदायका निर्णयहरू अझ बलियो हुन्छन्।',
    attribution: 'नमूना नागरिक टिपोट',
  },
];

const climateEnBlocks = [
  {
    type: 'paragraph' as const,
    text: 'Seasonal shifts affect mountain watersheds, hillside roads, agricultural cycles, and clean water reliability across both hill and Terai municipalities.',
  },
  {
    type: 'heading' as const,
    level: 2 as const,
    text: 'Household preparedness checklist',
  },
  {
    type: 'list' as const,
    ordered: false,
    items: [
      'Separate organic compostables from reusable plastics and hazardous batteries at home.',
      'Keep local drainage channels clear before monsoon rainfall peaks.',
      'Follow official early-warning advisories during heavy rain, landslide, or heatwave alerts.',
    ],
  },
];

const climateNeBlocks = [
    {
    type: 'paragraph' as const,
    text: 'मौसमी परिवर्तनले पहाड र तराई दुवै क्षेत्रका जलाधार, कृषि चक्र, सडक सुरक्षा र स्वच्छ खानेपानी आपूर्तिमा प्रत्यक्ष असर पार्छ।',
  },
  {
    type: 'heading' as const,
    level: 2 as const,
    text: 'घरेलु पूर्वतयारी जाँचसूची',
  },
  {
    type: 'list' as const,
    ordered: false,
    items: [
      'घरमै कुहिने फोहोर, पुनःप्रयोग हुने प्लास्टिक र ब्याट्रीजस्ता जोखिमयुक्त वस्तु अलग राख्नुहोस्।',
      'मनसुन तीव्र हुनुअघि नाली र पानी निकासका मार्ग सफा राख्नुहोस्।',
      'भारी वर्षा, पहिरो वा तातो हावाको समयमा आधिकारिक पूर्वसूचना पालना गर्नुहोस्।',
    ],
  },
];

const civicEnBlocks = [
  {
    type: 'paragraph' as const,
    text: 'Civic responsibility begins with staying informed about local services, participating peacefully in public consultations, and checking information before sharing it.',
  },
  {
    type: 'heading' as const,
    level: 2 as const,
    text: 'Participating constructively in local governance',
  },
  {
    type: 'list' as const,
    ordered: true,
    items: [
      'Read posted ward notices and annual planning schedules carefully.',
      'Bring practical, community-wide suggestions to open public hearings.',
      'Verify viral claims against official municipal or institutional notices before repeating them.',
    ],
  },
];

const civicNeBlocks = [
  {
    type: 'paragraph' as const,
    text: 'स्थानीय सेवाबारे सचेत रहनु, सार्वजनिक परामर्शमा शान्तिपूर्ण सहभागी हुनु र जानकारी साझा गर्नुअघि पुष्टि गर्नु नागरिक दायित्वको सुरुवात हो।',
  },
  {
    type: 'heading' as const,
    level: 2 as const,
    text: 'स्थानीय सुशासनमा रचनात्मक सहभागिता',
  },
  {
    type: 'list' as const,
    ordered: true,
    items: [
      'वडामा टाँसिएका सार्वजनिक सूचना र वार्षिक योजना तालिका ध्यानपूर्वक पढ्नुहोस्।',
      'खुला सार्वजनिक सुनुवाइमा सामुदायिक हितका व्यावहारिक सुझाव राख्नुहोस्।',
      'सामाजिक सञ्जालका दाबीहरू साझा गर्नुअघि आधिकारिक सूचनाबाट पुष्टि गर्नुहोस्।',
    ],
  },
];

/**
 * Clearly marked preview sample articles used strictly when Supabase is unconfigured.
 * Includes one unpublished draft entry so public filtering guarantees can be tested directly.
 */
export const PREVIEW_ARTICLES: readonly ContentArticleRecord[] = [
  {
    id: 'preview-art-1',
    slug: 'building-everyday-literacy-at-home',
    categorySlug: 'education-literacy',
    tagSlugs: ['literacy', 'safety'],
    authorName: 'Preview Editorial Desk',
    authorRole: { en: 'Sample Content Author', ne: 'नमूना सामग्री लेखक' },
    isFeatured: true,
    coverImagePath: '/src/assets/images/cat_education_literacy_1798090214009.jpg',
    coverImageAlt: {
      en: 'Flat woodblock illustration representing education and literacy in Nepal.',
      ne: 'नेपालमा शिक्षा र साक्षरताको प्रतीक समतल चित्रण।',
    },
    status: 'published',
    publishedAt: '2026-11-12T04:00:00Z',
    isPreviewSample: true,
    translations: {
      en: {
        locale: 'en',
        title: 'Building Everyday Reading and Digital Literacy at Home',
        summary:
          'Simple evening routines that help students and families read public notices clearly and navigate online information safely.',
        blocks: educationEnBlocks,
        readingTimeMinutes: estimateReadingTime(educationEnBlocks),
      },
      ne: {
        locale: 'ne',
        title: 'घरमै दैनिक पठन र डिजिटल साक्षरताको विकास',
        summary:
          'विद्यार्थी र परिवारलाई सार्वजनिक सूचना सहजै बुझ्न र अनलाइन जानकारी सुरक्षित रूपमा प्रयोग गर्न सहयोग गर्ने सरल अभ्यासहरू।',
        blocks: educationNeBlocks,
        readingTimeMinutes: estimateReadingTime(educationNeBlocks),
      },
    },
  },
  {
    id: 'preview-art-2',
    slug: 'equal-voice-in-community-life',
    categorySlug: 'womens-rights',
    tagSlugs: ['rights', 'governance'],
    authorName: 'Preview Editorial Desk',
    authorRole: { en: 'Sample Content Author', ne: 'नमूना सामग्री लेखक' },
    isFeatured: true,
    coverImagePath: '/src/assets/images/cat_womens_rights_1798090214138.jpg',
    coverImageAlt: {
      en: 'Flat woodblock illustration of balanced scales and rhododendrons inside a woven dhaka border.',
      ne: 'ढाका बुट्टाको किनाराभित्र सन्तुलित तराजु र लालीगुराँसको समतल चित्रण।',
    },
    status: 'published',
    publishedAt: '2026-11-08T04:00:00Z',
    isPreviewSample: true,
    translations: {
      en: {
        locale: 'en',
        title: 'Advancing Equal Voice and Opportunity in Community Life',
        summary:
          'How local committees, schools, and families strengthen fairness through respectful participation and shared rights awareness.',
        blocks: womensEnBlocks,
        readingTimeMinutes: estimateReadingTime(womensEnBlocks),
      },
      ne: {
        locale: 'ne',
        title: 'सामुदायिक जीवनमा समान आवाज र अवसरको प्रवर्द्धन',
        summary:
          'सम्मानजनक सहभागिता र अधिकार सचेतनामार्फत स्थानीय समिति, विद्यालय र परिवारमा निष्पक्षता बढाउने उपायहरू।',
        blocks: womensNeBlocks,
        readingTimeMinutes: estimateReadingTime(womensNeBlocks),
      },
    },
  },
  {
    id: 'preview-art-3',
    slug: 'community-climate-and-watershed-care',
    categorySlug: 'environment-climate',
    tagSlugs: ['climate', 'safety'],
    authorName: 'Preview Editorial Desk',
    authorRole: { en: 'Sample Content Author', ne: 'नमूना सामग्री लेखक' },
    isFeatured: false,
    coverImagePath: '/src/assets/images/cat_environment_climate_1798090215320.jpg',
    coverImageAlt: {
      en: 'Flat woodblock illustration of terraced hills, pine trees, and a winding river.',
      ne: 'हिमाली कान्ला, सल्लाका रुख र नदीको समतल चित्रण।',
    },
    status: 'published',
    publishedAt: '2026-10-29T04:00:00Z',
    isPreviewSample: true,
    translations: {
      en: {
        locale: 'en',
        title: 'Preparing Households for Seasonal Climate Shifts',
        summary:
          'Practical steps for waste sorting, watershed care, and early-warning readiness before monsoon and dry seasons.',
        blocks: climateEnBlocks,
        readingTimeMinutes: estimateReadingTime(climateEnBlocks),
      },
      ne: {
        locale: 'ne',
        title: 'मौसमी जलवायु परिवर्तनका लागि घरेलु पूर्वतयारी',
        summary:
          'मनसुन र सुख्खा मौसमअघि फोहोर वर्गीकरण, जलाधार संरक्षण र पूर्वसूचना तयारीका व्यावहारिक कदमहरू।',
        blocks: climateNeBlocks,
        readingTimeMinutes: estimateReadingTime(climateNeBlocks),
      },
    },
  },
  {
    id: 'preview-art-4',
    slug: 'participating-in-local-ward-planning',
    categorySlug: 'civic-rights',
    tagSlugs: ['governance', 'rights'],
    authorName: 'Preview Editorial Desk',
    authorRole: { en: 'Sample Content Author', ne: 'नमूना सामग्री लेखक' },
    isFeatured: false,
    coverImagePath: '/src/assets/images/cat_civic_rights_1798090215646.jpg',
    coverImageAlt: {
      en: 'Flat woodblock illustration of a civic building, ballot envelope, and leaf wreath.',
      ne: 'नागरिक भवन, मतपत्र खाम र पातको घेराको समतल चित्रण।',
    },
    status: 'published',
    publishedAt: '2026-10-20T04:00:00Z',
    isPreviewSample: true,
    translations: {
      en: {
        locale: 'en',
        title: 'A Practical Guide to Local Ward Participation',
        summary:
          'How citizens read public planning notices, attend community consultations, and verify information responsibly.',
        blocks: civicEnBlocks,
        readingTimeMinutes: estimateReadingTime(civicEnBlocks),
      },
      ne: {
        locale: 'ne',
        title: 'स्थानीय वडा सहभागिताको व्यावहारिक मार्गदर्शिका',
        summary:
          'नागरिकहरूले सार्वजनिक योजना सूचना कसरी पढ्ने, सामुदायिक परामर्शमा सहभागी हुने र जानकारी कसरी पुष्टि गर्ने।',
        blocks: civicNeBlocks,
        readingTimeMinutes: estimateReadingTime(civicNeBlocks),
      },
    },
  },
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
