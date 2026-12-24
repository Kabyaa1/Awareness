import { buildSampleArticle } from './articleBuilder';

const IMG_HALL = '/src/assets/images/cat_civic_rights_1798090215646.jpg';
const IMG_BOARD = '/src/assets/images/art_civic_public_noticeboard_1798108475565.jpg';

const ALT_HALL = {
  en: 'Flat woodblock illustration of a civic hall, envelope, and olive wreath representing citizen participation.',
  ne: 'नागरिक भवन, खाम र पातको घेराको समतल चित्रण।',
};

const ALT_BOARD = {
  en: 'Flat woodblock illustration of a wooden municipal notice board displaying signed civic announcements.',
  ne: 'हस्ताक्षरित सार्वजनिक सूचनाहरू टाँसिएको काठको नागरिक सूचनापाटीको समतल चित्रण।',
};

/** 10 bilingual sample articles for Civic Responsibilities and Citizen Rights. */
export const CIVIC_RIGHTS_ARTICLES = [
  buildSampleArticle({
    id: 'preview-art-civ-1',
    slug: 'participating-in-local-ward-planning',
    categorySlug: 'civic-rights',
    tagSlugs: ['governance', 'rights'],
    authorName: 'Suman Adhikari',
    coverImagePath: IMG_HALL,
    coverImageAlt: ALT_HALL,
    publishedAt: '2026-11-16T04:00:00Z',
    en: {
      title: 'A Practical Guide to Local Ward Participation',
      summary:
        'How residents read public planning notices, share constructive neighborhood proposals, and track service receipts clearly.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Constructive civic engagement connects neighbors directly with ward offices, public schools, community health clinics, and local infrastructure planning. Across Nepal, everyday public priorities—drinking water repairs, footpath safety, streetlight upkeep, and waste collection schedules—are shaped first during local settlement consultations before moving into annual municipal plans. Yet many ordinary residents feel unsure when meetings happen, how to present neighborhood priorities calmly, or what records to keep afterward. This plain-language guide explains practical participation habits; for exact legal rights, appeal timelines, or official charter rules, always read the published municipal citizen charter or official legal documentation.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Preparing clear, shared neighborhood proposals',
        },
        {
          type: 'paragraph',
          text: 'Public consultations move far more productively when neighbors discuss priorities together beforehand rather than arriving with twenty competing individual complaints. Writing down one short, factual note—identifying the exact lane, culvert, or clinic gap, why it affects families, and how residents can assist with local monitoring—helps ward committees weigh needs fairly alongside limited budgets. Bringing women, youth, and senior residents into that pre-meeting conversation ensures voices from every part of the settlement reach the public agenda.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Engaging calmly in local ward processes',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Check posted ward notice boards, local notice sheets, and official municipal portals periodically for annual planning and public audit dates.',
            'Prepare concise, solution-oriented notes on shared neighborhood priorities rather than personal disputes.',
            'Request dated registration numbers or written acknowledgment receipts whenever submitting formal civic applications so follow-up stays transparent.',
            'Attend community social audits calmly to ask respectful questions about completed local work quality and posted budgets.',
            'Keep copies of community meeting minutes and contact details for relevant ward desk officers in a shared neighborhood folder.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Distinguishing polite accountability from personal confrontation',
        },
        {
          type: 'paragraph',
          text: 'Civic oversight works best when residents stick patiently to public facts—approved budgets, posted completion dates, and measurable workmanship—while treating public staff and fellow citizens with steady courtesy.',
        },
        {
          type: 'quote',
          text: 'Prepared citizens and transparent local offices build mutual trust one neighborhood conversation at a time.',
          attribution: 'Civic Practice Overview',
        },
        {
          type: 'paragraph',
          text: 'Informed participation makes public budgets fairer and neighborhood facilities more dependable across Nepal. For exact statutory planning calendars, appeal mechanisms, and official citizen-charter timelines, always refer directly to your local ward and municipal offices.',
        },
      ],
    },
    ne: {
      title: 'स्थानीय वडा सहभागिताको व्यावहारिक मार्गदर्शिका',
      summary:
        'नागरिकहरूले सार्वजनिक योजना सूचना कसरी पढ्ने, सामुदायिक परामर्शमा रचनात्मक सुझाव कसरी राख्ने र निवेदन अभिलेख कसरी राख्ने।',
      blocks: [
        {
          type: 'paragraph',
          text: 'रचनात्मक नागरिक सहभागिताले टोलबासीलाई वडा कार्यालय, सामुदायिक विद्यालय, स्वास्थ्य चौकी र स्थानीय पूर्वाधार योजनासँग प्रत्यक्ष जोड्छ। खानेपानी मर्मत, सुरक्षित गोरेटो, सडक बत्ती र फोहोर संकलनजस्ता दैनिक प्राथमिकताहरू वार्षिक नगर योजना बन्नुअघि नै स्थानीय टोलभेला र परामर्शबाट तय हुन्छन्। तर कहिलेकाहीँ भेला कहिले हुन्छ, साझा प्रस्ताव कसरी राख्ने र निवेदन दिएपछि कुन अभिलेख राख्ने भन्नेबारे नागरिक अन्योलमा पर्छन्। यो सरल गाइडले व्यावहारिक सहभागिताका बानी बताउँछ; आधिकारिक सेवा समयसीमा वा कानुनी अधिकारका लागि प्रकाशित नागरिक बडापत्र र आधिकारिक कानुनी पाठ हेर्नुपर्दछ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'टोलको स्पष्ट र साझा प्रस्ताव तयार पार्ने तरिका',
        },
        {
          type: 'paragraph',
          text: 'भेलामा पुग्नुअघि नै टोलका छिमेकीहरू बसेर प्राथमिकता तय गर्दा सार्वजनिक परामर्श निकै प्रभावकारी हुन्छ। बीस थरी व्यक्तिगत गुनासोको सट्टा कुन गल्ली, नाली वा स्वास्थ्य चौकीमा सुधार चाहिएको छ, त्यसले परिवारलाई कसरी असर पारेको छ र स्थानीयवासीले अनुगमनमा के सघाउन सक्छन् भन्ने छोटो तथ्यपरक टिपोट लैजानु उपयोगी हुन्छ। भेलाअघिको छलफलमा महिला, युवा र ज्येष्ठ नागरिक सबैलाई समेट्दा टोलका वास्तविक आवश्यकता सार्वजनिक योजनामा समावेश हुन्छन्।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'स्थानीय वडा प्रक्रियामा मर्यादित सहभागिताका कदम',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'वार्षिक योजना तर्जुमा र सार्वजनिक सुनुवाइको मिति थाहा पाउन वडाको सूचनापाटी र आधिकारिक स्थानीय पोर्टल नियमित हेर्नुहोस्।',
            'व्यक्तिगत विवादभन्दा साझा टोल हितका विषयमा स्पष्ट, संक्षिप्त र समाधानमुखी सुझाव तयार पारेर प्रस्तुत गर्नुहोस्।',
            'वडामा औपचारिक निवेदन वा अनुरोध दर्ता गर्दा दर्ता नम्बर र मिति सहितको रसिद लिनुहोस् जसले पछि जानकारी लिन सहज बनाउँछ।',
            'सम्पन्न भएका स्थानीय योजनाको गुणस्तर र खर्च विवरणबारे सार्वजनिक सुनुवाइमा शान्त र तथ्यपरक प्रश्न सोध्नुहोस्।',
            'टोलभेलाका निर्णय र सम्बन्धित वडा शाखाको सम्पर्क विवरण समुदायको साझा फाइलमा सुरक्षित राख्नुहोस्।',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'मर्यादित जवाफदेहिता र व्यक्तिगत विवादबीचको फरक',
        },
        {
          type: 'paragraph',
          text: 'स्वीकृत बजेट, निर्धारित समयसीमा र कामको गुणस्तरजस्ता सार्वजनिक तथ्यमा आधारित भएर शिष्ट भाषामा प्रश्न राख्दा कर्मचारी र नागरिकबीच सकारात्मक संवाद कायम रहन्छ।',
        },
        {
          type: 'quote',
          text: 'सचेत नागरिक र पारदर्शी कार्यालयबीचको संवादले नै समुदायमा आपसी विश्वास निर्माण गर्छ।',
          attribution: 'नागरिक अभ्यास सारांश',
        },
        {
          type: 'paragraph',
          text: 'सचेत सहभागिताले सार्वजनिक स्रोतको सदुपयोग र टोलका सुविधाहरूको दिगोपना सुनिश्चित गर्छ। योजना तर्जुमा तालिका, उजुरी प्रक्रिया वा आधिकारिक सेवा बडापत्रबारे सधैँ स्थानीय वडा तथा नगरपालिका कार्यालयबाटै जानकारी लिनुपर्दछ।',
        },
      ],
    },
  }),

  buildSampleArticle({
    id: 'preview-art-civ-2',
    slug: 'understanding-public-notices-and-citizen-duties',
    categorySlug: 'civic-rights',
    tagSlugs: ['governance', 'digital-safety'],
    authorName: 'Rajendra Bista',
    coverImagePath: IMG_BOARD,
    coverImageAlt: ALT_BOARD,
    publishedAt: '2026-11-11T04:00:00Z',
    en: {
      title: 'Verifying Public Notices and Caring for Shared Civic Spaces',
      summary:
        'Practical habits for checking official circulars before sharing rumors and protecting shared neighborhood facilities.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Healthy communities rely on two connected civic habits: checking official information carefully before passing rumors along, and taking everyday pride in shared public spaces. When unverified posts circulate about tax deadlines, benefit distributions, or road closures, elderly residents and daily earners sometimes wait unnecessarily in long queues or fall prey to false agents. Equally, when public bus shelters, notice boards, parks, and water taps are cared for as common property rather than neglected, whole neighborhoods feel safer and more welcoming. Official administrative directives must always be read directly from authorized public office notices.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Reading circulars carefully before forwarding',
        },
        {
          type: 'paragraph',
          text: 'Whenever an image of a public announcement arrives on a family chat, checking four simple points takes less than thirty seconds: which exact office issued it, the official date and reference number, which ward or municipality it applies to, and whether the original municipal portal or physical notice board shows the same notice. Taking this small pause stops panic and saves neighbors wasted trips during busy workdays.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Everyday habits protecting civic trust and public spaces',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'Verify issuer name, official date, and official notice channels before trusting or forwarding administrative screenshots.',
            'Treat public waiting benches, school compound walls, streetlamps, and notice boards with care as shared community property.',
            'Wait patiently in service lines and offer priority courtesy calmly to senior citizens, pregnant visitors, and persons with disabilities.',
            'Avoid pasting commercial flyers over official ward notice boards or defacing heritage rest houses (*pati-pauwa*).',
            'Report broken streetlights, damaged manhole covers, or leaking public pipes promptly through recognized municipal desks.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Shared courtesy makes public offices calmer for everyone',
        },
        {
          type: 'paragraph',
          text: 'Public counters serve hundreds of citizens daily under tight schedules. Arriving with organized photocopies, waiting turns politely, and thanking helpful front-desk staff lowers stress on both sides of the window.',
        },
        {
          type: 'quote',
          text: 'Civic life grows steadier when citizens verify public facts carefully and care for shared spaces as their own.',
          attribution: 'Civic Duty Guidance',
        },
        {
          type: 'paragraph',
          text: 'Everyday care for truthful communication and common spaces builds dignity across cities and villages alike. For official circulars, tax calendars, or municipal grievance channels, always consult verified ward and municipal notice boards directly.',
        },
      ],
    },
    ne: {
      title: 'सार्वजनिक सूचनाको पुष्टि र साझा नागरिक सम्पत्तिको हेरचाह',
      summary:
        'हल्ला फैलाउनुअघि आधिकारिक सूचना जाँच्ने बानी र सार्वजनिक स्थल तथा सेवाको मर्यादापूर्ण संरक्षण गर्ने नागरिक दायित्व।',
      blocks: [
        {
          type: 'paragraph',
          text: 'स्वस्थ समाज दुई आपसी नागरिक बानीमा अडिन्छ: कुनै पनि सूचना अरूलाई भन्नुअघि आधिकारिक पुष्टि गर्नु र साझा सार्वजनिक स्थलहरूको सम्मानजनक हेरचाह गर्नु। कर म्याद, सामाजिक सुरक्षा भत्ता वा सडक अवरोधबारे अपुष्ट हल्ला फैलिँदा ज्येष्ठ नागरिक र श्रमिकहरूले अनावश्यक रूपमा घण्टौँ लाइन बस्नुपर्ने वा भ्रममा पर्नुपर्ने हुन्छ। त्यसैगरी बस प्रतीक्षालय, सूचनापाटी, उद्यान र सार्वजनिक धाराहरूलाई साझा सम्पत्तिका रूपमा सुरक्षित राख्दा पूरै टोल स्वच्छ र सुरक्षित देखिन्छ। आधिकारिक प्रशासनिक निर्णयहरू सधैँ सम्बन्धित कार्यालयको सूचनाबाटै यकिन गर्नुपर्दछ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'सूचना साझा गर्नुअघि चार आधारभूत कुरा जाँच्ने बानी',
        },
        {
          type: 'paragraph',
          text: 'सामाजिक सञ्जाल वा च्याटमा सार्वजनिक सूचनाको तस्बिर आउँदा तीस सेकेन्ड लगाएर चार कुरा हेर्न सकिन्छ: सूचना कुन कार्यालयले जारी गरेको हो, मिति र चलानी नम्बर स्पष्ट छ कि छैन, यो कुन वडा वा पालिकासँग सम्बन्धित हो र सम्बन्धित आधिकारिक वेबसाइट वा सूचनापाटीमा पनि यही छ कि छैन। यति जाँच्दा अनावश्यक दौडधुप र भ्रम रोकिन्छ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'नागरिक विश्वास र सार्वजनिक स्थल जोगाउने दैनिक बानी',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'कुनै सूचना विश्वास गर्नु वा साझा गर्नुअघि जारी गर्ने कार्यालयको नाम, मिति र आधिकारिक स्रोत यकिन गर्नुहोस्।',
            'सार्वजनिक प्रतीक्षालय, सडक बत्ती, विद्यालयको पर्खाल र सूचनापाटीलाई साझा सम्पत्तिका रूपमा सुरक्षित राख्नुहोस्।',
            'सेवा काउन्टरमा धैर्यपूर्वक पालो कुनुहोस् र ज्येष्ठ नागरिक, गर्भवती वा अपाङ्गता भएका सेवाग्राहीलाई सहजता प्रदान गर्नुहोस्।',
            'सार्वजनिक सूचनापाटी वा पाटीपौवाका भित्तामा जथाभावी विज्ञापन टाँस्ने वा केरमेट गर्ने काम नगर्नुहोस्।',
            'बिग्रिएका सडक बत्ती, खुला ढलको बिर्को वा चुहिएका सार्वजनिक पाइपबारे सम्बन्धित वडा वा नगरपालिकामा समयमै खबर गर्नुहोस्।',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'सेवा काउन्टरमा आपसी शिष्टताको महत्त्व',
        },
        {
          type: 'paragraph',
          text: 'सार्वजनिक कार्यालयमा दैनिक सयौँ नागरिक सेवा लिन आउँछन्। आवश्यक कागजात व्यवस्थित बनाएर जाने, लाइनमा धैर्य गर्ने र विनम्र व्यवहार राख्ने बानीले सेवा लिन र दिन दुवै सहज बनाउँछ।',
        },
        {
          type: 'quote',
          text: 'नागरिकले तथ्य जाँचेर मात्र सूचना साझा गर्दा र सार्वजनिक स्थलको आफ्नै घरसरह हेरचाह गर्दा समाज अझ मर्यादित बन्छ।',
          attribution: 'नागरिक दायित्व मार्गदर्शन',
        },
        {
          type: 'paragraph',
          text: 'सत्य सूचनाको प्रयोग र साझा सम्पत्तिको संरक्षणले गाउँ र सहर दुवैको शोभा बढाउँछ। आधिकारिक परिपत्र, कर तालिका वा उजुरी माध्यमबारे सधैँ स्थानीय वडा र नगरपालिकाको आधिकारिक सूचनापाटीमा भर पर्नुपर्दछ।',
        },
      ],
    },
  }),

  buildSampleArticle({
    id: 'preview-art-civ-3',
    slug: 'reading-a-municipal-citizen-charter',
    categorySlug: 'civic-rights',
    tagSlugs: ['governance', 'literacy'],
    authorName: 'Kopila Shrestha',
    coverImagePath: IMG_BOARD,
    coverImageAlt: ALT_BOARD,
    publishedAt: '2026-11-06T04:00:00Z',
    en: {
      title: 'How to Read a Local Citizen Charter Before Visiting an Office',
      summary:
        'Using posted citizen charter boards at wards and municipalities to check required documents, fee schedules, and service windows.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Outside almost every ward office, municipality building, land revenue desk, and public hospital in Nepal stands a prominent board titled the Citizen Charter (*Nagarik Badapatra*). Yet many visitors hurry past that board straight toward crowded windows or ask informal bystanders outside the gate what documents are required—risking missing papers, extra photocopies, or needless third-party fees. Taking three calm minutes to read the posted Citizen Charter turns confusing errands into predictable, transparent visits. Specific statutory fees, processing durations, and exact document checklists vary by service and office, so always rely on the current official board displayed at the counter you are visiting.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'What information a Citizen Charter typically displays',
        },
        {
          type: 'paragraph',
          text: 'A standard public charter is arranged like a clear reference table. Each row lists the service name—such as recommendation letters, birth registration, or business renewal—followed by required supporting documents, official service fee if any, estimated completion window, the responsible counter or officer designation, and the complaint-hearing officer if service stalls unfairly. Reading the exact column for your task lets you check whether you already hold every photocopy and original before waiting in line.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Practical tips for smooth public-office visits',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Read the exact row on the office Citizen Charter board (or verified municipal website) before stepping into the queue.',
            'Carry both original certificates and clean photocopies neatly inside a folder so verification finishes in one visit.',
            'Pay only official prescribed fees directly at the designated revenue counter and keep every printed receipt.',
            'Ask politely at the official information desk (*Sahayata Kaksha*) when forms feel unclear rather than paying unauthorized intermediaries.',
            'Note the name of the designated grievance-hearing officer (*Gunaso Sunne Adhikari*) listed on the board should formal follow-up ever be necessary.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Helping first-time visitors read boards calmly',
        },
        {
          type: 'paragraph',
          text: 'Citizens comfortable with small print or digital portals can help neighbors, older elders, or non-Nepali-fluent visitors locate the right window number quickly—reducing crowd confusion and building community solidarity.',
        },
        {
          type: 'quote',
          text: 'Three minutes reading the Citizen Charter at the entrance often saves three wasted trips back to the gate.',
          attribution: 'Public Service Literacy Note',
        },
        {
          type: 'paragraph',
          text: 'Reading posted service standards transforms citizens from confused petitioners into informed service users. Whenever rules or forms are updated, always follow the latest official instructions issued by the respective public office desk.',
        },
      ],
    },
    ne: {
      title: 'कार्यालय जानुअघि स्थानीय नागरिक बडापत्र पढ्ने सरल तरिका',
      summary:
        'वडा र नगरपालिकामा राखिएको नागरिक बडापत्र हेरेर आवश्यक कागजात, दस्तुर र सेवा कोठा पत्ता लगाउने व्यावहारिक गाइड।',
      blocks: [
        {
          type: 'paragraph',
          text: 'नेपालका प्रायः हरेक वडा कार्यालय, नगरपालिका, मालपोत तथा सार्वजनिक अस्पतालको प्रवेशद्वारमा "नागरिक बडापत्र" राखिएको हुन्छ। तर धेरै सेवाग्राही बडापत्र नपढीकनै सिधै भिडभाड भएको झ्यालतिर लाग्ने वा बाहिरका अपरिचित व्यक्तिलाई सोध्ने गर्दा कागजात नपुगेर दोहोरो दुःख पाउने वा अनावश्यक खर्च बेहोर्नुपर्ने हुन्छ। प्रवेशद्वारमा तीन मिनेट रोकिएर बडापत्र पढ्ने बानीले कामलाई सहज र पारदर्शी बनाउँछ। सेवाअनुसार आवश्यक कागजात, दस्तुर र समय फरक हुने भएकाले सधैँ सम्बन्धित कार्यालयमा राखिएको अद्यावधिक आधिकारिक बडापत्र हेर्नुपर्दछ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'नागरिक बडापत्रमा के-के जानकारी उल्लेख हुन्छ',
        },
        {
          type: 'paragraph',
          text: 'नागरिक बडापत्र एउटा स्पष्ट तालिकाको रूपमा राखिएको हुन्छ। त्यसमा सेवाको नाम—जस्तै सिफारिस, पञ्जीकरण वा व्यवसाय नवीकरण—सँगै आवश्यक प्रमाण कागजात, लाग्ने आधिकारिक शुल्क, सेवा पूरा हुने अनुमानित समय, जिम्मेवार कर्मचारी वा कोठा नम्बर र ढिलाइ भएमा उजुरी सुन्ने अधिकारीको विवरण लेखिएको हुन्छ। लाइनमा बस्नुअघि नै आफ्नो कामको पंक्ति पढ्दा सक्कल र प्रतिलिपि कागजात पूरा छ कि छैन भनी यकिन गर्न सकिन्छ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'सरकारी कार्यालयमा सहज सेवा लिन अपनाउने उपाय',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'लाइनमा बस्नुअघि कार्यालयको बडापत्र बोर्ड वा आधिकारिक वेबसाइटमा आवश्यक विवरण ध्यानपूर्वक पढ्नुहोस्।',
            'सक्कल प्रमाणपत्र र सफा फोटोकपी दुवै एकै फाइलमा व्यवस्थित बोकेर जाँदा एउटै भ्रमणमा काम सकिन्छ।',
            'तोकिएको राजस्व काउन्टरमा मात्र आधिकारिक शुल्क बुझाउनुहोस् र प्रत्येक भुक्तानीको रसिद सुरक्षित राख्नुहोस्।',
            'फारम भर्न अलमल भएमा बाहिरी बिचौलियाको सट्टा कार्यालयभित्रको आधिकारिक सहायता कक्ष (Help Desk) मा सोधपुछ गर्नुहोस्।',
            'बडापत्रमा उल्लेख गरिएको गुनासो सुन्ने अधिकारीको पद र सम्पर्क विवरण टिपोट राख्नुहोस्।',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'पहिलो पटक आउने सेवाग्राहीलाई सहयोगी भावना',
        },
        {
          type: 'paragraph',
          text: 'साना अक्षर पढ्न सक्ने युवा वा सचेत नागरिकले ज्येष्ठ नागरिक वा अक्षर नचिन्ने सेवाग्राहीलाई बडापत्र हेरेर सही झ्याल देखाइदिँदा भिडभाड कम हुन्छ र आपसी सद्भाव बढ्छ।',
        },
        {
          type: 'quote',
          text: 'प्रवेशद्वारमा तीन मिनेट बडापत्र पढ्ने बानीले पछि तीन पटक अनावश्यक धाउनुपर्ने झन्झट बचाउँछ।',
          attribution: 'सार्वजनिक सेवा सचेतना नोट',
        },
        {
          type: 'paragraph',
          text: 'नागरिक बडापत्र पढ्ने बानीले सेवाग्राहीलाई सचेत र आत्मनिर्भर बनाउँछ। सेवा प्रक्रिया वा शुल्कमा भएका अद्यावधिक विवरणका लागि सधैँ सम्बन्धित कार्यालयको आधिकारिक सूचना कक्षबाट पुष्टि गर्नुपर्दछ।',
        },
      ],
    },
  }),

  buildSampleArticle({
    id: 'preview-art-civ-4',
    slug: 'right-to-public-information-and-record-requests',
    categorySlug: 'civic-rights',
    tagSlugs: ['governance', 'rights'],
    authorName: 'Anjana Poudel',
    coverImagePath: IMG_HALL,
    coverImageAlt: ALT_HALL,
    publishedAt: '2026-11-01T04:00:00Z',
    en: {
      title: 'Asking Respectfully for Public Information and Official Updates',
      summary:
        'Practical habits for locating proactive disclosures, checking designated information officers, and submitting clear written inquiries.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Transparent public institutions grow stronger when citizens ask clear, lawful questions about public projects, community budgets, drinking-water contracts, and school grants. Across Nepal, public bodies designate an Information Officer (*Suchana Adhikari*) and periodically publish updates on public notice boards and official websites. Many questions can be answered smoothly simply by checking those proactive disclosures first or requesting specific records politely in writing. Formal legal rights to information, exempted confidential categories, and statutory appeal mechanisms are strictly governed by Nepal’s public information laws and official commissions.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Starting with publicly posted records before formal filings',
        },
        {
          type: 'paragraph',
          text: 'Before drafting formal petitions, residents can save time by reviewing quarterly financial statements posted on ward notice boards, public school social-audit boards, and official municipal portals. Often project names, approved amounts, and contractor timelines already sit right there in public view. When specific details remain missing or unclear, writing a polite, narrow question listing the exact project name, fiscal year, and record sought helps information officers respond swiftly and accurately.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Practical steps for clear information requests',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'Check the office’s posted notice board, social-audit summary, or official website before submitting a written inquiry.',
            'Locate the designated Information Officer’s name and contact display board inside the public office lobby.',
            'Write requests in plain, polite, specific language—asking for exact public documents rather than vague accusations.',
            'Keep a dated copy and registration stamp of any written inquiry submitted in person.',
            'Respect personal privacy boundaries: seek aggregate public expenditure or policy records, never private individuals’ confidential medical or bank files.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Using verified records constructively for neighborhood improvement',
        },
        {
          type: 'paragraph',
          text: 'Obtaining accurate public figures is most valuable when neighbors review them calmly together at community meetings—spotting missed drains, celebrating completed classrooms, and recommending practical improvements peacefully.',
        },
        {
          type: 'quote',
          text: 'Clear questions asked calmly in writing support both transparent offices and informed communities.',
          attribution: 'Public Transparency Note',
        },
        {
          type: 'paragraph',
          text: 'Constructive curiosity keeps public stewardship grounded in verified facts rather than rumor. For statutory timelines, permissible exemptions, and formal appeal procedures regarding access to public information, citizens should consult official public information statutes and recognized information commission guidance.',
        },
      ],
    },
    ne: {
      title: 'सार्वजनिक जानकारी र आधिकारिक अद्यावधिक सम्मानपूर्वक माग्ने अभ्यास',
      summary:
        'कार्यालयले स्वतः प्रकाशित गर्ने विवरण खोज्ने, सूचना अधिकारी चिन्ने र स्पष्ट लिखित निवेदन दिने व्यावहारिक तरिका।',
      blocks: [
        {
          type: 'paragraph',
          text: 'सार्वजनिक परियोजना, सामुदायिक बजेट, खानेपानी ठेक्का र विद्यालय अनुदानबारे नागरिकले स्पष्ट र नियमसंगत प्रश्न सोध्दा सार्वजनिक संस्थाहरू अझ पारदर्शी हुन्छन्। नेपालका सार्वजनिक निकायमा सूचना अधिकारी तोकिएको हुन्छ र सूचनापाटी तथा वेबसाइटमार्फत नियमित विवरण प्रकाशित गरिन्छ। धेरै जिज्ञासाहरू पहिल्यै प्रकाशित विवरण हेरेर वा विनम्र लिखित अनुरोधमार्फत सहजै समाधान हुन्छन्। सूचनाको हकसम्बन्धी वैधानिक व्यवस्था, गोप्य रहने अपवाद र पुनरावेदन प्रक्रिया प्रचलित कानुन र आधिकारिक सूचना आयोगको नियमअनुसार सञ्चालन हुन्छन्।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'लिखित निवेदनअघि स्वतः प्रकाशित अभिलेख हेर्ने बानी',
        },
        {
          type: 'paragraph',
          text: 'औपचारिक निवेदन दिनुअघि वडाको सूचनापाटी, विद्यालयको सामाजिक परीक्षण पाटी वा नगरपालिकाको आधिकारिक वेबसाइटमा त्रैमासिक विवरण हेर्दा समय बचत हुन्छ। धेरैजसो योजनाको नाम, स्वीकृत रकम र समयसीमा त्यहीँ सार्वजनिक गरिएको हुन्छ। यदि आवश्यक विवरण नदेखिएमा कुन योजना, कुन आर्थिक वर्ष र कुन कागजात चाहिएको हो भनी स्पष्ट र संक्षिप्त लिखित प्रश्न राख्दा सूचना अधिकारीलाई छिटो जवाफ दिन सजिलो हुन्छ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'स्पष्ट जानकारी अनुरोधका व्यावहारिक कदम',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'लिखित अनुरोध बुझाउनुअघि कार्यालयको सूचनापाटी, सामाजिक परीक्षण सारांश र आधिकारिक वेबसाइट जाँच्नुहोस्।',
            'सार्वजनिक कार्यालयको प्रवेश हलमा राखिएको सूचना अधिकारीको नाम, कोठा र सम्पर्क विवरण पहिचान गर्नुहोस्।',
            'आरोप वा अस्पष्ट भाषाको सट्टा कुन सार्वजनिक अभिलेख वा विवरण चाहिएको हो भनी सरल र शिष्ट भाषामा लेख्नुहोस्।',
            'निवेदन दर्ता गर्दा मिति र दर्ता छापसहितको प्रतिलिपि आफूसँग सुरक्षित राख्नुहोस्।',
            'व्यक्तिगत गोपनीयताको सम्मान गर्नुहोस्: सार्वजनिक खर्च र नीतिगत विवरण माग्नुहोस्, कसैको निजी स्वास्थ्य वा बैंक विवरण होइन।',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'प्राप्त आधिकारिक विवरणको समुदायमा रचनात्मक उपयोग',
        },
        {
          type: 'paragraph',
          text: 'सही सार्वजनिक विवरण प्राप्त भएपछि टोलभेलामा शान्तसँग समीक्षा गरी पूरा भएका राम्रा कामको प्रशंसा गर्ने र बाँकी सुधारका लागि तथ्यसहित सुझाव दिने संस्कार विकास गर्नुपर्दछ।',
        },
        {
          type: 'quote',
          text: 'शिष्टताका साथ लिखित रूपमा सोधिएको स्पष्ट प्रश्नले पारदर्शी कार्यालय र सचेत समुदाय दुवैलाई बलियो बनाउँछ।',
          attribution: 'सार्वजनिक पारदर्शिता नोट',
        },
        {
          type: 'paragraph',
          text: 'तथ्यमा आधारित जिज्ञासाले हल्लाको सट्टा जिम्मेवार सामुदायिक संवाद अघि बढाउँछ। सूचना प्राप्त गर्ने कानुनी म्याद, अपवाद र उजुरी प्रक्रियाबारे आधिकारिक जानकारीका लागि प्रचलित सूचनाको हकसम्बन्धी कानुन र आधिकारिक निकायमा सम्पर्क गर्नुपर्दछ।',
        },
      ],
    },
  }),

  buildSampleArticle({
    id: 'preview-art-civ-5',
    slug: 'honest-queues-and-accessible-public-counters',
    categorySlug: 'civic-rights',
    tagSlugs: ['governance', 'community'],
    authorName: 'Meena Rai',
    coverImagePath: IMG_HALL,
    coverImageAlt: ALT_HALL,
    publishedAt: '2026-10-26T04:00:00Z',
    en: {
      title: 'Supporting Fair Service Queues and Priority Courtesy at Public Desks',
      summary:
        'Why honoring lines, discouraging queue-jumping, and offering calm priority to elders and disabled visitors dignifies public spaces.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Anyone who has queued early at a public hospital, transport terminal, bank counter, or ward desk knows how quickly impatience rises when someone slips quietly to the front through personal acquaintance. Respecting queues may seem like a minor etiquette detail, yet fair waiting systems sit at the heart of everyday civic equality: every citizen’s time matters equally regardless of clothing, accent, or connections. Alongside orderly lines, offering gentle priority to older citizens, expectant mothers, caregivers holding infants, and persons with disabilities reflects shared community decency. Office-specific priority rules and token procedures are set by each institution.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Why small acts of queue fairness ease public tension',
        },
        {
          type: 'paragraph',
          text: 'Most frustration in crowded waiting halls begins not from the wait itself, but from sensing unfairness. When visitors take tokens honestly, leave adequate standing space, and speak politely to front-desk clerks, service moves steadily for everyone. Conversely, pushing past shoulders or crowding right against the service window slows down clerks trying to check papers accurately and causes repeated mistakes.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Practical ways citizens uphold fair service lines',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'Take an official queue token where provided and wait calmly inside marked seating areas until your number is called.',
            'Step back slightly while the citizen ahead of you speaks at the window so personal banking or health details stay private.',
            'Notice quietly when an elder, pregnant visitor, or visitor using crutches arrives and invite them gently into priority seating or designated lines.',
            'Refuse favors from acquaintances offering to push your paperwork ahead of waiting strangers.',
            'Keep mobile phone calls brief and on low volume inside quiet hospital and clinic waiting rooms.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Suggesting accessible seating constructively',
        },
        {
          type: 'paragraph',
          text: 'Where local clinics or ward lobbies lack shaded waiting benches, drinking water, or clear ground-floor priority counters, residents can propose those practical adjustments politely during ward planning meetings.',
        },
        {
          type: 'quote',
          text: 'An honest queue tells every stranger in the room: here, your turn counts just as much as anyone else’s.',
          attribution: 'Civic Courtesy Note',
        },
        {
          type: 'paragraph',
          text: 'Fairness in small everyday queues strengthens trust in shared institutions across Nepal. For institutional token policies or disability-accessibility feedback, visitors may speak directly with the host office’s information desk or grievance officer.',
        },
      ],
    },
    ne: {
      title: 'सार्वजनिक सेवा काउन्टरमा इमानदार लाइन र प्राथमिकता शिष्टता',
      summary:
        'पालो नमिच्ने संस्कार, गोपनीयताको दूरी र ज्येष्ठ नागरिक तथा अपाङ्गता भएका व्यक्तिलाई सहज प्राथमिकता दिने नागरिक अभ्यास।',
      blocks: [
        {
          type: 'paragraph',
          text: 'अस्पताल, यातायात टिकट काउन्टर, बैंक वा वडा कार्यालयको बिहानी लाइनमा उभिँदा कसैले चिनजानको आडमा अगाडि गएर काम गराउँदा कति असहज महसुस हुन्छ भन्ने अनुभव धेरैलाई छ। लाइनको पालो मान्नु सामान्य शिष्टाचार मात्र होइन, यो नागरिक समानताको दैनिक अभ्यास हो—जहाँ पोसाक, बोली वा चिनजान जे भए पनि सबैको समय बराबर महत्त्वपूर्ण हुन्छ। साथै ज्येष्ठ नागरिक, गर्भवती, सानो बच्चा बोकेका अभिभावक र अपाङ्गता भएका व्यक्तिलाई सहजरूपमा प्राथमिकता दिनु हाम्रो मानवीय दायित्व हो। टोकन र प्राथमिकता नियम सम्बन्धित कार्यालयको व्यवस्थाअनुसार चल्छन्।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'लाइनको निष्पक्षताले सार्वजनिक तनाव कसरी घटाउँछ',
        },
        {
          type: 'paragraph',
          text: 'भिडभाड हुने प्रतीक्षालयमा असन्तुष्टि पर्खनुभन्दा पनि अन्याय भएको महसुस हुँदा बढी निस्कन्छ। सेवाग्राहीले इमानदारीपूर्वक टोकन लिँदा, उचित दूरीमा बस्दा र कर्मचारीसँग शिष्ट व्यवहार गर्दा काम छिटो र गल्तीरहित हुन्छ। झ्यालमै टाँसिएर भिड लगाउँदा कर्मचारीलाई कागज जाँच्न असहज भई सबैको काम झन् ढिलो हुन्छ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'निष्पक्ष सेवा लाइन कायम राख्न नागरिकले अपनाउने बानी',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'टोकन प्रणाली भएको ठाउँमा टोकन लिनुहोस् र आफ्नो नम्बर नआउन्जेल तोकिएको प्रतीक्षा स्थानमा धैर्यपूर्वक बस्नुहोस्।',
            'अघिल्लो सेवाग्राहीले झ्यालमा कुरा गरिरहँदा थोरै पछाडि उभिनुहोस् ताकि उहाँको बैंक वा स्वास्थ्य विवरण गोप्य रहोस्।',
            'ज्येष्ठ नागरिक, गर्भवती वा बैसाखी टेकेर आएका सेवाग्राही देख्दा विनम्रतापूर्वक बस्ने ठाउँ वा प्राथमिकता लाइनतर्फ सहज बनाइदिनुहोस्।',
            'पछाडि उभिएका अरू सेवाग्राहीलाई उछिनेर चिनेको भरमा काम छिटो गरिदिने प्रस्ताव अस्वीकार गर्नुहोस्।',
            'अस्पताल र स्वास्थ्य चौकीको प्रतीक्षालयमा मोबाइल फोनको आवाज सानो राख्नुहोस् र कुराकानी संक्षिप्त राख्नुहोस्।',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'पहुँचयोग्य प्रतीक्षालयका लागि रचनात्मक सुझाव',
        },
        {
          type: 'paragraph',
          text: 'कुनै स्वास्थ्य चौकी वा वडा कार्यालयमा बस्ने बेन्च, पिउने पानी वा भुइँतलाको सहज काउन्टर अभाव भएमा वडाको योजना बैठकमा शान्त र रचनात्मक ढंगले सुधार प्रस्ताव राख्न सकिन्छ।',
        },
        {
          type: 'quote',
          text: 'इमानदार लाइनले कोठामा रहेका हरेक अपरिचित नागरिकलाई भन्छ: यहाँ तपाईंको पालो अरू सबैको जत्तिकै मूल्यवान छ।',
          attribution: 'नागरिक शिष्टाचार नोट',
        },
        {
          type: 'paragraph',
          text: 'दैनिक लाइनमा देखिने निष्पक्षताले सार्वजनिक संस्थाप्रतिको जनविश्वास बलियो बनाउँछ। टोकन व्यवस्था वा पहुँचयोग्यतासम्बन्धी सुझावका लागि सम्बन्धित कार्यालयको सहायता कक्ष वा गुनासो सुन्ने अधिकारीसँग सम्पर्क गर्न सकिन्छ।',
        },
      ],
    },
  }),

  buildSampleArticle({
    id: 'preview-art-civ-6',
    slug: 'peaceful-dispute-resolution-in-neighborhoods',
    categorySlug: 'civic-rights',
    tagSlugs: ['governance', 'community'],
    authorName: 'Niraj Chaudhary',
    coverImagePath: IMG_HALL,
    coverImageAlt: ALT_HALL,
    publishedAt: '2026-10-21T04:00:00Z',
    en: {
      title: 'Constructive Neighborhood Dialogue and Local Mediation Channels',
      summary:
        'Calm, respectful approaches to boundary, drainage, noise, and shared-space disagreements—and when to seek municipal mediation.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Living close together in villages and towns naturally brings occasional friction: rainwater dripping from a neighbor’s eaves, a shared irrigation turn, loud evening construction, overhanging tree branches, or parking along narrow lanes. When small disagreements turn into angry shouting or social media shaming, relationships sour for years over issues that could have been settled in twenty calm minutes. Practicing direct, respectful conversation early—and turning to recognized local mediation desks when neutral facilitation helps—keeps neighborhoods peaceful and respectful. Formal municipal judicial committee powers, jurisdiction limits, and legal dispute rules are governed strictly by Nepali statutes.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Talking early before small irritations harden',
        },
        {
          type: 'paragraph',
          text: 'Most neighborly friction happens accidentally because one household did not realize a leaking pipe or midnight noise bothered the next house. Speaking calmly one-on-one in daylight, describing the practical issue ("Water from the roof spout is pooling near our wall") rather than attacking character, invites cooperation instead of defensiveness. Listening to the neighbor’s side calmly often reveals an easy compromise both homes can live with.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Constructive steps for resolving shared-space disagreements',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Address practical issues directly and politely during calm daytime hours rather than venting anger online or through gossip.',
            'Focus dialogue on concrete fixes—like trimming an overhanging branch or adjusting pipe angles—rather than dredging up old grudges.',
            'Invite neutral, respected community mediators when direct conversation reaches a polite stalemate.',
            'Put clear, mutually agreed solutions in simple dated notes signed willingly by both parties so memory never drifts.',
            'Use official ward mediation centers or municipal judicial committees for civil neighborhood matters, and contact police immediately if threats or violence occur.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Knowing what belongs in mediation vs. formal police protection',
        },
        {
          type: 'paragraph',
          text: 'Mediation works strictly for voluntary, non-violent civil disagreements where both sides share equal safety. Domestic violence, physical assault, threats, or criminal acts must never be pressured into informal compromise and belong promptly with official police and judicial authorities.',
        },
        {
          type: 'quote',
          text: 'Neighbors remain neighbors long after an argument ends; fair, respectful dialogue protects tomorrow’s peace.',
          attribution: 'Neighborhood Mediation Note',
        },
        {
          type: 'paragraph',
          text: 'Calm communication and fair community mediation resolve countless everyday frustrations without costly court delays. Residents seeking information about registered local mediation services or judicial committee procedures should inquire directly at their ward or municipal office.',
        },
      ],
    },
    ne: {
      title: 'टोलछिमेकमा रचनात्मक संवाद र स्थानीय मेलमिलापको अभ्यास',
      summary:
        'साँधसिमाना, पानी निकास, ध्वनि र साझा बाटोसम्बन्धी साना विवाद शान्त संवाद र स्थानीय मेलमिलाप केन्द्रमार्फत सुल्झाउने उपाय।',
      blocks: [
        {
          type: 'paragraph',
          text: 'गाउँ र सहरमा नजिकै बसोबास गर्दा कहिलेकाहीँ सानातिना असहमति आउनु स्वाभाविक हो—जस्तै छिमेकीको बलेँसीको पानी, कुलोको पालो, रातिको होहल्ला, सिमानाको रूखको हाँगा वा साँघुरो गल्लीमा पार्किङ। साना कुरालाई रिस, गालीगलौज वा सामाजिक सञ्जालको विवाद बनाउँदा बीस मिनेटमा सुल्झिने विषय वर्षौँको मनमुटावमा बदलिन्छ। सुरुमै मर्यादित प्रत्यक्ष संवाद गर्ने र आवश्यक पर्दा स्थानीय मेलमिलाप कक्षको मद्दत लिने बानीले टोलको शान्ति जोगाउँछ। स्थानीय न्यायिक समितिको क्षेत्राधिकार र कानुनी विवाद प्रक्रिया प्रचलित कानुनअनुसार निर्धारण हुन्छन्।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'सानो असहजता ठूलो झगडा बन्नुअघि नै कुराकानी गर्ने',
        },
        {
          type: 'paragraph',
          text: 'धेरैजसो छिमेकी समस्या जानाजानी होइन, अर्को घरलाई परेको असुविधा थाहा नपाएरै उत्पन्न हुन्छन्। दिउँसोको शान्त समयमा व्यक्तिलाई आक्षेप नलगाई व्यावहारिक समस्या ("पाइपको पानी हाम्रो भित्तामा जमेको छ") विनम्रतापूर्वक राख्दा समाधान सहजै निस्कन्छ। छिमेकीको कुरा पनि धैर्यपूर्वक सुन्दा दुवै पक्षलाई मान्य हुने मध्यमार्गी उपाय भेटिन्छ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'साझा स्थानका विवाद सुल्झाउने रचनात्मक कदम',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'हल्ला वा सामाजिक सञ्जालमा पोख्नुको सट्टा शान्त समयमा प्रत्यक्ष र शिष्ट संवादबाट समस्या राख्नुहोस्।',
            'पुराना तिता कुरा नउकासी हाँगा छाँट्ने वा पाइप मोड्नेजस्ता ठोस व्यावहारिक समाधानमा केन्द्रित हुनुहोस्।',
            'प्रत्यक्ष कुराकानीबाट सहमति नजुटेमा टोलका निष्पक्ष र आदरणीय मेलमिलापकर्ताको सहजीकरण लिनुहोस्।',
            'दुवै पक्षको राजीखुसीमा भएको सहमतिलाई सरल शब्द र मितिसहित लिखित अभिलेखमा राख्दा पछि अन्योल हुँदैन।',
            'सामान्य देवानी प्रकृतिका टोल विवादका लागि वडा मेलमिलाप केन्द्र वा न्यायिक समितिमा जानुहोस्, तर हिंसा वा धम्की भएमा तुरुन्त प्रहरीमा खबर गर्नुहोस्।',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'मेलमिलाप हुने विषय र कानुनी सुरक्षाको स्पष्ट सिमाना',
        },
        {
          type: 'paragraph',
          text: 'मेलमिलाप केवल अहिंसात्मक र समान सुरक्षा भएका सामान्य विवादमा मात्र उपयुक्त हुन्छ। घरेलु हिंसा, कुटपिट, ज्यानको धम्की वा आपराधिक घटनामा अनौपचारिक सम्झौताको दबाब नदिई तुरुन्तै प्रहरी र न्यायिक निकायमा पुर्‍याउनु पर्दछ।',
        },
        {
          type: 'quote',
          text: 'बहस सकिएपछि पनि छिमेकी सँगै नै रहन्छन्; निष्पक्ष र शिष्ट संवादले भोलिको सद्भाव जोगाउँछ।',
          attribution: 'टोल मेलमिलाप सचेतना नोट',
        },
        {
          type: 'paragraph',
          text: 'धैर्यपूर्ण संवाद र स्थानीय मेलमिलाप सेवाले अनावश्यक मुद्दामामिला र खर्च बचाउँदै समुदायको एकता जोगाउँछ। दर्ता भएका स्थानीय मेलमिलाप केन्द्र तथा न्यायिक समितिको प्रक्रियाबारे जानकारी लिन स्थानीय वडा वा नगरपालिका कार्यालयमा सम्पर्क गर्नुपर्दछ।',
        },
      ],
    },
  }),

  buildSampleArticle({
    id: 'preview-art-civ-7',
    slug: 'road-safety-and-shared-street-etiquette',
    categorySlug: 'civic-rights',
    tagSlugs: ['safety', 'governance'],
    authorName: 'Prakash Bhandari',
    coverImagePath: IMG_HALL,
    coverImageAlt: ALT_HALL,
    publishedAt: '2026-10-16T04:00:00Z',
    en: {
      title: 'Everyday Pedestrian, Cyclist, and Public Transit Courtesy',
      summary:
        'Practical road-sharing habits—helmet use, safe crosswalks, keeping sidewalks clear, and respecting priority transit seats.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Streets, mountain highways, and neighborhood lanes work safely only when drivers, motorcyclists, cyclists, shopkeepers, and pedestrians share road space considerately. Across growing Nepali cities and busy market corridors, sidewalks blocked by parked bikes, rushed overtaking near blind bends, loud unnecessary horn honking outside schools or hospitals, and neglected helmet straps create preventable danger every morning. Practicing predictable, patient street habits saves lives quietly while making daily commutes calmer for elders, schoolchildren, and workers alike. Formal traffic regulations, licensing rules, and enforcement penalties are strictly under traffic police and transport authorities.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Protecting the most vulnerable road users first',
        },
        {
          type: 'paragraph',
          text: 'Pedestrians—especially young children, older adults walking slowly, and people with visual or mobility disabilities—have no steel frame protecting them on busy roads. Keeping designated footpaths unobstructed, slowing down noticeably before zebra crossings and school zones, and dimming high-beam headlights when approaching oncoming traffic show basic care for human life.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Everyday road safety and shared street habits',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'Fasten certified safety helmets securely on both rider and pillion passenger whenever riding a motorcycle or scooter.',
            'Keep neighborhood sidewalks clear of parked two-wheelers and shop displays so families and wheelchair users do not have to step into moving traffic.',
            'Use marked pedestrian crossings and overhead footbridges calmly without darting suddenly between buses.',
            'Reserve marked priority seats on public buses and microbuses willingly for elders, pregnant passengers, and disabled commuters.',
            'Avoid honking needlessly near hospitals, schools, and residential lanes, and strictly avoid driving after alcohol or heavy fatigue.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Teaching safe crossing habits calmly to children',
        },
        {
          type: 'paragraph',
          text: 'Walking young students along real neighborhood crossings—practicing looking both ways twice, listening for approaching bikes, and wearing visible light colors at dusk—builds reflexes far better than classroom rules alone.',
        },
        {
          type: 'quote',
          text: 'Arriving two minutes later with everyone safe on the curb beats every rushed shortcut on the road.',
          attribution: 'Road Safety Awareness Note',
        },
        {
          type: 'paragraph',
          text: 'Mutual patience among drivers, riders, and pedestrians makes Nepal’s roads safer and quieter for everyone. For official traffic regulations, driving safety standards, or road-hazard reporting, consult local traffic police and transport management offices.',
        },
      ],
    },
    ne: {
      title: 'दैनिक पैदल यात्रा, साइकल र सार्वजनिक यातायातमा सडक सुरक्षा शिष्टता',
      summary:
        'हेल्मेट प्रयोग, सुरक्षित जेब्राक्रसिङ, फुटपाथ खाली राख्ने र सार्वजनिक गाडीमा प्राथमिकता सिट सम्मान गर्ने बानी।',
      blocks: [
        {
          type: 'paragraph',
          text: 'सहरका व्यस्त सडक र पहाडी राजमार्ग तब मात्र सुरक्षित हुन्छन् जब चालक, मोटरसाइकल यात्री, साइकल चालक, पसले र पैदल यात्री सबैले जिम्मेवारीका साथ सडक साझा गर्छन्। फुटपाथमा सवारी पार्किङ गर्ने, घुम्तीमा हतारिएर ओभरटेक गर्ने, विद्यालय वा अस्पतालअगाडि अनावश्यक हर्न बजाउने र हेल्मेटको फित्ता नबाँध्ने बानीले दैनिक दुर्घटनाको जोखिम बढाउँछ। धैर्यपूर्ण सडक आचरणले ज्येष्ठ नागरिक, विद्यार्थी र कामकाजी सबैको यात्रा सुरक्षित बनाउँछ। ट्राफिक नियम र सवारी कारबाही आधिकारिक ट्राफिक प्रहरी र यातायात निकायद्वारा लागू हुन्छन्।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'सडकमा सबैभन्दा संवेदनशील यात्रुको सुरक्षा पहिले',
        },
        {
          type: 'paragraph',
          text: 'पैदल यात्री—विशेषगरी साना बालबालिका, बिस्तारै हिँड्ने ज्येष्ठ नागरिक र दृष्टि वा हिँडडुलमा कठिनाइ भएका व्यक्ति—सडकमा सबैभन्दा असुरक्षित हुन्छन्। फुटपाथ अवरोधमुक्त राख्नु, जेब्राक्रसिङ र विद्यालय क्षेत्रअगाडि गाडीको गति कम गर्नु तथा विपरीत दिशाबाट गाडी आउँदा माथिल्लो (हाइ-बिम) बत्ती मधुरो पार्नु मानवीय संवेदनशीलताको उदाहरण हो।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'सडक सुरक्षा र सहयात्राका दैनिक बानी',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'मोटरसाइकल वा स्कुटर चलाउँदा चालक र पछाडि बस्ने दुवैले गुणस्तरीय हेल्मेटको फित्ता कसेर लगाउनुहोस्।',
            'फुटपाथमा दुईपाङ्ग्रे सवारी वा पसलका सामान नराख्नुहोस् ताकि पैदल यात्री र ह्विलचियर प्रयोगकर्ता गाडी चल्ने सडकमा ओर्लन नपरोस्।',
            'बसको बीचबाट अचानक नदौडिई जेब्राक्रसिङ वा आकाशे पुल प्रयोग गरी दुवैतिर हेरेर मात्र सडक पार गर्नुहोस्।',
            'सार्वजनिक बस र माइक्रोबसमा तोकिएका प्राथमिकता सिट ज्येष्ठ नागरिक, गर्भवती र अपाङ्गता भएका यात्रुका लागि सहजै छोडिदिनुहोस्।',
            'अस्पताल, विद्यालय र आवास क्षेत्रमा अनावश्यक हर्न नबजाउनुहोस् र मादक पदार्थ सेवन वा अत्यधिक थकानमा सवारी नचलाउनुहोस्।',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'बालबालिकालाई प्रत्यक्ष बाटोमै सडक पार गर्न सिकाउने',
        },
        {
          type: 'paragraph',
          text: 'किताबी नियम मात्र होइन, अभिभावकले नजिकको सडक क्रसिङमा सँगै हिँडेर दुवैतिर हेर्ने, गाडीको आवाज सुन्ने र साँझपख उज्यालो रङको कपडा लगाउने अभ्यास सिकाउँदा बालबालिका अझ सजग हुन्छन्।',
        },
        {
          type: 'quote',
          text: 'हतारको छोटो बाटोभन्दा दुई मिनेट ढिलो तर सबैजना सुरक्षित घर पुग्नु नै सडक यात्राको वास्तविक सफलता हो।',
          attribution: 'सडक सुरक्षा सचेतना नोट',
        },
        {
          type: 'paragraph',
          text: 'सडक प्रयोगकर्ताबीचको आपसी धैर्य र नियम पालनाले दुर्घटना घटाएर यात्रालाई सहज बनाउँछ। आधिकारिक ट्राफिक नियम तथा सडक जोखिम सूचनाका लागि स्थानीय ट्राफिक प्रहरी कार्यालयमा सम्पर्क गर्नुपर्दछ।',
        },
      ],
    },
  }),

  buildSampleArticle({
    id: 'preview-art-civ-8',
    slug: 'preserving-heritage-sites-and-public-parks',
    categorySlug: 'civic-rights',
    tagSlugs: ['community', 'governance'],
    authorName: 'Bimala Gurung',
    coverImagePath: IMG_BOARD,
    coverImageAlt: ALT_BOARD,
    publishedAt: '2026-10-11T04:00:00Z',
    en: {
      title: 'Protecting Temples, Pati-Pauwa Rest Houses, and Public Parks',
      summary:
        'Everyday civic care for neighborhood rest houses, historic courtyards, trails, and public green spaces across generations.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Across Nepal’s towns and mountain passes, centuries-old *pati-pauwa* rest pavilions, carved stone courtyards, village *chautara* shade trees, and modern neighborhood parks offer free shelter, quiet conversation, and shared cultural pride. Built by ancestors and community trusts (*guthi*) for weary travelers and neighbors alike, these open commons stay vibrant only when each generation treats them with quiet respect. Scratching names onto historic woodwork, tossing snack wrappers behind benches, or encroaching slightly on public rest platforms erodes common heritage bit by bit. Official heritage restoration standards and structural conservation approvals remain strictly under heritage departments and municipal authorities.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Honoring living heritage rather than turning it into storage',
        },
        {
          type: 'paragraph',
          text: 'Old stone *chautara* platforms and *pati* verandas still work wonderfully when kept uncluttered: elders meet peers in afternoon sun, schoolchildren rest backpacks after long climbs, and sudden rainstorms catch walkers under dry tiled roofs. Keeping commercial cargo, loose construction sand, and personal vehicles off historic rest steps preserves public hospitality for everyone without spending a single rupee.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Practical ways citizens care for shared heritage and parks',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Carry out every snack wrapper, fruit peel, and water bottle when leaving temples, parks, picnic spots, or mountain trails.',
            'Never carve initials, paste posters, or hammer nails into historic timber pillars, stone carvings, or park trees.',
            'Keep neighborhood *chautara* and *pati* steps clear of motorcycles, building bricks, and household storage.',
            'Join local youth clubs or neighborhood volunteers in gentle sweeping and weed trimming around community monuments.',
            'Report loose tiles, leaking roofs, or structural damage on historic buildings promptly to local heritage groups or ward offices—avoiding amateur cement patching over traditional lime and brick.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Why authentic repair advice matters',
        },
        {
          type: 'paragraph',
          text: 'Well-meaning cement plaster can trap moisture inside traditional brick and timber monuments, accelerating decay. Alerting municipal heritage teams lets specialists apply breathable traditional lime and timber care properly.',
        },
        {
          type: 'quote',
          text: 'Public parks and rest houses belong equally to yesterday’s builders, today’s walkers, and tomorrow’s children.',
          attribution: 'Civic Heritage Note',
        },
        {
          type: 'paragraph',
          text: 'Simple daily courtesy preserves living spaces where communities gather freely across income and age. For formal heritage conservation permits, monument repairs, or public park bookings, always contact your local ward office and recognized heritage authorities.',
        },
      ],
    },
    ne: {
      title: 'मठमन्दिर, पाटीपौवा र सार्वजनिक उद्यानको संरक्षण',
      summary:
        'साझा चौतारा, पाटीपौवा, ऐतिहासिक चोक र टोलका उद्यानहरूलाई फोहोर, अतिक्रमण र केरमेटबाट जोगाउने नागरिक दायित्व।',
      blocks: [
        {
          type: 'paragraph',
          text: 'नेपालका गाउँदेखि सहर र पहाडी भन्ज्याङसम्म रहेका पाटीपौवा, ढुङ्गे चोक, चौताराका वरपिपल र सार्वजनिक उद्यानहरूले यात्रु र टोलबासीलाई निःशुल्क विश्राम र सांस्कृतिक पहिचान दिएका छन्। पुर्खाले र गुठी परम्पराले बटुवा र समुदायको हितका लागि बनाएका यी साझा स्थलहरू प्रत्येक पुस्ताले मर्यादापूर्वक हेरचाह गर्दा मात्र जीवित रहन्छन्। ऐतिहासिक काठमा नाम कोर्ने, बेन्चपछाडि प्लास्टिक फाल्ने वा पाटीको पेटीमा निजी सामान थुपार्ने बानीले साझा सम्पदा बिस्तारै कमजोर बनाउँछ। पुरातात्त्विक मर्मतसम्भार र संरक्षण मापदण्ड आधिकारिक पुरातत्त्व विभाग र स्थानीय तहअनुसार लागू हुन्छन्।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'जीवित सम्पदालाई भण्डारण स्थल बन्न नदिने सचेतना',
        },
        {
          type: 'paragraph',
          text: 'ढुङ्गे चौतारा र पाटीको फलैँचा खुला र सफा रहँदा ज्येष्ठ नागरिक घाम ताप्दै गफगाफ गर्न, विद्यार्थी झोला बिसाउन र झरी पर्दा बटुवा ओत लाग्न सक्छन्। त्यस्ता ऐतिहासिक सिँढी र चोकमा पसलका सामान, निर्माणका बालुवा–इँटा वा मोटरसाइकल नराखिकनै हामी सबैका लागि सार्वजनिक आतिथ्य जोगाउन सक्छौँ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'सम्पदा र सार्वजनिक उद्यान जोगाउन नागरिकले चाल्ने कदम',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'मन्दिर, उद्यान, वनभोज स्थल वा पदमार्गबाट फर्किँदा खाजाका कागज, फलफूलका बोक्रा र बोतल आफैँसँग फिर्ता ल्याई उचित ठाउँमा फाल्नुहोस्।',
            'ऐतिहासिक काठका थाम, ढुङ्गाका मूर्ति र उद्यानका रूखमा कहिल्यै नाम नकोर्नुहोस्, पोस्टर नटाँस्नुहोस् वा किला नठोक्नुहोस्।',
            'टोलका चौतारा र पाटीका सिँढीमा सवारीसाधन, निर्माण सामग्री वा निजी सामान राखेर बाटो नरोक्नुहोस्।',
            'सामुदायिक स्मारक र उद्यान वरिपरि हल्का सरसफाइ र झार हटाउने कार्यमा युवा तथा टोल सुधार समितिसँग हातेमालो गर्नुहोस्।',
            'पुरानो झिँगटी खसेको वा छानो चुहिएको देखिएमा आफैँ सिमेन्ट टाल्नुको सट्टा स्थानीय सम्पदा समिति वा वडा कार्यालयमा खबर गर्नुहोस्।',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'परम्परागत सम्पदा मर्मतमा प्राविधिक सल्लाहको महत्त्व',
        },
        {
          type: 'paragraph',
          text: 'पुरानो इँटा र काठको संरचनामा सिमेन्ट पोत्दा भित्र ओस थुनिएर झन् छिटो बिग्रन सक्छ। स्थानीय तहको सम्पदा शाखालाई जानकारी दिँदा परम्परागत सुर्की–चुना र काष्ठ प्रविधिबाट सही संरक्षण हुन्छ।',
        },
        {
          type: 'quote',
          text: 'सार्वजनिक उद्यान र पाटीपौवा हिजोका निर्माता, आजका बटुवा र भोलिका सन्तति सबैका साझा धरोहर हुन्।',
          attribution: 'नागरिक सम्पदा संरक्षण नोट',
        },
        {
          type: 'paragraph',
          text: 'दैनिक सानो मर्यादा र हेरचाहले हर उमेरका मानिस निःशुल्क भेटिने साझा स्थलहरू सुरक्षित रहन्छन्। सम्पदा जीर्णोद्धार अनुमति वा सार्वजनिक उद्यान व्यवस्थापनसम्बन्धी आधिकारिक कार्यका लागि स्थानीय वडा कार्यालय र सम्बन्धित सम्पदा निकायमा सम्पर्क गर्नुपर्दछ।',
        },
      ],
    },
  }),

  buildSampleArticle({
    id: 'preview-art-civ-9',
    slug: 'informed-civic-participation-and-voter-readiness',
    categorySlug: 'civic-rights',
    tagSlugs: ['governance', 'rights'],
    authorName: 'Srijana Karki',
    coverImagePath: IMG_HALL,
    coverImageAlt: ALT_HALL,
    publishedAt: '2026-10-06T04:00:00Z',
    en: {
      title: 'Preparing Calmly for Informed Local and Civic Participation',
      summary:
        'Non-partisan habits for verifying voter registration rolls, reading candidate commitments critically, and keeping civic discussions respectful.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Thoughtful civic participation stretches far beyond election week. Yet whenever local or national civic exercises approach, verifying one’s registration record calmly, checking polling-station locations, and comparing local service proposals without partisan hostility empower citizens of every age and background. First-time young voters, women, returning migrant workers, and senior residents benefit especially when clear procedural information circulates well before deadlines close. This strictly non-partisan educational note encourages practical readiness; official voter-roll rules, registration dates, identity criteria, and electoral guidelines are published exclusively by the official Election Commission.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Verifying records early avoids last-minute stress',
        },
        {
          type: 'paragraph',
          text: 'Many citizens assume voter-list details update automatically when they turn eighteen or move wards. In practice, checking registration schedules early, ensuring names match citizenship documents accurately, and inquiring politely at designated municipal registration points prevents disappointment on civic participation days. Helping older relatives verify their accessible polling center beforehand also makes participation calm and unhurried.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Non-partisan habits for informed civic readiness',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'Check official Election Commission announcements early for voter-list update windows and valid identity requirements.',
            'Evaluate local civic proposals on practical track records and realistic budgets rather than unverified social-media slogans.',
            'Discuss community priorities peacefully with neighbors and family members, respecting differing lawful choices without intimidation.',
            'Verify any claimed polling date or location change directly through official electoral portals rather than viral voice messages.',
            'Assist older voters and voters with mobility needs calmly in reaching accessible public facilities safely.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Keeping neighborhood friendships intact across civic seasons',
        },
        {
          type: 'paragraph',
          text: 'Healthy democracies welcome lively disagreement about local priorities without turning neighbors into enemies. Listening respectfully and refusing to share personal insults preserves community solidarity long after ballots are counted.',
        },
        {
          type: 'quote',
          text: 'Informed citizens ask thoughtful questions about public work and treat every neighbor’s conscience with quiet respect.',
          attribution: 'Non-Partisan Civic Education Note',
        },
        {
          type: 'paragraph',
          text: 'Consistent civic readiness strengthens public accountability year-round across wards and municipalities. For official registration forms, eligibility thresholds, and polling schedules, citizens must always consult authorized Election Commission announcements and designated registration offices.',
        },
      ],
    },
    ne: {
      title: 'सचेत नागरिक सहभागिता र मतदाता तयारीका व्यावहारिक उपाय',
      summary:
        'मतदाता नामावली समयमै जाँच्ने, स्थानीय प्रतिबद्धताको यथार्थपरक समीक्षा गर्ने र मर्यादित नागरिक संवाद कायम राख्ने गैर-दलीय बानी।',
      blocks: [
        {
          type: 'paragraph',
          text: 'सचेत नागरिक सहभागिता निर्वाचनको हप्तामा मात्र सीमित हुँदैन। तर स्थानीय वा राष्ट्रिय निर्वाचन नजिकिँदा समयमै आफ्नो नाम दर्ता यकिन गर्नु, मतदान केन्द्रको स्थान बुझ्नु र कुनै दलगत पूर्वाग्रहबिना स्थानीय सेवा प्रतिबद्धताहरूको तथ्यपरक तुलना गर्नु हरेक वयस्क नागरिकका लागि महत्त्वपूर्ण हुन्छ। पहिलो पटक सहभागी हुने युवा, महिला, वैदेशिक रोजगारीबाट फर्केका नागरिक र ज्येष्ठ सदस्यलाई समयमै स्पष्ट प्रक्रिया थाहा हुँदा सहज हुन्छ। यो पूर्णतः गैर-दलीय शैक्षिक लेख हो; मतदाता नामावली, योग्यता मापदण्ड र निर्वाचन तालिका आधिकारिक निर्वाचन आयोगबाटै प्रकाशित हुन्छन्।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'अन्तिम समयको तनावबाट बच्न नामावली समयमै जाँच्ने बानी',
        },
        {
          type: 'paragraph',
          text: 'धेरै नागरिकले उमेर पुग्नेबित्तिकै वा बसाइँ सरेपछि मतदाता सूचीमा नाम स्वतः अद्यावधिक हुन्छ भन्ने ठान्छन्। तर तोकिएको समयमा नाम दर्ता वा अद्यावधिक भएको छ कि छैन भनी जाँच्नु र नागरिकतासँग नामको हिज्जे मिलेको यकिन गर्नु आवश्यक हुन्छ। परिवारका ज्येष्ठ सदस्यलाई पनि नजिकको सहज मतदान केन्द्रबारे पहिल्यै जानकारी गराउँदा दिनभरिको हतार कम हुन्छ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'सचेत नागरिक तयारीका गैर-दलीय व्यावहारिक कदम',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'मतदाता नामावली संकलन र अद्यावधिक अवधि तथा मान्य परिचयपत्रसम्बन्धी आधिकारिक निर्वाचन आयोगका सूचना समयमै हेर्नुहोस्।',
            'अपुष्ट सामाजिक सञ्जालका नाराभन्दा यथार्थपरक बजेट, स्थानीय आवश्यकता र कार्यान्वयन आधारमा प्रस्तावहरूको मूल्याङ्कन गर्नुहोस्।',
            'परिवार र छिमेकमा भिन्न विचारप्रति धैर्य र सम्मान राख्दै दबाबरहित शान्त नागरिक संवाद गर्नुहोस्।',
            'मतदान मिति वा केन्द्रसम्बन्धी भाइरल अडियो सन्देशभन्दा सिधै आधिकारिक निर्वाचन सूचनामा मात्र विश्वास गर्नुहोस्।',
            'ज्येष्ठ नागरिक तथा हिँडडुलमा कठिनाइ भएका मतदातालाई सुरक्षित र सहज पहुँचका लागि सहयोगी बन्नुहोस्।',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'नागरिक प्रक्रियापछि पनि टोलको सद्भाव जोगाइराख्ने',
        },
        {
          type: 'paragraph',
          text: 'स्वस्थ लोकतान्त्रिक अभ्यासमा विकास प्राथमिकतामाथि स्वस्थ बहस हुन्छ, तर छिमेकीबीच शत्रुता होइन। व्यक्तिगत गालीगलौज नगर्ने र अनावश्यक भ्रम नफैलाउने बानीले चुनावपछि पनि समुदायको एकता जोगाउँछ।',
        },
        {
          type: 'quote',
          text: 'सचेत नागरिकले सार्वजनिक कामबारे तर्कसंगत प्रश्न सोध्छ र हरेक छिमेकीको स्वतन्त्र विवेकको सम्मान गर्छ।',
          attribution: 'गैर-दलीय नागरिक शिक्षा नोट',
        },
        {
          type: 'paragraph',
          text: 'वर्षैभरिको सचेत तयारीले स्थानीय सेवा र जवाफदेहितालाई सुदृढ बनाउँछ। मतदाता दर्ता फारम, योग्यता र मतदान तालिकासम्बन्धी आधिकारिक जानकारीका लागि सधैँ निर्वाचन आयोगको आधिकारिक पोर्टल तथा तोकिएका दर्ता कार्यालयमा सम्पर्क गर्नुपर्दछ।',
        },
      ],
    },
  }),

  buildSampleArticle({
    id: 'preview-art-civ-10',
    slug: 'digital-etiquette-and-preventing-rumor-spread',
    categorySlug: 'civic-rights',
    tagSlugs: ['digital-safety', 'governance'],
    authorName: 'Dipendra Tamang',
    coverImagePath: IMG_BOARD,
    coverImageAlt: ALT_BOARD,
    publishedAt: '2026-10-01T04:00:00Z',
    en: {
      title: 'Responsible Sharing and Checking Facts During Emergencies',
      summary:
        'Practical civic responsibility online—checking rumor claims, respecting victims’ privacy, and amplifying verified relief updates.',
      blocks: [
        {
          type: 'paragraph',
          text: 'During floods, landslides, disease outbreaks, or highway blockages across Nepal, accurate information helps families reach shelter, clean water, and open routes swiftly. Yet those very hours often see recycled disaster footage, panic-inducing rumors about food or fuel shortages, and insensitive close-up photographs of injured people spreading rapidly across chat groups. Pausing to check facts before clicking forward is both basic digital etiquette and practical civic care. Official emergency guidance, road-opening notices, and public-health bulletins must always come from recognized disaster, traffic, and health agencies.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Why unverified urgency harms relief coordination',
        },
        {
          type: 'paragraph',
          text: 'Well-meaning users sometimes forward outdated urgent appeals—such as a blood request already fulfilled weeks ago or a false road-washout alert—clogging volunteer helplines and sending supplies to the wrong wards. Similarly, sharing unconfirmed rumors about clinic closures or water contamination sparks hoarding and panic buying. Adding a quick verification check—confirming date, district, and primary contact before forwarding—keeps emergency channels clear for genuine need.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Practical digital citizenship checklist during crises',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Pause before forwarding urgent crisis alerts: verify the date, exact municipality, and whether an official agency confirmed it.',
            'Never share graphic photos or videos of accident victims, distressed children, or grieving families out of curiosity.',
            'When relaying real urgent updates—such as verified blood requests—include full date and verified hospital contact, and delete posts once resolved.',
            'Amplify clear, calm guidance from recognized local ward offices, health posts, and official weather services.',
            'Correct mistaken forwards politely inside family groups without shaming elders who shared out of sincere concern.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Separating verified donation drives from opportunistic scams',
        },
        {
          type: 'paragraph',
          text: 'After major natural hazards, personal QR codes sometimes circulate with emotional disaster photos. Encouraging neighbors to verify registered relief agencies directly through official municipal or national coordination portals protects generous giving.',
        },
        {
          type: 'quote',
          text: 'In moments of crisis, one verified, calm notice helps ten times more than a hundred hurried forwards.',
          attribution: 'Digital Civic Care Note',
        },
        {
          type: 'paragraph',
          text: 'Responsible sharing protects human dignity, spares families needless panic, and supports real responders on the ground. During active weather warnings, road closures, or public health advisories, always follow official announcements issued by designated national and local authorities.',
        },
      ],
    },
    ne: {
      title: 'आपतकालीन समयमा जिम्मेवार अनलाइन साझेदारी र तथ्य-जाँच',
      summary:
        'बाढी, पहिरो वा सार्वजनिक संकटका बेला अपुष्ट हल्ला रोक्ने, पीडितको मर्यादा जोगाउने र आधिकारिक राहत सूचना मात्र फैलाउने नागरिक अभ्यास।',
      blocks: [
        {
          type: 'paragraph',
          text: 'नेपालमा बाढी, पहिरो, स्वास्थ्य प्रकोप वा राजमार्ग अवरोधका बेला सही जानकारीले परिवारलाई सुरक्षित आश्रय, सफा पानी र खुला बाटोमा पुग्न ठूलो मद्दत गर्छ। तर ठीक त्यही संवेदनशील समयमा पुराना विपद्का भिडियो, इन्धन वा खाद्यान्न अभावको झुटो हल्ला र घाइते व्यक्तिका संवेदनशील तस्बिर च्याट समूहमा तीव्र गतिमा फैलिन्छन्। अरूलाई पठाउनुअघि एकछिन रोकिई तथ्य जाँच्नु डिजिटल शिष्टाचार मात्र होइन, महत्त्वपूर्ण नागरिक जिम्मेवारी पनि हो। आपतकालीन निर्देशन, सडक खुला सूचना र स्वास्थ्य सन्देश सधैँ आधिकारिक निकायबाटै अनुसरण गर्नुपर्दछ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'अपुष्ट हतारोले वास्तविक उद्धार समन्वयमा कसरी बाधा पुर्‍याउँछ',
        },
        {
          type: 'paragraph',
          text: 'राम्रै नियतले पनि हप्ताौँ पुरानो रगत आवश्यकताको सूचना वा गलत बाटो बन्दको सन्देश फरवार्ड गरिँदा स्वयंसेवी हेल्पलाइन व्यस्त हुन्छन् र राहत गलत स्थानमा पुग्न सक्छ। त्यस्तै स्वास्थ्य चौकी बन्द भएको वा पानी दूषित भएको अपुष्ट हल्लाले अनावश्यक त्रास र सामान थुपार्ने प्रवृत्ति बढाउँछ। मिति, जिल्ला र आधिकारिक स्रोत जाँचेर मात्र साझा गर्दा आपतकालीन माध्यम साँचो आवश्यकताका लागि खुला रहन्छन्।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'संकटका बेला जिम्मेवार डिजिटल नागरिकता जाँचसूची',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'आपतकालीन सूचना फरवार्ड गर्नुअघि मिति, स्थान र आधिकारिक निकायबाट पुष्टि भए–नभएको यकिन गर्नुहोस्।',
            'दुर्घटनाका घाइते, आत्तिएका बालबालिका वा शोकमा रहेका परिवारका संवेदनशील तस्बिर तथा भिडियो कहिल्यै साझा नगर्नुहोस्।',
            'रगत वा तत्काल सहायताको वास्तविक अनुरोध साझा गर्दा मिति र प्रमाणित अस्पताल सम्पर्क राख्नुहोस् र काम सकिएपछि हटाउनुहोस्।',
            'वडा कार्यालय, स्वास्थ्य चौकी र आधिकारिक मौसम सेवाबाट आएका शान्त र स्पष्ट मार्गदर्शनलाई प्राथमिकतासाथ फैलाउनुहोस्।',
            'चिन्ताले गर्दा गल्तीमा परेर अपुष्ट सन्देश पठाउने परिवारका ज्येष्ठ सदस्यलाई नहोच्याई विनम्रतापूर्वक सही जानकारी बताइदिनुहोस्।',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'विपद्का बेला नक्कली सहयोग संकलनबाट जोगिने सजगता',
        },
        {
          type: 'paragraph',
          text: 'प्राकृतिक विपद्पछि भाइरल तस्बिरसँगै व्यक्तिगत क्यूआर कोड राखेर सहयोग माग्ने ठगी पनि देखिन सक्छ। दर्तावाल आधिकारिक राहत कोष र स्थानीय तहको समन्वय द्वारमार्फत मात्र सहयोग गर्न छिमेकीलाई सम्झाउनु सुरक्षित हुन्छ।',
        },
        {
          type: 'quote',
          text: 'संकटको घडीमा सयवटा हतारका अपुष्ट सन्देशभन्दा एउटा प्रमाणित र शान्त सूचना दशौँ गुणा उपयोगी हुन्छ।',
          attribution: 'डिजिटल नागरिक हेरचाह नोट',
        },
        {
          type: 'paragraph',
          text: 'जिम्मेवार अनलाइन व्यवहारले मानवीय मर्यादा जोगाउँछ, अनावश्यक त्रास रोक्छ र वास्तविक उद्धारकर्मीलाई सघाउँछ। मौसम चेतावनी, बाटो अवरोध वा स्वास्थ्य संकटका बेला सधैँ मान्यताप्राप्त स्थानीय तथा राष्ट्रिय निकायका आधिकारिक सूचना पालना गर्नुपर्दछ।',
        },
      ],
    },
  }),
];
