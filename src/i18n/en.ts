import type { TranslationDictionary } from './types';

/** Complete English localization dictionary for the Nepal Social Awareness Platform. */
export const en: TranslationDictionary = {
  meta: {
    siteTitle: 'Nepal Social Awareness Platform',
    siteShortTitle: 'Nepal Civic Awareness',
    portalUtilityLabel: 'Public Civic Awareness Portal · Nepal',
    skipToContent: 'Skip to main content',
    languageLabel: 'Language',
    switchToEnglish: 'English',
    switchToNepali: 'नेपाली',
    menuOpen: 'Open navigation menu',
    menuClose: 'Close navigation menu',
    footerNote:
      'An accessible, bilingual public-interest awareness portal advancing education, rights, environmental stewardship, and informed civic participation across Nepal.',
    copyright: 'Nepal Social Awareness Platform',
    civicDisclaimer: 'Public Content Edition · Light Theme Only',
    externalLinkHint: '(opens in a new tab)',
  },
  nav: {
    home: 'Home',
    about: 'About Us',
    categories: 'Categories',
    articles: 'Articles',
    posters: 'Posters',
    campaigns: 'Campaigns',
    community: 'Community',
    reportIssue: 'Report an Issue',
    loginRegister: 'Login / Register',
    overview: 'Overview',
    designSystem: 'Design System',
    modules: 'Modules',
    environment: 'Environment',
    contact: 'Contact',
    privacy: 'Privacy Policy',
    terms: 'Terms and Conditions',
    accessibility: 'Accessibility',
    platformHeading: 'Platform',
    resourcesHeading: 'Resources',
    legalHeading: 'Governance',
    socialHeading: 'Channels',
  },
  home: {
    editionKicker: 'Nepal Public Interest Initiative · Bilingual Portal',
    heroTitle: 'Informed citizens build a stronger, fairer Nepal.',
    heroSubtitle:
      'Explore plain-language awareness guides, printable community posters, public-interest campaigns, and moderated civic dialogue across five foundational themes in English and Nepali.',
    primaryAction: 'Explore awareness topics',
    secondaryAction: 'Browse educational resources',
    illustrationAlt:
      'Minimalist flat woodblock illustration of Kathmandu Valley terraced pagoda silhouettes and Himalayan peaks in crimson, civic blue, and warm stone gray.',
    illustrationCaption:
      'Fig. 1 — Kathmandu Valley civic architecture and Himalayan horizon rendered in flat archival inks.',
    utilityLocale: 'Active language',
    utilityTheme: 'Visual system',
    utilityThemeValue: 'Light theme only',
    utilityBackend: 'Data source',
    utilityBackendReady: 'Connected to Supabase',
    utilityBackendPending: 'Awaiting live database',
    categoriesTitle: 'Awareness categories',
    categoriesLead:
      'Public education efforts are organized across five core civic and social themes tailored to communities across all seven provinces.',
    exploreCategory: 'Explore topic',
    viewAllCategories: 'View all categories',
    contentTitle: 'Featured awareness content',
    contentLead:
      'Only published, editorially reviewed public records appear in this section. Placeholder items are never presented as verified articles or posters.',
    contentTabs: {
      all: 'All content',
      featured: 'Featured',
      recent: 'Recently published',
      posters: 'Posters',
      resources: 'Key resources',
    },
    featuredArticlesHeading: 'Featured articles',
    recentArticlesHeading: 'Recently published articles',
    popularPostersHeading: 'Popular educational posters',
    importantResourcesHeading: 'Important awareness resources',
    noPublishedArticlesTitle: 'No published articles yet',
    noPublishedArticlesBody:
      'Editorial articles will appear here automatically once the publishing backend is connected and articles are approved for public release.',
    noPostersTitle: 'No educational posters published yet',
    noPostersBody:
      'Printable bilingual posters and visual awareness sheets will appear here once Supabase Storage collections are configured.',
    noResourcesTitle: 'Verified resources pending publication',
    noResourcesBody:
      'Official public-interest reference links and downloadable guides will be listed here only after verification by platform editors.',
    browseArticlesCta: 'Go to Articles',
    browsePostersCta: 'Go to Posters',
    campaignsTitle: 'Awareness campaigns',
    campaignsLead:
      'Active national and provincial campaigns are listed here with verified progress data whenever published by campaign coordinators.',
    noCampaignsTitle: 'No active campaigns published yet',
    noCampaignsBody:
      'Campaign descriptions and verified progress indicators will populate automatically once campaign records are published in the database.',
    viewCampaignDetails: 'View campaign details',
    progressLabel: 'Verified progress',
    progressUnverified: 'Progress pending verification',
    communityTitle: 'Community discussions',
    communityLead:
      'A respectful, moderated public space for citizens to share practical questions, local perspectives, and constructive ideas on awareness topics.',
    communityGuidelines: {
      respectTitle: 'Respectful civic dialogue',
      respectBody: 'Discussions focus on shared public issues with constructive, dignified language.',
      evidenceTitle: 'Verified facts first',
      evidenceBody: 'Claims affecting public safety or rights should reference trusted official sources.',
      privacyTitle: 'Safety and privacy',
      privacyBody: 'Never share personal identification details or sensitive third-party records publicly.',
    },
    approvedDiscussionsHeading: 'Approved public discussions',
    noDiscussionsTitle: 'No approved discussions yet',
    noDiscussionsBody:
      'Moderated community threads will appear here once user authentication and moderation queues are active.',
    participateCta: 'Participate in community',
    impactTitle: 'Social impact',
    impactLead:
      'Transparency matters. This platform publishes verified database-backed metrics only and never displays estimated or placeholder participation counts.',
    impactVerifiedNotice: 'Verified live counts from published public records.',
    impactPendingNotice: 'Verified statistics unavailable until live Supabase tables are connected.',
    impactMetrics: {
      articles: 'Published articles',
      posters: 'Educational posters',
      campaigns: 'Active campaigns',
      discussions: 'Approved discussions',
    },
    impactUnverifiedLabel: 'Awaiting verified data',
    dataErrorTitle: 'Unable to load public records',
    dataErrorBody: 'The content service could not be reached right now. Try refreshing shortly.',
    directoryTitle: 'Platform foundation routes',
    directoryLead:
      'Shared Phase 1 engineering views remain available for design-system inspection and environment diagnostics.',
    openModule: 'View shell',
    phaseLabel: 'Phase',
    principlesTitle: 'Foundational engineering principles',
    principles: {
      bilingualTitle: 'Native bilingual support',
      bilingualBody:
        'English and Unicode Devanagari share one typed translation contract with persistent language preference and script-tuned line spacing.',
      accessibleTitle: 'Accessible by default',
      accessibleBody:
        'Semantic HTML landmarks, keyboard focus indicators, WCAG AA contrast pairs, reduced-motion support, and 44px minimum touch targets.',
      secureTitle: 'Strict credential boundaries',
      secureBody:
        'Public environment validation rejects accidental secret keys, isolates Supabase client initialization, and avoids unsafe HTML rendering.',
    },
  },
  categories: {
    pageTitle: 'Awareness Categories',
    pageLead:
      'Explore the five foundational themes guiding public education, rights literacy, and community resilience across Nepal.',
    backToCategories: 'All awareness categories',
    focusAreasHeading: 'Core thematic scope',
    relatedContentHeading: 'Published category resources',
    relatedEmptyTitle: 'No published entries in this category yet',
    relatedEmptyBody:
      'Editorially reviewed articles, printable posters, and campaigns tagged to this theme will appear here once publishing is active.',
    items: {
      educationLiteracy: {
        title: 'Education and Literacy',
        description:
          'Accessible learning resources, school retention awareness, and foundational digital and reading literacy for families.',
        imageAlt:
          'Minimalist flat woodblock illustration of an open book, brass inkwell, and schoolhouse window overlooking Himalayan foothills.',
        focusAreas: [
          'Foundational reading, writing, and numeracy awareness',
          'Inclusive schooling and preventing dropout among vulnerable learners',
          'Safe digital literacy for students, parents, and educators',
        ],
      },
      womensRights: {
        title: "Women's Rights and Gender Equality",
        description:
          'Public awareness on equal opportunity, legal protections, economic participation, and dignity in civic life.',
        imageAlt:
          'Minimalist flat woodblock illustration of balanced scales beside blooming rhododendrons framed by a Nepali woven dhaka border.',
        focusAreas: [
          'Equal legal rights, citizenship access, and civic representation',
          'Workplace fairness, financial inclusion, and maternal wellbeing',
          'Preventing gender-based discrimination and promoting mutual respect',
        ],
      },
      childRights: {
        title: 'Child Rights and Child Protection',
        description:
          'Community guidance on safeguarding children, supporting healthy development, and strengthening safe family environments.',
        imageAlt:
          'Minimalist flat woodblock illustration of a traditional Nepali roof sheltering a paper kite, sprout, and open protective hands.',
        focusAreas: [
          'Preventing child labor, early marriage, and unsafe migration',
          'Safe learning spaces and respectful positive caregiving practices',
          'Awareness of child health, nutrition, and protection pathways',
        ],
      },
      environmentClimate: {
        title: 'Environmental Protection and Climate Change',
        description:
          'Practical guidance on watershed stewardship, waste reduction, forest conservation, and climate adaptation across mountain and Terai regions.',
        imageAlt:
          'Minimalist flat woodblock illustration of terraced Himalayan hillsides, a winding river, and pine trees beneath a crimson sun disk.',
        focusAreas: [
          'Community forestry, clean water, and watershed conservation',
          'Disaster preparedness for floods, landslides, and extreme weather',
          'Household waste sorting, air quality, and sustainable livelihoods',
        ],
      },
      civicRights: {
        title: 'Civic Responsibilities and Citizen Rights',
        description:
          'Plain-language explainers on constitutional freedoms, local governance participation, transparency, and constructive public duty.',
        imageAlt:
          'Minimalist flat woodblock illustration of a civic colonnade, folded ballot envelope, and crimson mountain leaf wreath.',
        focusAreas: [
          'Understanding constitutional rights and public service access',
          'Participation in local ward planning and democratic processes',
          'Public accountability, misinformation awareness, and civic duty',
        ],
      },
    },
  },
  about: {
    kicker: 'About the Platform',
    title: 'A bilingual public-interest resource built on trust and clarity.',
    lead: 'The Nepal Social Awareness Platform brings structured civic education, rights literacy, and community dialogue together in one accessible light-theme portal.',
    missionTitle: 'Our purpose',
    missionBody:
      'Access to reliable, plain-language social awareness information should not depend on language or device. Every public resource on this portal is designed to read comfortably in both English and Unicode Devanagari Nepali.',
    standardsTitle: 'Editorial and civic standards',
    standards: {
      neutralTitle: 'Public-interest neutrality',
      neutralBody:
        'Content focuses on citizen wellbeing, verified guidance, and constructive awareness without partisan bias.',
      bilingualTitle: 'Equal language dignity',
      bilingualBody:
        'Nepali and English experiences are built together from the same interface foundation rather than treated as afterthoughts.',
      verifiedTitle: 'No fabricated metrics',
      verifiedBody:
        'Participation counts, campaign progress, and resource lists appear only when backed by verified published records.',
    },
    transparencyTitle: 'Platform development status',
    transparencyBody:
      'This public-facing interface builds directly on the Phase 1 foundation. Backend publishing tools, poster storage workflows, anonymous reporting intake, and authenticated community discussions will activate as subsequent phases are deployed.',
  },
  auth: {
    kicker: 'Account Access',
    title: 'Login or Register',
    lead: 'Public awareness content can always be read without creating an account. Member sign-in will support future moderated participation and editorial roles.',
    noticeTitle: 'Authentication scheduled for upcoming phase',
    noticeBodyReady:
      'Supabase client configuration is detected, and secure PKCE authentication boundaries are prepared. Account registration and sign-in screens will be enabled in the authentication phase.',
    noticeBodyPending:
      'Supabase credentials are not configured in this environment yet. Public browsing remains fully available without logging in.',
    privacyNote: 'Anonymous issue reporting will never require account creation.',
    returnHome: 'Return to homepage',
    checkEnvironment: 'Check environment readiness',
  },
  infoPages: {
    draftNotice:
      'Framework notice: This policy outline is a Phase 2 public template awaiting final institutional and legal review prior to full production launch.',
    contact: {
      title: 'Contact',
      lead: 'Official communication channels for editorial inquiries, accessibility feedback, and verified institutional partnerships.',
      body: 'Direct message submission will be enabled in a future phase alongside moderation tooling. In the meantime, verified public contact addresses appear below once configured.',
      configuredLabel: 'Configured public inquiry email',
      unconfiguredLabel:
        'No public contact email is configured in this deployment environment yet.',
    },
    privacy: {
      title: 'Privacy Policy',
      lead: 'Principles governing minimal data collection, transparent storage, and citizen privacy across the portal.',
      sections: [
        {
          heading: 'Public browsing without tracking',
          body: 'Reading awareness articles, categories, and public resources requires no registration. Only your chosen display language (English or Nepali) is stored locally in your browser.',
        },
        {
          heading: 'Future account and report safeguards',
          body: 'When authentication and anonymous reporting launch in later phases, anonymous submissions will be intentionally separated from user identity records and protected by database row-level security.',
        },
        {
          heading: 'No secret credentials in client code',
          body: 'Only public, read-safe configuration values are exposed to the browser bundle. Administrative privileges remain strictly server-side.',
        },
      ],
    },
    terms: {
      title: 'Terms and Conditions',
      lead: 'Baseline expectations for respectful, lawful use of public awareness content and community features.',
      sections: [
        {
          heading: 'Educational purpose',
          body: 'Materials published on this platform are intended for general civic education and public awareness. Always consult relevant authorities for formal legal or emergency decisions.',
        },
        {
          heading: 'Constructive participation',
          body: 'Future community spaces prohibit harassment, hate speech, deliberate misinformation, and disclosure of private personal details.',
        },
        {
          heading: 'Attribution and accuracy',
          body: 'Educational posters and civic guides may be shared for non-commercial community awareness with clear attribution to the platform and cited sources.',
        },
      ],
    },
    accessibility: {
      title: 'Accessibility Statement',
      lead: 'Our commitment to ensuring every citizen can navigate and read this portal comfortably on any device.',
      sections: [
        {
          heading: 'Standards and design commitments',
          body: 'The platform uses semantic HTML landmarks, keyboard-reachable navigation, visible focus outlines, WCAG AA color contrast, reduced-motion support, and minimum 44px touch targets.',
        },
        {
          heading: 'Bilingual typography support',
          body: 'Latin and Unicode Devanagari typefaces are paired deliberately with script-adjusted line heights so Nepali content remains legible from 320px phones to ultrawide monitors.',
        },
        {
          heading: 'Reporting accessibility barriers',
          body: 'If you encounter difficulty reading content or using a control with assistive technology, please share feedback through the Contact page once public intake channels are active.',
        },
      ],
    },
  },
  modules: {
    articles: {
      title: 'Awareness Articles',
      shortDescription:
        'Long-form bilingual civic guides, public health briefings, and rights explainers.',
      emptyDescription:
        'The editorial publishing workflow, article listings, and search filters will activate once backend tables are deployed. Public browsing will require no login.',
    },
    posters: {
      title: 'Educational Posters',
      shortDescription:
        'Printable community posters and visual awareness sheets stored via Supabase Storage.',
      emptyDescription:
        'Poster storage buckets, preview grids, and accessible download controls will be implemented once media storage schemas are finalized.',
    },
    discussions: {
      title: 'Community Discussions',
      shortDescription:
        'Moderated civic dialogue topics with structured community guidelines.',
      emptyDescription:
        'Authenticated community threads and moderation queues belong to subsequent phases. No placeholder conversations or mock accounts are seeded here.',
    },
    report: {
      title: 'Report an Issue',
      shortDescription:
        'Privacy-first reporting intake designed without storing personally identifying data.',
      emptyDescription:
        'Secure anonymous submission endpoints and triage workflows require finalized database policies in later phases. No submissions are collected yet.',
    },
    campaigns: {
      title: 'Awareness Campaigns',
      shortDescription:
        'Coordinated national and provincial public-interest outreach initiatives.',
      emptyDescription:
        'Campaign schedules, regional filters, and verified progress indicators are reserved for later phases once backend publishing is active.',
    },
    plannedBadge: 'Awaiting Backend Module',
    backToOverview: 'Return to homepage',
    inspectFoundation: 'Inspect environment',
    scopeTitle: 'Public route status',
    scopeNotice:
      'Navigation, bilingual layout chrome, empty states, and typed service contracts are active; live records appear once connected to Supabase.',
  },
  designSystem: {
    title: 'Design System & Shared Components',
    lead: 'Centralized light-theme tokens, bilingual typography scales, and reusable accessible UI primitives supporting every future module.',
    tokensTitle: 'Centralized color tokens',
    tokensLead:
      'Every surface, ink, border, and accent uses solid flat CSS custom properties with zero gradients.',
    typographyTitle: 'Bilingual typography scale',
    typographyLead:
      'Source Serif 4 and Public Sans pair seamlessly with Noto Serif Devanagari and Noto Sans Devanagari.',
    displaySample: 'Public Awareness & Civic Trust · सामाजिक सचेतना र नागरिक विश्वास',
    bodySample:
      'Readable editorial prose maintains balanced line lengths and comfortable vertical rhythm in both Latin and Devanagari scripts across 320px to ultrawide viewports.',
    buttonsTitle: 'Button variants & touch targets',
    btnPrimary: 'Primary action',
    btnSecondary: 'Secondary action',
    btnGhost: 'Subtle action',
    btnDanger: 'Destructive action',
    btnLoading: 'Saving changes',
    btnDisabled: 'Disabled action',
    badgesTitle: 'Semantic status labels',
    badgeInfo: 'Information',
    badgeSuccess: 'Verified',
    badgeWarning: 'Action needed',
    badgeError: 'Attention',
    formsTitle: 'Accessible form validation',
    formsLead:
      'Every control includes a native label, clear helper text, high-contrast borders, and inline error feedback linked via ARIA attributes.',
    fieldNameLabel: 'Full name',
    fieldNamePlaceholder: 'Enter your name',
    fieldEmailLabel: 'Email address',
    fieldEmailPlaceholder: 'name@example.org',
    fieldTopicLabel: 'Focus topic',
    fieldTopicOptions: {
      health: 'Public health',
      rights: 'Civic rights',
      environment: 'Environment',
      education: 'Education',
    },
    fieldNotesLabel: 'Summary note',
    fieldNotesPlaceholder: 'Write a short summary to test validation...',
    fieldNotesHelper: 'Minimum 10 characters required when checking validation.',
    validateButton: 'Validate form',
    resetButton: 'Clear fields',
    validationSuccessTitle: 'Validation passed',
    validationSuccessBody: 'All sample fields satisfy the required accessibility and format checks.',
    validationErrors: {
      required: 'This field is required.',
      tooShort: 'Please enter at least 10 characters.',
      invalidEmail: 'Please enter a valid email address.',
    },
    notificationsTitle: 'Notifications live region',
    notificationsLead:
      'Announcements render inside an accessible status region with explicit icon and text labels so color is never the sole indicator.',
    triggerInfo: 'Show info notice',
    triggerSuccess: 'Show success notice',
    triggerWarning: 'Show warning notice',
    triggerError: 'Show error notice',
    noticeMessages: {
      infoTitle: 'Language preference ready',
      infoBody: 'English and Nepali preferences are stored locally in your browser.',
      successTitle: 'Configuration verified',
      successBody: 'Shared layout components rendered with light-theme tokens.',
      warningTitle: 'Backend credentials pending',
      warningBody: 'Connect public Supabase variables in your deployment environment when ready.',
      errorTitle: 'Validation issue detected',
      errorBody: 'Review highlighted fields before submitting future forms.',
    },
    modalTitle: 'Accessible modal dialog',
    modalLead:
      'Uses the native HTML dialog element with Escape key dismissal, backdrop handling, and visible focus outlines.',
    openModal: 'Open sample dialog',
    modalHeading: 'Foundation dialog notice',
    modalBody:
      'This dialog confirms keyboard focus handling, semantic labeling, and flat institutional styling across desktop and mobile viewports.',
    modalConfirm: 'Acknowledge',
    modalCancel: 'Close',
    statesTitle: 'Loading, empty & error states',
    statesLead:
      'Consistent feedback components prepared for asynchronous Supabase queries across all modules.',
    loadingLabel: 'Loading sample module records...',
    emptyTitle: 'No published records yet',
    emptyBody: 'Content will appear here once publishing features are enabled.',
    errorTitle: 'Unable to reach service',
    errorBody: 'A network interruption prevented loading. Try again when connectivity resumes.',
    retryAction: 'Try again',
    retriedToast: 'Retry handler triggered successfully.',
  },
  environment: {
    title: 'Environment & Backend Readiness',
    lead: 'Live client-side validation of public configuration variables and declared Supabase service boundaries. No secret keys are ever read or displayed in the browser.',
    summaryConfigured: 'Supabase public configuration is present and validated.',
    summaryPending:
      'Supabase credentials are not configured yet. The platform runs safely without invented keys.',
    summaryInvalid:
      'One or more environment variables failed validation. Resolve the flagged items before deploying.',
    checkKeyHeader: 'Variable',
    checkStatusHeader: 'Status',
    checkDetailHeader: 'Validation note',
    statusOk: 'Ready',
    statusWarning: 'Pending',
    statusError: 'Error',
    labels: {
      supabaseUrl: 'Supabase Project URL',
      supabasePublishableKey: 'Supabase Publishable / Anon Key',
      appUrl: 'Public Application URL',
      defaultLocale: 'Default Interface Language',
    },
    securityTitle: 'Security & deployment checklist',
    securityPoints: {
      one: 'Only browser-safe VITE_* variables are inspected; service-role keys are actively rejected.',
      two: 'Supabase Auth client boundary is configured with PKCE flow and automatic token refresh.',
      three: 'Vercel SPA rewrites and strict HTTP security headers are prepared in vercel.json.',
      four: 'Zero raw HTML injection sinks are used across layout, routing, or localization helpers.',
    },
    boundariesTitle: 'Declared service boundaries',
    boundariesLead:
      'Typed TypeScript contracts reserve clean integration points without creating premature database tables.',
  },
  notFound: {
    kicker: 'Error 404',
    title: 'Page not found',
    body: 'The requested route does not exist on this portal. Return to the homepage to browse available sections.',
    returnHome: 'Back to homepage',
  },
  content: {
    previewNotice:
      'Preview sample catalog active while Supabase credentials are unconfigured. Unpublished drafts remain hidden from public routes.',
    articlesTitle: 'Awareness Articles',
    articlesLead:
      'Read plain-language civic guides, rights explainers, and public-interest briefings available in English and Nepali.',
    featuredLabel: 'Featured',
    allCategories: 'All categories',
    allTags: 'All tags',
    searchArticlesPlaceholder: 'Search articles by title or topic...',
    searchPostersPlaceholder: 'Search posters by title or topic...',
    searchLabel: 'Search',
    categoryFilterLabel: 'Category',
    tagFilterLabel: 'Tag',
    featuredOnlyLabel: 'Featured only',
    resetFilters: 'Reset filters',
    minRead: 'min read',
    readArticle: 'Read article',
    backToArticles: 'Back to articles',
    relatedArticlesHeading: 'Related articles',
    articleNotFoundTitle: 'Article unavailable',
    articleNotFoundBody:
      'This article does not exist or has not been published for public viewing.',
    noMatchingArticlesTitle: 'No matching articles found',
    noMatchingArticlesBody:
      'Try adjusting your search keywords, category, or tag filter.',
    publishedOn: 'Published',
    byAuthor: 'Author',
    readingInLanguage: 'Edition',
    share: 'Share',
    shareCopiedTitle: 'Link ready to share',
    shareCopiedBody: 'The page link has been copied to your clipboard.',
    postersTitle: 'Educational Poster Library',
    postersLead:
      'Browse printable civic awareness posters with descriptive alt text, image preview, and clear download permissions.',
    previewPoster: 'Preview',
    viewPosterDetails: 'View details',
    backToPosters: 'Back to posters',
    downloadPoster: 'Download asset',
    downloadRestricted: 'Preview only',
    downloadRestrictedHint:
      'Public download is disabled for this poster until final print authorization.',
    noMatchingPostersTitle: 'No matching posters found',
    noMatchingPostersBody:
      'Try clearing filters or searching with different keywords.',
    posterNotFoundTitle: 'Poster unavailable',
    posterNotFoundBody:
      'This poster does not exist or is not published for public viewing.',
    posterMetaFormat: 'Format',
    posterMetaSize: 'File size',
    posterMetaLanguage: 'Language',
    posterMetaAlt: 'Accessible description',
    posterMetaCategory: 'Category',
    localeBilingual: 'Bilingual (EN / NE)',
    localeEn: 'English',
    localeNe: 'Nepali',
    paginationLabel: 'Pagination',
    previousPage: 'Previous',
    nextPage: 'Next',
    pageStatus: 'Page {page} of {total}',
    categorySearchPlaceholder: 'Filter this category...',
    categoryFeaturedHeading: 'Featured articles',
    categoryArticlesHeading: 'Educational articles',
    categoryPostersHeading: 'Educational posters',
    categoryCampaignsHeading: 'Related campaigns',
    categoryCampaignsEmpty:
      'No verified active campaigns are published for this category yet.',
  },
  account: {
    supabaseRequiredNotice:
      'Live account creation, verification emails, and password resets require configured Supabase Authentication credentials. Public awareness content remains accessible without signing in.',
    checkStatusLink: 'View environment status',
    signInTitle: 'Sign in to your account',
    signInLead:
      'Access your profile, preferred language settings, and authorized civic workspace tools.',
    signInButton: 'Sign in',
    registerTitle: 'Create a citizen account',
    registerLead:
      'Register to manage your profile and request organization verification when applicable. All new accounts start with the Registered Citizen role.',
    registerButton: 'Create account',
    forgotTitle: 'Forgot your password?',
    forgotLead:
      'Enter your registered email address and we will send a password reset link if an account exists.',
    forgotSubmit: 'Send reset link',
    forgotSentTitle: 'Reset request received',
    forgotSentBody:
      'If an account matches that email address, a password reset link has been sent.',
    resetTitle: 'Set a new password',
    resetLead:
      'Choose a strong password with at least 8 characters including both letters and numbers.',
    resetSubmit: 'Update password',
    resetSuccessTitle: 'Password updated',
    resetSuccessBody: 'Your password has been updated securely.',
    verifyTitle: 'Verify your email address',
    verifyLead:
      'Confirm your email address using the link sent to your inbox to activate full account features.',
    verifyResendButton: 'Resend verification email',
    verifyResentTitle: 'Verification email sent',
    verifyResentBody: 'Check your inbox for the latest confirmation link.',
    verifyPendingNote:
      'Your email address has not been confirmed yet. Please check your spam folder if needed.',
    verifyConfirmedNote: 'Your email address is verified and active.',
    fullNameLabel: 'Full name',
    fullNamePlaceholder: 'Enter your full name',
    emailLabel: 'Email address',
    emailPlaceholder: 'name@example.org',
    passwordLabel: 'Password',
    passwordPlaceholder: 'Enter password',
    confirmPasswordLabel: 'Confirm password',
    preferredLanguageLabel: 'Preferred language',
    showPassword: 'Show password',
    hidePassword: 'Hide password',
    requestOrgLabel: 'I represent an organization applying for verification',
    requestOrgHint:
      'Organizations do not receive verified status automatically. After confirming your email, submit registration details for administrator review.',
    haveAccount: 'Already have an account?',
    needAccount: 'Need an account?',
    forgotLink: 'Forgot password?',
    backToLogin: 'Back to sign in',
    signOut: 'Sign out',
    dashboardTitle: 'Account workspace',
    dashboardLead:
      'Role-scoped navigation based strictly on your server-assigned permission level.',
    dashboardNavLabel: 'Dashboard',
    profileNavLabel: 'Profile',
    organizationNavLabel: 'Organization',
    creatorNavLabel: 'Creator desk',
    moderationNavLabel: 'Moderation',
    adminVerificationsNavLabel: 'Verifications',
    adminUsersNavLabel: 'User roles',
    emailUnverifiedTitle: 'Email verification pending',
    emailUnverifiedBody:
      'Verify your email address before submitting organization verification requests.',
    profileTitle: 'User profile',
    profileLead:
      'Manage only the personal preferences required for platform participation.',
    avatarUrlLabel: 'Profile image URL (optional)',
    avatarUrlPlaceholder: 'https://...',
    avatarUrlHelper: 'HTTPS or relative image URL only. Loaded lazily with initials fallback.',
    emailReadOnlyHelper: 'Email changes require verified Supabase Auth recovery.',
    roleLabel: 'Assigned role',
    roleReadOnlyHelper: 'Roles are managed server-side and cannot be changed from your profile.',
    accountStatusLabel: 'Account status',
    memberSinceLabel: 'Member since',
    saveProfile: 'Save profile',
    profileSavedTitle: 'Profile updated',
    profileSavedBody: 'Your profile changes have been saved.',
    orgTitle: 'Organization verification',
    orgLead:
      'Apply for Verified Organization status. All submissions require review and approval by an administrator.',
    orgPolicyNote:
      'Editing your organization profile resets verification status to Pending until an administrator reviews the updated information.',
    orgNameLabel: 'Organization name',
    orgRegLabel: 'Registration number',
    orgProvinceLabel: 'Province',
    orgDistrictLabel: 'District',
    orgEmailLabel: 'Official contact email',
    orgWebsiteLabel: 'Website (HTTPS, optional)',
    orgMissionLabel: 'Mission and public-awareness scope',
    orgNotesLabel: 'Notes for reviewers (optional)',
    orgSubmitButton: 'Submit verification request',
    orgSubmittedTitle: 'Verification request submitted',
    orgSubmittedBody:
      'Your submission is marked Pending and queued for administrator review.',
    orgStatusLabel: 'Verification status',
    orgReviewNoteLabel: 'Reviewer note',
    creatorTitle: 'Content creator workspace',
    creatorLead:
      'Draft and review bilingual educational articles and posters while adhering to published-only public visibility.',
    creatorPhaseNotice:
      'Full editorial authoring workflows arrive in Phase 7. You can inspect live published content routes below.',
    moderationTitle: 'Moderation workspace',
    moderationLead:
      'Oversee constructive civic discussions and community safety across public submissions.',
    moderationPhaseNotice:
      'Live discussion queues and issue triage arrive in Phases 5 and 6.',
    adminVerificationsTitle: 'Organization verification queue',
    adminVerificationsLead:
      'Review pending organization applications and approve or reject verified status with written notes.',
    adminVerificationsEmpty: 'No organization verification requests are awaiting review.',
    adminReviewNoteLabel: 'Decision note',
    approveAction: 'Approve',
    rejectAction: 'Reject',
    decisionSavedTitle: 'Decision recorded',
    decisionSavedBody: 'The organization verification status has been updated.',
    adminUsersTitle: 'User role administration',
    adminUsersLead:
      'Assign platform roles securely through audited server-side checks. Administrators cannot modify their own roles.',
    adminUsersEmpty: 'No user profiles available to display.',
    adminRoleReasonLabel: 'Audit reason',
    adminSelfGuardNote: 'You cannot change your own role.',
    adminSuperOnlyNote: 'Only a Super Admin can modify administrator accounts.',
    updateRoleAction: 'Update role',
    roleUpdatedTitle: 'Role updated',
    roleUpdatedBody: 'The user role assignment has been updated and audited.',
    accessDeniedTitle: 'Access restricted',
    accessDeniedBody:
      'Your account role does not have permission to open this workspace.',
    returnDashboard: 'Return to dashboard',
    roles: {
      super_admin: 'Super Admin',
      administrator: 'Administrator',
      content_creator: 'Content Creator',
      moderator: 'Moderator',
      verified_organization: 'Verified Organization',
      registered_citizen: 'Registered Citizen',
    },
    accountStatuses: {
      active: 'Active',
      pending_verification: 'Pending verification',
      suspended: 'Suspended',
      deactivated: 'Deactivated',
    },
    verificationStatuses: {
      pending: 'Pending review',
      under_review: 'Under review',
      approved: 'Approved',
      rejected: 'Rejected',
    },
    errors: {
      required: 'This field is required.',
      tooShort: 'Please enter a longer value.',
      tooLong: 'This value exceeds the maximum allowed length.',
      invalidEmail: 'Enter a valid email address.',
      passwordTooShort: 'Password must be at least 8 characters long.',
      passwordTooLong: 'Password must be 128 characters or fewer.',
      passwordNeedsMix: 'Include at least one letter and one number.',
      passwordMismatch: 'Passwords do not match.',
      invalidHttpsUrl: 'Enter a valid HTTPS URL.',
      serviceUnavailable:
        'Authentication service is not configured yet. Set Supabase credentials in the environment to continue.',
      invalidCredentials: 'Invalid email or password.',
      emailNotConfirmed: 'Please verify your email address before signing in.',
      emailAlreadyUsed: 'Unable to complete registration with that email address.',
      weakPassword: 'Choose a stronger password with letters and numbers.',
      rateLimited: 'Too many attempts. Please wait a moment and try again.',
      networkError: 'Unable to reach the authentication service. Check your connection.',
      unauthorized: 'Your session has expired. Please sign in again.',
      forbidden: 'You do not have permission to perform this action.',
      validationFailed: 'Please correct the highlighted fields.',
      unknownError: 'Something went wrong. Please try again.',
    },
  },
  common: {
    dismiss: 'Dismiss notification',
    close: 'Close',
    loading: 'Loading page',
  },
};
