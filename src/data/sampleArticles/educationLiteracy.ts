import { buildSampleArticle } from './articleBuilder';

const IMG_BOOK = '/src/assets/images/cat_education_literacy_1798090214009.jpg';
const IMG_ROOM = '/src/assets/images/art_literacy_community_room_1798108475614.jpg';

const ALT_BOOK = {
  en: 'Flat woodblock illustration of an open book, brass inkwell, and mountain foothills representing education and literacy.',
  ne: 'शिक्षा र साक्षरताको प्रतीक खुला किताब, मसीदानी र पहाडी फेदीको समतल चित्रण।',
};

const ALT_ROOM = {
  en: 'Flat woodblock illustration of a quiet Nepali community reading room overlooking terraced hills.',
  ne: 'पहाडी कान्ला देखिने नेपाली सामुदायिक पठन कक्षको समतल चित्रण।',
};

/** 10 bilingual sample articles for Education and Literacy. */
export const EDUCATION_LITERACY_ARTICLES = [
  buildSampleArticle({
    id: 'preview-art-ed-1',
    slug: 'building-everyday-literacy-at-home',
    categorySlug: 'education-literacy',
    tagSlugs: ['literacy', 'digital-safety'],
    authorName: 'Suman Adhikari',
    isFeatured: true,
    coverImagePath: IMG_BOOK,
    coverImageAlt: ALT_BOOK,
    publishedAt: '2026-11-20T04:00:00Z',
    en: {
      title: 'Building Everyday Reading and Digital Literacy at Home',
      summary:
        'Simple evening routines helping families read public notices clearly and verify online messages safely without relying on unverified links.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Foundational reading and digital literacy give families across Nepal practical confidence when reading school notices, health advisories, utility bills, cooperative passbooks, and messages shared on mobile phones. Even in households where parents did not complete formal schooling, setting aside calm moments to read together turns printed words and mobile screens from sources of hesitation into everyday tools for informed family decisions. These notes offer general educational habits and do not replace formal circulars published by local schools or municipal education offices.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Why everyday reading matters beyond textbooks',
        },
        {
          type: 'paragraph',
          text: 'Many people think of reading strictly as exam preparation, yet most practical literacy happens at the kitchen table or courtyard. Reading medicine dosage labels carefully, checking bus fare charts, comparing fertilizer instructions, and understanding ward notice boards all depend on steady reading comprehension. When adults and children look at real household documents together, younger learners see why clear reading and careful questioning matter outside classroom walls. Children also gain confidence when they help elders decode unfamiliar digital menus while elders share real-world judgment about whether a claim sounds reasonable.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Practical evening habits for families',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Set aside fifteen quiet minutes after the evening meal to read aloud together in Nepali, English, or your family’s mother tongue, keeping phones on silent during that short window.',
            'Keep a small household folder or notebook for school calendars, parent meeting dates, vaccination reminders, and official ward announcements so important dates are never lost.',
            'Practice checking the sender name, official logo, and publication date on forwarded messages before believing scholarship offers, prize announcements, or urgent account warnings.',
            'Ask children to explain what they read in their own words rather than memorizing lines verbatim, encouraging curiosity about unfamiliar terms.',
            'Verify any claimed fee waiver, grant, or administrative deadline directly with a school headteacher or ward office notice board before taking action.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Slowing down around unfamiliar digital links',
        },
        {
          type: 'paragraph',
          text: 'Smartphones have brought news, learning videos, and local updates into mountain villages and urban neighborhoods alike, yet hurried forwarding often spreads confusion. A useful family rule is to pause whenever a post promises effortless cash awards or demands urgent personal identity numbers. Looking up the primary organization directly or asking a teacher during school hours protects family savings and teaches young readers healthy skepticism.',
        },
        {
          type: 'quote',
          text: 'Everyday reading is not only a classroom exercise; it is how families navigate public notices safely and stay engaged in learning across generations.',
          attribution: 'General Educational Guidance',
        },
        {
          type: 'paragraph',
          text: 'Over months of gentle practice, shared reading strengthens trust between generations and supports steady classroom progress. Whenever questions involve official curriculum requirements, scholarship eligibility, or examination registration rules, always consult printed notices from your child’s school or the relevant local education unit rather than relying on informal social media posts.',
        },
      ],
    },
    ne: {
      title: 'घरमै दैनिक पठन र डिजिटल साक्षरताको विकास',
      summary:
        'परिवारलाई सार्वजनिक सूचना सहजै बुझ्न र अपरिचित अनलाइन सन्देश सुरक्षित रूपमा जाँच्न सहयोग गर्ने सरल सिकाइ अभ्यासहरू।',
      blocks: [
        {
          type: 'paragraph',
          text: 'आधारभूत पठन र डिजिटल साक्षरताले नेपालका परिवारहरूलाई विद्यालयको सूचना, स्वास्थ्य सन्देश, बिजुली वा खानेपानीको बिल, सहकारी पासबुक र मोबाइलमा आउने जानकारी स्पष्ट बुझ्न व्यावहारिक आत्मविश्वास दिन्छ। आमाबुबाले औपचारिक अध्ययन पूरा नगरेको घरमा पनि साँझको शान्त समयमा सँगै पढ्ने बानी बसाल्दा अक्षर र मोबाइल स्क्रिनप्रतिको हिचकिचाहट हट्दै जान्छ। यहाँ प्रस्तुत अभ्यासहरू सामान्य शैक्षिक मार्गदर्शन मात्र हुन् र सम्बन्धित विद्यालय वा स्थानीय शिक्षा शाखाका आधिकारिक सूचनाको विकल्प होइनन्।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'पाठ्यपुस्तकभन्दा बाहिर दैनिक पठनको महत्त्व',
        },
        {
          type: 'paragraph',
          text: 'धेरैजसो मानिसले पढाइलाई केवल परीक्षा पास गर्ने माध्यम ठान्छन्, तर जीवनोपयोगी साक्षरताको प्रयोग भान्सा, आँगन र बजारमै बढी हुन्छ। औषधिको मात्रा पढ्नु, यातायात भाडादर बुझ्नु, बीउ वा मल प्रयोग गर्ने निर्देशिका हेर्नु र वडा कार्यालयको सूचनापाटी बुझ्नु सबैमा ध्यानपूर्वक पढ्ने सीप चाहिन्छ। घरका वयस्क र बालबालिकाले यस्ता व्यावहारिक कागजात सँगै हेर्दा साना विद्यार्थीले पढाइको वास्तविक उपयोग देख्छन्। बालबालिकाले मोबाइलका सेटिङ वा फारम बुझ्न सघाउँदा वयस्कहरूले चाहिँ जीवनको अनुभवबाट कुन जानकारी भरपर्दो छ भनी सिकाउन सक्छन्।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'परिवारका लागि साँझको व्यावहारिक अभ्यास',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'साँझको खानापछि कम्तीमा पन्ध्र मिनेट नेपाली, अंग्रेजी वा परिवारको मातृभाषामा सँगै किताब वा कथा पढ्ने शान्त समय छुट्याउनुहोस्।',
            'विद्यालयको पात्रो, अभिभावक बैठक मिति, खोप सूचना र वडा कार्यालयका आधिकारिक जानकारी टिपोट गर्न घरमा एउटा छुट्टै कापी वा फाइल राख्नुहोस्।',
            'मोबाइलमा आउने छात्रवृत्ति, पुरस्कार वा तत्काल खाता अद्यावधिक गर्नुपर्ने सन्देशमा पठाउनेको नाम, मिति र आधिकारिक स्रोत जाँच्ने बानी बसाल्नुहोस्।',
            'बालबालिकालाई पढेको कुरा हुबहु घोक्न लगाउनुको सट्टा आफ्नै शब्दमा सारांश सुनाउन प्रोत्साहित गर्नुहोस्, जसले बुझाइ गहिरो बनाउँछ।',
            'कुनै पनि शुल्क छुट, अनुदान वा प्रशासनिक म्यादसम्बन्धी दाबी विश्वास गर्नुअघि विद्यालयका प्रधानाध्यापक वा वडा कार्यालयसँग प्रत्यक्ष यकिन गर्नुहोस्।',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'अपरिचित डिजिटल लिंकप्रति सजग दृष्टिकोण',
        },
        {
          type: 'paragraph',
          text: 'स्मार्टफोनले हिमाली गाउँदेखि सहरका टोलसम्म समाचार र सिकाइ सामग्री सहज बनाएको छ, तर नजाँची सन्देश फरवार्ड गर्दा भ्रम चाँडै फैलिन्छ। सजिलै नगद पुरस्कार पाइने वा तुरुन्तै व्यक्तिगत परिचय नम्बर पठाउनुपर्ने सन्देश आउँदा एकछिन रोकिनु नै सुरक्षित उपाय हो। परिवारका सबै सदस्यले शङ्कास्पद लिंक नखोल्ने र आधिकारिक संस्थाको सूचनापाटी वा शिक्षकसँग सोधपुछ गर्ने नियम बनाउँदा आर्थिक क्षति र अनावश्यक तनाव दुवै टर्छ।',
        },
        {
          type: 'quote',
          text: 'दैनिक पठन कक्षाकोठाको अभ्यास मात्र होइन; यो सार्वजनिक सूचना सुरक्षित रूपमा बुझ्ने र पुस्तान्तरणमा सिकाइ जोडिराख्ने भरपर्दो आधार हो।',
          attribution: 'सामान्य शैक्षिक मार्गदर्शन',
        },
        {
          type: 'paragraph',
          text: 'नियमित साझेदारी र धैर्यपूर्ण अभ्यासले घरभित्रको संवाद मधुर बनाउँछ र विद्यालयको सिकाइमा निरन्तर मद्दत पुर्‍याउँछ। पाठ्यक्रम, परीक्षा फारम वा छात्रवृत्ति मापदण्डजस्ता औपचारिक विषयमा भने सधैँ सम्बन्धित विद्यालयको सूचनापाटी र स्थानीय तहको शिक्षा शाखाबाट जारी आधिकारिक जानकारीलाई नै आधार मान्नुपर्दछ।',
        },
      ],
    },
  }),

  buildSampleArticle({
    id: 'preview-art-ed-2',
    slug: 'community-libraries-and-school-attendance',
    categorySlug: 'education-literacy',
    tagSlugs: ['literacy', 'community'],
    authorName: 'Kopila Shrestha',
    coverImagePath: IMG_ROOM,
    coverImageAlt: ALT_ROOM,
    publishedAt: '2026-11-15T04:00:00Z',
    en: {
      title: 'Strengthening Local Reading Rooms and Consistent School Attendance',
      summary:
        'Practical ways households and neighborhood library spaces encourage steady student participation across the school calendar.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Community reading rooms, local ward libraries, and regular parent-teacher conversations help students stay curious and steady throughout the academic year. In many settlements across Nepal, children lose momentum not from lack of interest, but because long walks, monsoon weather, household chores, or the absence of age-appropriate storybooks interrupt their rhythm. While formal enrollment rules, scholarship allowances, and attendance policies must always be confirmed with school administrations or local education offices, families and neighbors can strengthen daily participation in practical ways.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'How neighborhood reading spaces build joyful habits',
        },
        {
          type: 'paragraph',
          text: 'A welcoming reading room does not need expensive furniture or thousands of volumes. Even one well-lit room at a ward building, youth club, or school veranda with mats, wooden shelves, and well-cared-for picture books invites students to linger after class. When younger children see older youths and parents reading quietly alongside them, reading becomes a shared community norm rather than an isolated chore. Rotating small book bundles between neighboring wards also keeps selections fresh without heavy costs.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Everyday actions to support regular school attendance',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'Ask children open-ended questions about what they enjoyed reading, built, or found puzzling during the school week rather than focusing solely on test marks.',
            'Coordinate safe walking groups among neighboring households during heavy monsoon rains, swollen stream crossings, or shorter winter daylight hours.',
            'Plan family chores and agricultural harvest tasks carefully so school hours remain protected for both sons and daughters equally.',
            'Donate gently used storybooks, dictionaries, or drawing supplies to a neighborhood reading corner and help keep a simple lending notebook.',
            'Attend scheduled school parent interactions so small barriers—such as eyesight strain, hearing difficulty, or missing notebooks—are noticed early.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Separating local hearsay from official school notices',
        },
        {
          type: 'paragraph',
          text: 'Rumors about sudden school closures, exam date changes, or transfer certificate rules often cause unnecessary absences. Keeping direct contact numbers for class teachers and checking signed notices posted on the school gate prevents missed weeks and protects continuity for learners relocating between districts.',
        },
        {
          type: 'quote',
          text: 'Consistent schooling grows from small, dependable routines shared by families, neighbors, and patient teachers.',
          attribution: 'Community Education Note',
        },
        {
          type: 'paragraph',
          text: 'When a community protects quiet space for reading and treats every school day as valuable, students feel supported during both smooth months and busy agricultural seasons. For official guidance on admission calendars, fee exemptions, or public support programs, families should always inquire directly at the local school desk or ward office.',
        },
      ],
    },
    ne: {
      title: 'सामुदायिक पठन कक्ष र नियमित विद्यालय उपस्थितिको सुदृढीकरण',
      summary:
        'परिवार र स्थानीय पुस्तकालयको सहकार्यबाट विद्यार्थीहरूको नियमित विद्यालय सिकाइमा टेवा पुर्‍याउने व्यावहारिक उपायहरू।',
      blocks: [
        {
          type: 'paragraph',
          text: 'सामुदायिक पठन कक्ष, स्थानीय पुस्तकालय र अभिभावक–शिक्षकबीचको नियमित संवादले विद्यार्थीलाई शैक्षिक सत्रभरि उत्साहित र नियमित राख्न महत्त्वपूर्ण भूमिका खेल्छ। नेपालका धेरै बस्तीमा बालबालिका रुचिको कमीले होइन, तर लामो पैदल बाटो, मनसुनी वर्षा, घरायसी कामको चाप वा उमेरसुहाउँदो बालपुस्तकको अभावले पढाइबाट टाढिने गर्छन्। विद्यालय भर्ना, छात्रवृत्ति वा हाजिरीसम्बन्धी आधिकारिक नियम सधैँ विद्यालय प्रशासन र स्थानीय शिक्षा शाखाबाटै बुझ्नुपर्छ, तर परिवार र छिमेकीले दैनिक निरन्तरतामा सरल र अर्थपूर्ण सहयोग गर्न सक्छन्।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'टोलस्तरीय पठन कक्षले सिकाइमा ल्याउने उत्साह',
        },
        {
          type: 'paragraph',
          text: 'उपयोगी सामुदायिक पठन कक्षका लागि महँगो फर्निचर वा हजारौँ किताब नै चाहिन्छ भन्ने छैन। वडा भवन, युवा क्लब वा विद्यालयकै एक उज्यालो कोठामा सुकुल, सामान्य काठको र्‍याक र सफा बालकथाका पुस्तक राख्दा नै विद्यार्थीहरू विद्यालयपछि रमाएर पढ्न थाल्छन्। साना नानीहरूले दाजुदिदी र अभिभावकहरू पनि शान्त भएर पढेको देख्दा पठन बानी समुदायको साझा संस्कृति बन्छ। नजिकका टोल वा विद्यालयबीच पुस्तकका पोका आलोपालो साटासाट गर्दा थोरै खर्चमै विविध विषयका किताब उपलब्ध गराउन सकिन्छ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'नियमित विद्यालय उपस्थितिका लागि समुदाय र परिवारको भूमिका',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'परीक्षाको अङ्क मात्र सोध्नुको सट्टा बालबालिकासँग हप्ताभरि विद्यालयमा के पढ्न रमाइलो लाग्यो वा कहाँ अलमल भयो भनी स्नेहपूर्वक संवाद गर्नुहोस्।',
            'वर्षायाम, खोला–खोल्सी बढ्ने समय वा हिउँदका छोटा दिनमा छिमेकी परिवार मिलेर बालबालिका सँगै विद्यालय आउने–जाने सुरक्षित समूह बनाउनुहोस्।',
            'खेतीपाती वा घरायसी कामको समयतालिका यसरी मिलाउनुहोस् कि छोरा र छोरी दुवैको विद्यालय समयमा नियमित बाधा नपुगोस्।',
            'राम्रो अवस्थामा रहेका बालकथा, शब्दकोश वा चित्रकला सामग्री स्थानीय पठन कुनामा उपलब्ध गराई सरल अभिलेखसहित सापटी प्रणाली चलाउनुहोस्।',
            'अभिभावक भेटघाटमा सहभागी भएर आँखा कमजोर हुनु, कापीकलम नपुग्नु वा कक्षामा सहज नलाग्नुजस्ता साना समस्या बेलैमा पहिचान गर्नुहोस्।',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'अफवाहभन्दा आधिकारिक विद्यालय सूचनामा भर पर्ने बानी',
        },
        {
          type: 'paragraph',
          text: 'विद्यालय बन्द हुने, परीक्षा सर्ने वा स्थानान्तरण प्रमाणपत्रबारे चल्ने अपुष्ट हल्लाले कहिलेकाहीँ विद्यार्थीको धेरै दिनको पढाइ छुट्छ। कक्षा शिक्षकको सम्पर्क नम्बर राख्ने र विद्यालयको सूचनापाटीमा टाँसिएको आधिकारिक सूचना मात्र पत्याउने बानीले परिवारलाई सही समयमा तयारी गर्न मद्दत गर्छ।',
        },
        {
          type: 'quote',
          text: 'नियमित विद्यालय उपस्थिति परिवार, छिमेक र धैर्यशील शिक्षकहरूको निरन्तर साना प्रयासबाटै बलियो बन्छ।',
          attribution: 'सामुदायिक शिक्षा नोट',
        },
        {
          type: 'paragraph',
          text: 'जब समुदायले पढ्ने शान्त ठाउँ जोगाउँछ र हरेक विद्यालय दिनलाई महत्त्व दिन्छ, तब व्यस्त खेतीको याममा पनि बालबालिकाले आफूलाई सुरक्षित र समर्थित महसुस गर्छन्। भर्ना मिति, शुल्क छुट वा अन्य सार्वजनिक सुविधासम्बन्धी औपचारिक विवरणका लागि सधैँ स्थानीय विद्यालय र वडा कार्यालयसँग प्रत्यक्ष जानकारी लिनु उचित हुन्छ।',
        },
      ],
    },
  }),

  buildSampleArticle({
    id: 'preview-art-ed-3',
    slug: 'inclusive-classrooms-and-mother-tongue-learning',
    categorySlug: 'education-literacy',
    tagSlugs: ['literacy', 'community'],
    authorName: 'Dipendra Tamang',
    coverImagePath: IMG_BOOK,
    coverImageAlt: ALT_BOOK,
    publishedAt: '2026-11-10T04:00:00Z',
    en: {
      title: 'Supporting Inclusive Classrooms and Mother-Tongue Confidence',
      summary:
        'How valuing children’s home languages alongside Nepali and English helps young learners speak up and understand lessons deeply.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Nepal’s classrooms bring together children who grow up speaking dozens of vibrant home languages across mountain, hill, and Tarai communities. When a six-year-old enters school for the first time, hearing familiar words or seeing their family’s stories respected helps bridge the gap between home life and formal textbooks. Encouraging early comprehension in a child’s familiar tongue while steadily building Nepali and English skills makes learning welcoming rather than intimidating. Official language-of-instruction frameworks are determined by municipal authorities and national curriculum bodies, yet everyday classroom and household encouragement plays a vital complementary role.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Why linguistic respect unlocks classroom participation',
        },
        {
          type: 'paragraph',
          text: 'Children learn new concepts—such as counting, seasons, hygiene, and fairness—fastest when they can connect ideas to words they already know well. If a student feels embarrassed about an accent or home vocabulary, they may sit silently even when they understand the lesson. Conversely, when teachers allow pairs of students to clarify meanings in a shared local language before writing answers in Nepali or English, participation rises naturally across the room. Parents also feel less distant from school when notices and meetings use plain, accessible phrasing.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Practical ways families and schools foster language confidence',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Tell traditional folktales, riddles, and songs in the family’s mother tongue at home so children develop rich oral vocabulary and listening memory.',
            'Pair new school vocabulary words with everyday objects around the house—kitchen tools, crops, weather terms—in both home language and school languages.',
            'Avoid teasing children for regional accents or pronunciation slips while they practice speaking Nepali or English aloud.',
            'Create bilingual word corners or picture cards in community reading spaces with help from local elders and youth volunteers.',
            'Invite parents who prefer spoken updates to attend brief oral briefings alongside printed school circulars.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Keeping expectations realistic and encouraging',
        },
        {
          type: 'paragraph',
          text: 'Learning multiple languages takes patience over several school grades. Comparing siblings harshly or rushing children into rote memorization often masks gaps in actual understanding. Gentle conversation about meaning builds lasting fluency far more reliably than fear of mistakes.',
        },
        {
          type: 'quote',
          text: 'When a child’s home language is treated with dignity, learning new national and global languages feels like adding bridges rather than erasing roots.',
          attribution: 'Multilingual Learning Note',
        },
        {
          type: 'paragraph',
          text: 'Respectful bilingual and multilingual environments benefit every learner in a diverse neighborhood. Families seeking details about specific mother-tongue textbook availability or local school language policies should consult their school management committee and municipal education office directly.',
        },
      ],
    },
    ne: {
      title: 'समावेशी कक्षाकोठा र मातृभाषामा आधारित सिकाइ आत्मविश्वास',
      summary:
        'नेपाली र अंग्रेजीसँगै बालबालिकाको घरको भाषालाई सम्मान गर्दा सिकाइ सहभागिता र बुझाइ कसरी गहिरो बन्छ।',
      blocks: [
        {
          type: 'paragraph',
          text: 'नेपालका कक्षाकोठाहरूमा हिमाल, पहाड र तराईका विविध मातृभाषा बोल्ने परिवारका बालबालिका सँगै सिकिरहेका हुन्छन्। पहिलो पटक विद्यालय टेकेको सानो बालक वा बालिकाले कक्षामा परिचित शब्द सुन्न वा आफ्नो समुदायको कथाको सम्मान देख्न पाउँदा घर र विद्यालयबीचको दूरी घट्छ। घरको परिचित भाषामा अवधारणा बुझ्न सघाउँदै क्रमशः नेपाली र अंग्रेजी सीप विकास गर्दा सिकाइ सहज र आत्मीय बन्छ। शिक्षण माध्यमसम्बन्धी औपचारिक व्यवस्था स्थानीय तह र पाठ्यक्रम निकायले निर्धारण गर्दछन्, तर घर र समुदायको भाषिक सम्मानले त्यसलाई व्यावहारिक रूपमा बलियो बनाउँछ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'भाषिक सम्मानले कक्षाकोठाको सहभागिता कसरी बढाउँछ',
        },
        {
          type: 'paragraph',
          text: 'बालबालिकाले गन्ती, मौसम, सरसफाइ वा न्यायजस्ता नयाँ विषय आफूले पहिल्यै जानेको भाषाको उदाहरणसँग जोडेर छिटो बुझ्छन्। यदि विद्यार्थीलाई आफ्नो लवज वा घरेलु शब्दप्रति लाज महसुस भयो भने उनीहरू उत्तर आउँदा पनि चुप लागेर बस्न सक्छन्। त्यसको विपरीत, नेपाली वा अंग्रेजीमा लेख्नुअघि साथीहरूसँग स्थानीय भाषामा अर्थ स्पष्ट पार्ने अवसर दिइँदा कक्षाका सबै विद्यार्थीको सक्रियता बढ्छ। अभिभावक बैठक र सूचनाहरू पनि सरल शब्दमा राखिएमा सबै परिवार विद्यालयसँग सहजै जोडिन्छन्।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'भाषागत आत्मविश्वास बढाउने व्यावहारिक उपाय',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'घरमा आमाबुबा र हजुरबा–हजुरआमाले मातृभाषामा लोककथा, उखानतुक्का र गीत सुनाएर बालबालिकाको सुन्ने र बोल्ने क्षमता बलियो बनाउनुहोस्।',
            'भान्साका सामग्री, बालीनाली र मौसमका नामजस्ता दैनिक शब्दहरूलाई घरको भाषा र विद्यालयको भाषा दुवैमा जोडेर अभ्यास गराउनुहोस्।',
            'नेपाली वा अंग्रेजी बोल्दा आउने क्षेत्रीय लवज वा उच्चारणको त्रुटिमा जिस्क्याउनुको सट्टा धैर्यपूर्वक प्रोत्साहन गर्नुहोस्।',
            'सामुदायिक पठन कक्षमा स्थानीय ज्येष्ठ नागरिक र युवा स्वयंसेवकको सहयोगमा चित्रसहितका द्विभाषी शब्द कार्डहरू तयार पार्नुहोस्।',
            'लिखित सूचना पढ्न कठिनाइ हुने अभिभावकका लागि विद्यालय बैठकमा स्पष्ट मौखिक जानकारीसमेत दिने व्यवस्था मिलाउनुहोस्।',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'धैर्यपूर्ण अपेक्षा र गहिरो बुझाइ',
        },
        {
          type: 'paragraph',
          text: 'एकभन्दा बढी भाषामा दक्षता हासिल गर्न समय र अभ्यास चाहिन्छ। दाजुभाइ वा दिदीबहिनीबीच अनावश्यक तुलना गर्नु वा अर्थ नबुझी घोकाउनुले सिकाइको आधार कमजोर पार्छ। गल्तीको डरबिना खुलेर बोल्ने अवसरले मात्र दिगो भाषिक क्षमता विकास गर्छ।',
        },
        {
          type: 'quote',
          text: 'बालबालिकाको घरको भाषालाई सम्मान गरिँदा नयाँ भाषा सिक्नु जरा छोड्नु होइन, बरु संवादको नयाँ पुल थप्नुजस्तै बन्छ।',
          attribution: 'बहुभाषी सिकाइ नोट',
        },
        {
          type: 'paragraph',
          text: 'समावेशी र भाषिक रूपमा संवेदनशील वातावरणले विविध समुदायका हरेक विद्यार्थीलाई फाइदा पुर्‍याउँछ। स्थानीय विद्यालयमा उपलब्ध मातृभाषा पाठ्यपुस्तक वा शिक्षण माध्यमबारे आधिकारिक जानकारीका लागि विद्यालय व्यवस्थापन समिति र स्थानीय शिक्षा शाखामा सम्पर्क गर्नुपर्दछ।',
        },
      ],
    },
  }),

  buildSampleArticle({
    id: 'preview-art-ed-4',
    slug: 'adult-functional-literacy-in-daily-life',
    categorySlug: 'education-literacy',
    tagSlugs: ['literacy', 'rights'],
    authorName: 'Anjana Poudel',
    coverImagePath: IMG_ROOM,
    coverImageAlt: ALT_ROOM,
    publishedAt: '2026-11-05T04:00:00Z',
    en: {
      title: 'Practical Adult Literacy for Receipts, Forms, and Everyday Independence',
      summary:
        'Patient, respectful approaches helping adult learners practice signatures, numbers, bank slips, and public forms at any age.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Learning to read, write, and calculate never expires with childhood. Across rural and urban Nepal, many capable farmers, craftspeople, caregivers, and senior residents missed formal schooling earlier in life due to work responsibilities or distance from classrooms. Functional adult literacy focuses directly on everyday tasks: recognizing one’s full name, writing a consistent signature, reading bus destination boards, checking cooperative savings receipts, and understanding dates on hospital or ward slips. These educational practices complement formal non-formal education programs run by local municipalities and community learning centers.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Starting with respect and practical goals',
        },
        {
          type: 'paragraph',
          text: 'Adults bring decades of practical wisdom, mental arithmetic, and social judgment into any learning circle. Unlike young children, adults engage most eagerly when practice sheets match real life rather than childish drills. Practicing how to verify a shop receipt, read an electricity meter bill, or recognize warning symbols on household products gives immediate confidence. Embarrassment fades rapidly when neighbors learn in supportive, small peer circles where questions are welcomed without hurry.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Supportive steps for families and neighborhood circles',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'Encourage adult family members to practice signing their name calmly on blank paper rather than rushing them into thumbprints when they wish to write.',
            'Sit alongside older relatives when filling out bank deposit slips or clinic registration cards, explaining each box clearly instead of taking the pen away immediately.',
            'Use large, clear handwriting and well-lit rooms during neighborhood savings group or mothers’ group sessions so everyone can follow records.',
            'Practice recognizing Devanagari and Arabic numerals on phone keypads, medicine strips, and calendar dates together.',
            'Check with local ward offices or community learning centers about ongoing adult literacy classes scheduled during convenient off-farm hours.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Protecting personal security while building independence',
        },
        {
          type: 'paragraph',
          text: 'Being able to check written amounts before signing protects households from avoidable misunderstandings in credit, land, or market transactions. Whenever an adult learner must sign an unfamiliar official document, taking time to have a trusted family member or ward facilitator read every clause aloud remains an important safeguard.',
        },
        {
          type: 'quote',
          text: 'Literacy at any stage of life strengthens personal dignity, household clarity, and confident participation in community affairs.',
          attribution: 'Lifelong Learning Guidance',
        },
        {
          type: 'paragraph',
          text: 'Small, patient daily practice—even ten minutes while drinking morning tea—turns intimidating paperwork into manageable steps. Residents interested in structured adult classes or equivalency certificates should ask directly at their local ward office or municipal education section for current schedules.',
        },
      ],
    },
    ne: {
      title: 'दैनिक जीवनमा रसिद, फारम र आत्मनिर्भरताका लागि वयस्क साक्षरता',
      summary:
        'जुनसुकै उमेरमा हस्ताक्षर, अङ्क, बैंक भौचर र सार्वजनिक फारम बुझ्न सहयोग गर्ने मर्यादित वयस्क सिकाइ अभ्यासहरू।',
      blocks: [
        {
          type: 'paragraph',
          text: 'पढ्ने, लेख्ने र हिसाब बुझ्ने समय बाल्यकालमै सकिँदैन। नेपालका गाउँ र सहरमा कामको जिम्मेवारी वा विद्यालय टाढा भएकाले औपचारिक शिक्षा छुटेका धेरै मेहनती कृषक, उद्यमी, अभिभावक तथा ज्येष्ठ नागरिकहरू छन्। जीवनोपयोगी वयस्क साक्षरताले दैनिक जीवनका वास्तविक काममा ध्यान दिन्छ—आफ्नो पूरा नाम चिन्नु, स्पष्ट हस्ताक्षर गर्नु, बसको गन्तव्य पाटी पढ्नु, सहकारी बचत रसिद जाँच्नु र स्वास्थ्य चौकी वा वडाका मिति बुझ्नु। यस्ता अभ्यासले स्थानीय तह र सामुदायिक सिकाइ केन्द्रले चलाउने अनौपचारिक शिक्षा कार्यक्रमलाई थप टेवा पुर्‍याउँछन्।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'सम्मान र व्यावहारिक लक्ष्यबाट सिकाइको सुरुवात',
        },
        {
          type: 'paragraph',
          text: 'वयस्क सिकारुहरूसँग जीवनको लामो अनुभव, मौखिक हिसाबको सीप र सामाजिक सुझबुझ पहिले नै हुन्छ। त्यसैले साना केटाकेटीको जस्तो रटानभन्दा दैनिक जीवनसँग जोडिएका अभ्यासबाट उहाँहरू छिटो सिक्नुहुन्छ। पसलको बिल जोड्नु, बिजुलीको मिटर रसिद हेर्नु वा घरायसी सामग्रीमा लेखिएको चेतावनी चिह्न चिन्नुले तुरुन्तै आत्मविश्वास बढाउँछ। छिमेकका परिचित साथीहरूको सानो समूहमा हतार नगरी सिक्दा लाज वा डर छिट्टै हट्छ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'परिवार र सामुदायिक समूहले अपनाउन सक्ने सहयोगी कदम',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'लेख्न चाहने वयस्क सदस्यलाई हतारमा औँठाछाप लगाउन भन्नुको सट्टा घरमै खाली कागजमा धैर्यपूर्वक हस्ताक्षर अभ्यास गर्न प्रोत्साहन गर्नुहोस्।',
            'बैंक भौचर वा अस्पताल दर्ता फारम भर्दा कलम खोसेर आफैँ भरिदिनुको साटो सँगै बसेर कुन कोठामा के लेखिन्छ भनी बुझाउनुहोस्।',
            'टोलको बचत वा आमा समूहको बैठकमा उज्यालो कोठा र ठूला अक्षरको प्रयोग गरी सबैले हिसाब देख्न र बुझ्न सक्ने वातावरण बनाउनुहोस्।',
            'मोबाइल किप्याड, औषधिको पत्ता र पात्रोका मितिमा देवनागरी तथा अंग्रेजी अङ्कहरू सँगै चिन्ने अभ्यास गर्नुहोस्।',
            'खेतीपाती वा कामबाट फुर्सद मिल्ने समयमा सञ्चालन हुने वयस्क कक्षाबारे वडा कार्यालय वा सामुदायिक सिकाइ केन्द्रमा सोधपुछ गर्नुहोस्।',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'आत्मनिर्भरतासँगै कागजात सुरक्षाको सजगता',
        },
        {
          type: 'paragraph',
          text: 'कुनै पनि कागजमा सही गर्नुअघि रकम र मिति आफैँ पढ्न सक्दा लेनदेन वा बजार व्यवहारमा हुने अनावश्यक भ्रमबाट बच्न सकिन्छ। यदि कुनै औपचारिक कागजको भाषा जटिल लागेमा विश्वसनीय परिवारजन वा वडा सहयोगीबाट पूरा विवरण पढेर सुनेपछि मात्र हस्ताक्षर गर्नु सधैँ सुरक्षित हुन्छ।',
        },
        {
          type: 'quote',
          text: 'जीवनको जुनसुकै उमेरमा प्राप्त साक्षरताले आत्मसम्मान, घरायसी स्पष्टता र सामुदायिक सहभागिता बलियो बनाउँछ।',
          attribution: 'जीवनपर्यन्त सिकाइ मार्गदर्शन',
        },
        {
          type: 'paragraph',
          text: 'बिहानको चिया पिउँदै गरिने दश मिनेटको शान्त अभ्यासले पनि जटिल देखिने कागजी कामलाई सहज बनाइदिन्छ। औपचारिक वयस्क शिक्षा कक्षा वा समकक्षता कार्यक्रमको समयतालिकाबारे आधिकारिक जानकारीका लागि स्थानीय वडा कार्यालय र शिक्षा शाखामा सम्पर्क गर्नुपर्दछ।',
        },
      ],
    },
  }),

  buildSampleArticle({
    id: 'preview-art-ed-5',
    slug: 'evaluating-online-information-for-students',
    categorySlug: 'education-literacy',
    tagSlugs: ['literacy', 'digital-safety'],
    authorName: 'Niraj Chaudhary',
    coverImagePath: IMG_BOOK,
    coverImageAlt: ALT_BOOK,
    publishedAt: '2026-10-31T04:00:00Z',
    en: {
      title: 'Helping Students Check Sources and Avoid Misinformation Online',
      summary:
        'Practical media-literacy questions teenagers and families can use before trusting screenshots, exam rumors, or viral clips.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Secondary students and young adults across Nepal use smartphones daily for homework research, scholarship updates, and news clips. While digital access expands educational reach dramatically, edited screenshots, recycled videos from past years, and sensational captions often circulate faster than corrections. Teaching students to pause and verify claims before sharing builds lifelong critical thinking. These study habits provide general educational guidance and do not substitute for official instructions issued by examination boards or school portals.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Why polished screenshots can still mislead readers',
        },
        {
          type: 'paragraph',
          text: 'Many students assume that an official-looking seal or bold red headline in an image guarantees authenticity. In practice, dates can be altered on old notices within seconds, and genuine photographs can be paired with unrelated captions to spark panic during exam season or monsoon weather. Helping teenagers distinguish between an unnamed social media page and a verifiable primary website prevents wasted effort, missed registration windows, and unnecessary anxiety.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Five quick verification habits for students',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Check the original source: ask who published the announcement and visit the official school notice board or recognized institutional domain directly.',
            'Look closely at dates and locations: check whether an image of a flooded road or exam schedule actually comes from this year and your local district.',
            'Cross-check with at least two independent, credible outlets or ask a subject teacher before sharing alarming news in class chat groups.',
            'Be cautious of headlines written purely to provoke anger or promise guaranteed leaked exam papers.',
            'Keep assignment references transparent by noting the exact author, title, and publication date of books or articles used in school projects.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Building calm conversations at home and school',
        },
        {
          type: 'paragraph',
          text: 'Parents do not need advanced technical expertise to guide media literacy. Asking a simple, respectful question—such as "Where did this notice first come from, and does our school confirm it?"—encourages teenagers to verify thoughtfully instead of feeling lectured.',
        },
        {
          type: 'quote',
          text: 'A careful pause before clicking share protects both academic honesty and neighborhood calm.',
          attribution: 'Student Media Literacy Note',
        },
        {
          type: 'paragraph',
          text: 'Schools and community libraries can reinforce these habits through short class discussions using real examples of dated vs. current circulars. For verified examination schedules, admit cards, or result announcements, students should always consult their own school administration and official board channels.',
        },
      ],
    },
    ne: {
      title: 'विद्यार्थीलाई अनलाइन स्रोत जाँच्न र भ्रामक सूचनाबाट बच्न सिकाउने उपाय',
      summary:
        'परीक्षासम्बन्धी हल्ला, स्क्रिनसट र भाइरल भिडियो विश्वास गर्नुअघि विद्यार्थी र अभिभावकले सोध्नुपर्ने व्यावहारिक प्रश्नहरू।',
      blocks: [
        {
          type: 'paragraph',
          text: 'नेपालका माध्यमिक विद्यार्थी र युवाहरू गृहकार्य, छात्रवृत्ति सूचना र समाचारका लागि दैनिक स्मार्टफोन प्रयोग गर्छन्। डिजिटल पहुँचले सिकाइको दायरा फराकिलो बनाएको छ, तर पुरानो सूचनाको मिति सच्याइएको स्क्रिनसट, वर्षौँ अघिको भिडियो र सनसनीपूर्ण शीर्षक सत्यभन्दा छिटो फैलिने गर्छन्। विद्यार्थीलाई कुनै दाबी अरूलाई पठाउनुअघि स्रोत जाँच्ने बानी सिकाउँदा जीवनभर काम लाग्ने आलोचनात्मक सोच विकास हुन्छ। यी सामान्य शैक्षिक अभ्यास हुन् र परीक्षा बोर्ड वा विद्यालयका आधिकारिक सूचनाको सट्टा होइनन्।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'आकर्षक देखिने स्क्रिनसट पनि किन भ्रामक हुन सक्छ',
        },
        {
          type: 'paragraph',
          text: 'कतिपय विद्यार्थीले तस्बिरमा सरकारी छापजस्तो आकृति वा रातो अक्षरको शीर्षक देख्दैमा त्यो साँचो हो भन्ने ठान्छन्। तर वास्तविकतामा पुराना सूचनाका मिति सहजै परिवर्तन गर्न सकिन्छ र फरक स्थानको तस्बिर जोडेर परीक्षा वा मौसमबारे अनावश्यक त्रास फैलाउन सकिन्छ। किशोरकिशोरीलाई अपरिचित सामाजिक सञ्जाल पृष्ठ र आधिकारिक संस्थाको वेबसाइटबीचको भिन्नता चिनाउँदा गलत सूचनाका कारण हुने समय र अवसरको क्षति रोकिन्छ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'विद्यार्थीका लागि पाँच सजिला तथ्य-जाँच बानी',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'मूल स्रोत खोज्नुहोस्: सूचना कसले जारी गरेको हो भनी यकिन गर्नुहोस् र विद्यालयको सूचनापाटी वा सम्बन्धित संस्थाको आधिकारिक ठेगाना हेर्नुहोस्।',
            'मिति र स्थान जाँच्नुहोस्: बाढी वा परीक्षा तालिकाको तस्बिर साँच्चै यसै वर्ष र आफ्नै क्षेत्रको हो कि होइन भनी ध्यान दिनुहोस्।',
            'कक्षाको च्याट समूहमा पठाउनुअघि कम्तीमा दुई भरपर्दो माध्यम वा विषय शिक्षकसँग पुष्टि गर्नुहोस्।',
            'परीक्षाको प्रश्नपत्र पहिले नै बाहिरिएको वा अस्वाभाविक आश्वासन दिने शीर्षकप्रति सधैँ सतर्क रहनुहोस्।',
            'विद्यालयको परियोजना वा लेख तयार पार्दा सन्दर्भ लिइएको पुस्तक वा लेखको लेखक, शीर्षक र मिति स्पष्ट उल्लेख गर्ने बानी बसाल्नुहोस्।',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'घर र विद्यालयमा सहज संवादको अभ्यास',
        },
        {
          type: 'paragraph',
          text: 'मिडिया साक्षरता सिकाउन अभिभावक प्राविधिक विशेषज्ञ नै हुनुपर्दैन। "यो सूचना पहिले कहाँ आएको रहेछ, विद्यालयले पुष्टि गरेको छ त?" जस्तो सरल प्रश्नले नै विद्यार्थीलाई गाली नगरी सोच्न प्रेरित गर्छ।',
        },
        {
          type: 'quote',
          text: 'सेयर बटन थिच्नुअघिको सानो सोचविचारले शैक्षिक इमानदारी र सामाजिक शान्ति दुवै जोगाउँछ।',
          attribution: 'विद्यार्थी मिडिया साक्षरता नोट',
        },
        {
          type: 'paragraph',
          text: 'विद्यालय र सामुदायिक पुस्तकालयहरूले पुराना र नयाँ सूचनाबीचको फरक देखाउने छोटो अभ्यासमार्फत यी सीप बलियो बनाउन सक्छन्। आधिकारिक परीक्षा तालिका, प्रवेशपत्र वा नतिजाका लागि विद्यार्थीले सधैँ आफ्नै विद्यालय प्रशासन र मान्यताप्राप्त आधिकारिक निकायमा भर पर्नुपर्दछ।',
        },
      ],
    },
  }),

  buildSampleArticle({
    id: 'preview-art-ed-6',
    slug: 'parent-teacher-partnerships-for-steady-learning',
    categorySlug: 'education-literacy',
    tagSlugs: ['literacy', 'community'],
    authorName: 'Meena Rai',
    coverImagePath: IMG_ROOM,
    coverImageAlt: ALT_ROOM,
    publishedAt: '2026-10-26T04:00:00Z',
    en: {
      title: 'Constructive Parent-Teacher Partnerships Across the School Year',
      summary:
        'Practical ways guardians and teachers collaborate calmly on homework habits, wellbeing, and timely academic feedback.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Children thrive when home and school work as steady partners rather than meeting only after annual exam results arrive. Across Nepal, busy work schedules and long travel distances sometimes limit parent-teacher contact to brief report-card pickups. Building short, respectful touchpoints throughout the academic calendar helps teachers understand a student’s home context and helps guardians support foundational skills early. These suggestions reflect everyday educational practice; formal school governance and complaint mechanisms follow school management committee rules and municipal standards.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Moving beyond marks to full learning progress',
        },
        {
          type: 'paragraph',
          text: 'Exam percentages alone rarely reveal why a student struggles with fractions or avoids reading aloud. During a focused ten-minute chat, a teacher can point out specific strengths—such as curiosity in science experiments or patience in group work—alongside one manageable skill to reinforce at home. Likewise, a guardian can share whether a child recently recovered from illness, changed eyesight comfort, or helps care for younger siblings, giving teachers essential context without blame.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Ways to make school meetings welcoming and productive',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'Schedule periodic short visits or phone check-ins mid-term rather than waiting until final examinations.',
            'Prepare two or three concrete questions beforehand, such as which reading level fits your child or how daily homework should be paced.',
            'Keep feedback constructive on both sides, focusing on shared solutions rather than blaming teachers or scolding students in public.',
            'Support school clean-drinking-water, handwashing, and classroom upkeep initiatives through transparent parent committee participation.',
            'Share clear, written seasonal calendars at the start of each term so farming and migrant-worker families can plan attendance.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Respecting teachers’ time and family constraints',
        },
        {
          type: 'paragraph',
          text: 'When schools offer flexible meeting hours—including early morning or weekend community slots—working parents and daily wage earners can attend without losing income. Clear communication channels keep small academic gaps from turning into discouragement.',
        },
        {
          type: 'quote',
          text: 'When parents and teachers listen to one another with mutual respect, the student sits at the center of shared care.',
          attribution: 'School Partnership Practice Note',
        },
        {
          type: 'paragraph',
          text: 'Consistent collaboration does not require long speeches or formal titles—just honest curiosity and follow-through across the year. For formal parent-teacher association procedures or grievance resolution, families should consult their school’s official charter and management committee.',
        },
      ],
    },
    ne: {
      title: 'शैक्षिक सत्रभरि अभिभावक र शिक्षकबीचको रचनात्मक सहकार्य',
      summary:
        'गृहकार्य बानी, विद्यार्थीको कल्याण र समयमै सिकाइ सुधारका लागि अभिभावक र शिक्षकबीच सहकार्य गर्ने व्यावहारिक उपाय।',
      blocks: [
        {
          type: 'paragraph',
          text: 'वार्षिक परीक्षाको नतिजा निस्कँदा मात्र भेट्नुको सट्टा घर र विद्यालयबीच वर्षभरि निरन्तर सहकार्य हुँदा बालबालिकाको सिकाइमा राम्रो सुधार आउँछ। कामको व्यस्तता र टाढाको बाटोका कारण कहिलेकाहीँ अभिभावक–शिक्षक भेटघाट नतिजा पत्र बुझ्ने दिनमै सीमित हुन्छ। तर शैक्षिक सत्रभरि गरिने छोटा र मर्यादित संवादले शिक्षकलाई विद्यार्थीको घरायसी अवस्था बुझ्न र अभिभावकलाई समयमै सिकाइमा सघाउन मद्दत गर्छ। यहाँ दिइएका सुझावहरू सामान्य शैक्षिक अभ्यास हुन्; विद्यालयको औपचारिक प्रशासन र उजुरी प्रक्रिया विद्यालय व्यवस्थापन समितिको नियमअनुसार चल्छन्।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'अङ्कभन्दा माथि उठेर समग्र सिकाइमा ध्यान',
        },
        {
          type: 'paragraph',
          text: 'परीक्षाको प्राप्ताङ्कले मात्र विद्यार्थी किन गणितको भिन्न हिसाबमा अड्किए वा कक्षामा पढ्न हिचकिचाए भन्ने कारण देखाउँदैन। दश मिनेटको केन्द्रित कुराकानीमा शिक्षकले विद्यार्थीको सबल पक्ष—जस्तै विज्ञानको प्रयोगमा रुचि वा समूह कार्यमा सहयोगी स्वभाव—सँगै घरमा सुधार गर्न सकिने एक स्पष्ट सीप बताउन सक्छन्। त्यसैगरी अभिभावकले पनि बालबालिकाको स्वास्थ्य, आँखा देख्ने सहजता वा घरायसी जिम्मेवारीबारे दोषारोपणबिना जानकारी साझा गर्न सक्छन्।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'अभिभावक–शिक्षक भेटघाटलाई उपयोगी बनाउने तरिका',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'अन्तिम परीक्षा कुर्नूको सट्टा त्रैमासिक वा मध्य-सत्रमै विद्यालय पुगेर वा फोनमार्फत छोटो सोधपुछ गर्ने बानी बसाल्नुहोस्।',
            'भेटघाटअघि दुई–तीन स्पष्ट प्रश्न तयार पार्नुहोस्, जस्तै घरमा दैनिक कति समय अभ्यास गराउने वा कुन स्तरका किताब उपयुक्त हुन्छन्।',
            'सबैको अगाडि शिक्षकलाई दोष दिने वा बालबालिकालाई हप्काउने नगरी समाधानमुखी र मर्यादित संवाद कायम राख्नुहोस्।',
            'विद्यालयमा सफा पिउने पानी, हात धुने सुविधा र कक्षाकोठा सरसफाइ सुधारमा अभिभावक समितिमार्फत पारदर्शी सहकार्य गर्नुहोस्।',
            'सत्रको सुरुमै परीक्षा र बिदाको लिखित पात्रो उपलब्ध गराउँदा खेतीपाती वा रोजगारीमा व्यस्त परिवारलाई योजना बनाउन सहज हुन्छ।',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'शिक्षकको समय र परिवारको अवस्थाप्रति संवेदनशीलता',
        },
        {
          type: 'paragraph',
          text: 'विद्यालयले बिहानी वा फुर्सदको समयमा लचिलो भेटघाट तालिका राखिदिँदा दैनिक ज्यालादारी वा कामकाजी अभिभावकले काम नछोडीकनै सहभागी हुन पाउँछन्। स्पष्ट संवादले साना सिकाइ कमीलाई ठूलो निराशा बन्नबाट रोक्छ।',
        },
        {
          type: 'quote',
          text: 'अभिभावक र शिक्षकले आपसी सम्मानका साथ एकअर्काको कुरा सुन्दा विद्यार्थी नै साझा हेरचाहको केन्द्रमा रहन्छ।',
          attribution: 'विद्यालय सहकार्य अभ्यास नोट',
        },
        {
          type: 'paragraph',
          text: 'नियमित सहकार्यका लागि ठूला भाषण वा औपचारिक पद चाहिँदैन, केवल बालबालिकाको प्रगतिप्रति इमानदार चासो पर्याप्त हुन्छ। विद्यालयका औपचारिक समिति तथा नियमसम्बन्धी जानकारीका लागि विद्यालयको आधिकारिक नियमावली र व्यवस्थापन समितिसँग परामर्श लिनुपर्दछ।',
        },
      ],
    },
  }),

  buildSampleArticle({
    id: 'preview-art-ed-7',
    slug: 'girls-continued-secondary-schooling',
    categorySlug: 'education-literacy',
    tagSlugs: ['literacy', 'rights'],
    authorName: 'Prakash Bhandari',
    coverImagePath: IMG_BOOK,
    coverImageAlt: ALT_BOOK,
    publishedAt: '2026-10-21T04:00:00Z',
    en: {
      title: 'Encouraging Girls to Complete Secondary Education Without Interruption',
      summary:
        'Community, school hygiene, safe travel, and family support factors that keep adolescent girls engaged through secondary grades.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Completing secondary education opens wider choices in livelihoods, health literacy, financial confidence, and community leadership for adolescent girls across Nepal. While initial primary enrollment is common in many settlements, girls sometimes face subtle interruptions in higher grades due to unequal household chores, long walks to distant secondary schools, lack of clean menstrual hygiene facilities, or pressure to leave school early. Addressing these everyday practical barriers quietly and consistently helps families and schools keep doors open. Official public scholarships and municipal support schemes should always be verified through local ward and school offices.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Practical school and household conditions that matter',
        },
        {
          type: 'paragraph',
          text: 'Small, dignified improvements make a major difference for adolescent attendance. Clean, lockable school toilets with running water and private disposal bins allow girls to attend every week of the month comfortably without skipping classes. At home, distributing cooking, water-fetching, and sibling care fairly among all children prevents daughters from falling behind on homework. Equally important is encouraging girls’ curiosity across science, mathematics, vocational trades, and literature without limiting expectations.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Actionable steps communities can support',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Prioritize clean, private, water-equipped sanitation facilities and basic sanitary supplies at secondary school health corners.',
            'Organize safe group commutes or bicycle-sharing support where secondary schools sit far from outlying hamlets.',
            'Share household responsibilities fairly so adolescent girls have quiet daylight and evening study time equal to their brothers.',
            'Invite local women professionals—teachers, health workers, engineers, cooperative managers—to speak informally with students about career paths.',
            'Engage family elders early and respectfully whenever financial stress or rumors threaten a girl’s continuation past lower secondary grades.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Distinguishing encouragement from official entitlements',
        },
        {
          type: 'paragraph',
          text: 'Community encouragement works best alongside accurate information about legitimate support channels. Whenever households hear about textbook grants, cycle distribution, or scholarship programs, checking eligibility criteria directly with the school headteacher or ward office protects families from middlemen.',
        },
        {
          type: 'quote',
          text: 'When a community removes small daily obstacles for a girl at school, an entire household gains knowledge and resilience.',
          attribution: 'Adolescent Education Note',
        },
        {
          type: 'paragraph',
          text: 'Supporting girls through Grade 12 requires patience, practical safety, and shared pride in their aspirations. Families seeking official details on secondary enrollment support or municipal scholarships should always inquire at their school administration and local ward office.',
        },
      ],
    },
    ne: {
      title: 'किशोरीहरूलाई माध्यमिक शिक्षा निरन्तर पूरा गर्न प्रोत्साहन',
      summary:
        'सुरक्षित यात्रा, विद्यालय सरसफाइ र समान घरायसी सहयोगमार्फत किशोरीहरूको माध्यमिक शिक्षा निरन्तरता जोगाउने व्यावहारिक उपाय।',
      blocks: [
        {
          type: 'paragraph',
          text: 'माध्यमिक शिक्षा पूरा गर्नुले नेपालका किशोरीहरूका लागि रोजगारी, स्वास्थ्य सचेतना, आर्थिक आत्मविश्वास र सामुदायिक नेतृत्वका फराकिला अवसर खोल्छ। धेरै बस्तीमा प्राथमिक तहमा भर्ना सहज भए पनि माथिल्ला कक्षामा पुग्दा घरायसी कामको असमान बोझ, टाढाको माध्यमिक विद्यालयको बाटो, विद्यालयमा स्वच्छ महिनावारी सुविधाको अभाव वा छिट्टै पढाइ छुटाउने दबाबका कारण किशोरीहरूको अध्ययनमा अवरोध आउन सक्छ। यी व्यावहारिक अवरोधहरू शान्त र निरन्तर प्रयासबाट हटाउन सकिन्छ। सरकारी छात्रवृत्ति वा सहयोग कार्यक्रमबारे आधिकारिक जानकारी सधैँ स्थानीय विद्यालय र वडा कार्यालयबाटै यकिन गर्नुपर्दछ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'विद्यालय र घरमा सहजता ल्याउने व्यावहारिक वातावरण',
        },
        {
          type: 'paragraph',
          text: 'साना तर मर्यादित सुधारले किशोरीहरूको नियमित उपस्थितिमा ठूलो फरक पार्छ। विद्यालयमा पानीसहितको सफा, चुकुल लाग्ने शौचालय र सुरक्षित विसर्जन सुविधा हुँदा महिनावारीको समयमा पनि छात्राहरू कक्षा नछुटाई आरामसँग पढ्न सक्छन्। घरमा खाना पकाउने, पानी ल्याउने वा साना भाइबहिनी हेर्ने काम सबै सन्तानबीच बराबरी बाँडिँदा छोरीहरूले गृहकार्य गर्न पर्याप्त समय पाउँछन्। विज्ञान, गणित, प्राविधिक सीप र साहित्यजस्ता सबै विषयमा किशोरीहरूको रुचिलाई समान प्रोत्साहन दिनु पनि उत्तिकै आवश्यक छ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'समुदाय र अभिभावकले चाल्न सक्ने ठोस कदम',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'माध्यमिक विद्यालयमा पानीसहितको स्वच्छ शौचालय र प्राथमिक स्वास्थ्य कक्षमा आवश्यक सरसफाइ सामग्रीको उपलब्धतालाई प्राथमिकता दिनुहोस्।',
            'टाढाका बस्तीबाट विद्यालय आउने छात्राहरूका लागि सुरक्षित समूह यात्रा वा स्थानीय स्तरमा सहज आवागमनको व्यवस्था मिलाउनुहोस्।',
            'घरभित्रको काम सबै सन्तानमा समान बाँडफाँड गरी छोरीलाई पनि छोरासरह पढ्ने शान्त समय उपलब्ध गराउनुहोस्।',
            'स्थानीय महिला शिक्षक, स्वास्थ्यकर्मी, इन्जिनियर वा सहकारी व्यवस्थापकहरूलाई विद्यालयमा बोलाएर पेशागत अनुभव आदानप्रदान गराउनुहोस्।',
            'आर्थिक कठिनाइ वा गलत धारणाका कारण कसैको पढाइ बीचैमा रोकिने अवस्था आएमा परिवारका ज्येष्ठ सदस्यसँग सम्मानपूर्वक संवाद गर्नुहोस्।',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'आधिकारिक सुविधा र सामुदायिक प्रोत्साहनबीचको स्पष्टता',
        },
        {
          type: 'paragraph',
          text: 'सामुदायिक हौसलासँगै उपलब्ध आधिकारिक सहयोगबारे सही जानकारी हुनु जरुरी छ। पाठ्यपुस्तक, छात्रवृत्ति वा अन्य शैक्षिक सुविधाबारे सुनेमा बिचौलियाको भर नपरी सिधै विद्यालयका प्रधानाध्यापक वा वडा कार्यालयसँग मापदण्ड बुझ्नु सुरक्षित हुन्छ।',
        },
        {
          type: 'quote',
          text: 'जब समुदायले एक किशोरीको विद्यालय मार्गका साना अवरोध हटाउँछ, तब पूरै परिवारले ज्ञान र आत्मबल प्राप्त गर्छ।',
          attribution: 'किशोरी शिक्षा सचेतना नोट',
        },
        {
          type: 'paragraph',
          text: 'माध्यमिक तह पूरा गर्न धैर्य, सुरक्षित परिवेश र परिवारको साझा गर्व आवश्यक पर्छ। आधिकारिक छात्रवृत्ति तथा भर्ना सहयोगसम्बन्धी नियम बुझ्न अभिभावकहरूले सम्बन्धित विद्यालय प्रशासन र स्थानीय तहको कार्यालयमा प्रत्यक्ष सम्पर्क गर्नुपर्दछ।',
        },
      ],
    },
  }),

  buildSampleArticle({
    id: 'preview-art-ed-8',
    slug: 'vocational-and-life-skills-orientation',
    categorySlug: 'education-literacy',
    tagSlugs: ['literacy', 'community'],
    authorName: 'Srijana Karki',
    coverImagePath: IMG_ROOM,
    coverImageAlt: ALT_ROOM,
    publishedAt: '2026-10-16T04:00:00Z',
    en: {
      title: 'Exploring Practical Vocational and Life Skills Alongside Schooling',
      summary:
        'Why hands-on problem solving, basic household budgeting, carpentry, agriculture, and digital skills complement academic study.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Quality education prepares young people not only for written examinations, but also for capable, dignified adult work and practical problem solving. Across Nepal’s diverse geography, students benefit immensely when classroom learning connects naturally with life skills: measuring timber or soil plots accurately, understanding simple household budgets, maintaining bicycles or solar lamps, practicing clean food handling, and communicating clearly with customers. Vocational orientation does not replace general academic study; rather, it broadens respect for skilled trades and helps youth discover varied strengths. Official technical certification pathways are administered by recognized national training authorities and accredited institutes.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Valuing skilled hands alongside academic degrees',
        },
        {
          type: 'paragraph',
          text: 'Every thriving neighborhood relies on skilled electricians, tailors, masons, modern orchard growers, nurses, accountants, and computer technicians. When families speak respectfully about skilled crafts rather than treating hands-on work as inferior, young people explore training paths with realistic pride. Even students aiming for university degrees become stronger planners when they know how to read measurements, compare material costs, and troubleshoot everyday household equipment safely.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Safe ways to introduce practical life skills early',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'Involve older students in comparing weekly grocery lists, weighing produce accurately, and recording simple household expenses.',
            'Organize school observation visits to local carpentry workshops, organic nurseries, cooperative dairies, or municipal water plants with safety briefings.',
            'Teach basic digital productivity skills—creating clear resumes, typing accurately in Devanagari and English, and organizing folders neatly.',
            'Emphasize workplace safety habits from the start, including tool care, electrical caution, and protective gloves or eye wear where appropriate.',
            'Verify accreditation status directly with official technical education portals before paying deposits to private training centers.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Protecting youth from unverified training promises',
        },
        {
          type: 'paragraph',
          text: 'Young jobseekers occasionally encounter advertisements guaranteeing instant overseas employment after brief paid courses. Discussing how to check institutional accreditation and keep copies of receipts helps protect families from misleading recruitment claims.',
        },
        {
          type: 'quote',
          text: 'True education unites clear thinking with capable hands, preparing youth to contribute meaningfully wherever they live.',
          attribution: 'Life Skills Education Note',
        },
        {
          type: 'paragraph',
          text: 'Balancing reading, numeracy, and practical curiosity equips young citizens for changing economic opportunities at home and in their districts. Families exploring formal vocational diplomas or short-term trade courses should always verify institute registration through official national technical education authorities.',
        },
      ],
    },
    ne: {
      title: 'विद्यालय शिक्षासँगै व्यावहारिक सीप र जीवनोपयोगी ज्ञानको खोजी',
      summary:
        'घरायसी हिसाबकिताब, कृषि, मर्मत सम्भार र डिजिटल सीपले किताबी अध्ययनलाई कसरी जीवनोपयोगी बनाउँछ।',
      blocks: [
        {
          type: 'paragraph',
          text: 'गुणस्तरीय शिक्षाले युवालाई लिखित परीक्षाका लागि मात्र होइन, सक्षम र मर्यादित जीवन तथा दैनिक समस्या समाधानका लागि पनि तयार पार्छ। नेपालको विविध परिवेशमा विद्यार्थीहरूले कक्षाकोठाको ज्ञानलाई जीवनोपयोगी सीपसँग जोड्न पाउँदा ठूलो लाभ मिल्छ—जमिन वा काठ सही नाप्ने, घरायसी बजेट बनाउने, साइकल वा सौर्य बत्ती मर्मत गर्ने, स्वच्छ खाद्य भण्डारण बुझ्ने र ग्राहकसँग स्पष्ट संवाद गर्ने सीप। व्यावसायिक अभिमुखीकरणले सामान्य अध्ययनलाई विस्थापित नगरी सीपमूलक कामप्रतिको सम्मान बढाउँछ। औपचारिक प्राविधिक तालिम तथा प्रमाणपत्रसम्बन्धी व्यवस्था मान्यताप्राप्त राष्ट्रिय प्राविधिक शिक्षा निकायबाट सञ्चालन हुन्छन्।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'शैक्षिक उपाधिसँगै सीपमूलक हातको सम्मान',
        },
        {
          type: 'paragraph',
          text: 'हरेक समृद्ध समुदायमा दक्ष इलेक्ट्रिसियन, सिलाइ कालिगढ, डकर्मी, आधुनिक फलफूल कृषक, नर्स, लेखापाल र कम्प्युटर प्राविधिकको उत्तिकै आवश्यकता हुन्छ। परिवारले हातको सीपलाई सानो नठानी सम्मानपूर्वक कुरा गर्दा युवाहरूले आत्मविश्वासका साथ उपयुक्त तालिम रोज्न सक्छन्। उच्च शिक्षा पढ्न चाहने विद्यार्थीलाई पनि नापजाँच, लागत तुलना र घरायसी उपकरणको सुरक्षित प्रयोग जान्दा व्यवहारिक निर्णय लिन सहज हुन्छ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'जीवनोपयोगी सीप सिकाउने सुरक्षित र व्यावहारिक उपाय',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'माथिल्ला कक्षाका विद्यार्थीलाई साप्ताहिक घरायसी खर्चको सूची बनाउन, तौल जाँच्न र सरल आय–व्यय लेख्न सहभागी गराउनुहोस्।',
            'सुरक्षा सावधानीसहित स्थानीय काष्ठकला, नर्सरी, दुग्ध सहकारी वा खानेपानी आयोजनाको शैक्षिक अवलोकन भ्रमण आयोजना गर्नुहोस्।',
            'नेपाली र अंग्रेजी टाइपिङ, स्पष्ट बायोडाटा लेखन र फाइल व्यवस्थित राख्ने आधारभूत डिजिटल सीप अभ्यास गराउनुहोस्।',
            'सुरुवातदेखि नै औजारको सही प्रयोग, विद्युतीय सतर्कता र आवश्यक सुरक्षा पन्जा वा चस्मा प्रयोग गर्ने बानी सिकाउनुहोस्।',
            'निजी तालिम केन्द्रमा शुल्क बुझाउनुअघि आधिकारिक प्राविधिक शिक्षा निकायबाट मान्यता प्राप्त छ वा छैन भनी प्रत्यक्ष जाँच गर्नुहोस्।',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'अपुष्ट तालिम तथा रोजगारी प्रलोभनबाट जोगिने सजगता',
        },
        {
          type: 'paragraph',
          text: 'कहिलेकाहीँ छोटो तालिमपछि तुरुन्तै आकर्षक रोजगारी दिलाउने भ्रामक विज्ञापनहरू देखिन्छन्। संस्थाको दर्ता प्रमाणपत्र हेर्ने र शुल्क तिरेको आधिकारिक रसिद राख्ने बानीले युवा र परिवारलाई ठगीबाट जोगाउँछ।',
        },
        {
          type: 'quote',
          text: 'सच्चा शिक्षाले स्पष्ट विचार र सक्षम हातलाई जोड्छ, जसले युवालाई जहाँ बसे पनि योगदान गर्न तयार पार्छ।',
          attribution: 'जीवनोपयोगी सीप नोट',
        },
        {
          type: 'paragraph',
          text: 'पठन, गणितीय समझ र व्यावहारिक जिज्ञासाको सन्तुलनले युवालाई बदलँदो समयअनुसार स्थानीय अर्थतन्त्रमा सहभागी हुन सघाउँछ। औपचारिक प्राविधिक डिप्लोमा वा सीप परीक्षणबारे आधिकारिक जानकारीका लागि सधैँ मान्यताप्राप्त सरकारी प्राविधिक शिक्षा निकायसँग सम्पर्क गर्नु उचित हुन्छ।',
        },
      ],
    },
  }),

  buildSampleArticle({
    id: 'preview-art-ed-9',
    slug: 'calm-study-routines-and-exam-wellbeing',
    categorySlug: 'education-literacy',
    tagSlugs: ['literacy', 'safety'],
    authorName: 'Bimala Gurung',
    coverImagePath: IMG_BOOK,
    coverImageAlt: ALT_BOOK,
    publishedAt: '2026-10-11T04:00:00Z',
    en: {
      title: 'Balanced Study Habits and Calm Exam Preparation at Home',
      summary:
        'Practical ways students and parents prevent exam burnout through steady revision, proper sleep, and encouraging family support.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Exam seasons across Nepal often bring heavy pressure inside households, especially before major secondary board tests or scholarship entrances. Late-night cramming, skipped meals, and constant comparisons with neighbors rarely improve memory; instead, they exhaust students right when clear thinking matters most. Steady weekly review, quiet rest, and calm encouragement from adults help learners retain concepts genuinely and enter exam halls composed. These tips share general study wellbeing habits and do not replace professional counseling or medical support when a student feels overwhelmed.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Why sleep and spaced practice outperform last-minute cramming',
        },
        {
          type: 'paragraph',
          text: 'Memory settles most reliably when the brain reviews ideas in shorter sessions across weeks and rests deeply overnight. Studying three manageable topics each afternoon and testing oneself with simple practice questions builds much firmer recall than staring at notes past midnight. Short stretches outside in fresh air, drinking clean water regularly, and eating warm home meals stabilize focus far better than excessive tea or sugary drinks.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Supportive routines for students and parents',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Break syllabus chapters into small daily goals posted on a visible calendar two months before exams begin.',
            'Study in focused thirty-to-forty-minute blocks followed by a five-minute stretch away from screens and books.',
            'Ensure students get full, regular nightly sleep—especially the night prior to any major examination.',
            'Keep household noise modest during study hours and offer calm reassurance instead of lecturing about neighbors’ marks.',
            'Prepare pens, admit cards, and travel plans the evening before exam day so mornings remain unhurried.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Noticing when a student needs extra care',
        },
        {
          type: 'paragraph',
          text: 'Persistent sleeplessness, panic, or withdrawal deserves patient, non-judgmental conversation. Reminding young people that one exam does not measure their entire worth as human beings reduces fear and invites honest communication.',
        },
        {
          type: 'quote',
          text: 'Steady preparation paired with calm rest lets students show what they truly understand without fear clouding their minds.',
          attribution: 'Student Wellbeing Note',
        },
        {
          type: 'paragraph',
          text: 'Healthy study habits stay useful long after school examinations finish, supporting university study and adult work alike. If a student experiences severe persistent anxiety or distress, families should seek compassionate guidance from a qualified health professional or school counselor.',
        },
      ],
    },
    ne: {
      title: 'घरमै सन्तुलित अध्ययन बानी र शान्त परीक्षा तयारी',
      summary:
        'नियमित पुनरावलोकन, पर्याप्त निद्रा र अभिभावकको हौसलाबाट परीक्षाको तनाव घटाउने व्यावहारिक अध्ययन उपायहरू।',
      blocks: [
        {
          type: 'paragraph',
          text: 'नेपालमा परीक्षाको याम नजिकिँदै जाँदा विशेषगरी माध्यमिक तह वा प्रवेश परीक्षाअघि परिवारभित्र ठूलो दबाब महसुस गरिन्छ। राति अबेरसम्म अनिँदो बसेर घोक्ने, समयमा खाना नखाने र छरछिमेकका विद्यार्थीसँग तुलना गरिरहने बानीले स्मरणशक्ति बढाउँदैन, बरु स्पष्ट सोच्नुपर्ने बेलामै विद्यार्थीलाई थकित बनाउँछ। हप्ताभरि थोरै–थोरै नियमित अभ्यास, पर्याप्त निद्रा र वयस्कहरूको शान्त साथले विद्यार्थीलाई आत्मविश्वासका साथ परीक्षा दिन मद्दत गर्छ। यी सामान्य अध्ययन सचेतनाका उपाय हुन्; अत्यधिक मानसिक तनाव देखिएमा व्यावसायिक परामर्श वा स्वास्थ्य सेवाको सट्टा होइनन्।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'अन्तिम समयको रटानभन्दा आराम र नियमित अभ्यास किन प्रभावकारी हुन्छ',
        },
        {
          type: 'paragraph',
          text: 'मस्तिष्कले सिकेका कुराहरू एकै रातमा होइन, बरु धेरै दिनमा छोटो अभ्यास र रातिको गहिरो निद्रापछि बलियोसँग सुरक्षित गर्छ। दिनहुँ तीनवटा साना पाठ दोहोर्‍याएर आफैँ अभ्यास प्रश्न हल गर्नु मध्यरातसम्म किताब हेरेर बस्नुभन्दा धेरै उपयोगी हुन्छ। बीच–बीचमा बाहिर ताजा हावामा टहल्ने, पर्याप्त सफा पानी पिउने र समयमा तातो घरको खाना खाने बानीले एकाग्रता टिकाइराख्छ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'विद्यार्थी र अभिभावकका लागि शान्त तयारी तालिका',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'परीक्षा सुरु हुनु दुई महिनाअघि नै पाठ्यक्रमका पाठहरूलाई साना दैनिक लक्ष्यमा बाँडेर देखिने ठाउँमा पात्रो टाँस्नुहोस्।',
            'तीसदेखि चालीस मिनेट ध्यान दिएर पढेपछि पाँच मिनेट किताब र स्क्रिनबाट टाढा रहेर शरीर तन्काउने विश्राम लिनुहोस्।',
            'विशेषगरी परीक्षाको अघिल्लो रातसहित सधैँ नियमित र पर्याप्त निद्रा पुग्ने गरी सुत्ने समय निश्चित गर्नुहोस्।',
            'पढ्ने समयमा घरको वातावरण शान्त राख्नुहोस् र अरूको अङ्क सुनाएर दबाब दिनुको सट्टा प्रयासको प्रशंसा गर्नुहोस्।',
            'कलम, प्रवेशपत्र र परीक्षा केन्द्र पुग्ने यातायातको तयारी अघिल्लै साँझ मिलाउँदा बिहान हतार हुँदैन।',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'विद्यार्थीलाई थप सहयोग चाहिने संकेत चिन्ने',
        },
        {
          type: 'paragraph',
          text: 'लगातार निद्रा नलाग्नु, अत्यधिक आत्तिनु वा बोल्न नखोज्नुजस्ता लक्षण देखिएमा गाली नगरी धैर्यपूर्वक कुरा सुन्नुपर्दछ। एउटै परीक्षाले व्यक्तिको सम्पूर्ण क्षमता र भविष्य निर्धारण गर्दैन भन्ने आश्वासनले डर कम गर्छ।',
        },
        {
          type: 'quote',
          text: 'नियमित तयारी र शान्त विश्रामको सन्तुलनले विद्यार्थीलाई डरबिना आफूले बुझेको ज्ञान प्रस्तुत गर्न सक्षम बनाउँछ।',
          attribution: 'विद्यार्थी कल्याण नोट',
        },
        {
          type: 'paragraph',
          text: 'सन्तुलित अध्ययनको बानी विद्यालयका परीक्षापछि उच्च अध्ययन र कार्यजीवनमा पनि उत्तिकै उपयोगी हुन्छ। यदि विद्यार्थीमा लामो समयसम्म गम्भीर तनाव वा घबराहट देखिएमा दक्ष स्वास्थ्यकर्मी वा विद्यालय परामर्शदातासँग सहयोग लिनुपर्दछ।',
        },
      ],
    },
  }),

  buildSampleArticle({
    id: 'preview-art-ed-10',
    slug: 'making-learning-spaces-accessible-for-all',
    categorySlug: 'education-literacy',
    tagSlugs: ['literacy', 'community'],
    authorName: 'Rajendra Bista',
    coverImagePath: IMG_ROOM,
    coverImageAlt: ALT_ROOM,
    publishedAt: '2026-10-06T04:00:00Z',
    en: {
      title: 'Welcoming Learning Environments for Students With Diverse Needs',
      summary:
        'Practical, low-cost classroom and library adjustments helping learners with vision, hearing, mobility, or attention differences participate.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Every child in a neighborhood belongs in welcoming learning spaces, including students with visual, hearing, mobility, speech, or attention differences. Too often, barriers arise not from a student’s ability to learn, but from simple physical or communication hurdles—a narrow doorway without a ramp, dim lighting over chalkboards, fast spoken instructions without written key points, or social teasing on playgrounds. Thoughtful, modest adjustments benefit the whole classroom while honoring every learner’s dignity. Formal inclusive-education assessments and specialized assistive accommodations follow municipal education and health guidelines.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Practical adjustments inside ordinary Nepali classrooms',
        },
        {
          type: 'paragraph',
          text: 'Meaningful accessibility often begins with careful observation and willingness to adapt routines. Seating a student with low vision or mild hearing difficulty near the front window and facing the speaker directly—without blocking light on the speaker’s face—can immediately unlock comprehension. Writing short summaries clearly on the board in high-contrast chalk alongside spoken explanations helps both learners with hearing challenges and multilingual peers. Ensuring paths between desks stay clear of loose bags supports safe movement for students using crutches or wheelchairs.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Everyday steps schools and communities can take',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'Install gentle, sturdy ramps with handrails at primary entrances, reading rooms, and accessible school restrooms whenever repairs are planned.',
            'Keep natural daylight clear on classroom boards and pair spoken homework instructions with brief written steps.',
            'Teach students friendly inclusion habits—waiting patiently when a peer speaks slowly, sharing notes willingly, and welcoming everyone into games.',
            'Arrange simple periodic vision and hearing check reminders with local health posts so treatable difficulties are caught early.',
            'Listen respectfully to parents of children with disabilities as knowledgeable partners about what supports calm participation.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Replacing pity with steady respect and expectation',
        },
        {
          type: 'paragraph',
          text: 'Students with diverse learning needs flourish when teachers and peers hold warm, realistic expectations rather than assuming they cannot participate. Allowing extra time for tasks or alternative ways to demonstrate knowledge focuses on genuine understanding.',
        },
        {
          type: 'quote',
          text: 'Accessible classrooms do not separate learners; they remove avoidable obstacles so everyone can learn side by side.',
          attribution: 'Inclusive Learning Guidance',
        },
        {
          type: 'paragraph',
          text: 'When neighborhoods prioritize safe walkways, respectful classmates, and practical classroom flexibility, more children remain connected to learning through every grade. For formal disability assessments, assistive devices, or specialized resource-class options, families should consult their municipal education unit and local health center.',
        },
      ],
    },
    ne: {
      title: 'विविध सिकाइ आवश्यकता भएका विद्यार्थीका लागि पहुँचयोग्य शिक्षण वातावरण',
      summary:
        'दृष्टि, श्रवण, हिँडडुल वा ध्यानसम्बन्धी भिन्नता भएका विद्यार्थीलाई कक्षाकोठा र पुस्तकालयमा सहज सहभागी गराउने सरल उपायहरू।',
      blocks: [
        {
          type: 'paragraph',
          text: 'दृष्टि, श्रवण, शारीरिक हिँडडुल, बोली वा ध्यान एकाग्रतामा भिन्नता भएका बालबालिकासहित टोलका हरेक विद्यार्थीको सहज सिकाइ वातावरणमा अधिकार हुन्छ। धेरैजसो अवरोध बालबालिकाको क्षमताले होइन, सामान्य भौतिक वा संवादगत कठिनाइले सिर्जना हुन्छ—जस्तै र्‍याम्पबिनाको अग्लो सिँढी, कालोपाटीमा कम उज्यालो, लिखित सारांशबिना छिटो बोलिने निर्देशन वा खेलमैदानमा गरिने जिस्क्याइ। साना र कम खर्चिला सुधारहरूले पूरै कक्षाको सिकाइ सहज बनाउँदै हरेक विद्यार्थीको सम्मान जोगाउँछन्। औपचारिक अपाङ्गता मूल्याङ्कन र विशेष सहायक सामग्रीसम्बन्धी व्यवस्था स्थानीय तह र स्वास्थ्य मापदण्डअनुसार गरिन्छ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'सामान्य कक्षाकोठामा गर्न सकिने व्यावहारिक सुधार',
        },
        {
          type: 'paragraph',
          text: 'पहुँचयोग्य शिक्षणको सुरुवात ध्यानपूर्वक अवलोकन र सिकाइ तरिकामा सामान्य लचकताबाट हुन्छ। कम देख्ने वा कम सुन्ने विद्यार्थीलाई अगाडि उज्यालो आउने र बोल्ने व्यक्तिको अनुहार स्पष्ट देखिने स्थानमा राख्दा बुझाइमा तुरुन्तै सुधार आउँछ। मौखिक व्याख्यासँगै पाटीमा ठूला र स्पष्ट अक्षरमा मुख्य बुँदा लेखिदिँदा श्रवण कठिनाइ भएका र नयाँ भाषा सिक्दै गरेका दुवैथरी विद्यार्थीलाई सहज हुन्छ। डेस्कबीचको बाटो झोला वा सामग्री नराखी खुला राख्दा बैसाखी वा ह्विलचियर प्रयोग गर्ने विद्यार्थी सुरक्षित रूपमा आवतजावत गर्न सक्छन्।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'विद्यालय र समुदायले अपनाउन सक्ने सरल कदम',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'विद्यालय र पठन कक्षको मर्मत वा निर्माण गर्दा प्रवेशद्वार र शौचालयमा समात्ने बारसहितको सहज र्‍याम्प बनाउने योजना राख्नुहोस्।',
            'कक्षाकोठाको पाटीमा पर्याप्त उज्यालो सुनिश्चित गर्नुहोस् र मौखिक गृहकार्य निर्देशनसँगै छोटो लिखित चरण पनि दिनुहोस्।',
            'विद्यार्थीहरूलाई बिस्तारै बोल्ने साथीको कुरा धैर्यपूर्वक सुन्न, कापी साझेदारी गर्न र खेलमा सबैलाई सामेल गर्न सिकाउनुहोस्।',
            'स्थानीय स्वास्थ्य चौकीसँग समन्वय गरी विद्यार्थीको नियमित आँखा र कान जाँच गराउन अभिभावकलाई सम्झाउनुहोस्।',
            'विशेष आवश्यकता भएका बालबालिकाका अभिभावकको अनुभवलाई सम्मानपूर्वक सुनेर कक्षाको सहजतामा उपयोग गर्नुहोस्।',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'दया होइन, सम्मान र सकारात्मक अपेक्षा',
        },
        {
          type: 'paragraph',
          text: 'विविध सिकाइ आवश्यकता भएका विद्यार्थीले सिक्न सक्दैनन् भनी पन्छाउनुको सट्टा स्नेहपूर्ण र यथार्थपरक अपेक्षा राख्दा उनीहरूको आत्मविश्वास बढ्छ। लेख्न वा बोल्न अलि बढी समय दिनुले उनीहरूको वास्तविक बुझाइ प्रकट गर्न मद्दत गर्छ।',
        },
        {
          type: 'quote',
          text: 'पहुँचयोग्य कक्षाकोठाले विद्यार्थीलाई छुट्याउँदैन; बरु सँगै सिक्न बाधक बनेका अनावश्यक पर्खालहरू हटाउँछ।',
          attribution: 'समावेशी सिकाइ मार्गदर्शन',
        },
        {
          type: 'paragraph',
          text: 'समुदायले सुरक्षित बाटो, सहयोगी सहपाठी र लचिलो कक्षा वातावरण निर्माण गर्दा सबै बालबालिका शिक्षामा जोडिइरहन पाउँछन्। औपचारिक अपाङ्गता परिचय, सहायक उपकरण वा स्रोत कक्षासम्बन्धी सुविधाका लागि परिवारले स्थानीय शिक्षा शाखा र स्वास्थ्य संस्थासँग परामर्श लिनुपर्दछ।',
        },
      ],
    },
  }),
];
