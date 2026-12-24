import { buildSampleArticle } from './articleBuilder';

const IMG_ROOF = '/src/assets/images/cat_child_protection_1798090214479.jpg';
const IMG_SCHOOL = '/src/assets/images/art_child_safe_schoolyard_1798108476437.jpg';

const ALT_ROOF = {
  en: 'Flat woodblock illustration of a traditional Nepali roof sheltering a paper kite, sapling, and protective hands.',
  ne: 'परम्परागत नेपाली छानामुनि चङ्गा, बिरुवा र सुरक्षात्मक हातको समतल चित्रण।',
};

const ALT_SCHOOL = {
  en: 'Flat woodblock illustration of a welcoming Nepali village schoolhouse gate, wooden bench, and bell.',
  ne: 'नेपाली विद्यालयको प्रवेशद्वार, डेस्क, किताब र घण्टी देखिने समतल चित्रण।',
};

/** 10 bilingual sample articles for Child Rights and Child Protection. */
export const CHILD_RIGHTS_ARTICLES = [
  buildSampleArticle({
    id: 'preview-art-cr-1',
    slug: 'creating-safe-and-supportive-childhood-spaces',
    categorySlug: 'child-rights',
    tagSlugs: ['safety', 'community'],
    authorName: 'Srijana Karki',
    coverImagePath: IMG_ROOF,
    coverImageAlt: ALT_ROOF,
    publishedAt: '2026-11-18T04:00:00Z',
    en: {
      title: 'Creating Safe, Listening-First Spaces for Children at Home',
      summary:
        'Everyday caregiving habits based on patient listening, non-violent routines, and clear adult trust networks.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Every child benefits from calm, respectful guidance at home, in classrooms, and across neighborhood play spaces. Children grow emotionally steady when they know adults around them will listen patiently rather than respond with harsh shouting or physical punishment. Safe households are not free of normal disagreements or messy afternoons; rather, they rely on predictable care, clear boundaries, and warm communication that honors a child’s dignity. This overview focuses on everyday safeguarding habits for parents and caregivers; suspected harm or urgent danger should always be raised immediately with trusted local child-protection personnel or emergency responders.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Why gentle structure works better than fear',
        },
        {
          type: 'paragraph',
          text: 'Scolding, threats, or physical punishment may force brief quiet in the moment, yet they often teach children to hide mistakes out of fear instead of asking adults for help when genuine trouble arises. Explaining calmly why a boundary exists—such as holding hands near busy roads or putting sharp tools away—helps young minds understand consequences without feeling humiliated. Consistent meal times, rest, and play give children emotional stability even when household adults face busy work seasons.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Pillars of a supportive childhood environment',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'Listen attentively without interrupting or shaming when a child expresses fear, confusion, or discomfort about any person or place.',
            'Adopt non-violent, patient household routines balancing school study, nutritious meals, play, and restful sleep.',
            'Teach children simple, age-appropriate personal safety boundaries—including that safe adults never ask children to keep uncomfortable secrets.',
            'Make sure every child knows at least two trusted adults—such as parents, a teacher, or a school focal person—they can speak with privately.',
            'Model calm conflict resolution between adults at home, because children learn emotional safety by watching how grownups treat one another.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'When caregivers themselves feel overwhelmed',
        },
        {
          type: 'paragraph',
          text: 'Raising children takes enormous patience, especially during financial stress or illness. Stepping back for a glass of water or asking a trusted relative to watch young children briefly helps tired adults stay gentle and avoid reacting in anger.',
        },
        {
          type: 'quote',
          text: 'Safe childhoods grow when adults listen early, guide gently, and treat every child’s dignity as non-negotiable.',
          attribution: 'Family Care Education Note',
        },
        {
          type: 'paragraph',
          text: 'Neighborhood warmth and attentive family care form the strongest everyday protection for young people. If anyone suspects child neglect, physical abuse, or urgent exploitation, contact official municipal child welfare desks, police helplines, or recognized child protection helplines promptly.',
        },
      ],
    },
    ne: {
      title: 'घरमा बालबालिकाका लागि सुरक्षित र स्नेहपूर्ण वातावरण निर्माण',
      summary:
        'धैर्यपूर्वक कुरा सुन्ने बानी, अहिंसात्मक दिनचर्या र विश्वसनीय वयस्क सहयोगमा आधारित दैनिक बाल संरक्षण अभ्यास।',
      blocks: [
        {
          type: 'paragraph',
          text: 'हरेक बालबालिकाका लागि घर, विद्यालय र खेलमैदानमा शान्त, सुरक्षित तथा सम्मानजनक वातावरण आवश्यक हुन्छ। जब वरपरका वयस्कहरूले चिच्याउने वा शारीरिक दण्ड दिनुको सट्टा धैर्यपूर्वक कुरा सुनिदिन्छन्, तब बालबालिकाको आत्मविश्वास र भावनात्मक स्थिरता बलियो हुन्छ। सुरक्षित घर भन्नाले कहिल्यै गल्ती नहुने घर होइन, बरु स्पष्ट नियम, स्नेहपूर्ण संवाद र बालमर्यादाको सम्मान हुने परिवार हो। यहाँ अभिभावक र हेरचाहकर्ताका लागि दैनिक संरक्षण अभ्यास उल्लेख गरिएको छ; गम्भीर जोखिम वा दुर्व्यवहारको शङ्का लागेमा तुरुन्तै स्थानीय बाल संरक्षण निकाय वा आपतकालीन सेवामा सम्पर्क गर्नुपर्छ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'डरभन्दा स्नेहपूर्ण अनुशासन किन प्रभावकारी हुन्छ',
        },
        {
          type: 'paragraph',
          text: 'हप्काउने वा पिट्ने बानीले एकछिनका लागि बालबालिका चुप लागे पनि त्यसले गल्ती लुकाउने र साँचो अप्ठ्यारो पर्दा अभिभावकसँग डराउने प्रवृत्ति बढाउँछ। व्यस्त सडकमा हात समातेर हिँड्नु वा धारिलो औजार टाढा राख्नुको कारण शान्तसँग बुझाइदिँदा बालबालिकाले अपमानित नभईकनै नियमको अर्थ सिक्छन्। व्यस्त कामको याममा पनि समयमा खाना, आराम र खेलको तालिका कायम राख्दा बालबालिकाले सुरक्षित महसुस गर्छन्।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'सुरक्षित बाल्यकाल निर्माणका आधारहरू',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'बालबालिकाले कुनै व्यक्ति वा स्थानबारे डर, अन्योल वा असहजता व्यक्त गर्दा गाली वा बेवास्ता नगरी ध्यान दिएर सुन्नुहोस्।',
            'अध्ययन, पोसिलो खाना, खेलकुद र पर्याप्त निद्रालाई सन्तुलनमा राख्ने अहिंसात्मक घरायसी दिनचर्या अपनाउनुहोस्।',
            'उमेरअनुसार व्यक्तिगत सुरक्षा सीमा सिकाउनुहोस्—विशेषगरी असहज लाग्ने कुनै पनि कुरा गोप्य राख्नु हुँदैन भनी स्पष्ट पार्नुहोस्।',
            'अप्ठ्यारो पर्दा अभिभावक, शिक्षक वा विद्यालयका सम्पर्क व्यक्तिजस्ता कम्तीमा दुई विश्वसनीय वयस्कसँग निर्धक्क बोल्न सक्ने विश्वास दिलाउनुहोस्।',
            'घरका वयस्कहरूले आपसी मतभेद शान्त र सम्मानजनक ढंगले सुल्झाएर बालबालिकासामु सकारात्मक उदाहरण प्रस्तुत गर्नुहोस्।',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'अभिभावक स्वयं थकित वा तनावमा हुँदा अपनाउने सावधानी',
        },
        {
          type: 'paragraph',
          text: 'बालबालिका हुर्काउन ठूलो धैर्य चाहिन्छ। आर्थिक चिन्ता वा थकानको बेला रिस उठ्दा एकछिन रोकिने, लामो सास फेर्ने वा केही मिनेट विश्वसनीय आफन्तको सहयोग लिने बानीले आवेशमा गरिने कठोर व्यवहारबाट जोगाउँछ।',
        },
        {
          type: 'quote',
          text: 'वयस्कहरूले समयमै ध्यान दिएर सुन्दा र मर्यादापूर्ण व्यवहार गर्दा नै सुरक्षित बाल्यकाल सम्भव हुन्छ।',
          attribution: 'पारिवारिक हेरचाह सचेतना नोट',
        },
        {
          type: 'paragraph',
          text: 'परिवारको स्नेह र समुदायको सजगता बाल संरक्षणको पहिलो र सबैभन्दा बलियो कवच हो। यदि कतै बाल दुर्व्यवहार, बेवास्ता वा शोषणको शङ्का लागेमा तुरुन्तै स्थानीय तहको बाल कल्याण एकाइ, प्रहरी वा मान्यताप्राप्त बाल हेल्पलाइन सेवामा खबर गर्नुपर्दछ।',
        },
      ],
    },
  }),

  buildSampleArticle({
    id: 'preview-art-cr-2',
    slug: 'everyday-safety-for-children-at-school-and-online',
    categorySlug: 'child-rights',
    tagSlugs: ['safety', 'digital-safety'],
    authorName: 'Bimala Gurung',
    coverImagePath: IMG_SCHOOL,
    coverImageAlt: ALT_SCHOOL,
    publishedAt: '2026-11-13T04:00:00Z',
    en: {
      title: 'Practical School-Route and Online Safety Habits for Students',
      summary:
        'Simple family checklists helping children commute safely and recognize when to ask trusted adults for help online.',
      blocks: [
        {
          type: 'paragraph',
          text: 'As students walk to neighborhood schools, ride public buses, and use phones or shared tablets for homework, practical safety habits help prevent avoidable harm both offline and online. Across mountain trails, busy Tarai highways, and urban lanes, predictable routines make daily commutes calmer for children and parents alike. Meanwhile, clear family agreements about digital screens help young learners enjoy educational content without drifting into risky chats. The steps below offer general educational guidance; formal reporting channels and statutory procedures are governed by official local authorities.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Building confident habits along the school route',
        },
        {
          type: 'paragraph',
          text: 'Walking together with siblings or neighborhood friends, crossing roads strictly at clear sightlines, and memorizing parents’ phone numbers build practical readiness for primary and secondary students. During monsoon storms or roadside construction, checking walking routes together ensures children know safer detours rather than attempting risky shortcuts near swollen streams or unfenced ledges.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Everyday school-route and digital safety checklist',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Review safe walking paths, traffic crossings, and emergency family phone numbers together at the start of every school term.',
            'Keep shared devices in visible family living spaces during study hours rather than behind closed bedroom doors.',
            'Agree never to share school uniform photos, home addresses, phone numbers, or live locations publicly with unfamiliar online accounts.',
            'Reassure children clearly that if anyone online threatens them, sends inappropriate images, or demands secrecy, they will never be blamed for telling an adult immediately.',
            'Support clear school visitor registers, well-lit corridors, and confidential complaint boxes checked by trained focal teachers.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Why calm curiosity beats strict secrecy',
        },
        {
          type: 'paragraph',
          text: 'When caregivers forbid phones angrily without explaining risks, young teens often hide accounts instead of learning safe judgment. Asking calmly what apps or games children enjoy keeps communication open when genuine warning signs appear.',
        },
        {
          type: 'quote',
          text: 'Practical preparation on neighborhood paths and open trust around screens protect young learners wherever they grow.',
          attribution: 'Student Safety Practice Note',
        },
        {
          type: 'paragraph',
          text: 'Schools and households working side by side create predictable, welcoming routines throughout the academic calendar. Any serious safety threat along school routes or online exploitation must be reported promptly to school leadership, local police help desks, or official child protection authorities.',
        },
      ],
    },
    ne: {
      title: 'विद्यालय यात्रा र अनलाइन प्रयोगमा विद्यार्थी सुरक्षाका अभ्यास',
      summary:
        'विद्यार्थीलाई सुरक्षित रूपमा विद्यालय आउजाउ गर्न र अनलाइन जोखिमबारे समयमै अभिभावकसँग कुरा गर्न सिकाउने मार्गदर्शन।',
      blocks: [
        {
          type: 'paragraph',
          text: 'विद्यार्थीहरू विद्यालय आवतजावत गर्दा र गृहकार्यका लागि मोबाइल वा साझा उपकरण प्रयोग गर्दा सरल सुरक्षा बानीले भौतिक र डिजिटल दुवै क्षेत्रका जोखिम घटाउँछ। पहाडी गोरेटो, तराईका व्यस्त राजमार्ग वा सहरका गल्लीहरूमा स्पष्ट दैनिक बानीले विद्यार्थी र अभिभावक दुवैलाई ढुक्क बनाउँछ। त्यसैगरी स्क्रिन प्रयोगसम्बन्धी पारिवारिक सहमतिले बालबालिकालाई जोखिमपूर्ण अनलाइन सम्पर्कबाट जोगाएर सुरक्षित सिकाइमा केन्द्रित गर्छ। यी सामान्य शैक्षिक सुझाव हुन् र औपचारिक उजुरी वा कानुनी प्रक्रियाका लागि स्थानीय आधिकारिक संयन्त्र नै लागू हुन्छ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'विद्यालय आउजाउको बाटोमा आत्मविश्वासिलो सुरक्षा बानी',
        },
        {
          type: 'paragraph',
          text: 'दाजुभाइ वा छिमेकी साथीहरूसँग समूहमा हिँड्नु, स्पष्ट देखिने ठाउँबाट मात्र सडक पार गर्नु र आमाबुबाको फोन नम्बर कण्ठ राख्नु प्राथमिक र माध्यमिक विद्यार्थीका लागि आधारभूत सुरक्षा सीप हुन्। वर्षायाममा खोला बढ्दा वा बाटो मर्मत हुँदा अभिभावकले सँगै हिँडेर सुरक्षित वैकल्पिक मार्ग देखाइदिनु अत्यन्त उपयोगी हुन्छ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'विद्यालय मार्ग र डिजिटल सुरक्षाका दैनिक अभ्यास',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'हरेक शैक्षिक सत्रको सुरुमा सुरक्षित हिँड्ने बाटो, सडक पार गर्ने नियम र आपतकालीन सम्पर्क नम्बर बालबालिकासँगै दोहोर्‍याउनुहोस्।',
            'अध्ययनको समयमा साझा मोबाइल वा ट्याब्लेट बन्द कोठामा होइन, परिवारका सदस्य देखिने साझा बैठक कोठामा प्रयोग गर्ने नियम राख्नुहोस्।',
            'अपरिचित अनलाइन खातासँग विद्यालयको पोसाकसहितको तस्बिर, घरको ठेगाना, फोन नम्बर वा स्थान जानकारी कहिल्यै साझा नगर्नुहोस्।',
            'कसैले अनलाइन धम्की दिएमा, अनुपयुक्त सामग्री पठाएमा वा गोप्य राख्न दबाब दिएमा दोष नलाग्ने आश्वासनसहित तुरुन्तै अभिभावकलाई बताउन सिकाउनुहोस्।',
            'विद्यालयमा आगन्तुक दर्ता किताब, उज्यालो बाटो र तालिमप्राप्त शिक्षकको निगरानीमा रहने सुझाव पेटिकाको व्यवस्थामा सहयोग गर्नुहोस्।',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'कठोर निषेधभन्दा शान्त संवाद किन उपयोगी हुन्छ',
        },
        {
          type: 'paragraph',
          text: 'जोखिमको कारण नबुझाई रिसाएर उपकरण खोस्दा किशोरकिशोरीले खाता लुकाउन थाल्छन्। कुन एप वा सामग्री हेर्छन् भनी शान्त चासो राख्दा साँच्चै समस्या परेका बेला खुलस्त कुरा गर्न सहज हुन्छ।',
        },
        {
          type: 'quote',
          text: 'सडक यात्राको व्यावहारिक तयारी र स्क्रिन प्रयोगमा खुला विश्वासले विद्यार्थीलाई जताततै सुरक्षित राख्छ।',
          attribution: 'विद्यार्थी सुरक्षा अभ्यास नोट',
        },
        {
          type: 'paragraph',
          text: 'घर र विद्यालयको सहकार्यले विद्यार्थीका लागि सुरक्षित र भरपर्दो सिकाइ वातावरण निर्माण गर्छ। विद्यालय बाटोमा गम्भीर असुरक्षा वा अनलाइन दुर्व्यवहार देखिएमा तुरुन्तै विद्यालय प्रशासन, प्रहरी वा आधिकारिक बाल संरक्षण निकायमा खबर गर्नुपर्दछ।',
        },
      ],
    },
  }),

  buildSampleArticle({
    id: 'preview-art-cr-3',
    slug: 'birth-registration-and-identity-awareness',
    categorySlug: 'child-rights',
    tagSlugs: ['rights', 'governance'],
    authorName: 'Rajendra Bista',
    coverImagePath: IMG_ROOF,
    coverImageAlt: ALT_ROOF,
    publishedAt: '2026-11-08T04:00:00Z',
    en: {
      title: 'Understanding Why Timely Birth Registration Matters for Every Child',
      summary:
        'How registering births promptly at local ward offices supports school enrollment, health follow-ups, and lifelong legal recognition.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Timely birth registration provides a child with official recognition of name, parentage, date of birth, and nationality from the earliest months of life. Across Nepal, families occasionally postpone visiting the local ward registrar because of travel distance, seasonal farm work, or uncertainty about required paperwork. Yet completing registration early prevents stressful administrative hurdles years later when enrolling for school exams, applying for scholarships, or verifying family records. This educational overview highlights why registration matters; exact timelines, required documents, and statutory exemptions must always be confirmed directly with your local ward civil registration desk.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Practical benefits across childhood and adolescence',
        },
        {
          type: 'paragraph',
          text: 'A verified birth certificate serves as the foundational anchor connecting immunization records, primary school admission, secondary examination registration, and adult citizenship applications later on. When birth dates and spelling match accurately across health clinic cards and ward records from infancy, families avoid costly correction errands during busy exam seasons. Equally important, official age documentation helps communities uphold minimum age protections for schooling, safe work, and marriage.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Helpful preparation steps for families',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'Keep hospital or health-post delivery slips, immunization cards, and parents’ identity certificates in one safe folder soon after birth.',
            'Confirm the exact spelling of the child’s name in both Nepali and English before the registrar enters the permanent record.',
            'Inquire directly at your local ward office about office hours and required supporting forms rather than relying on rumors.',
            'Store the issued birth certificate inside a dry protective sleeve and keep clean photocopies for routine school enrollment.',
            'Encourage neighbors welcoming newborns—including single parents or families living away from ancestral districts—to ask ward registrars promptly about accessible options.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Avoiding informal intermediaries',
        },
        {
          type: 'paragraph',
          text: 'Civil registration is a routine public service handled directly through local ward offices. Approaching the official desk directly with complete supporting papers saves unnecessary fees and protects personal family data.',
        },
        {
          type: 'quote',
          text: 'Registering a child’s birth promptly protects their name, age record, and smooth entry into classrooms.',
          attribution: 'Civil Registration Awareness Note',
        },
        {
          type: 'paragraph',
          text: 'Neighborhood health volunteers, mothers’ groups, and school teachers play a gentle role simply by reminding families to complete registration early. For exact statutory registration windows, late-registration procedures, or documentation requirements, always consult your local ward office registrar directly.',
        },
      ],
    },
    ne: {
      title: 'प्रत्येक बालबालिकाका लागि समयमै जन्मदर्ताको महत्त्व',
      summary:
        'स्थानीय वडा कार्यालयमा समयमै गरिने जन्मदर्ताले विद्यालय भर्ना, स्वास्थ्य अभिलेख र भावी कानुनी पहिचानमा कसरी सहयोग गर्छ।',
      blocks: [
        {
          type: 'paragraph',
          text: 'समयमै गरिने जन्मदर्ताले बालबालिकालाई जीवनको सुरुवातदेखि नै नाम, अभिभावक, जन्ममिति र कानुनी पहिचानको आधिकारिक प्रमाण प्रदान गर्छ। यातायातको दूरी, खेतीपातीको व्यस्तता वा कागजातबारे अन्योलका कारण कहिलेकाहीँ परिवारले वडा कार्यालयमा जन्मदर्ता गर्न ढिलाइ गर्ने गर्छन्। तर समयमै दर्ता पूरा गर्दा पछि विद्यालय भर्ना, परीक्षा फारम, छात्रवृत्ति र नागरिकता प्रक्रियामा आउने अनावश्यक झन्झट टर्छ। यो लेख सामान्य सचेतनाका लागि हो; दर्ता म्याद, आवश्यक कागजात र कानुनी नियमबारे सधैँ स्थानीय वडा कार्यालयको पञ्जीकरण डेस्कबाट आधिकारिक जानकारी लिनुपर्दछ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'बाल्यकालदेखि किशोरावस्थासम्म देखिने व्यावहारिक फाइदा',
        },
        {
          type: 'paragraph',
          text: 'जन्मदर्ता प्रमाणपत्र खोप कार्ड, प्राथमिक विद्यालय भर्ना, माध्यमिक परीक्षा दर्ता र पछि वयस्क परिचयपत्रसम्म जोड्ने आधारभूत अभिलेख हो। स्वास्थ्य संस्थाको कार्ड र वडाको अभिलेखमा बालबालिकाको नामको हिज्जे र जन्ममिति सुरुदेखि नै मिल्दा पछि सच्याउन धाउनुपर्दैन। साथै आधिकारिक उमेर अभिलेखले शिक्षाको निरन्तरता र बाल सुरक्षासम्बन्धी मापदण्ड पालना गर्न समुदायलाई स्पष्ट आधार दिन्छ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'परिवारले गर्न सक्ने सरल पूर्वतयारी',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'बच्चा जन्मिएपछि अस्पताल वा स्वास्थ्य चौकीको कागज, खोप कार्ड र आमाबुबाको परिचयपत्र एकै सुरक्षित फाइलमा राख्नुहोस्।',
            'स्थायी अभिलेखमा चढाउनुअघि बालबालिकाको नामको नेपाली र अंग्रेजी हिज्जे राम्ररी यकिन गर्नुहोस्।',
            'अफवाहको भर नपरी कार्यालय खुल्ने समय र आवश्यक कागजातबारे सिधै स्थानीय वडा कार्यालयमा सोधपुछ गर्नुहोस्।',
            'प्राप्त जन्मदर्ता प्रमाणपत्र ओस नलाग्ने सुरक्षित खोलमा राख्नुहोस् र विद्यालय भर्नाका लागि सफा प्रतिलिपि प्रयोग गर्नुहोस्।',
            'नवजात शिशु भएका छिमेकी तथा बसाइँ सरी आएका परिवारलाई पनि वडा पञ्जीकरण कक्षमा सहज प्रक्रियाबारे बुझ्न सम्झाउनुहोस्।',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'अनौपचारिक बिचौलियाको भर नपर्ने सजगता',
        },
        {
          type: 'paragraph',
          text: 'व्यक्तिगत घटना दर्ता वडा कार्यालयबाट प्रदान गरिने नियमित सार्वजनिक सेवा हो। आवश्यक कागजातसहित सिधै आधिकारिक काउन्टरमा जाँदा अतिरिक्त खर्च जोगिन्छ र परिवारको व्यक्तिगत विवरण सुरक्षित रहन्छ।',
        },
        {
          type: 'quote',
          text: 'समयमै गरिएको जन्मदर्ताले बालबालिकाको नाम, उमेर र सहज शैक्षिक यात्राको ढोका सुरक्षित गर्छ।',
          attribution: 'पञ्जीकरण सचेतना नोट',
        },
        {
          type: 'paragraph',
          text: 'स्वास्थ्य स्वयंसेविका, आमा समूह र शिक्षकहरूले अभिभावकलाई समयमै दर्ता गराउन सम्झाएर ठूलो सहयोग गर्न सक्छन्। जन्मदर्ताको म्याद, विलम्ब शुल्क वा विशेष परिस्थितिसम्बन्धी आधिकारिक व्यवस्था बुझ्न सधैँ स्थानीय वडा पञ्जीकाधिकारीको कार्यालयमा सम्पर्क गर्नुहोस्।',
        },
      ],
    },
  }),

  buildSampleArticle({
    id: 'preview-art-cr-4',
    slug: 'preventing-child-labor-through-school-support',
    categorySlug: 'child-rights',
    tagSlugs: ['safety', 'literacy'],
    authorName: 'Suman Adhikari',
    coverImagePath: IMG_SCHOOL,
    coverImageAlt: ALT_SCHOOL,
    publishedAt: '2026-11-03T04:00:00Z',
    en: {
      title: 'Community Vigilance Against Child Labor and Interrupted Schooling',
      summary:
        'Recognizing how household hardship pushes children into unsafe work and how neighborhoods help keep children in classrooms.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Every child deserves time to learn, play, and develop safely rather than carry adult labor burdens in workshops, teashops, brick kilns, domestic service, or transport vehicles. Across Nepal, economic shocks, family illness, or migration sometimes push vulnerable households toward sending children out to work prematurely. Preventing child labor starts with practical empathy for struggling families paired with firm community norms that unsafe or school-interrupting child employment is unacceptable. Official minimum working ages, hazardous-work prohibitions, and inspection procedures are governed strictly by national labor laws and local child-protection units.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Distinguishing light family help from harmful child labor',
        },
        {
          type: 'paragraph',
          text: 'Helping safely with light age-appropriate chores around the house after homework—such as watering kitchen herbs or tidying books—builds responsibility without harming health or schooling. By contrast, child labor interferes with regular school attendance, exposes young bodies to heavy loads, late hours, sharp machinery, or abuse, and deprives children of rest and childhood growth. Being clear about that distinction helps communities address real exploitation without criticizing ordinary family chores.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Ways neighborhoods protect vulnerable children',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Keep neighborhood businesses, workshops, and households committed to never hiring children below legal age thresholds.',
            'Watch warmly for warning signs at school—such as sudden repeated absences or chronic exhaustion—and check in kindly with the family.',
            'Connect financially stressed households with official ward social-support desks, school meal initiatives, or scholarship notices.',
            'Ensure adolescent youths old enough for legal light vocational training receive safe conditions, written terms, and rest hours.',
            'Report hazardous or exploitative child labor promptly through official municipal child protection desks or helpline channels.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Addressing root causes alongside reporting',
        },
        {
          type: 'paragraph',
          text: 'When a household removes a child from unsafe work, lasting success depends on linking the child back into welcoming bridge classes or school routines while adults access stable local livelihoods or social protection.',
        },
        {
          type: 'quote',
          text: 'Classrooms, playgrounds, and restful homes—not hazardous workplaces—are where childhood belongs.',
          attribution: 'Child Safeguarding Note',
        },
        {
          type: 'paragraph',
          text: 'Community vigilance protects children from invisible exploitation across urban alleys and seasonal worksites alike. Anyone observing hazardous child labor or suspected trafficking should notify municipal child-welfare officers, police helplines, or official labor inspectors immediately.',
        },
      ],
    },
    ne: {
      title: 'बालश्रम र पढाइ अवरोधविरुद्ध सामुदायिक सजगता',
      summary:
        'आर्थिक कठिनाइका कारण बालबालिका असुरक्षित काममा नधकेलिऊन् भनी परिवार र समुदायले विद्यालय निरन्तरता कसरी जोगाउने।',
      blocks: [
        {
          type: 'paragraph',
          text: 'हरेक बालबालिकाले कारखाना, चिया पसल, इँटाभट्टा, घरेलु काम वा यातायातमा वयस्कसरह श्रम गर्नुको सट्टा पढ्ने, खेल्ने र सुरक्षित रूपमा हुर्कने अवसर पाउनु पर्दछ। आर्थिक संकट, परिवारमा बिरामी वा बसाइँसराइका कारण कहिलेकाहीँ विपन्न परिवार बाध्य भएर बालबालिकालाई काममा पठाउन पुग्छन्। बालश्रम रोक्न समस्यामा परेका परिवारप्रति सहयोगी दृष्टिकोणका साथै विद्यालय छुटाउने वा जोखिमपूर्ण बालश्रम अस्वीकार्य हो भन्ने स्पष्ट सामुदायिक अडान चाहिन्छ। काम गर्न पाउने न्यूनतम उमेर र निषेधित जोखिमपूर्ण कामसम्बन्धी कानुनी व्यवस्था राष्ट्रिय कानुन र बाल संरक्षण निकायबाट लागू हुन्छन्।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'घरायसी सिकाइ सहयोग र हानिकारक बालश्रमबीचको भिन्नता',
        },
        {
          type: 'paragraph',
          text: 'विद्यालय र गृहकार्यपछि घरमा उमेरअनुसार हल्का काममा सघाउनु—जस्तै करेसाबारीमा पानी हाल्नु वा किताब मिलाउनु—जिम्मेवारी सिकाउने सामान्य अभ्यास हो। तर जब कामले विद्यालय उपस्थिति रोक्छ, भारी बोकाउँछ, राति अबेरसम्म खटाउँछ वा दुर्व्यवहार र चोटपटकको जोखिममा पार्छ, तब त्यो हानिकारक बालश्रम हो। यो भिन्नता बुझ्दा समुदायले वास्तविक शोषणविरुद्ध स्पष्ट कदम चाल्न सक्छ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'समुदायले जोखिममा रहेका बालबालिका जोगाउने उपाय',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'टोलका पसल, कार्यशाला र घरपरिवारमा कानुनी उमेर नपुगेका बालबालिकालाई रोजगारीमा नराख्ने सामूहिक प्रतिबद्धता कायम राख्नुहोस्।',
            'विद्यालयमा अचानक लगातार अनुपस्थित हुने वा अत्यधिक थकित देखिने विद्यार्थीबारे परिवारसँग सहानुभूतिपूर्वक बुझ्नुहोस्।',
            'आर्थिक संकटमा परेका परिवारलाई वडाको सामाजिक सुरक्षा सहायता, दिवा खाजा वा छात्रवृत्ति सूचनासँग जोडिदिनुहोस्।',
            'कानुनी उमेर पुगेका किशोरकिशोरीले सीप सिक्न काम गर्दा पनि सुरक्षित वातावरण, उचित आराम र स्पष्ट सर्त सुनिश्चित गर्नुहोस्।',
            'जोखिमपूर्ण बालश्रम वा शोषण देखिएमा तुरुन्तै स्थानीय बाल संरक्षण डेस्क वा आधिकारिक हेल्पलाइनमा जानकारी दिनुहोस्।',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'उद्धारसँगै पुनःएकीकरण र सहयोगको महत्त्व',
        },
        {
          type: 'paragraph',
          text: 'कुनै बालबालिकालाई जोखिमपूर्ण कामबाट हटाइएपछि उनीहरूलाई सहज कक्षामा पुनः जोड्न र अभिभावकलाई स्थानीय रोजगारी वा सहायता कार्यक्रमसँग जोड्न सके मात्र दीर्घकालीन समाधान सम्भव हुन्छ।',
        },
        {
          type: 'quote',
          text: 'बाल्यकालको वास्तविक स्थान जोखिमपूर्ण कार्यस्थल होइन, कक्षाकोठा, खेलमैदान र सुरक्षित घर हो।',
          attribution: 'बाल संरक्षण सचेतना नोट',
        },
        {
          type: 'paragraph',
          text: 'सहरका गल्लीदेखि मौसमी कार्यस्थलसम्म समुदायको सजग नजरले बालबालिकालाई अदृश्य शोषणबाट जोगाउँछ। जोखिमपूर्ण बालश्रम वा ओसारपसारको शङ्का लागेमा स्थानीय बाल कल्याण अधिकारी, प्रहरी वा आधिकारिक श्रम कार्यालयमा तत्काल खबर गर्नुपर्दछ।',
        },
      ],
    },
  }),

  buildSampleArticle({
    id: 'preview-art-cr-5',
    slug: 'recognizing-and-preventing-school-bullying',
    categorySlug: 'child-rights',
    tagSlugs: ['safety', 'community'],
    authorName: 'Kopila Shrestha',
    coverImagePath: IMG_SCHOOL,
    coverImageAlt: ALT_SCHOOL,
    publishedAt: '2026-10-28T04:00:00Z',
    en: {
      title: 'Building Kindness and Clear Anti-Bullying Habits in Schools',
      summary:
        'Recognizing teasing, exclusion, and online mockery early so students, teachers, and parents maintain welcoming classrooms.',
      blocks: [
        {
          type: 'paragraph',
          text: 'A school cannot feel welcoming when a child dreads recess, hides torn notebooks, or makes excuses to stay home because classmates mock their accent, clothes, family background, or physical appearance. Bullying is not a harmless "rite of passage"; repeated humiliation, exclusion, physical pushing, or online ridicule quietly erodes confidence and classroom concentration. Preventing bullying works best when schools establish clear kindness norms early, supervise yards calmly, and teach bystanders how to stand alongside peers safely. Formal school disciplinary policies are set by individual school administrations and education guidelines.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Spotting quiet signs of bullying early',
        },
        {
          type: 'paragraph',
          text: 'Many children feel ashamed to report mocking directly, fearing peers will call them weak or retaliate afterward. Caregivers and teachers often notice indirect clues first: sudden reluctance to ride the school bus, unexplained headaches on school mornings, missing lunch money or stationery, torn bags, or withdrawal from friends. Asking gentle, specific questions—such as "Who did you sit with during lunch today?"—opens space for children to share safely without interrogation.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Practical ways schools and families reduce bullying',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'Establish plain classroom agreements banning name-calling, mocking dialects, spreading rumors, or excluding peers from play.',
            'Maintain visible adult presence around school gates, corridors, drinking-water taps, and playgrounds during breaks.',
            'Teach bystanders practical solidarity—inviting an isolated classmate to join a game or walking with them to tell a trusted teacher.',
            'Address bullying behavior privately and firmly, guiding the student who bullied to understand harm and repair trust rather than labeling them permanently.',
            'Monitor shared class messaging chats responsibly so hurtful stickers, edited memes, or group exclusion do not follow students home.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Partnering calmly between home and school',
        },
        {
          type: 'paragraph',
          text: 'When a parent reports bullying, teachers should listen seriously and check patterns calmly rather than dismissing complaints as "kids just playing." Mutual cooperation stops repeated patterns before serious emotional harm sets in.',
        },
        {
          type: 'quote',
          text: 'Kind classrooms grow when teasing is never laughed off and every student knows adults will protect fairness.',
          attribution: 'School Climate Practice Note',
        },
        {
          type: 'paragraph',
          text: 'Teaching empathy alongside academics turns schools into places where every young person belongs. For persistent school violence, physical threats, or serious cyberbullying, families should work formally with the school headteacher, management committee, and local child-protection channels.',
        },
      ],
    },
    ne: {
      title: 'विद्यालयमा दयालुता र हेपाइविरुद्ध स्पष्ट आचरणको विकास',
      summary:
        'जिस्क्याउने, एक्ल्याउने र अनलाइन खिसिट्युरी गर्ने व्यवहार समयमै चिनेर विद्यालयलाई सुरक्षित बनाउने व्यावहारिक उपाय।',
      blocks: [
        {
          type: 'paragraph',
          text: 'लवज, पोसाक, पारिवारिक पृष्ठभूमि वा शारीरिक बनावटलाई लिएर सहपाठीले गिज्याउने डर भएमा कुनै पनि विद्यार्थीका लागि विद्यालय रमाइलो लाग्दैन। बारम्बार होच्याउने, खेलबाट बहिष्कार गर्ने, धकेल्ने वा अनलाइनमा मजाक उडाउने व्यवहार सामान्य बाल्यकालीन रमाइलो होइन; यसले विद्यार्थीको आत्मविश्वास र पढाइमा गहिरो असर पार्छ। विद्यालयमा सुरुदेखि नै दयालु आचरणको नियम बसाल्ने, चौर र करिडोरमा निगरानी राख्ने र अन्य साथीलाई पीडितको पक्षमा उभिन सिकाउने अभ्यासले हेपाइ रोक्न मद्दत गर्छ। विद्यालयका औपचारिक अनुशासन नियम विद्यालय प्रशासन र शिक्षा मापदण्डअनुसार तय हुन्छन्।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'हेपाइका मौन संकेतहरू समयमै चिन्ने तरिका',
        },
        {
          type: 'paragraph',
          text: 'धेरैजसो बालबालिका अरूले कमजोर ठान्ने वा झन् सताउने डरले सिधै उजुरी गर्न हिचकिचाउँछन्। अभिभावक र शिक्षकले अप्रत्यक्ष संकेतबाट यो बुझ्न सक्छन्—अचानक विद्यालय जान नमान्नु, बिहान टाउको वा पेट दुखेको बहाना बनाउनु, खाजा वा कापी हराउनु, झोला च्यातिनु वा साथीबाट टाढिनु। केरकार नगरी "आज खाजा खाने बेला को–को सँगै बस्यौ?" जस्ता स्नेहपूर्ण प्रश्न सोध्दा बालबालिकाले मन खोल्न सक्छन्।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'विद्यालय र परिवारले हेपाइ घटाउन अपनाउने व्यावहारिक कदम',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'कक्षाकोठामै खराब उपनाम राख्ने, बोलीचालीको लवज गिज्याउने, हल्ला फैलाउने र खेलबाट एक्ल्याउने व्यवहार अस्वीकार्य हुने स्पष्ट नियम बनाउनुहोस्।',
            'बिदा र खाजाको समयमा विद्यालयको गेट, करिडोर, पानी खाने धारा र चौर वरिपरि शिक्षकको सहज उपस्थिति राख्नुहोस्।',
            'अन्य विद्यार्थीलाई एक्लिएको साथीलाई खेलमा सामेल गर्न वा सँगै गएर शिक्षकलाई खबर गर्न सिकाउनुहोस्।',
            'हेपाइ गर्ने विद्यार्थीलाई सधैँका लागि खराब घोषणा नगरी एकान्तमा स्पष्ट सम्झाउने र गल्ती सुधार्ने अवसर दिने अभ्यास गर्नुहोस्।',
            'कक्षाका अनलाइन च्याट समूहमा अपमानजनक स्टिकर, सम्पादित तस्बिर वा बहिष्कार नहोस् भनी अभिभावक र विद्यालय सजग रहनुहोस्।',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'घर र विद्यालयबीचको शान्त सहकार्य',
        },
        {
          type: 'paragraph',
          text: 'अभिभावकले हेपाइको गुनासो ल्याउँदा "केटाकेटीको खेल मात्र हो" भनी पन्छाउनुको साटो शिक्षकले गम्भीरतापूर्वक ध्यान दिनुपर्दछ। आपसी सहकार्यले समस्या ठूलो हुनुअघि नै समाधान गर्छ।',
        },
        {
          type: 'quote',
          text: 'जिस्क्याउने व्यवहारलाई कहिल्यै हाँसोमा नटारी निष्पक्षता जोगाउने वयस्कहरूको साथले नै दयालु विद्यालय बन्छ।',
          attribution: 'विद्यालय वातावरण अभ्यास नोट',
        },
        {
          type: 'paragraph',
          text: 'किताबी ज्ञानसँगै समानुभूति सिकाउँदा विद्यालय हरेक विद्यार्थीका लागि आत्मीय स्थल बन्छ। यदि निरन्तर शारीरिक धम्की वा गम्भीर साइबर हेपाइ भएमा प्रधानाध्यापक, विद्यालय व्यवस्थापन समिति र स्थानीय बाल संरक्षण निकायसँग औपचारिक रूपमा समन्वय गर्नुपर्दछ।',
        },
      ],
    },
  }),

  buildSampleArticle({
    id: 'preview-art-cr-6',
    slug: 'safe-play-nutrition-and-rest-for-growing-children',
    categorySlug: 'child-rights',
    tagSlugs: ['safety', 'community'],
    authorName: 'Anjana Poudel',
    coverImagePath: IMG_ROOF,
    coverImageAlt: ALT_ROOF,
    publishedAt: '2026-10-23T04:00:00Z',
    en: {
      title: 'Balancing Play, Nutrition, and Rest in Children’s Daily Routines',
      summary:
        'Why outdoor play, clean home-cooked meals, and unhurried sleep are essential pillars of healthy childhood development.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Healthy childhood growth depends on more than textbooks and tuition classes. Running outdoors with friends, eating varied local meals, and sleeping calmly through the night build strong bodies, curious minds, and resilient moods. In some urban and semi-urban neighborhoods across Nepal, packed homework schedules, shrinking open courtyards, and packaged snacks leave children tired yet undernourished. Meanwhile, in rural areas, heavy chores or seasonal illness can interrupt regular nutrition and sleep. These general wellbeing pointers encourage everyday balance and do not replace individualized dietary or pediatric advice from trained healthcare workers.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Why simple local foods and outdoor play matter',
        },
        {
          type: 'paragraph',
          text: 'Nutritious meals do not require expensive imported supplements. Traditional combinations available across Nepal—lentils, whole grains, seasonal green leafy vegetables, millet or buckwheat, dairy, eggs, and fresh local fruits—supply vital energy and micronutrients far more reliably than sugary packets or fried street snacks. Pairing wholesome meals with safe outdoor play after school lets children stretch muscles, practice teamwork, and settle naturally into deeper sleep at night.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Everyday habits supporting balanced growth',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Protect at least an hour of safe, screen-free outdoor play or movement each day alongside homework time.',
            'Pack simple, clean home-prepared tiffins—such as roasted corn, beaten rice, boiled eggs, or seasonal fruit—instead of packaged junk snacks.',
            'Keep safe drinking water and clean handwashing routines visible before meals and after playground games.',
            'Turn off bright phone and television screens well before bedtime so growing children get uninterrupted rest.',
            'Maintain neighborhood open yards and school playgrounds free of broken glass, open drains, and loose electrical wires.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Watching growth and energy calmly',
        },
        {
          type: 'paragraph',
          text: 'Persistent fatigue, pale skin, sudden weight loss, or repeated stomach upsets should prompt a timely checkup at the local health post rather than relying on trial-and-error home guesses.',
        },
        {
          type: 'quote',
          text: 'Play, nourishing food, and restful sleep are not luxuries after study; they are the fuel that makes learning possible.',
          attribution: 'Child Health Awareness Note',
        },
        {
          type: 'paragraph',
          text: 'Protecting unhurried time for children to play safely and eat together strengthens both physical health and family warmth. For child growth monitoring, immunization schedules, or nutritional guidance, always consult local health post staff or qualified pediatric professionals.',
        },
      ],
    },
    ne: {
      title: 'हुर्कँदै गरेका बालबालिकाको दैनिकीमा खेलकुद, पोषण र आरामको सन्तुलन',
      summary:
        'बाहिरी खेल, घरको ताजा खाना र पर्याप्त निद्राले बालबालिकाको शारीरिक तथा मानसिक विकासमा खेल्ने महत्त्वपूर्ण भूमिका।',
      blocks: [
        {
          type: 'paragraph',
          text: 'बालबालिकाको स्वस्थ विकास केवल किताब र ट्युसन कक्षामा मात्र निर्भर हुँदैन। साथीहरूसँग बाहिर खेल्नु, स्थानीय पोसिलो खाना खानु र राति शान्तसँग पर्याप्त सुत्नुले बलियो शरीर, जिज्ञासु मन र सन्तुलित स्वभाव निर्माण गर्छ। कतिपय सहरी क्षेत्रमा अत्यधिक गृहकार्य, खुला चौरको अभाव र प्याकेटका तयारी खाजाले बालबालिकामा थकान बढेको देखिन्छ भने ग्रामीण क्षेत्रमा कामको बोझ वा मौसमी बिरामीले नियमित पोषण र आराममा असर पार्न सक्छ। यी सामान्य कल्याणकारी सुझाव हुन् र स्वास्थ्यकर्मीको व्यक्तिगत सल्लाहको विकल्प होइनन्।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'स्थानीय खाना र बाहिरी खेलकुदको महत्त्व',
        },
        {
          type: 'paragraph',
          text: 'पोषणका लागि महँगो बजारिया बट्टाको खानेकुरा चाहिँदैन। नेपालमै सहजै पाइने दाल, भात, रोटी, कोदो–फापर, हरियो सागसब्जी, दूध–दही, अण्डा र मौसमी फलफूलले चिनी र नुन बढी भएका तयारी खाजाभन्दा कैयौँ गुणा राम्रो शक्ति र पोषण दिन्छन्। पौष्टिक खानासँगै विद्यालयपछि सुरक्षित खुला खेलकुद हुँदा बालबालिकाले सहकार्य सिक्छन् र राति गहिरो निद्रा लाग्छ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'सन्तुलित विकासका लागि दैनिक बानी',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'गृहकार्यसँगै दिनहुँ कम्तीमा एक घण्टा मोबाइल वा टिभीबिनाको सुरक्षित बाहिरी खेल र शारीरिक व्यायामको समय जोगाउनुहोस्।',
            'बजारको तयारी प्याकेट खाजाको सट्टा घरमै बनेको ताजा खाजा—जस्तै भुटेको मकै–भटमास, चिउरा, उसिनेको अण्डा वा मौसमी फलफूल—पठाउनुहोस्।',
            'खाना खानुअघि र खेलेर आएपछि साबुनपानीले हात धुने र सफा पानी पिउने बानी नियमित गराउनुहोस्।',
            'सुत्नुअघि समयमै टिभी र मोबाइल स्क्रिन बन्द गरी बालबालिकाको गहिरो र निर्बाध निद्रा सुनिश्चित गर्नुहोस्।',
            'टोलका खुला चौर र विद्यालयको खेलमैदानमा सिसा, खुला नाली वा लत्रिएका बिजुलीका तार नहोस् भनी नियमित सफाइ राख्नुहोस्।',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'थकान र स्वास्थ्य परिवर्तनप्रति सजगता',
        },
        {
          type: 'paragraph',
          text: 'यदि बालबालिका लगातार कमजोर देखिने, अनुहार पहेँलो हुने, तौल घट्ने वा पटकपटक पेट दुख्ने भएमा अनुमानका भरमा नबसी नजिकको स्वास्थ्य चौकीमा जाँच गराउनुपर्दछ।',
        },
        {
          type: 'quote',
          text: 'खेलकुद, पोसिलो खाना र पर्याप्त निद्रा पढाइपछिको अतिरिक्त कुरा होइनन्; यी त सिकाइ सम्भव बनाउने आधारभूत ऊर्जा हुन्।',
          attribution: 'बाल स्वास्थ्य सचेतना नोट',
        },
        {
          type: 'paragraph',
          text: 'बालबालिकालाई सुरक्षित खेल्ने समय र सँगै बसेर ताजा खाना खाने वातावरण दिँदा स्वास्थ्य र पारिवारिक आत्मीयता दुवै बढ्छ। बाल वृद्धि अनुगमन, खोप तालिका वा पोषण परामर्शका लागि सधैँ स्थानीय स्वास्थ्य चौकी वा दक्ष स्वास्थ्यकर्मीसँग सल्लाह लिनुपर्दछ।',
        },
      ],
    },
  }),

  buildSampleArticle({
    id: 'preview-art-cr-7',
    slug: 'protecting-adolescents-from-early-marriage-pressures',
    categorySlug: 'child-rights',
    tagSlugs: ['safety', 'rights'],
    authorName: 'Meena Rai',
    coverImagePath: IMG_ROOF,
    coverImageAlt: ALT_ROOF,
    publishedAt: '2026-10-18T04:00:00Z',
    en: {
      title: 'Encouraging Continued Education and Informed Family Conversations on Early Marriage',
      summary:
        'Why supporting adolescents to finish schooling and reach full adulthood protects health, livelihood readiness, and informed choice.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Adolescence is a vital bridge between childhood and confident adulthood—years meant for completing secondary education, learning life skills, and maturing emotionally and physically. Across parts of Nepal, social rumors, financial anxiety, or fear of community gossip occasionally pressure families into arranging marriages before young people reach full legal maturity and personal readiness. Helping communities talk openly about why waiting until adulthood benefits young women, young men, and future families helps protect adolescents constructively. Official statutory minimum marriage ages and legal enforcement procedures are strictly governed by Nepali law and local authorities.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Understanding the practical costs of rushing into marriage',
        },
        {
          type: 'paragraph',
          text: 'When teenagers marry while still in school, education and vocational plans almost always stop abruptly, narrowing future earning choices for the young couple. Early pregnancy also places serious physical strain on adolescent bodies that are still growing. Furthermore, teenagers forced into adult household responsibilities before they are emotionally ready often face steep stress and dependency. Giving young people time to mature, gain education or trade skills, and enter marriage freely as informed adults creates much steadier families.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Ways families and communities support healthy delays',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'Support adolescent girls and boys equally in completing secondary schooling and accessing post-school skill training.',
            'Engage respected elders, religious leaders, and mothers’ groups in calm dialogues emphasizing health and readiness.',
            'Provide youth clubs and safe sports or reading activities where teenagers build healthy friendships and self-confidence.',
            'Connect financially worried families with legitimate municipal educational support rather than treating early marriage as cost relief.',
            'Verify official legal marriage-age rules with local ward offices and seek help promptly if a minor faces coercion.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Listening to adolescents’ own hopes and worries',
        },
        {
          type: 'paragraph',
          text: 'Honest, respectful conversations with teenagers about friendship, boundaries, future goals, and emotional pressure prevent rushed decisions made out of secrecy or peer pressure as well.',
        },
        {
          type: 'quote',
          text: 'Giving adolescents the full years to learn and mature honors both their health and their future families.',
          attribution: 'Adolescent Wellbeing Guidance',
        },
        {
          type: 'paragraph',
          text: 'Communities protect adolescents best when schools remain welcoming, parents talk openly, and legal boundaries are respected consistently. Whenever a child or minor faces immediate pressure toward underage marriage, contact ward child-welfare focal persons, police help desks, or official child protection helplines promptly.',
        },
      ],
    },
    ne: {
      title: 'किशोरकिशोरीको शिक्षा निरन्तरता र उमेर नपुगी विवाह रोक्ने पारिवारिक संवाद',
      summary:
        'पूर्ण वयस्क उमेर र परिपक्वता नपुगुन्जेल अध्ययन र सीप विकासमा जोड दिँदा स्वास्थ्य तथा भविष्य कसरी सुरक्षित हुन्छ।',
      blocks: [
        {
          type: 'paragraph',
          text: 'किशोरावस्था बाल्यकालबाट आत्मनिर्भर वयस्क जीवनतर्फ प्रवेश गर्ने अत्यन्त महत्त्वपूर्ण समय हो—जुन माध्यमिक शिक्षा पूरा गर्ने, सीप सिक्ने र शारीरिक तथा मानसिक रूपमा परिपक्व बन्ने चरण हो। आर्थिक चिन्ता, सामाजिक दबाब वा गलत धारणाका कारण कहिलेकाहीँ परिवारमा किशोरकिशोरीको उमेर नपुग्दै विवाहको दबाब आउने गर्दछ। वयस्क उमेर र व्यक्तिगत तयारी पूरा नहुन्जेल पर्खिनुले युवायुवती र भावी परिवार दुवैलाई कसरी बलियो बनाउँछ भनी समुदायमा शान्त संवाद गर्नु उपयोगी हुन्छ। विवाहका लागि वैधानिक न्यूनतम उमेर र कानुनी प्रावधान नेपालको प्रचलित कानुन र स्थानीय निकायद्वारा कडाइका साथ लागू हुन्छन्।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'हतारको विवाहले निम्त्याउने व्यावहारिक कठिनाइ बुझ्ने',
        },
        {
          type: 'paragraph',
          text: 'विद्यालय पढ्दै गरेको उमेरमा विवाह हुँदा किशोरकिशोरीको पढाइ र सीप तालिम प्रायः बीचमै रोकिन्छ, जसले भविष्यको आयआर्जनको बाटो साँघुरो बनाउँछ। सानो उमेरमै गर्भधारण हुँदा विकसित हुँदै गरेको शारीरिक स्वास्थ्यमा गम्भीर जोखिम पर्न सक्छ। साथै भावनात्मक परिपक्वता नआउँदै घरपरिवारको ठूलो जिम्मेवारी वहन गर्नुपर्दा तनाव र परनिर्भरता बढ्छ। युवाहरूलाई पढाइ र सीप पूरा गरी सचेत वयस्कका रूपमा निर्णय लिन समय दिँदा अझ स्थिर परिवार निर्माण हुन्छ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'परिवार र समुदायले अपनाउन सक्ने सहयोगी उपाय',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'किशोर र किशोरी दुवैलाई माध्यमिक शिक्षा पूरा गर्न र विद्यालयपछिको सीप तालिममा सहभागी हुन समान सहयोग गर्नुहोस्।',
            'ज्येष्ठ नागरिक, सामाजिक अगुवा र आमा समूहलाई समेटेर स्वास्थ्य र परिपक्वताको महत्त्वबारे मर्यादित संवाद सञ्चालन गर्नुहोस्।',
            'युवा क्लब, खेलकुद र पठन कार्यक्रममार्फत किशोरकिशोरीमा आत्मविश्वास र स्वस्थ मित्रताको विकास गराउनुहोस्।',
            'आर्थिक कठिनाइमा रहेका परिवारलाई बालविवाहलाई उपाय नमानी वडाको शैक्षिक सहयोग वा सचेतना कार्यक्रमसँग जोड्नुहोस्।',
            'स्थानीय वडा कार्यालयबाट आधिकारिक विवाह उमेर नियमबारे स्पष्ट जानकारी लिनुहोस् र नाबालिगमाथि दबाब भएमा तुरुन्तै सहायता खोज्नुहोस्।',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'किशोरकिशोरीको आफ्नै चाहना र चिन्ता सुन्ने अभ्यास',
        },
        {
          type: 'paragraph',
          text: 'अभिभावकले साथीसङ्गत, भविष्यका लक्ष्य र भावनात्मक दबाबबारे किशोरकिशोरीसँग खुलस्त र सम्मानपूर्वक कुरा गर्दा हतार वा अलमलमा गरिने निर्णयहरू कम हुन्छन्।',
        },
        {
          type: 'quote',
          text: 'किशोरकिशोरीलाई सिक्न र परिपक्व बन्न पूरा समय दिनु नै उनीहरूको स्वास्थ्य र भावी परिवारप्रतिको सच्चा सम्मान हो।',
          attribution: 'किशोर कल्याण मार्गदर्शन',
        },
        {
          type: 'paragraph',
          text: 'विद्यालयको आत्मीय वातावरण, परिवारको खुला संवाद र कानुनी मापदण्डको पालनाले किशोरकिशोरीको भविष्य सुरक्षित गर्छ। यदि कुनै नाबालिगमाथि उमेर नपुगी विवाहको दबाब परेमा स्थानीय बाल कल्याण एकाइ, प्रहरी वा आधिकारिक बाल संरक्षण हेल्पलाइनमा तुरुन्त खबर गर्नुपर्दछ।',
        },
      ],
    },
  }),

  buildSampleArticle({
    id: 'preview-art-cr-8',
    slug: 'child-participation-and-listening-to-young-voices',
    categorySlug: 'child-rights',
    tagSlugs: ['rights', 'community'],
    authorName: 'Niraj Chaudhary',
    coverImagePath: IMG_SCHOOL,
    coverImageAlt: ALT_SCHOOL,
    publishedAt: '2026-10-13T04:00:00Z',
    en: {
      title: 'Listening Respectfully to Children’s Questions and Perspectives',
      summary:
        'Why letting children share ideas in school clubs, home routines, and local safety planning builds responsibility and confidence.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Children observe their schools, streets, and neighborhoods far more closely than adults often realize. They notice which footbridge shakes in wind, which classroom drinking tap leaks, where stray dogs gather near school gates, and which playground games leave younger pupils out. Treating children’s questions and observations seriously—appropriate to their age and maturity—does not mean handing over adult duties; rather, it teaches young people that thoughtful civic participation begins early. These guidelines encourage respectful listening inside homes, schools, and youth clubs.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Why children’s voices improve practical planning',
        },
        {
          type: 'paragraph',
          text: 'Adults designing school toilets, library shelves, or neighborhood crosswalks sometimes overlook small details obvious to a ten-year-old—such as high latches out of reach, dim stairwell corners, or steep steps. Inviting students to walk through school facilities calmly with teachers and mark practical safety suggestions often uncovers simple, affordable fixes. At home, letting children help choose weekend chores or meal menus within reasonable bounds teaches planning and cooperation far more effectively than issuing orders alone.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Meaningful ways to invite young voices',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Answer children’s honest "why" questions thoughtfully instead of brushing curiosity off as disrespect.',
            'Support student-led school eco-clubs, library committees, and safety suggestion boxes with calm teacher mentorship.',
            'Invite children’s input during ward planning consultations on parks, footbridges, and public library corners.',
            'Keep youth activities inclusive so shy children, girls, and students with disabilities all get turns to speak.',
            'Give real feedback afterward—explaining clearly which student ideas can happen right away and why others take longer.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Protecting participation from adult stage-managing',
        },
        {
          type: 'paragraph',
          text: 'Meaningful child participation means hearing children’s authentic thoughts in plain words rather than having students memorize adult-written speeches for ceremonies. Authentic dialogue builds genuine confidence and critical thinking.',
        },
        {
          type: 'quote',
          text: 'When adults listen seriously to a child’s question today, they nurture an engaged, thoughtful citizen tomorrow.',
          attribution: 'Youth Participation Practice Note',
        },
        {
          type: 'paragraph',
          text: 'Simple habits of respectful listening transform homes and classrooms into schools of fairness. Local schools and child clubs interested in structured student governance can consult municipal education guidelines and recognized child-club orientation materials.',
        },
      ],
    },
    ne: {
      title: 'बालबालिकाका प्रश्न र विचारलाई सम्मानपूर्वक सुन्ने अभ्यास',
      summary:
        'विद्यालय क्लब, घरायसी दिनचर्या र टोल सुरक्षा योजनामा बालबालिकाको विचार सुन्दा कसरी जिम्मेवारी र आत्मविश्वास बढ्छ।',
      blocks: [
        {
          type: 'paragraph',
          text: 'बालबालिकाले आफ्नो विद्यालय, बाटो र टोलको वातावरण वयस्कले सोचेभन्दा धेरै सूक्ष्म रूपमा नियालिरहेका हुन्छन्। कुन झोलुङ्गे पुल हल्लिन्छ, कुन कक्षाको खानेपानी धारा चुहिन्छ, विद्यालय गेटमा कहाँ जोखिम छ वा खेलमा साना साथी कसरी छुटिरहेका छन् भन्ने कुरा उनीहरूले तुरुन्तै देख्छन्। उमेरअनुसार बालबालिकाका प्रश्न र सुझावलाई गम्भीरतापूर्वक सुन्नुको अर्थ वयस्कको बोझ दिनु होइन, बरु सानैदेखि जिम्मेवार नागरिक सोच विकास गर्नु हो। यी सुझाव घर, विद्यालय र बाल क्लबमा सम्मानजनक संवादका लागि हुन्।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'बालबालिकाको दृष्टिकोणले व्यावहारिक योजना कसरी सुधार गर्छ',
        },
        {
          type: 'paragraph',
          text: 'शौचालयको चुकुल, पुस्तकालयको दराज वा बाटोको सिँढी बनाउँदा कहिलेकाहीँ वयस्कले दश वर्षका बालबालिकाको उचाइ वा सहजता बिर्सन सक्छन्। शिक्षकहरूसँग मिलेर विद्यार्थीलाई विद्यालय परिसर घुमाई साना असुविधा टिपोट गर्न लगाउँदा कम खर्चमै उपयोगी सुधार भेटिन्छन्। घरमा पनि साताको सरसफाइ वा खानेकुराको छनोटमा उचित सीमाभित्र रहेर बालबालिकाको राय लिँदा आज्ञा पालनसँगै सहकार्यको भावना विकसित हुन्छ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'बाल विचारलाई अर्थपूर्ण स्थान दिने तरिका',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'बालबालिकाले सोध्ने स्वाभाविक "किन?" प्रश्नलाई झर्को नमानी उमेरअनुसार सरल र इमानदार उत्तर दिनुहोस्।',
            'विद्यालयमा बाल क्लब, पुस्तकालय समिति र सुझाव पेटिका सञ्चालन गर्न शिक्षकको शान्त मार्गदर्शनसहित सहयोग गर्नुहोस्।',
            'उद्यान, पैदल बाटो र सामुदायिक पठन कुनाको योजना बनाउँदा वडा तहका परामर्शमा बालबालिकाको सुझाव पनि संकलन गर्नुहोस्।',
            'लजालु विद्यार्थी, छात्रा तथा अपाङ्गता भएका बालबालिका सबैले बोल्ने पालो पाउने समावेशी अवसर सुनिश्चित गर्नुहोस्।',
            'उनीहरूले दिएका सुझावमाथि कुन काम तुरुन्त हुन सक्छ र कुनमा समय लाग्छ भनी इमानदारीपूर्वक जानकारी दिनुहोस्।',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'रटाइएको भाषण होइन, वास्तविक विचारको कदर',
        },
        {
          type: 'paragraph',
          text: 'औपचारिक मञ्चमा वयस्कले लेखिदिएको भाषण घोकाउनुभन्दा बालबालिकालाई आफ्नै सरल शब्दमा अनुभव र प्रश्न राख्न दिनु नै साँचो बाल सहभागिता हो। यसले वास्तविक सोच्ने क्षमता र आत्मविश्वास जगाउँछ।',
        },
        {
          type: 'quote',
          text: 'आज बालबालिकाको सरल प्रश्नलाई गम्भीरतापूर्वक सुनिँदा भोलिको सचेत र जिम्मेवार नागरिक तयार हुन्छ।',
          attribution: 'बाल सहभागिता अभ्यास नोट',
        },
        {
          type: 'paragraph',
          text: 'सम्मानजनक सुन्ने बानीले घर र कक्षाकोठालाई न्यायपूर्ण अभ्यासको पाठशाला बनाउँछ। विद्यालय बाल क्लब संरचनासम्बन्धी औपचारिक मार्गदर्शनका लागि स्थानीय तहको शिक्षा शाखा र विद्यालय नियमावली हेर्न सकिन्छ।',
        },
      ],
    },
  }),

  buildSampleArticle({
    id: 'preview-art-cr-9',
    slug: 'supporting-children-during-family-or-seasonal-stress',
    categorySlug: 'child-rights',
    tagSlugs: ['safety', 'climate'],
    authorName: 'Prakash Bhandari',
    coverImagePath: IMG_ROOF,
    coverImageAlt: ALT_ROOF,
    publishedAt: '2026-10-08T04:00:00Z',
    en: {
      title: 'Emotional Reassurance for Children During Disruptions and Natural Hazards',
      summary:
        'Helping children stay calm, informed, and supported during heavy monsoon rains, landslides, earthquakes, or family transitions.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Monsoon floods, tremors, prolonged dry seasons, illness, or household moves can shake a child’s sense of predictability. Even when children appear quiet after a frightening night of heavy rain or an earthquake aftershock, they often absorb adults’ tension and worry silently about what happens next. Offering honest, calm reassurance appropriate to their age—alongside simple safety routines—helps young minds recover stability quickly. These tips share general emotional care guidance; official emergency evacuations and disaster instructions must always follow authorized local disaster authorities, and persistent trauma deserves care from trained health professionals.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Calm adult communication reduces hidden fear',
        },
        {
          type: 'paragraph',
          text: 'Shielding children from graphic rumor videos while explaining honestly what the family is doing to stay safe protects young nerves. Saying calmly "The ground shook, so we are stepping into the open yard together and checking on grandma" gives concrete reassurance without making false promises. Keeping small familiar comforts—a favorite storybook, warm drink, or regular bedtime check-in—restores a sense of safety remarkably fast after scary events.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Practical steps to reassure children during disruptions',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'Practice simple home and school safety drills calmly—such as drop-cover-hold steps or moving calmly to safe higher ground—before emergencies strike.',
            'Keep alarming disaster videos and unverified rumors away from young children’s screens during sensitive evenings.',
            'Reassure children clearly who will pick them up from school or stay beside them if daily routines change suddenly.',
            'Invite children to express feelings through drawing, quiet conversation, or play rather than forcing them to "be brave" and stay silent.',
            'Maintain gentle meal, hygiene, and study routines as quickly as safe conditions allow after seasonal disruptions.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Recognizing when extra professional care helps',
        },
        {
          type: 'paragraph',
          text: 'Frequent nightmares, clinging fearfully weeks later, or sudden speech withdrawal signals that a child may need extra support from a trusted pediatrician, school counselor, or community psychosocial worker.',
        },
        {
          type: 'quote',
          text: 'Children borrow steadiness from calm adults; clear truth spoken gently protects both safety and trust.',
          attribution: 'Child Emotional Care Note',
        },
        {
          type: 'paragraph',
          text: 'Prepared families and supportive schools help children weather seasonal disruptions without lasting fear. For official disaster alerts follow authorized meteorological and municipal channels, and consult qualified health clinics if distress persists.',
        },
      ],
    },
    ne: {
      title: 'प्राकृतिक विपद् र पारिवारिक तनावका बेला बालबालिकालाई भावनात्मक सहारा',
      summary:
        'भारी वर्षा, पहिरो, भूकम्प वा घरायसी फेरबदलको समयमा बालबालिकालाई शान्त, सुरक्षित र आश्वस्त राख्ने व्यावहारिक उपाय।',
      blocks: [
        {
          type: 'paragraph',
          text: 'मनसुनी बाढी, भूकम्पको धक्का, लामो खडेरी, परिवारमा बिरामी वा बसाइँसराइले बालबालिकाको नियमित संसार हल्लाइदिन सक्छ। डरलाग्दो रात वा विपद्पछि बालबालिका बाहिरबाट शान्त देखिए पनि भित्रभित्रै वयस्कहरूको तनाव बुझेर चिन्तित भइरहेका हुन्छन्। उमेरअनुसार सरल र साँचो आश्वासन दिनुका साथै पूर्वतयारी अभ्यास सिकाउँदा उनीहरू छिट्टै सामान्य अवस्थामा फर्कन्छन्। यी सामान्य भावनात्मक हेरचाहका उपाय हुन्; आधिकारिक उद्धार निर्देशन सधैँ स्थानीय विपद् निकायबाटै पालना गर्नुपर्छ र गहिरो त्रास कायमै रहेमा दक्ष स्वास्थ्यकर्मीको सहयोग लिनुपर्दछ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'वयस्कको शान्त संवादले अदृश्य डर कसरी कम गर्छ',
        },
        {
          type: 'paragraph',
          text: 'बालबालिकालाई भयानक हल्लाका भिडियोहरूबाट टाढा राख्दै परिवार सुरक्षित रहन के गर्दैछ भनी स्पष्ट बताउनु धेरै उपयोगी हुन्छ। "भूकम्पको धक्का आयो, अब हामी सबै शान्त भएर खुला चौरमा जाँदैछौँ" जस्तो स्पष्ट संवादले झुटा आश्वासन नदिईकनै भरोसा दिन्छ। मन पर्ने कथाको किताब, तातो पानी वा सुत्ने बेलाको स्नेहपूर्ण कुराकानीले डरलाग्दो घटनापछि छिट्टै सुरक्षा भाव फर्काउँछ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'कठिन समयमा बालबालिकालाई आश्वस्त पार्ने व्यावहारिक कदम',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'विपद् आउनुअघि नै घर र विद्यालयमा सुरक्षित आश्रय लिने वा उच्च सुरक्षित स्थानमा जाने सरल अभ्यास शान्तपूर्वक सिकाउनुहोस्।',
            'संवेदनशील समयमा त्रास फैलाउने विपद्का भिडियो र अपुष्ट हल्लाहरू बालबालिकाको मोबाइल वा टिभी स्क्रिनबाट टाढा राख्नुहोस्।',
            'दैनिकी बदलिँदा विद्यालयबाट कसले लिन आउँछ वा को साथमा रहन्छ भनी स्पष्ट बताइदिनुहोस् ताकि अन्योल नहोस्।',
            'रोकिएर चुप लाग्न दबाब दिनुको सट्टा चित्र कोर्न, खेल्न वा कुराकानीमार्फत भावना व्यक्त गर्न दिनुहोस्।',
            'परिस्थिति सुरक्षित हुनासाथ भोजन, सरसफाइ र अध्ययनको सामान्य दैनिकी बिस्तारै पुनः सुरु गर्नुहोस्।',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'थप व्यावसायिक सहयोग चाहिने अवस्था चिन्ने',
        },
        {
          type: 'paragraph',
          text: 'हप्तौँसम्म लगातार डरलाग्दो सपना देखिरहने, एकछिन पनि छोड्न नमान्ने वा बोल्न छोड्ने लक्षण देखिएमा बालरोग विशेषज्ञ, विद्यालय परामर्शदाता वा मनोसामाजिक कार्यकर्ताको सहयोग लिनु उचित हुन्छ।',
        },
        {
          type: 'quote',
          text: 'बालबालिकाले शान्त वयस्कहरूबाट नै धैर्य सापटी लिन्छन्; स्नेहपूर्वक बोलिएको स्पष्ट सत्यले सुरक्षा र विश्वास दुवै जोगाउँछ।',
          attribution: 'बाल भावनात्मक हेरचाह नोट',
        },
        {
          type: 'paragraph',
          text: 'पूर्वतयारीसहितको परिवार र सहयोगी विद्यालयले बालबालिकालाई मौसमी विपद्सँग नआत्तिई जुध्न सघाउँछ। आधिकारिक मौसम तथा विपद् सूचनाका लागि स्थानीय निकायमा भर पर्नुपर्दछ र लामो समय त्रास रहेमा स्वास्थ्य संस्थाको परामर्श लिनुपर्दछ।',
        },
      ],
    },
  }),

  buildSampleArticle({
    id: 'preview-art-cr-10',
    slug: 'child-safe-community-programs-and-volunteering',
    categorySlug: 'child-rights',
    tagSlugs: ['safety', 'community'],
    authorName: 'Dipendra Tamang',
    coverImagePath: IMG_SCHOOL,
    coverImageAlt: ALT_SCHOOL,
    publishedAt: '2026-10-03T04:00:00Z',
    en: {
      title: 'Simple Safeguarding Standards for Youth Clubs and Community Events',
      summary:
        'Practical safety checklists for neighborhood sports tournaments, reading camps, tuition centers, and volunteer youth programs.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Neighborhood reading camps, weekend football leagues, cultural festivals, and volunteer tutoring give children vibrant friendships and confidence across Nepal. Yet well-meaning local organizers sometimes overlook basic safety safeguards—such as knowing who is supervising young participants, obtaining parental consent before photographs are posted online, or preparing first-aid kits at crowded fields. Clear, simple safeguarding habits protect children while keeping community organizers accountable and trusted. Formal legal child-protection frameworks are overseen by municipal child welfare committees and statutory authorities.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Why good intentions still need clear safety habits',
        },
        {
          type: 'paragraph',
          text: 'Most community programs run smoothly thanks to caring volunteers, yet informal trust alone is never a complete safety plan. When events clearly assign responsible adult supervisors, keep activity spaces visible rather than isolated, and communicate pickup times accurately with parents, everyone relaxes and enjoys the program. Equally important is respecting children’s privacy in the smartphone era: posting candid close-up photos of minors online with full names or home neighborhoods without guardian permission puts young participants at avoidable risk.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Essential safeguarding checklist for community organizers',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Keep clear attendance lists with verified parent or guardian phone numbers for every child attending camps or matches.',
            'Follow a simple two-adult visibility rule so volunteers never take a child into isolated closed rooms alone.',
            'Ask explicit parent or guardian permission before taking or sharing children’s identifiable photographs on websites or social media.',
            'Keep clean drinking water, shaded rest areas, and an accessible basic first-aid kit at sports and outdoor learning venues.',
            'Brief volunteers clearly on respectful language, zero physical punishment, and who to notify immediately if a child feels unsafe.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Handling disclosures calmly if concern arises',
        },
        {
          type: 'paragraph',
          text: 'If a young participant ever reports uncomfortable behavior by an adult or peer during an event, club coordinators should ensure immediate safety, listen calmly without promising impossible secrecy, and contact guardians and local child protection officers promptly.',
        },
        {
          type: 'quote',
          text: 'Well-organized community events pair enthusiasm with simple safeguards that protect every young participant’s dignity.',
          attribution: 'Community Safeguarding Note',
        },
        {
          type: 'paragraph',
          text: 'Clear expectations make volunteer programs safer for children and clearer for well-meaning organizers alike. Community groups seeking official child-safeguarding orientations or local compliance standards should consult their ward child-welfare focal desk.',
        },
      ],
    },
    ne: {
      title: 'युवा क्लब र सामुदायिक कार्यक्रमका लागि सरल बाल सुरक्षा मापदण्ड',
      summary:
        'टोलका खेलकुद, पठन शिविर र स्वयंसेवी बाल कार्यक्रममा सुपरिवेक्षण, अभिभावक अनुमति र तस्बिर गोपनीयता अपनाउने व्यावहारिक उपाय।',
      blocks: [
        {
          type: 'paragraph',
          text: 'टोलका पठन शिविर, फुटबल प्रतियोगिता, सांस्कृतिक कार्यक्रम र स्वयंसेवी शिक्षणले बालबालिकालाई उत्साह, मित्रता र आत्मविश्वास दिन्छन्। तर असल नियतले कार्यक्रम चलाउने आयोजकहरूले पनि कहिलेकाहीँ आधारभूत सुरक्षा व्यवस्था—जस्तै जिम्मेवार वयस्क निगरानी, अनलाइन तस्बिर राख्नुअघि अभिभावकको अनुमति वा चौरमा प्राथमिक उपचार सामग्री—छुटाउने गर्छन्। सरल बाल सुरक्षा मापदण्डले बालबालिकालाई सुरक्षित राख्नुका साथै आयोजकप्रतिको विश्वास बढाउँछ। औपचारिक बाल संरक्षण व्यवस्था स्थानीय तहको बाल कल्याण समिति र कानुनी निकायअनुसार सञ्चालित हुन्छन्।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'असल नियतसँगै स्पष्ट सुरक्षा अभ्यास किन आवश्यक छ',
        },
        {
          type: 'paragraph',
          text: 'धेरैजसो सामुदायिक कार्यक्रमहरू मिलनसार स्वयंसेवकहरूको मेहनतले चल्छन्, तर केवल अनौपचारिक विश्वास मात्र पूर्ण सुरक्षा योजना होइन। कार्यक्रममा जिम्मेवार वयस्क तोकिँदा, गतिविधि खुलस्त स्थानमा राखिँदा र अभिभावकलाई सुरु–समाप्ति समय स्पष्ट गरिँदा सबै ढुक्क हुन्छन्। स्मार्टफोनको युगमा बालबालिकाको गोपनीयता जोगाउनु पनि उत्तिकै जरूरी छ: अभिभावकको स्वीकृतिबिना बालबालिकाको पूरा नाम र ठेगानासहितको तस्बिर अनलाइनमा राख्दा अनावश्यक जोखिम बढ्न सक्छ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'सामुदायिक आयोजकहरूका लागि आवश्यक बाल सुरक्षा जाँचसूची',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'शिविर वा खेलकुदमा सहभागी प्रत्येक बालबालिकाको हाजिरी सूची र अभिभावकको प्रमाणित फोन नम्बर स्पष्ट राख्नुहोस्।',
            'बालबालिकासँगको गतिविधि सधैँ देखिने खुला स्थानमा वा कम्तीमा दुई वयस्कको उपस्थितिमा सञ्चालन गर्ने नियम अपनाउनुहोस्।',
            'बालबालिका चिनिने तस्बिर वा भिडियो वेबसाइट वा सामाजिक सञ्जालमा राख्नुअघि अभिभावकको स्पष्ट स्वीकृति लिनुहोस्।',
            'खेलमैदान र बाहिरी सिकाइ स्थलमा सफा पिउने पानी, छहारीमा आराम गर्ने ठाउँ र प्राथमिक उपचार बाकस अनिवार्य राख्नुहोस्।',
            'सबै स्वयंसेवकलाई सम्मानजनक बोलीचाली, शारीरिक दण्ड निषेध र कुनै बालबालिकाले असुरक्षित महसुस गरेमा खबर गर्ने प्रक्रिया सिकाउनुहोस्।',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'कुनै गुनासो आएमा शान्त र जिम्मेवार कदम',
        },
        {
          type: 'paragraph',
          text: 'कार्यक्रमका क्रममा कुनै बालबालिकाले वयस्क वा साथीको असहज व्यवहारबारे बताएमा संयोजकले तुरुन्त सुरक्षित दूरी मिलाई शान्तसँग सुनेर अभिभावक र स्थानीय बाल संरक्षण अधिकारीलाई खबर गर्नुपर्दछ।',
        },
        {
          type: 'quote',
          text: 'सुव्यवस्थित सामुदायिक कार्यक्रमले उत्साहसँगै हरेक बालबालिकाको मर्यादा जोगाउने स्पष्ट सुरक्षा नियम पालना गर्दछ।',
          attribution: 'सामुदायिक बाल सुरक्षा नोट',
        },
        {
          type: 'paragraph',
          text: 'स्पष्ट सुरक्षा मापदण्डले बालबालिकालाई सुरक्षित र स्वयंसेवकलाई जिम्मेवार बनाउँछ। स्थानीय बाल सुरक्षा अभिमुखीकरण वा मापदण्डका लागि वडाको बाल कल्याण सम्पर्क कक्षसँग समन्वय गर्न सकिन्छ।',
        },
      ],
    },
  }),
];
