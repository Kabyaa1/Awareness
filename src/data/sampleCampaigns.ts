import type { CampaignParticipationRecord, CampaignRecord } from '../types/campaigns';
import { computeCampaignImpactSummary } from '../utils/campaigns';

/**
 * Clearly marked preview sample campaigns used strictly when Supabase is unconfigured
 * or Phase 6 migrations have not yet been applied. Includes one draft record to verify
 * strict public exclusion across listings and impact totals.
 */
const RAW_PREVIEW_CAMPAIGNS: Omit<CampaignRecord, 'impactSummary'>[] = [
  {
    id: 'preview-camp-1',
    slug: 'bagmati-family-literacy-circles-2026',
    categoryId: 'educationLiteracy',
    categorySlug: 'education-literacy',
    organizationId: 'preview-org-literacy',
    organizationName: 'Bagmati Community Reading Network (Preview)',
    createdBy: 'preview-creator-1',
    coverImagePath: '/src/assets/images/cat_education_literacy_1798090214009.jpg',
    startDate: '2026-11-01',
    endDate: '2027-01-15',
    locationProvince: 'Bagmati',
    locationDistrict: 'Lalitpur',
    locationSummary: 'Patan Ward 9 Community Reading Center & Partner Schools',
    isOnline: false,
    status: 'active',
    participationRequiresVerification: true,
    maxParticipants: 150,
    publishedAt: '2026-10-20T04:00:00Z',
    createdAt: '2026-10-15T04:00:00Z',
    isPreviewSample: true,
    translations: {
      en: {
        locale: 'en',
        title: 'Evening Family Reading & Digital Safety Circles',
        description:
          'A ward-level campaign partnering with local community libraries in Lalitpur to run guided evening reading circles and safe online information verification workshops for students and parents.',
        objectives: [
          'Host 6 bilingual family reading workshops across 3 municipal wards.',
          'Distribute printed Nepali-English literacy and online safety booklets to participating households.',
          'Train community volunteers to verify public school notices and health announcements safely.',
        ],
        participationInfo:
          'Open to parents, youth volunteers, and educators. Sessions run every Saturday 4:00 PM – 5:30 PM at Ward 9 Reading Center.',
        coverImageAlt:
          'Illustration of an open book, brass inkwell, and Himalayan hills framed by a classroom window.',
      },
      ne: {
        locale: 'ne',
        title: 'साँझको पारिवारिक पठन तथा डिजिटल सुरक्षा अभियान',
        description:
          'ललितपुरका स्थानीय सामुदायिक पुस्तकालयहरूसँगको सहकार्यमा विद्यार्थी र अभिभावकका लागि निर्देशित पठन समूह तथा सुरक्षित अनलाइन जानकारी प्रमाणीकरण कार्यशाला सञ्चालन गर्ने वडा-स्तरीय अभियान।',
        objectives: [
          'तीन वटा वडामा ६ वटा द्विभाषी पारिवारिक पठन कार्यशाला सञ्चालन गर्ने।',
          'सहभागी परिवारहरूलाई नेपाली–अङ्ग्रेजी साक्षरता र अनलाइन सुरक्षा पुस्तिका वितरण गर्ने।',
          'सामुदायिक स्वयंसेवकलाई सार्वजनिक सूचना सुरक्षित रूपमा पुष्टि गर्ने तालिम दिने।',
        ],
        participationInfo:
          'अभिभावक, युवा स्वयंसेवक तथा शिक्षकका लागि खुला। प्रत्येक शनिबार दिउँसो ४:०० देखि ५:३० बजेसम्म वडा ९ पठन केन्द्रमा सत्र सञ्चालन हुन्छ।',
        coverImageAlt: 'हिमाली फेदी देखिने विद्यालयको झ्याल, खुला किताब र मसीदानीको चित्रण।',
      },
    },
    resources: [
      {
        id: 'res-art-1',
        resourceType: 'article',
        slug: 'building-everyday-literacy-at-home',
        title: {
          en: 'Building Everyday Reading and Digital Literacy at Home',
          ne: 'घरमै दैनिक पठन र डिजिटल साक्षरताको विकास',
        },
      },
      {
        id: 'res-poster-1',
        resourceType: 'poster',
        slug: 'safe-schools-and-daily-reading',
        title: {
          en: 'Read Together Every Day',
          ne: 'हरेक दिन सँगै पढौं',
        },
      },
    ],
    activities: [
      {
        id: 'act-1-1',
        campaignId: 'preview-camp-1',
        title: {
          en: 'Ward 9 Opening Literacy & Digital Hygiene Circle',
          ne: 'वडा ९ उद्घाटन साक्षरता तथा डिजिटल सचेतना समूह',
        },
        description: {
          en: 'Parents and students practiced checking public school messages and took home bilingual reading kits.',
          ne: 'अभिभावक र विद्यार्थीले विद्यालय सूचनाको सत्यता जाँच्ने अभ्यास गरी द्विभाषी पठन सामग्री प्राप्त गरे।',
        },
        activityDate: '2026-11-07',
        locationText: 'Patan Ward 9 Reading Center',
        isCompleted: true,
        materialsDistributedCount: 140,
        verifiedAttendanceCount: 38,
      },
      {
        id: 'act-1-2',
        campaignId: 'preview-camp-1',
        title: {
          en: 'Volunteer Facilitator Orientation Workshop',
          ne: 'स्वयंसेवक सहजकर्ता अभिमुखीकरण कार्यशाला',
        },
        description: {
          en: 'Community volunteers reviewed bilingual facilitation guides and attendance sign-in procedures.',
          ne: 'सामुदायिक स्वयंसेवकहरूले द्विभाषी सहजीकरण निर्देशिका र उपस्थिति दर्ता प्रक्रियाको अभ्यास गरे।',
        },
        activityDate: '2026-11-21',
        locationText: 'Lalitpur Municipal Hall Annex',
        isCompleted: true,
        materialsDistributedCount: 95,
        verifiedAttendanceCount: 27,
      },
      {
        id: 'act-1-3',
        campaignId: 'preview-camp-1',
        title: {
          en: 'Closing Community Reading Showcase',
          ne: 'समापन सामुदायिक पठन प्रदर्शनी',
        },
        description: {
          en: 'Open family reading showcase and distribution of remaining printed guides.',
          ne: 'खुला पारिवारिक पठन प्रदर्शनी तथा बाँकी मुद्रित मार्गदर्शिका वितरण।',
        },
        activityDate: '2027-01-10',
        locationText: 'Patan Ward 9 Reading Center',
        isCompleted: false,
        materialsDistributedCount: 0,
        verifiedAttendanceCount: 0,
      },
    ],
    updates: [
      {
        id: 'upd-1-1',
        campaignId: 'preview-camp-1',
        title: {
          en: 'First two Saturday workshops completed with signed attendance logs',
          ne: 'हस्ताक्षरित उपस्थिति अभिलेखसहित सुरुवाती दुई शनिबार कार्यशाला सम्पन्न',
        },
        body: {
          en: 'Sixty-five participants attended across the November sessions and 235 bilingual booklets were documented on ward sign-off sheets.',
          ne: 'मंसिरका सत्रहरूमा ६५ जनाको उपस्थिति प्रमाणित भएको छ र वडा अभिलेखमा २३५ द्विभाषी पुस्तिका वितरण दर्ता गरिएको छ।',
        },
        publishedAt: '2026-11-24T09:00:00Z',
      },
    ],
    impactRecords: [
      {
        id: 'imp-1-1',
        campaignId: 'preview-camp-1',
        metricType: 'materials_distributed',
        evidenceTier: 'independently_verified',
        numericValue: 235,
        unitLabel: { en: 'printed booklets', ne: 'मुद्रित पुस्तिका' },
        sourceSummary: 'Signed distribution logs verified against Ward 9 Reading Center inventory.',
        verificationStatus: 'verified',
        recordedAt: '2026-11-24T10:00:00Z',
      },
      {
        id: 'imp-1-2',
        campaignId: 'preview-camp-1',
        metricType: 'organizational_contribution',
        evidenceTier: 'independently_verified',
        numericValue: 18,
        unitLabel: { en: 'volunteer facilitator hours', ne: 'स्वयंसेवक सहजीकरण घण्टा' },
        sourceSummary: 'Co-signed session timesheets from partner school library coordinators.',
        verificationStatus: 'verified',
        recordedAt: '2026-11-24T10:30:00Z',
      },
      {
        id: 'imp-1-3',
        campaignId: 'preview-camp-1',
        metricType: 'estimated_reach',
        evidenceTier: 'estimated_reach',
        numericValue: 900,
        unitLabel: { en: 'estimated radio & noticeboard audience', ne: 'अनुमानित रेडियो तथा सूचनापाटी पहुँच' },
        sourceSummary: 'Municipal FM notice broadcast coverage estimate (separate from verified attendance).',
        verificationStatus: 'pending',
        recordedAt: '2026-11-25T08:00:00Z',
      },
    ],
  },
  {
    id: 'preview-camp-2',
    slug: 'koshi-watershed-monsoon-readiness-2026',
    categoryId: 'environmentClimate',
    categorySlug: 'environment-climate',
    organizationId: 'preview-org-climate',
    organizationName: 'Sagarmatha Watershed Alliance (Preview)',
    createdBy: 'preview-creator-1',
    coverImagePath: '/src/assets/images/cat_environment_climate_1798090215320.jpg',
    startDate: '2026-08-10',
    endDate: '2026-10-18',
    locationProvince: 'Koshi',
    locationDistrict: 'Morang',
    locationSummary: 'Biratnagar Wards 3 & 4 Canal Corridor',
    isOnline: false,
    status: 'completed',
    participationRequiresVerification: true,
    maxParticipants: 120,
    publishedAt: '2026-08-01T04:00:00Z',
    createdAt: '2026-07-25T04:00:00Z',
    isPreviewSample: true,
    translations: {
      en: {
        locale: 'en',
        title: 'Koshi Watershed Care & Household Waste Segregation Drive',
        description:
          'Completed field campaign mobilizing neighborhood volunteers to clear storm drains, document composting practices, and share early-warning flood preparedness guides.',
        objectives: [
          'Clear 4 neighborhood drainage channels before monsoon peak flows.',
          'Deliver household waste-sorting demonstrations across 100 homes.',
          'Document municipal early-warning emergency contacts in ward hubs.',
        ],
        participationInfo:
          'Campaign activities have concluded. Impact verification records and field summaries remain publicly auditable below.',
        coverImageAlt: 'Terraced hillsides, pine trees, and a clean flowing river.',
      },
      ne: {
        locale: 'ne',
        title: 'कोशी जलाधार संरक्षण तथा घरेलु फोहोर वर्गीकरण अभियान',
        description:
          'बस्तीका नाली सफा राख्न, कम्पोस्ट मल अभ्यास विस्तार गर्न र बाढी पूर्वसूचना सामग्री साझा गर्न स्थानीय स्वयंसेवक परिचालन गरी सम्पन्न गरिएको क्षेत्रीय अभियान।',
        objectives: [
          'मनसुन उच्च वर्षाअघि ४ वटा टोलका पानी निकास नाली सफा राख्ने।',
          '१०० घरधुरीमा घरेलु फोहोर वर्गीकरणको व्यावहारिक प्रदर्शन गर्ने।',
          'वडा केन्द्रमा आपत्कालीन पूर्वसूचना सम्पर्क विवरण अद्यावधिक गर्ने।',
        ],
        participationInfo:
          'अभियानका गतिविधिहरू सम्पन्न भइसकेका छन्। प्रमाणित प्रभाव अभिलेख तथा क्षेत्रीय सारांश तल सार्वजनिक रूपमा हेर्न सकिन्छ।',
        coverImageAlt: 'हिमाली कान्ला, सल्लाका रुख र नदीको चित्रण।',
      },
    },
    resources: [
      {
        id: 'res-art-3',
        resourceType: 'article',
        slug: 'community-climate-and-watershed-care',
        title: {
          en: 'Preparing Households for Seasonal Climate Shifts',
          ne: 'मौसमी जलवायु परिवर्तनका लागि घरेलु पूर्वतयारी',
        },
      },
      {
        id: 'res-poster-4',
        resourceType: 'poster',
        slug: 'protect-watersheds-preview-only',
        title: {
          en: 'Care for Rivers and Forests',
          ne: 'नदी र वनको संरक्षण गरौं',
        },
      },
    ],
    activities: [
      {
        id: 'act-2-1',
        campaignId: 'preview-camp-2',
        title: {
          en: 'Canal Corridor Drain Clearing Day',
          ne: 'नहर तथा नाली सरसफाइ दिवस',
        },
        description: {
          en: 'Neighborhood volunteers cleared blockages and collected sorted recyclables.',
          ne: 'स्थानीय स्वयंसेवकहरूले अवरोध हटाई पुनःप्रयोगयोग्य सामग्री संकलन गरे।',
        },
        activityDate: '2026-08-22',
        locationText: 'Biratnagar Ward 3',
        isCompleted: true,
        materialsDistributedCount: 160,
        verifiedAttendanceCount: 52,
      },
      {
        id: 'act-2-2',
        campaignId: 'preview-camp-2',
        title: {
          en: 'Ward Composting & Preparedness Closing Review',
          ne: 'वडा कम्पोस्टिङ तथा पूर्वतयारी समापन समीक्षा',
        },
        description: {
          en: 'Documented household sorting follow-ups and published final verification records.',
          ne: 'घरधुरी फोहोर वर्गीकरण अनुगमन गरी अन्तिम प्रमाणित अभिलेख प्रकाशन गरियो।',
        },
        activityDate: '2026-10-15',
        locationText: 'Biratnagar Ward 4 Community Hall',
        isCompleted: true,
        materialsDistributedCount: 120,
        verifiedAttendanceCount: 44,
      },
    ],
    updates: [
      {
        id: 'upd-2-1',
        campaignId: 'preview-camp-2',
        title: {
          en: 'Final campaign completion & audit sign-off recorded',
          ne: 'अभियानको अन्तिम समापन तथा परीक्षण स्वीकृति अभिलेखित',
        },
        body: {
          en: 'Both scheduled watershed activities finished cleanly with 96 cumulative verified attendance records and 280 preparedness cards distributed.',
          ne: 'निर्धारित दुवै जलाधार गतिविधि सम्पन्न भई ९६ प्रमाणित उपस्थिति तथा २८० पूर्वतयारी कार्ड वितरण प्रमाणित गरिएको छ।',
        },
        publishedAt: '2026-10-20T06:00:00Z',
      },
    ],
    impactRecords: [
      {
        id: 'imp-2-1',
        campaignId: 'preview-camp-2',
        metricType: 'materials_distributed',
        evidenceTier: 'independently_verified',
        numericValue: 280,
        unitLabel: { en: 'preparedness cards', ne: 'पूर्वतयारी कार्ड' },
        sourceSummary: 'Audited against ward emergency committee household sign-off register.',
        verificationStatus: 'verified',
        recordedAt: '2026-10-19T12:00:00Z',
      },
      {
        id: 'imp-2-2',
        campaignId: 'preview-camp-2',
        metricType: 'organizational_contribution',
        evidenceTier: 'actual_recorded',
        numericValue: 12,
        unitLabel: { en: 'compost bin kits supplied', ne: 'कम्पोस्ट डस्टबिन किट' },
        sourceSummary: 'Organizer equipment dispatch receipt awaiting administrator audit.',
        verificationStatus: 'pending',
        recordedAt: '2026-10-19T14:00:00Z',
      },
      {
        id: 'imp-2-3',
        campaignId: 'preview-camp-2',
        metricType: 'estimated_reach',
        evidenceTier: 'estimated_reach',
        numericValue: 1450,
        unitLabel: { en: 'estimated ward household reach', ne: 'अनुमानित वडा परिवार पहुँच' },
        sourceSummary: 'Public banner visibility estimate; excluded from verified metrics.',
        verificationStatus: 'pending',
        recordedAt: '2026-10-20T04:00:00Z',
      },
    ],
  },
  {
    id: 'preview-camp-3',
    slug: 'lumbini-womens-ward-leadership-series',
    categoryId: 'womensRights',
    categorySlug: 'womens-rights',
    organizationId: 'preview-org-women',
    organizationName: 'Lumbini Women Civic Forum (Preview)',
    createdBy: 'preview-creator-2',
    coverImagePath: '/src/assets/images/cat_womens_rights_1798090214138.jpg',
    startDate: '2027-01-12',
    endDate: '2027-02-28',
    locationProvince: 'Lumbini',
    locationDistrict: 'Rupandehi',
    locationSummary: 'Butwal & Tilottama Ward Meeting Centers',
    isOnline: false,
    status: 'upcoming',
    participationRequiresVerification: false,
    maxParticipants: 90,
    publishedAt: '2026-12-01T04:00:00Z',
    createdAt: '2026-11-28T04:00:00Z',
    isPreviewSample: true,
    translations: {
      en: {
        locale: 'en',
        title: 'Women’s Civic Participation & Equal Access Dialogue',
        description:
          'Upcoming regional workshops equipping women community members with practical knowledge on ward committee participation, citizenship documentation, and workplace fairness.',
        objectives: [
          'Conduct 4 interactive ward dialogue circles across Rupandehi.',
          'Provide plain-language legal rights & public consultation guides in Nepali and English.',
        ],
        participationInfo:
          'Registration is open for citizens and community representatives in Lumbini Province. Materials are provided on arrival.',
        coverImageAlt: 'Balanced scales and blooming rhododendrons framed by traditional Nepali dhaka trim.',
      },
      ne: {
        locale: 'ne',
        title: 'महिला नागरिक सहभागिता तथा समान पहुँच संवाद शृङ्खला',
        description:
          'वडा समिति सहभागिता, नागरिकता अभिलेख तथा कार्यस्थल समानताबारे व्यावहारिक जानकारी प्रदान गर्ने आगामी क्षेत्रीय संवाद कार्यशाला।',
        objectives: [
          'रुपन्देहीका विभिन्न वडामा ४ वटा अन्तरक्रियात्मक संवाद सत्र सञ्चालन गर्ने।',
          'नेपाली र अङ्ग्रेजीमा सरल कानुनी अधिकार तथा सार्वजनिक परामर्श मार्गदर्शिका उपलब्ध गराउने।',
        ],
        participationInfo:
          'लुम्बिनी प्रदेशका नागरिक तथा सामुदायिक प्रतिनिधिहरूका लागि दर्ता खुला छ। सामग्री कार्यक्रम स्थलमै उपलब्ध हुनेछ।',
        coverImageAlt: 'ढाका बुट्टाको किनाराभित्र सन्तुलित तराजु र लालीगुराँसको चित्रण।',
      },
    },
    resources: [
      {
        id: 'res-art-2',
        resourceType: 'article',
        slug: 'equal-voice-in-community-life',
        title: {
          en: 'Advancing Equal Voice and Opportunity in Community Life',
          ne: 'सामुदायिक जीवनमा समान आवाज र अवसरको प्रवर्द्धन',
        },
      },
      {
        id: 'res-poster-2',
        resourceType: 'poster',
        slug: 'dignity-and-equal-opportunity',
        title: {
          en: 'Equal Rights, Shared Strength',
          ne: 'समान अधिकार, साझा शक्ति',
        },
      },
    ],
    activities: [
      {
        id: 'act-3-1',
        campaignId: 'preview-camp-3',
        title: {
          en: 'Butwal Ward Orientation & Registration Desk',
          ne: 'बुटवल वडा अभिमुखीकरण तथा दर्ता कक्ष',
        },
        description: {
          en: 'Opening civic workshop covering ward budget participation and documentation clinics.',
          ne: 'वडा बजेट सहभागिता तथा कागजात परामर्शसम्बन्धी उद्घाटन नागरिक कार्यशाला।',
        },
        activityDate: '2027-01-16',
        locationText: 'Butwal Sub-Metropolitan Hall',
        isCompleted: false,
        materialsDistributedCount: 0,
        verifiedAttendanceCount: 0,
      },
    ],
    updates: [],
    impactRecords: [],
  },
  {
    id: 'preview-camp-4',
    slug: 'gandaki-safe-schools-child-pledge',
    categoryId: 'childRights',
    categorySlug: 'child-rights',
    organizationId: 'preview-org-child',
    organizationName: 'Gandaki Safe Childhood Initiative (Preview)',
    createdBy: 'preview-creator-2',
    coverImagePath: '/src/assets/images/cat_child_protection_1798090214479.jpg',
    startDate: '2027-02-01',
    endDate: '2027-03-20',
    locationProvince: 'Gandaki',
    locationDistrict: 'Kaski',
    locationSummary: 'Pokhara School Clusters & Parent Associations',
    isOnline: false,
    status: 'upcoming',
    participationRequiresVerification: true,
    maxParticipants: 100,
    publishedAt: '2026-12-05T04:00:00Z',
    createdAt: '2026-12-02T04:00:00Z',
    isPreviewSample: true,
    translations: {
      en: {
        locale: 'en',
        title: 'Safe Schools & Child Safeguarding Parent Orientation',
        description:
          'Collaborative school-community campaign helping parents, teachers, and ward child welfare desks build clear safeguarding protocols.',
        objectives: [
          'Host parent-teacher safeguarding briefings in 5 Kaski community schools.',
          'Distribute helpline referral posters in bilingual Nepali and English.',
        ],
        participationInfo:
          'Parents, school administrators, and ward focal persons may register ahead of the February schedule.',
        coverImageAlt: 'Traditional Nepali roof sheltering a paper kite, young plant, and protective hands.',
      },
      ne: {
        locale: 'ne',
        title: 'सुरक्षित विद्यालय तथा बाल संरक्षण अभिभावक अभिमुखीकरण',
        description:
          'अभिभावक, शिक्षक र वडा बाल कल्याण केन्द्रहरूसँग सहकार्य गरी स्पष्ट बाल सुरक्षा मापदण्ड निर्माण गर्ने अभियान।',
        objectives: [
          'कास्कीका ५ सामुदायिक विद्यालयमा अभिभावक–शिक्षक बाल सुरक्षा सत्र सञ्चालन गर्ने।',
          'द्विभाषी हेल्पलाइन तथा सन्दर्भ पोस्टर वितरण गर्ने।',
        ],
        participationInfo:
          'अभिभावक, विद्यालय प्रशासक तथा वडा सम्पर्क व्यक्तिहरूले माघ सत्रअगावै दर्ता गर्न सक्नुहुनेछ।',
        coverImageAlt: 'परम्परागत नेपाली छानामुनि चङ्गा, बिरुवा र सुरक्षात्मक हातको चित्रण।',
      },
    },
    resources: [
      {
        id: 'res-poster-3',
        resourceType: 'poster',
        slug: 'safe-childhood-community-pledge',
        title: {
          en: 'Every Child Deserves Safety',
          ne: 'हरेक बालबालिकालाई सुरक्षित वातावरण',
        },
      },
    ],
    activities: [],
    updates: [],
    impactRecords: [],
  },
  {
    id: 'preview-camp-5',
    slug: 'nationwide-ward-budget-citizen-briefings',
    categoryId: 'civicRights',
    categorySlug: 'civic-rights',
    organizationId: null,
    organizationName: 'Platform Editorial & Civic Desk (Preview)',
    createdBy: 'preview-creator-1',
    coverImagePath: '/src/assets/images/cat_civic_rights_1798090215646.jpg',
    startDate: '2026-11-15',
    endDate: '2027-01-30',
    locationProvince: 'Bagmati',
    locationDistrict: null,
    locationSummary: 'Online Nationwide Townhalls (All 7 Provinces)',
    isOnline: true,
    status: 'active',
    participationRequiresVerification: false,
    maxParticipants: null,
    publishedAt: '2026-11-15T04:00:00Z',
    createdAt: '2026-11-10T04:00:00Z',
    isPreviewSample: true,
    translations: {
      en: {
        locale: 'en',
        title: 'Citizen Guide to Ward Planning & Public Hearings',
        description:
          'Nationwide online civic literacy clinics teaching citizens how municipal planning calendars work, how to prepare constructive ward proposals, and how to read public notices accurately.',
        objectives: [
          'Run 4 live bilingual online Q&A clinics accessible from all 7 provinces.',
          'Publish downloadable checklists for attending local ward consultations.',
        ],
        participationInfo:
          'Fully online participation open to any registered citizen across Nepal. Session notes are posted after every briefing.',
        coverImageAlt: 'Civic building, ballot envelope, and leaf wreath illustration.',
      },
      ne: {
        locale: 'ne',
        title: 'वडा योजना तथा सार्वजनिक सुनुवाइ नागरिक मार्गदर्शन अभियान',
        description:
          'सातै प्रदेशका नागरिकलाई स्थानीय योजना पात्रो, रचनात्मक सुझाव तयारी र सार्वजनिक सूचना पठन प्रक्रिया बुझाउने देशव्यापी अनलाइन नागरिक सचेतना शृङ्खला।',
        objectives: [
          'सातै प्रदेशबाट सहभागी हुन मिल्ने ४ वटा द्विभाषी अनलाइन प्रश्नोत्तर सत्र सञ्चालन गर्ने।',
          'स्थानीय वडा परामर्शमा सहभागी हुने जाँचसूची उपलब्ध गराउने।',
        ],
        participationInfo:
          'नेपालभरका जुनसुकै दर्ता भएका नागरिकका लागि पूर्णतः अनलाइन सहभागिता खुला छ।',
        coverImageAlt: 'नागरिक भवन, मतपत्र खाम र पातको घेराको चित्रण।',
      },
    },
    resources: [
      {
        id: 'res-art-4',
        resourceType: 'article',
        slug: 'participating-in-local-ward-planning',
        title: {
          en: 'A Practical Guide to Local Ward Participation',
          ne: 'स्थानीय वडा सहभागिताको व्यावहारिक मार्गदर्शिका',
        },
      },
    ],
    activities: [
      {
        id: 'act-5-1',
        campaignId: 'preview-camp-5',
        title: {
          en: 'Online Clinic 1: Reading Municipal Budget Calendars',
          ne: 'अनलाइन सत्र १: पालिका बजेट पात्रो बुझ्ने तरिका',
        },
        description: {
          en: 'Interactive walkthrough of public ward planning stages.',
          ne: 'सार्वजनिक वडा योजनाका चरणहरूको अन्तरक्रियात्मक अभ्यास।',
        },
        activityDate: '2026-11-28',
        locationText: 'Online Briefing Room',
        isCompleted: true,
        materialsDistributedCount: 0,
        verifiedAttendanceCount: 41,
      },
      {
        id: 'act-5-2',
        campaignId: 'preview-camp-5',
        title: {
          en: 'Online Clinic 2: Writing Clear Ward Suggestions',
          ne: 'अनलाइन सत्र २: स्पष्ट वडा सुझाव लेखन अभ्यास',
        },
        description: {
          en: 'Templates and live Q&A for neighborhood user groups.',
          ne: 'टोल उपभोक्ता समूहका लागि नमुना र प्रत्यक्ष प्रश्नोत्तर।',
        },
        activityDate: '2026-12-20',
        locationText: 'Online Briefing Room',
        isCompleted: false,
        materialsDistributedCount: 0,
        verifiedAttendanceCount: 0,
      },
    ],
    updates: [
      {
        id: 'upd-5-1',
        campaignId: 'preview-camp-5',
        title: {
          en: 'First online civic clinic completed with 41 confirmed participants',
          ne: '४१ प्रमाणित सहभागीसहित पहिलो अनलाइन नागरिक सत्र सम्पन्न',
        },
        body: {
          en: 'Participants joined from 11 districts across 5 provinces during the first orientation clinic.',
          ne: 'पहिलो अभिमुखीकरण सत्रमा ५ प्रदेशका ११ जिल्लाबाट नागरिकहरू सहभागी हुनुभयो।',
        },
        publishedAt: '2026-11-29T11:00:00Z',
      },
    ],
    impactRecords: [
      {
        id: 'imp-5-1',
        campaignId: 'preview-camp-5',
        metricType: 'verified_attendance',
        evidenceTier: 'independently_verified',
        numericValue: 41,
        unitLabel: { en: 'confirmed attendees', ne: 'प्रमाणित सहभागी' },
        sourceSummary: 'Confirmed via live session check-in roster reviewed by moderator.',
        verificationStatus: 'verified',
        recordedAt: '2026-11-29T12:00:00Z',
      },
      {
        id: 'imp-5-2',
        campaignId: 'preview-camp-5',
        metricType: 'estimated_reach',
        evidenceTier: 'estimated_reach',
        numericValue: 640,
        unitLabel: { en: 'notice shares estimate', ne: 'सूचना प्रसार अनुमान' },
        sourceSummary: 'Unverified public notice shares (kept separate from verified metrics).',
        verificationStatus: 'pending',
        recordedAt: '2026-11-30T08:00:00Z',
      },
    ],
  },
  {
    id: 'preview-camp-draft-hidden',
    slug: 'internal-draft-campaign-not-public',
    categoryId: 'educationLiteracy',
    categorySlug: 'education-literacy',
    organizationId: null,
    organizationName: 'Internal Draft',
    createdBy: 'preview-creator-1',
    coverImagePath: null,
    startDate: '2027-04-01',
    endDate: '2027-05-01',
    locationProvince: 'Madhesh',
    locationDistrict: 'Dhanusha',
    locationSummary: 'Draft Planning',
    isOnline: false,
    status: 'draft',
    participationRequiresVerification: false,
    maxParticipants: 50,
    publishedAt: null,
    createdAt: '2026-12-10T04:00:00Z',
    isPreviewSample: true,
    translations: {
      en: {
        locale: 'en',
        title: 'Internal Draft Campaign (Hidden from Public)',
        description: 'Must never appear on public campaign pages or impact totals.',
        objectives: ['Internal review'],
        participationInfo: 'Draft only.',
        coverImageAlt: 'Draft',
      },
    },
    resources: [],
    activities: [],
    updates: [],
    impactRecords: [],
  },
];

const PREVIEW_PARTICIPANT_COUNTS: Record<string, { registered: number; verified: number }> = {
  'preview-camp-1': { registered: 68, verified: 65 },
  'preview-camp-2': { registered: 104, verified: 96 },
  'preview-camp-3': { registered: 29, verified: 0 },
  'preview-camp-4': { registered: 19, verified: 0 },
  'preview-camp-5': { registered: 54, verified: 41 },
  'preview-camp-draft-hidden': { registered: 0, verified: 0 },
};

/** Preview sample campaigns pre-populated with strictly 3-tier server-equivalent impact summaries. */
export const PREVIEW_CAMPAIGNS: readonly CampaignRecord[] = RAW_PREVIEW_CAMPAIGNS.map((camp) => {
  const counts = PREVIEW_PARTICIPANT_COUNTS[camp.id] ?? { registered: 0, verified: 0 };
  return {
    ...camp,
    impactSummary: computeCampaignImpactSummary(
      counts.registered,
      counts.verified,
      camp.activities,
      camp.impactRecords,
    ),
  };
});

/** Empty default participation list for unauthenticated or fresh sessions. */
export const EMPTY_PREVIEW_PARTICIPATIONS: readonly CampaignParticipationRecord[] = [];
