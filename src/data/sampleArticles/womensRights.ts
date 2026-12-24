import { buildSampleArticle } from './articleBuilder';

const IMG_SCALES = '/src/assets/images/cat_womens_rights_1798090214138.jpg';
const IMG_LEDGER = '/src/assets/images/art_womens_civic_participation_1798108474500.jpg';

const ALT_SCALES = {
  en: 'Flat woodblock illustration of balanced scales and rhododendrons inside a woven Nepali dhaka border.',
  ne: 'ढाका बुट्टाको किनाराभित्र सन्तुलित तराजु र लालीगुराँसको समतल चित्रण।',
};

const ALT_LEDGER = {
  en: 'Flat woodblock illustration of a woven Nepali dhaka shuttle beside a meeting ledger and rhododendron branch.',
  ne: 'बैठक अभिलेख किताब, ढाका बुन्ने तानको सामग्री र लालीगुराँसको समतल चित्रण।',
};

/** 10 bilingual sample articles for Women's Rights and Gender Equality. */
export const WOMENS_RIGHTS_ARTICLES = [
  buildSampleArticle({
    id: 'preview-art-wr-1',
    slug: 'equal-voice-in-community-life',
    categorySlug: 'womens-rights',
    tagSlugs: ['rights', 'governance'],
    authorName: 'Kopila Shrestha',
    isFeatured: true,
    coverImagePath: IMG_SCALES,
    coverImageAlt: ALT_SCALES,
    publishedAt: '2026-11-19T04:00:00Z',
    en: {
      title: 'Advancing Equal Voice and Opportunity in Community Life',
      summary:
        'Practical steps for welcoming equal participation across ward planning meetings, school committees, and family decisions.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Respectful participation in household decisions, community committees, and public forums strengthens fairness for everyone across Nepal. When neighborhoods make space for women, young adults, elders, and marginalized residents to speak without interruption, local infrastructure, water supply plans, and school initiatives serve families far more accurately. Too often, decisions made without half the community’s perspective overlook daily realities such as safe footpaths, clinic hours, or lighting around public taps. This educational brief outlines constructive community practices; for binding legal procedures or official entitlements, readers should consult verified municipal legal desks or published official statutes.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'From formal seats to genuine influence',
        },
        {
          type: 'paragraph',
          text: 'True inclusion goes well beyond adding a signature to an attendance register at the end of a meeting. Genuine participation means sharing agendas beforehand in plain language, inviting questions patiently, and recording diverse viewpoints respectfully in meeting minutes. In many community forest groups, water-user committees, and parent associations, scheduling meetings at mid-morning or early afternoon allows caregivers and working women to contribute thoughtfully without rushing home before dusk.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Practical ways to encourage equal voice',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'Invite women, young adults, and senior residents equally into ward planning discussions, school committees, and consumer user groups.',
            'Circulate simple meeting notes or spoken summaries two days ahead so participants can prepare suggestions calmly.',
            'Hold neighborhood gatherings at accessible, well-lit venues and times that accommodate caregiving and daily work.',
            'Ensure shared household records—citizenship copies, bank passbooks, and cooperative documents—remain transparent and clearly explained.',
            'Recognize unpaid care and agricultural labor as essential household contributions when families plan budgets and time.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Modeling dignity in everyday conversation',
        },
        {
          type: 'paragraph',
          text: 'Everyday habits set the tone for community culture. Listening calmly when a woman proposes a practical idea, crediting her suggestion openly, and discouraging mocking remarks during public meetings create spaces where new leaders step forward steadily.',
        },
        {
          type: 'quote',
          text: 'Communities make steadier, fairer decisions when every adult voice is welcomed and heard with dignity.',
          attribution: 'Civic Inclusion Practice Note',
        },
        {
          type: 'paragraph',
          text: 'Balanced participation strengthens accountability and mutual trust across generations. Residents seeking formal advice regarding local judicial committees, representational procedures, or civil rights protections should consult their municipal legal facilitation desk or recognized legal aid offices.',
        },
      ],
    },
    ne: {
      title: 'सामुदायिक जीवनमा समान आवाज र अवसरको प्रवर्द्धन',
      summary:
        'वडा तहका बैठक, विद्यालय समिति र पारिवारिक निर्णयमा समान तथा मर्यादित सहभागिता प्रवर्द्धन गर्ने व्यावहारिक कदमहरू।',
      blocks: [
        {
          type: 'paragraph',
          text: 'घरायसी निर्णय, सामुदायिक समिति र सार्वजनिक मञ्चहरूमा सम्मानजनक सहभागिताले नेपालका हरेक समुदायमा न्याय र सन्तुलन बलियो बनाउँछ। जब टोलबस्तीले महिला, युवा, ज्येष्ठ नागरिक र पछाडि पारिएका सबैको विचारलाई धैर्यपूर्वक सुन्ने वातावरण बनाउँछ, तब खानेपानी योजना, बाटो निर्माण र विद्यालय सुधारका निर्णयहरू अझ व्यावहारिक हुन्छन्। समुदायको आधा जनसंख्याको अनुभव नसमेटिँदा सुरक्षित पैदल मार्ग, स्वास्थ्य चौकीको समय वा सार्वजनिक धारामा बत्तीजस्ता आधारभूत आवश्यकता ओझेलमा पर्न सक्छन्। यो लेख सामुदायिक सचेतनाका सामान्य अभ्यासमा केन्द्रित छ; बाध्यकारी कानुनी प्रक्रिया वा अधिकारका लागि स्थानीय न्यायिक समिति वा आधिकारिक कानुनी पाठ हेर्नुपर्दछ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'उपस्थितिपुस्तिकामा हस्ताक्षरभन्दा माथि अर्थपूर्ण सहभागिता',
        },
        {
          type: 'paragraph',
          text: 'साँचो समावेशिता बैठक सकिने बेला केवल हस्ताक्षर थप्नु मात्र होइन। अर्थपूर्ण सहभागिताको अर्थ बैठकका विषयवस्तु पहिल्यै सरल भाषामा जानकारी गराउनु, प्रश्न सोध्न समय दिनु र विविध विचारलाई निर्णय पुस्तिकामा इमानदारीपूर्वक लेख्नु हो। सामुदायिक वन समूह, खानेपानी उपभोक्ता समिति र अभिभावक संघहरूले घरको काम र हेरचाहको समय विचार गरी अनुकूल समयमा बैठक राख्दा महिलाहरूको सक्रिय योगदान सहज रूपमा बढ्छ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'समान आवाज प्रवर्द्धन गर्ने व्यावहारिक उपाय',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'वडा योजना बैठक, उपभोक्ता समिति र विद्यालय व्यवस्थापन छलफलमा महिला, युवा र ज्येष्ठ सदस्यको समान सहभागिता प्रोत्साहित गर्नुहोस्।',
            'सहभागीहरूले विचार तयार पार्न सकून् भनी बैठकको विषयसूची दुई दिनअघि नै सरल भाषामा वा मौखिक रूपमा साझा गर्नुहोस्।',
            'कामकाजी तथा हेरचाहको जिम्मेवारी भएका सदस्यहरू समेत सहज रूपमा पुग्न सक्ने सुरक्षित स्थान र समयमा बैठक राख्नुहोस्।',
            'नागरिकता प्रमाणपत्र, बैंक अभिलेख र सहकारी वा सम्पत्तिसम्बन्धी महत्त्वपूर्ण कागजातबारे परिवारभित्र स्पष्ट जानकारी र पहुँच राख्नुहोस्।',
            'पारिवारिक बजेट र समय योजना बनाउँदा घरभित्रको हेरचाह र कृषि श्रमको महत्त्वलाई समान रूपमा कदर गर्नुहोस्।',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'दैनिक संवादमा मर्यादाको उदाहरण',
        },
        {
          type: 'paragraph',
          text: 'साधारण दैनिक व्यवहारले नै समुदायको संस्कृति निर्माण गर्छ। बैठकमा कुनै महिलाले राखेको व्यावहारिक सुझावलाई ध्यानपूर्वक सुन्ने, त्यसको श्रेय खुलेर दिने र खिसिट्युरी गर्ने प्रवृत्तिलाई रोक्ने बानीले नयाँ नेतृत्वलाई अघि बढ्न हौसला दिन्छ।',
        },
        {
          type: 'quote',
          text: 'हरेक वयस्क सदस्यको आवाजलाई मर्यादाका साथ सुनिँदा सामुदायिक निर्णयहरू अझ दिगो र निष्पक्ष हुन्छन्।',
          attribution: 'नागरिक समावेशिता अभ्यास नोट',
        },
        {
          type: 'paragraph',
          text: 'सन्तुलित सहभागिताले समुदायमा जवाफदेहिता र आपसी विश्वास बढाउँछ। स्थानीय न्यायिक समिति, प्रतिनिधित्व नियम वा नागरिक अधिकारसम्बन्धी औपचारिक परामर्शका लागि सम्बन्धित नगरपालिकाको कानुनी सहायता कक्ष वा आधिकारिक निकायमा सम्पर्क गर्नुपर्दछ।',
        },
      ],
    },
  }),

  buildSampleArticle({
    id: 'preview-art-wr-2',
    slug: 'womens-economic-participation-and-shared-decisions',
    categorySlug: 'womens-rights',
    tagSlugs: ['rights', 'community'],
    authorName: 'Anjana Poudel',
    coverImagePath: IMG_LEDGER,
    coverImageAlt: ALT_LEDGER,
    publishedAt: '2026-11-14T04:00:00Z',
    en: {
      title: 'Transparent Bookkeeping and Economic Confidence for Women',
      summary:
        'Why written cooperative records, financial literacy, and respectful household dialogue support lasting economic independence.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Financial clarity and fair opportunity allow women farmers, artisans, shopkeepers, and salaried workers across Nepal to participate confidently in local economies. Across hills and plains, women’s savings groups and neighborhood cooperatives serve as vital anchors for household stability, emergency funds, and small business starts. When financial terms are documented plainly and shared decisions happen respectfully inside families, everyone gains security. The guidance below shares everyday organizational habits while distinguishing general financial awareness from formal legal or banking compliance requirements.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Why written records protect trust inside cooperatives',
        },
        {
          type: 'paragraph',
          text: 'Informal verbal promises often cause confusion months later when interest amounts, repayment dates, or shared equipment fees are recalled differently. Keeping neat, dated passbooks, dual-signed receipts, and simple monthly balance summaries displayed during group meetings eliminates guesswork and builds trust among members. Learning how to read interest schedules, verify total repayment costs, and compare formal financial options empowers members to borrow responsibly rather than feeling rushed into costly informal loans.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Building transparent economic habits',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Maintain written receipts, updated individual passbooks, and clear written agreements inside community savings groups and cooperatives.',
            'Share notices on digital banking safety, mobile wallet PIN privacy, and bookkeeping workshops widely across neighborhood women’s networks.',
            'Discuss shared household budgets openly so both paid earnings and essential unpaid care work are respected in family planning.',
            'Keep copies of personal identity documents, bank account details, and enterprise registrations safely stored in one’s own name.',
            'Read all contract clauses slowly—with a trusted advisor if needed—before signing guarantee forms or loan commitments.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Safeguarding digital accounts and PINs',
        },
        {
          type: 'paragraph',
          text: 'Mobile banking and QR payments save travel time, yet sharing one-time passcodes or debit PINs with acquaintances or intermediaries exposes savings to misuse. Never share account passcodes over phone calls, and contact your recognized financial institution directly if an unfamiliar transaction appears.',
        },
        {
          type: 'quote',
          text: 'Clear receipts and open household conversations turn small savings into lasting family resilience.',
          attribution: 'Economic Literacy Note',
        },
        {
          type: 'paragraph',
          text: 'Practical bookkeeping confidence benefits women, families, and entire local markets alike. Before entering formal credit contracts, business registrations, or cooperative bylaws, always verify official documents with registered financial institutions or local municipal cooperative desks.',
        },
      ],
    },
    ne: {
      title: 'महिलाका लागि पारदर्शी लेखा र आर्थिक आत्मनिर्भरताको अभ्यास',
      summary:
        'सहकारीमा लिखित अभिलेख, वित्तीय सचेतना र पारिवारिक संवादले कसरी दीर्घकालीन आर्थिक स्वावलम्बन बलियो बनाउँछ।',
      blocks: [
        {
          type: 'paragraph',
          text: 'आर्थिक स्पष्टता र समान अवसरले महिला उद्यमी, कृषक, कालिगढ तथा श्रमिकहरूलाई नेपालको स्थानीय अर्थतन्त्रमा आत्मविश्वासका साथ सहभागी हुन मद्दत गर्छ। गाउँ र सहरका महिला बचत समूह र सहकारीहरूले घरायसी स्थिरता, आपतकालीन बचत र साना उद्यम सुरु गर्न महत्त्वपूर्ण आधार प्रदान गर्छन्। जब वित्तीय सर्तहरू स्पष्ट लिखित रूपमा राखिन्छन् र परिवारभित्र सम्मानजनक सल्लाहमा खर्चको निर्णय हुन्छ, तब सबै सदस्य सुरक्षित महसुस गर्छन्। यहाँ दिइएका सुझावहरू सामान्य आर्थिक सचेतनाका लागि मात्र हुन् र औपचारिक बैंकिङ वा सहकारी नियमका लागि सम्बन्धित आधिकारिक निकायको विवरण हेर्नुपर्दछ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'लिखित अभिलेखले सहकारीमा विश्वास कसरी जोगाउँछ',
        },
        {
          type: 'paragraph',
          text: 'मौखिक सहमतिमा मात्र भर पर्दा महिनौँपछि ब्याजदर, किस्ता मिति वा साझा शुल्कबारे मतभेद उत्पन्न हुन सक्छ। सफा मिति सहितको पासबुक, दुवै पक्षको हस्ताक्षर भएको रसिद र मासिक बैठकमा देखाइने सरल आय–व्यय विवरणले शङ्का हटाउँछ र समूहको एकता बलियो बनाउँछ। ब्याज गणना, कुल तिर्नुपर्ने रकम र औपचारिक वित्तीय विकल्प तुलना गर्न सिक्दा सदस्यहरूले हतारमा महँगो अनौपचारिक ऋण लिनुपर्ने बाध्यताबाट जोगिन्छन्।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'पारदर्शी आर्थिक अभ्यास विकास गर्ने तरिका',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'सामुदायिक बचत समूह र सहकारीमा लिखित रसिद, अद्यावधिक पासबुक र स्पष्ट सम्झौता अभिलेख नियमित राख्नुहोस्।',
            'डिजिटल बैंकिङ सुरक्षा, मोबाइल वालेट पिन गोपनीयता र खातापाता तालिमका सूचनाहरू स्थानीय महिला समूहमा व्यापक रूपमा साझा गर्नुहोस्।',
            'परिवारभित्रको घरायसी श्रम र आय–व्यय निर्णयलाई सम्मानजनक संवादसहित पारदर्शी रूपमा व्यवस्थापन गर्नुहोस्।',
            'आफ्नो नामको बैंक खाता विवरण, परिचयपत्रको प्रतिलिपि र व्यवसाय दर्तासम्बन्धी कागजात सुरक्षित रूपमा आफैँसँग राख्नुहोस्।',
            'कुनै पनि ऋण वा जमानी कागजमा हस्ताक्षर गर्नुअघि विश्वसनीय व्यक्तिसँग सल्लाह गरी सबै सर्त राम्ररी पढ्नुहोस्।',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'डिजिटल खाता र पिन सुरक्षामा सतर्कता',
        },
        {
          type: 'paragraph',
          text: 'मोबाइल बैंकिङ र क्यूआर भुक्तानीले समय बचाउँछ, तर एकपटक आउने ओटीपी कोड वा पिन नम्बर अरूलाई दिँदा बचत जोखिममा पर्न सक्छ। फोनमार्फत कसैले माग्दैमा खाताको गोप्य कोड कहिल्यै नदिनुहोस् र शङ्कास्पद कारोबार देखिएमा सिधै सम्बन्धित बैंक वा वित्तीय संस्थामा खबर गर्नुहोस्।',
        },
        {
          type: 'quote',
          text: 'स्पष्ट रसिद र परिवारभित्रको खुला संवादले सानो बचतलाई पनि दिगो आर्थिक सुरक्षामा रूपान्तरण गर्छ।',
          attribution: 'वित्तीय सचेतना नोट',
        },
        {
          type: 'paragraph',
          text: 'व्यावहारिक लेखा ज्ञानले महिला, परिवार र स्थानीय बजार सबैलाई बलियो बनाउँछ। औपचारिक ऋण सम्झौता, व्यवसाय दर्ता वा सहकारी नियमसम्बन्धी आधिकारिक जानकारीका लागि सधैँ दर्तावाल वित्तीय संस्था र स्थानीय तहको सहकारी शाखासँग परामर्श लिनुपर्दछ।',
        },
      ],
    },
  }),

  buildSampleArticle({
    id: 'preview-art-wr-3',
    slug: 'shared-care-responsibilities-in-households',
    categorySlug: 'womens-rights',
    tagSlugs: ['rights', 'community'],
    authorName: 'Meena Rai',
    coverImagePath: IMG_SCALES,
    coverImageAlt: ALT_SCALES,
    publishedAt: '2026-11-09T04:00:00Z',
    en: {
      title: 'Sharing Care Work and Household Responsibilities Fairly',
      summary:
        'How dividing cooking, water collection, elder care, and child support equitably frees time for education, rest, and community voice.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Every home across Nepal runs on essential daily care work—preparing meals, fetching water, cleaning living spaces, tending livestock, caring for older relatives, and guiding children through schoolwork. When those responsibilities fall almost entirely on women and daughters, little energy or time remains for rest, skill training, cooperative leadership, or health checkups. Fairly sharing household chores is not about importing unfamiliar customs; it is about mutual care and respect inside families so every member can stay healthy and pursue opportunities. This note offers everyday family reflections rather than formal legal guidance.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Making invisible labor visible in family conversations',
        },
        {
          type: 'paragraph',
          text: 'Because household tasks repeat quietly every morning and night, family members who spend their day outside often underestimate how many hours cooking, washing, and caregiving demand. Talking calmly over a weekly meal about everyone’s daily schedule helps reveal imbalances without accusation. When fathers, brothers, and sons cook dinner occasionally, escort elders to clinics, or review children’s notebooks, daughters gain equal study hours and mothers gain breathing space for rest and livelihood planning.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Simple steps households can try together',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'Teach sons and daughters the same everyday skills—making tea, cooking basic meals, mending clothes, and organizing rooms.',
            'Rotate early morning water, cleaning, and kitchen chores fairly so no single person wakes earliest and sleeps last every day.',
            'Support mothers’ attendance at community meetings or health appointments by having other adults cover childcare smoothly.',
            'Encourage men in the family to attend school parent meetings and pediatric checkups alongside mothers.',
            'Value rest and recovery time equally for caregivers, elders, and income earners within the home.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Raising cooperative future generations',
        },
        {
          type: 'paragraph',
          text: 'Children absorb far more from what they see at home than from lectures. Seeing parents treat housework as shared life skill rather than gender duty teaches both boys and girls practical independence and empathy.',
        },
        {
          type: 'quote',
          text: 'A home feels lighter and fairer when the work of caring for each other belongs to everyone under its roof.',
          attribution: 'Household Fairness Note',
        },
        {
          type: 'paragraph',
          text: 'Balanced care responsibilities strengthen family harmony while opening space for women’s health, education, and civic voice. Families seeking local community dialogue forums or support programs may inquire with their ward social development desk or recognized community organizations.',
        },
      ],
    },
    ne: {
      title: 'घरपरिवारमा हेरचाह र घरायसी जिम्मेवारीको न्यायोचित बाँडफाँड',
      summary:
        'खाना पकाउने, पानी ल्याउने, ज्येष्ठ नागरिक सेवा र बालबालिका स्याहारमा समान सहकार्यले कसरी शिक्षा र आरामको अवसर बढाउँछ।',
      blocks: [
        {
          type: 'paragraph',
          text: 'नेपालका हरेक घरपरिवार दैनिक हेरचाहको श्रममा चल्छन्—खाना पकाउनु, पानी भर्नु, सरसफाइ गर्नु, पशुचौपाया स्याहार्नु, ज्येष्ठ नागरिकको सेवा गर्नु र बालबालिकालाई पढ्न सघाउनु। तर जब यी सबै जिम्मेवारी लगभग पूरै महिला र छोरीहरूको काँधमा मात्र पर्छन्, तब उनीहरूसँग आराम, सीप तालिम, सामुदायिक नेतृत्व वा स्वास्थ्य जाँचका लागि समय नै बाँकी रहँदैन। घरायसी कामको न्यायोचित बाँडफाँड भन्नाले घरभित्र आपसी माया, सम्मान र सहयोगको संस्कृति बलियो बनाउनु हो। यहाँ प्रस्तुत विचारहरू सामान्य पारिवारिक सचेतनाका लागि हुन् र कुनै औपचारिक कानुनी व्यवस्थाको सट्टा होइनन्।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'नदेखिने घरायसी श्रमलाई पारिवारिक संवादमा ल्याउने',
        },
        {
          type: 'paragraph',
          text: 'भान्सा र हेरचाहका कामहरू बिहानदेखि रातिसम्म निरन्तर दोहोरिने भएकाले बाहिर काम गर्ने सदस्यले त्यसमा लाग्ने वास्तविक समय र थकान कम आकलन गर्न सक्छन्। दोषारोपण नगरी शान्तसँग परिवारका सबै सदस्यको दैनिक तालिकाबारे कुराकानी गर्दा असमानता सहजै देखिन्छ। जब बुबा, दाजुभाइ र छोराहरूले पनि कहिलेकाहीँ खाना पकाउँछन्, ज्येष्ठ सदस्यलाई स्वास्थ्य चौकी लैजान्छन् वा नानीबाबुको कापी हेरिदिन्छन्, तब छोरीले पढ्ने समय र आमाले विश्राम तथा उद्यमको अवसर पाउँछन्।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'परिवारले सँगै अपनाउन सक्ने सरल अभ्यास',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'छोरा र छोरी दुवैलाई चिया पकाउने, सरल खाना बनाउने, कपडा मिलाउने र कोठा सफा राख्ने जीवनोपयोगी सीप सिकाउनुहोस्।',
            'बिहानको पानी, सफाइ र भान्साको काम आलोपालो मिलाउनुहोस् ताकि सधैँ एकै व्यक्तिले सबैभन्दा पहिले उठेर अन्तिममा सुत्न नपरोस्।',
            'आमा सामुदायिक बैठक वा स्वास्थ्य जाँचमा जाँदा घरका अन्य वयस्क सदस्यले बालबालिकाको हेरचाह सहजै सम्हाल्नुहोस्।',
            'विद्यालयको अभिभावक बैठक र बाल खोप वा स्वास्थ्य जाँचमा बुबाहरूको सक्रिय सहभागितालाई पनि स्वाभाविक बनाउनुहोस्।',
            'परिवारभित्र कमाउने सदस्यसरह हेरचाह गर्ने सदस्यको आराम र स्वास्थ्य समयलाई पनि उत्तिकै महत्त्व दिनुहोस्।',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'सहयोगी भावी पुस्ताको निर्माण',
        },
        {
          type: 'paragraph',
          text: 'बालबालिकाले उपदेशभन्दा बढी घरमा देखिने व्यवहारबाट सिक्छन्। घरका सबैले भान्सा र हेरचाहमा मिलेर काम गरेको देख्दा छोरा र छोरी दुवैमा आत्मनिर्भरता र समानुभूति विकास हुन्छ।',
        },
        {
          type: 'quote',
          text: 'एउटै छानामुनि एकअर्काको हेरचाह गर्ने जिम्मेवारी सबैले बाँडेर लिँदा घर अझ हलुका र न्यायपूर्ण बन्छ।',
          attribution: 'पारिवारिक समता नोट',
        },
        {
          type: 'paragraph',
          text: 'सन्तुलित घरायसी जिम्मेवारीले पारिवारिक सद्भाव बढाउनुका साथै महिलाको स्वास्थ्य, शिक्षा र नागरिक सहभागिताका लागि बाटो खोल्छ। सामुदायिक संवाद कार्यक्रमबारे जानकारी लिन स्थानीय वडाको सामाजिक विकास शाखा वा मान्यताप्राप्त समुदायिक संस्थामा सम्पर्क गर्न सकिन्छ।',
        },
      ],
    },
  }),

  buildSampleArticle({
    id: 'preview-art-wr-4',
    slug: 'respectful-and-safe-workplaces-for-women',
    categorySlug: 'womens-rights',
    tagSlugs: ['rights', 'safety'],
    authorName: 'Srijana Karki',
    coverImagePath: IMG_LEDGER,
    coverImageAlt: ALT_LEDGER,
    publishedAt: '2026-11-04T04:00:00Z',
    en: {
      title: 'Building Safe, Respectful Workplaces Across Formal and Informal Sectors',
      summary:
        'Everyday workplace dignity standards, transparent wage records, safe commuting, and respectful complaint pathways.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Women work across every corner of Nepal’s economy—from schools, hospitals, and municipal offices to farms, construction sites, weaving workshops, tea gardens, and retail markets. Regardless of whether work takes place in a registered office or a neighborhood workshop, every worker deserves timely fair pay, clean sanitation facilities, respectful speech, and freedom from intimidation. Encouraging dignity in workplaces benefits employers and employees alike by creating steady, reliable teams. This educational guide describes general workplace fairness norms; for statutory labor rights, formal complaint mechanisms, or enforcement procedures, consult official labor offices or legal aid channels.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Everyday pillars of a respectful work environment',
        },
        {
          type: 'paragraph',
          text: 'Safety and dignity show up in concrete, practical arrangements. Having separate, lockable, well-lit restrooms and access to clean drinking water protects worker health throughout the shift. Clear written or plainly agreed expectations around working hours, overtime notice, and paydays prevent quiet wage disputes. Equally vital is maintaining a culture where unwanted comments, personal insults, or pressure tied to keeping one’s job are treated clearly as unacceptable rather than brushed aside as harmless banter.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Practical steps for safer, fairer workplaces',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Provide clear written wage terms, transparent attendance logs, and equal pay for equal tasks performed.',
            'Maintain safe, clean, lockable restroom facilities and well-lit entry paths and shift-change areas.',
            'Designate a trusted, accessible focal contact where workers can raise safety or conduct concerns confidentially without retaliation.',
            'Plan dusk or evening shifts thoughtfully with safe local transport options or coordinated group departures.',
            'Encourage workers to keep personal copies of employment letters, payment slips, and emergency helpline contacts.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Supporting workers in informal and daily-wage settings',
        },
        {
          type: 'paragraph',
          text: 'Workers in seasonal agriculture, domestic work, or informal markets often lack printed contracts, making written wage diaries and peer solidarity especially protective. Recording hours worked and payments received in a small pocket notebook helps resolve honest misunderstandings calmly.',
        },
        {
          type: 'quote',
          text: 'Workplace dignity is built through fair pay, safe facilities, and clear boundaries enforced with consistency.',
          attribution: 'Workplace Respect Note',
        },
        {
          type: 'paragraph',
          text: 'When workplaces prioritize basic safety and transparent conduct, women stay employed longer and communities prosper together. Anyone experiencing serious workplace mistreatment, withheld wages, or unsafe conditions should contact official municipal labor desks, police help desks, or accredited legal assistance organizations for formal support.',
        },
      ],
    },
    ne: {
      title: 'औपचारिक र अनौपचारिक क्षेत्रमा महिलाका लागि सुरक्षित तथा मर्यादित कार्यस्थल',
      summary:
        'न्यायोचित पारिश्रमिक अभिलेख, सुरक्षित आवागमन, स्वच्छ सुविधा र सम्मानजनक कार्यवातावरण निर्माणका आधारभूत उपाय।',
      blocks: [
        {
          type: 'paragraph',
          text: 'नेपालको अर्थतन्त्रका हरेक क्षेत्रमा महिलाहरू सक्रिय छन्—विद्यालय, अस्पताल र कार्यालयदेखि कृषि, निर्माण, हस्तकला, चिया बगान र व्यापार व्यवसायसम्म। काम दर्तावाल संस्थामा होस् वा टोलको सानो कार्यशालामा, हरेक श्रमिकले समयमै उचित पारिश्रमिक, स्वच्छ शौचालय सुविधा, सम्मानजनक बोली र डररहित वातावरण पाउनु पर्दछ। सुरक्षित र मर्यादित कार्यस्थलले श्रमिक र रोजगारदाता दुवैका लागि विश्वासिलो कार्यवातावरण तयार पार्छ। यो लेख सामान्य कार्यस्थल सचेतनाका लागि हो; वैधानिक श्रम अधिकार, उजुरी प्रक्रिया वा कानुनी कारबाहीका लागि आधिकारिक श्रम कार्यालय वा कानुनी सहायता केन्द्रमा सम्पर्क गर्नुपर्दछ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'सम्मानजनक कार्यवातावरणका दैनिक आधारहरू',
        },
        {
          type: 'paragraph',
          text: 'सुरक्षा र मर्यादा ठूला प्रतिज्ञामा होइन, दैनिक व्यावहारिक व्यवस्थामा देखिन्छन्। कार्यस्थलमा सफा, उज्यालो र चुकुल लाग्ने छुट्टै शौचालय र पिउने पानीको व्यवस्थाले कामदारको स्वास्थ्य जोगाउँछ। कामको समय, अतिरिक्त कामको जानकारी र तलब मिति सुरुमै स्पष्ट हुँदा पारिश्रमिकसम्बन्धी विवाद घट्छ। साथै अनावश्यक टिप्पणी, अपमानजनक व्यवहार वा रोजगारीको डर देखाएर गरिने दबाबलाई ठट्टाका रूपमा नलिई अस्वीकार्य मान्ने स्पष्ट कार्यसंस्कृति आवश्यक हुन्छ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'सुरक्षित र निष्पक्ष कार्यस्थलका व्यावहारिक कदम',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'समान कामका लागि समान पारिश्रमिक, स्पष्ट सेवा सर्त र पारदर्शी हाजिरी तथा भुक्तानी अभिलेख राख्ने व्यवस्था गर्नुहोस्।',
            'कार्यस्थलमा सुरक्षित, सफा, चुकुल लाग्ने शौचालय र प्रवेशद्वार तथा बाटोमा पर्याप्त उज्यालो सुनिश्चित गर्नुहोस्।',
            'सुरक्षा वा दुर्व्यवहारसम्बन्धी गुनासो प्रतिशोधको डरबिना गोप्य रूपमा राख्न सकिने विश्वसनीय सम्पर्क व्यक्ति तोक्नुहोस्।',
            'साँझ वा रातिको सिफ्टमा काम गर्ने श्रमिकका लागि सुरक्षित यातायात वा सामूहिक प्रस्थानको समन्वय गर्नुहोस्।',
            'श्रमिकहरूलाई नियुक्ति पत्र, तलब रसिद र आपतकालीन सहयोग नम्बरहरूको प्रतिलिपि आफूसँग सुरक्षित राख्न प्रोत्साहित गर्नुहोस्।',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'अनौपचारिक तथा दैनिक ज्यालादारी क्षेत्रमा सजगता',
        },
        {
          type: 'paragraph',
          text: 'मौसमी कृषि, घरेलु श्रम वा साना बजारमा काम गर्ने धेरै श्रमिकसँग लिखित करार हुँदैन। काम गरेको दिन र बुझेको रकम सानो डायरीमा टिपोट गर्ने बानीले अनावश्यक हिसाबकिताबको अलमल कम गर्न सहयोग पुर्‍याउँछ।',
        },
        {
          type: 'quote',
          text: 'नियमित पारिश्रमिक, सुरक्षित सुविधा र स्पष्ट आचारसंहिताको पालनाबाट नै कार्यस्थलको मर्यादा स्थापित हुन्छ।',
          attribution: 'कार्यस्थल मर्यादा नोट',
        },
        {
          type: 'paragraph',
          text: 'जब कार्यस्थलमा आधारभूत सुरक्षा र सम्मानजनक व्यवहार सुनिश्चित हुन्छ, तब महिलाहरूको दीर्घकालीन सहभागिता बढ्छ र समुदाय समृद्ध बन्छ। गम्भीर श्रम शोषण, पारिश्रमिक रोक्का वा असुरक्षाको अवस्थामा आधिकारिक श्रम डेस्क, प्रहरी सहायता कक्ष वा मान्यताप्राप्त कानुनी सहायता संस्थामा तुरुन्त सम्पर्क गर्नुपर्दछ।',
        },
      ],
    },
  }),

  buildSampleArticle({
    id: 'preview-art-wr-5',
    slug: 'accessible-maternal-and-reproductive-health-information',
    categorySlug: 'womens-rights',
    tagSlugs: ['rights', 'community'],
    authorName: 'Bimala Gurung',
    coverImagePath: IMG_SCALES,
    coverImageAlt: ALT_SCALES,
    publishedAt: '2026-10-29T04:00:00Z',
    en: {
      title: 'Navigating Reliable Community Health Guidance for Women',
      summary:
        'Why regular checkups, clean menstrual hygiene, open family support, and verified health-post communication protect wellbeing.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Timely, accurate health information helps women make calm, informed choices throughout adolescence, adulthood, pregnancy, and older age. Across Nepal, stigma or hesitation around discussing menstrual hygiene, nutritional needs, maternal care, or screening checkups sometimes keeps families from asking trained health workers early questions. Encouraging respectful, judgment-free conversations at home and directing questions to local health posts and qualified clinicians supports healthier communities. This educational article offers general health awareness principles and does not replace personal medical advice, diagnosis, or clinical care from licensed professionals.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Replacing silence and myths with verified care',
        },
        {
          type: 'paragraph',
          text: 'In many neighborhoods, unverified remedies or rigid social taboos around menstruation and postpartum rest lead women to skip nutritious foods, avoid warm rest, or delay visiting clinics when warning symptoms appear. Normalizing menstruation as a healthy biological process—ensuring clean water, private sanitation, and adequate iron-rich meals—protects both school attendance and adult stamina. Likewise, accompanying expectant mothers calmly to routine antenatal checkups turns maternal care into a shared family commitment rather than a solitary burden.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Supportive household and community habits',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'Encourage girls and women to consult trained nurses, community health volunteers, or doctors rather than unverified social media remedies.',
            'Ensure clean private spaces, safe water, and hygienic supplies are available for menstrual care at home, school, and workplaces.',
            'Support balanced nutrition, rest, and reduced heavy lifting during pregnancy and recovery periods across the household.',
            'Keep a simple, private folder of clinic cards, immunization dates, and prescribed medication notes for regular checkups.',
            'Treat routine preventive health screenings respectfully so adults feel comfortable visiting local clinics before problems worsen.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Recognizing warning signs without delay',
        },
        {
          type: 'paragraph',
          text: 'During pregnancy or illness, sudden fever, severe pain, heavy bleeding, blurred vision, or persistent exhaustion should never wait for home rituals or rumors. Knowing the nearest birthing center, municipal health post hours, and emergency transport options ahead of time saves precious hours.',
        },
        {
          type: 'quote',
          text: 'Open family support and trustworthy health-post guidance keep everyday wellbeing within reach for every woman.',
          attribution: 'Community Health Awareness Note',
        },
        {
          type: 'paragraph',
          text: 'Dignified health literacy begins when families replace shame with accurate knowledge and mutual care. For any personal symptoms, family planning counseling, antenatal checkups, or clinical services, always consult qualified health professionals at recognized health posts, clinics, or hospitals.',
        },
      ],
    },
    ne: {
      title: 'महिलाका लागि भरपर्दो सामुदायिक स्वास्थ्य जानकारी र पहुँच',
      summary:
        'नियमित स्वास्थ्य जाँच, स्वच्छ महिनावारी अभ्यास, पारिवारिक सहयोग र स्वास्थ्य चौकीको सल्लाहले महिला स्वास्थ्य कसरी जोगाउँछ।',
      blocks: [
        {
          type: 'paragraph',
          text: 'समयमै प्राप्त सही स्वास्थ्य जानकारीले महिलालाई किशोरावस्था, वयस्क जीवन, गर्भावस्था र वृद्धावस्थामा सुरक्षित निर्णय लिन मद्दत गर्छ। महिनावारी सरसफाइ, पोषण, मातृ स्वास्थ्य र नियमित जाँचबारे लाज वा संकोच मान्दा कहिलेकाहीँ परिवारले तालिमप्राप्त स्वास्थ्यकर्मीसँग समयमै प्रश्न सोध्न हिचकिचाउने गर्छन्। घरभित्र सम्मानजनक र खुला संवाद बढाउनुका साथै स्थानीय स्वास्थ्य चौकी र दक्ष चिकित्सकको सल्लाह लिनु नै स्वस्थ जीवनको भरपर्दो बाटो हो। यो लेख सामान्य स्वास्थ्य सचेतनामा आधारित छ र चिकित्सकीय सल्लाह वा उपचारको विकल्प होइन।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'मौनता र भ्रमलाई प्रमाणित स्वास्थ्य हेरचाहले प्रतिस्थापन गर्ने',
        },
        {
          type: 'paragraph',
          text: 'महिनावारी वा सुत्केरी अवस्थाबारे प्रचलित कतिपय गलत धारणाले महिलालाई पोसिलो खाना, न्यानो आराम र स्वास्थ्य जाँचबाट वञ्चित गर्न सक्छ। महिनावारीलाई स्वाभाविक जैविक प्रक्रियाका रूपमा स्वीकार्दै सफा पानी, सुरक्षित शौचालय र सन्तुलित आहार सुनिश्चित गर्नाले किशोरी र महिलाको स्वास्थ्य र आत्मविश्वास दुवै जोगिन्छ। त्यसैगरी गर्भवती महिलालाई नियमित गर्भजाँचमा परिवारका सदस्यले साथ लिएर जाँदा मातृ हेरचाह साझा पारिवारिक दायित्व बन्छ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'परिवार र समुदायले अपनाउन सक्ने सहयोगी बानी',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'सामाजिक सञ्जालका अपुष्ट घरेलु उपायभन्दा तालिमप्राप्त नर्स, महिला स्वास्थ्य स्वयंसेविका र चिकित्सकको सल्लाह लिन प्रोत्साहित गर्नुहोस्।',
            'घर, विद्यालय र कार्यस्थलमा स्वच्छ महिनावारी हेरचाहका लागि सफा पानी, गोप्य स्थान र सुरक्षित सामग्रीको व्यवस्था राख्नुहोस्।',
            'गर्भावस्था र सुत्केरी अवस्थामा पोसिलो खाना, पर्याप्त आराम र गह्रौँ भारी कम गर्ने विषयमा पूरै परिवारले सहयोग गर्नुहोस्।',
            'नियमित जाँच, खोप मिति र चिकित्सकको पुर्जा सुरक्षित राख्न घरमा एउटा सफा स्वास्थ्य फाइल तयार राख्नुहोस्।',
            'समस्या जटिल हुनुअघि नै स्थानीय स्वास्थ्य संस्थामा नियमित जाँच गराउने बानीलाई सामान्य र मर्यादित बनाउनुहोस्।',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'खतराका संकेत देखिँदा ढिलाइ नगर्ने सजगता',
        },
        {
          type: 'paragraph',
          text: 'गर्भावस्था वा सामान्य अवस्थामा पनि उच्च ज्वरो, अत्यधिक दुखाइ, असामान्य रक्तस्राव, आँखा धमिलो हुनु वा अत्यधिक कमजोरी देखिएमा झारफुक वा हल्लामा समय नबिताई तुरुन्तै नजिकको स्वास्थ्य संस्थामा पुर्‍याउनु पर्दछ। नजिकको बर्थिङ सेन्टर र आपतकालीन यातायातको जानकारी पहिल्यै राख्नु उपयोगी हुन्छ।',
        },
        {
          type: 'quote',
          text: 'परिवारको खुला साथ र स्वास्थ्य संस्थाको विश्वसनीय सल्लाहले हरेक महिलाको दैनिक स्वास्थ्य सुरक्षित बनाउँछ।',
          attribution: 'सामुदायिक स्वास्थ्य सचेतना नोट',
        },
        {
          type: 'paragraph',
          text: 'संकोचको सट्टा सही ज्ञान र आपसी हेरचाह अपनाउँदा महिलाको जीवनस्तर र स्वास्थ्यमा सकारात्मक सुधार आउँछ। व्यक्तिगत स्वास्थ्य समस्या, परिवार नियोजन परामर्श वा नियमित क्लिनिकल जाँचका लागि सधैँ मान्यताप्राप्त स्वास्थ्य चौकी, क्लिनिक वा अस्पतालका दक्ष स्वास्थ्यकर्मीसँग परामर्श लिनुपर्दछ।',
        },
      ],
    },
  }),

  buildSampleArticle({
    id: 'preview-art-wr-6',
    slug: 'keeping-personal-and-property-records-organized',
    categorySlug: 'womens-rights',
    tagSlugs: ['rights', 'governance'],
    authorName: 'Suman Adhikari',
    coverImagePath: IMG_LEDGER,
    coverImageAlt: ALT_LEDGER,
    publishedAt: '2026-10-24T04:00:00Z',
    en: {
      title: 'Organizing Personal Identity, Banking, and Ownership Documents Safely',
      summary:
        'Practical recordkeeping steps helping women maintain personal copies of vital identity, marriage, banking, and asset documents.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Clear personal documentation protects access to education, banking, healthcare, public services, and fair household security. Across Nepal, women sometimes discover too late during emergencies, migration, or family transitions that vital certificates were kept exclusively in someone else’s folder or misspelled across records. Keeping organized personal copies of identity, civil registration, and financial papers is a straightforward practical safeguard for every adult. This informational guide explains general recordkeeping habits; formal registration rules, civil certificate corrections, and ownership laws are governed exclusively by official municipal and land-administration statutes.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Why consistent names and clear copies matter',
        },
        {
          type: 'paragraph',
          text: 'Even a minor spelling difference between a citizenship certificate, a bank account, and a child’s birth registration can cause frustrating delays at service counters. Reviewing vital papers calmly while life is steady gives families time to spot errors early and keep clear photocopies stored safely. Knowing where original documents are kept—and maintaining one’s own weatherproof sleeve of certified copies—ensures adults can access public offices and banks independently without waiting on intermediaries.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Checklist for personal document preparedness',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Keep citizenship, marriage registration, children’s birth certificates, and educational transcripts together in a dry, labeled household folder.',
            'Check spelling of full names and dates calmly across all documents and inquire at the ward office early if corrections are needed.',
            'Hold personal bank or cooperative accounts in your own name and review passbook entries periodically.',
            'Store clear scanned photographs or backups safely with trusted family records without sharing files publicly online.',
            'Before signing property, power-of-attorney, or transfer papers, ask a trusted independent advisor or municipal legal desk to explain every section.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Never handing original documents blindly to strangers',
        },
        {
          type: 'paragraph',
          text: 'Original identity certificates should remain in the owner’s possession unless temporarily presented at an official government or bank counter for verification. Be cautious of informal brokers offering shortcuts in exchange for holding original documents.',
        },
        {
          type: 'quote',
          text: 'Organized personal records give adults quiet confidence when stepping up to any public counter or bank desk.',
          attribution: 'Civic Documentation Note',
        },
        {
          type: 'paragraph',
          text: 'Helping women and young adults maintain orderly, accessible files strengthens household clarity during both ordinary errands and unexpected crises. For exact procedures on civil registration, vital record corrections, or property documentation, always consult your local ward office or official land and administrative offices directly.',
        },
      ],
    },
    ne: {
      title: 'व्यक्तिगत परिचय, बैंक र स्वामित्वसम्बन्धी कागजात सुरक्षित राख्ने अभ्यास',
      summary:
        'नागरिकता, पञ्जीकरण, बैंक खाता र अन्य महत्त्वपूर्ण कागजातका व्यक्तिगत प्रतिलिपि व्यवस्थित राख्ने व्यावहारिक उपाय।',
      blocks: [
        {
          type: 'paragraph',
          text: 'स्पष्ट व्यक्तिगत कागजातले शिक्षा, बैंकिङ, स्वास्थ्य सेवा, सार्वजनिक सुविधा र पारिवारिक सुरक्षामा सहज पहुँच सुनिश्चित गर्छ। कहिलेकाहीँ आपतकालीन अवस्था, बसाइँसराइ वा पारिवारिक परिवर्तनको बेला महिलाले महत्त्वपूर्ण प्रमाणपत्र अर्कैको फाइलमा रहेको वा विवरणमा हिज्जे फरक परेको थाहा पाउँदा झन्झट बेहोर्नुपर्ने हुन्छ। परिचयपत्र, पञ्जीकरण र वित्तीय कागजातका प्रतिलिपि व्यवस्थित राख्नु हरेक वयस्कका लागि सरल सुरक्षा अभ्यास हो। यो लेख सामान्य अभिलेख व्यवस्थापन सचेतनाका लागि हो; पञ्जीकरण नियम, विवरण सच्याउने प्रक्रिया र सम्पत्तिसम्बन्धी कानुन आधिकारिक सरकारी निकायको मापदण्डअनुसार लागू हुन्छन्।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'नामको एकरूपता र स्पष्ट प्रतिलिपिको महत्त्व',
        },
        {
          type: 'paragraph',
          text: 'नागरिकता, बैंक खाता र सन्तानको जन्मदर्ताबीच नामको सानो हिज्जे वा मिति फरक पर्दा पनि सेवा काउन्टरमा अनावश्यक ढिलाइ हुन सक्छ। सामान्य अवस्थामै आफ्ना कागजात एकपटक राम्ररी जाँच्दा गल्ती बेलैमा पत्ता लगाउन र सफा प्रतिलिपि सुरक्षित राख्न सजिलो हुन्छ। सक्कल कागज कहाँ छ भनी थाहा पाउनु र प्रमाणित प्रतिलिपि आफ्नै सुरक्षित फाइलमा राख्नुले सेवा लिन अरूमा निर्भर हुनुपर्ने अवस्था घटाउँछ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'व्यक्तिगत कागजात व्यवस्थापन जाँचसूची',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'नागरिकता, विवाह दर्ता, सन्तानको जन्मदर्ता र शैक्षिक प्रमाणपत्रहरू ओस नलाग्ने सफा र लेबल लगाइएको फाइलमा सुरक्षित राख्नुहोस्।',
            'सबै कागजातमा पूरा नाम र जन्ममिति एउटै छ वा छैन भनी जाँच्नुहोस् र फरक परेमा वडा कार्यालयमा समयमै सच्याउने प्रक्रिया बुझ्नुहोस्।',
            'बैंक वा सहकारी खाता आफ्नै नाममा सञ्चालन गर्नुहोस् र बेलाबेलामा पासबुक वा खाता विवरण आफैँ हेर्ने बानी राख्नुहोस्।',
            'अत्यावश्यक कागजातको स्पष्ट तस्बिर वा प्रतिलिपि सुरक्षित पारिवारिक अभिलेखमा राख्नुहोस्, तर सार्वजनिक अनलाइन माध्यममा नराख्नुहोस्।',
            'कुनै सम्पत्ति, मन्जुरीनामा वा हक हस्तान्तरण कागजमा सही गर्नुअघि विश्वसनीय सल्लाहकार वा स्थानीय न्यायिक कक्षबाट पूरा अर्थ बुझ्नुहोस्।',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'सक्कल कागजात अपरिचित व्यक्तिलाई नदिने सावधानी',
        },
        {
          type: 'paragraph',
          text: 'सरकारी कार्यालय वा बैंक काउन्टरमा रुजु गर्ने समयबाहेक सक्कल परिचयपत्र आफैँसँग सुरक्षित राख्नुपर्दछ। छिटो काम गरिदिने बहानामा सक्कल कागजात माग्ने अनौपचारिक बिचौलियाहरूप्रति सधैँ सतर्क रहनुहोस्।',
        },
        {
          type: 'quote',
          text: 'व्यवस्थित व्यक्तिगत कागजातले हरेक नागरिकलाई सार्वजनिक सेवा र बैंक काउन्टरमा आत्मविश्वासका साथ उभिन सघाउँछ।',
          attribution: 'नागरिक अभिलेख सचेतना नोट',
        },
        {
          type: 'paragraph',
          text: 'महिला र युवाहरूले आफ्ना कागजात सुव्यवस्थित राख्दा दैनिक कामकाज र आकस्मिक परिस्थिति दुवैमा सहजता आउँछ। पञ्जीकरण, विवरण संशोधन वा स्वामित्व अभिलेखसम्बन्धी आधिकारिक प्रक्रियाका लागि सधैँ स्थानीय वडा कार्यालय र सम्बन्धित सरकारी अड्डामा प्रत्यक्ष सम्पर्क गर्नुपर्दछ।',
        },
      ],
    },
  }),

  buildSampleArticle({
    id: 'preview-art-wr-7',
    slug: 'challenging-harmful-stereotypes-through-dialogue',
    categorySlug: 'womens-rights',
    tagSlugs: ['rights', 'community'],
    authorName: 'Dipendra Tamang',
    coverImagePath: IMG_SCALES,
    coverImageAlt: ALT_SCALES,
    publishedAt: '2026-10-19T04:00:00Z',
    en: {
      title: 'Addressing Everyday Gender Stereotypes With Respectful Dialogue',
      summary:
        'How constructive conversations in families, schools, and clubs question limiting assumptions about boys’ and girls’ abilities.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Quiet assumptions shape daily life long before formal rules enter the picture. Remarks such as "girls are not meant for engineering," "boys should never show tears," or "women belong only in the kitchen" limit everyone’s humanity across generations. Challenging everyday stereotypes does not require heated arguments at the dinner table; calm, respectful questions grounded in fairness often open minds far more durably. These community reflection points focus on cultural dialogue and do not interpret statutory equality provisions.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'How stereotypes hold back both women and men',
        },
        {
          type: 'paragraph',
          text: 'Rigid gender boxes narrow choices for everyone. When girls are steered away from sports, leadership debates, or technical workshops, communities miss half their talent. At the same time, when boys are mocked for cooking, caring gently for younger siblings, or speaking calmly about stress, they learn to suppress empathy and carry emotional strain alone. Replacing stereotypes with respect for individual effort lets young people discover real strengths across arts, sciences, trades, and community care.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Constructive ways to shift daily habits',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'Praise effort, honesty, and skill in children rather than tying compliments to traditional gender expectations.',
            'Include balanced examples of women scientists, civic leaders, farmers, and male caregivers in school assemblies and reading circles.',
            'Respond calmly when casual jokes demean women or girls—simply noting "that comment feels unfair" shifts group norms quietly.',
            'Invite respected local elders, teachers, and youth clubs to co-host neighborhood dialogues on fairness and mutual respect.',
            'Offer identical encouragement for sports, public speaking, and household responsibility to every child in the home.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Choosing patience over shaming in family talks',
        },
        {
          type: 'paragraph',
          text: 'Older generations grew up under different pressures and norms. Inviting elders into dialogue with warmth—highlighting how educated, respected daughters and caring sons strengthen the whole family—builds lasting consensus instead of resentment.',
        },
        {
          type: 'quote',
          text: 'Respectful questions plant seeds of fairness more reliably than loud arguments.',
          attribution: 'Social Dialogue Guidance',
        },
        {
          type: 'paragraph',
          text: 'Everyday language and small encouragements gradually reshape what neighborhoods consider normal and admirable. For community workshops or official equality awareness programs, residents can coordinate with local schools, women’s networks, and municipal social development offices.',
        },
      ],
    },
    ne: {
      title: 'दैनिक जीवनका लैङ्गिक रूढिवादी धारणामा सम्मानजनक संवादमार्फत सुधार',
      summary:
        'परिवार, विद्यालय र युवा समूहमा छोरा र छोरीको क्षमताबारेका सीमित धारणालाई शान्त संवादबाट कसरी फराकिलो बनाउने।',
      blocks: [
        {
          type: 'paragraph',
          text: 'कुनै औपचारिक नियम बन्नुअघि नै हाम्रा दैनिक बोलीचाली र ससाना धारणाले जीवनका छनोटहरूलाई प्रभावित पारिरहेका हुन्छन्। "छोरीले प्राविधिक विषय पढ्न सक्दैनन्", "छोराले रुनु वा भान्साको काम गर्नु हुँदैन" वा "महिलाको स्थान घरभित्र मात्र हो" जस्ता भनाइले पुस्तान्तरणसम्म सम्भावनाहरू खुम्च्याउँछन्। यस्ता रूढिवादी धारणा बदल्न परिवारमा झगडा होइन, निष्पक्षता र सम्मानमा आधारित शान्त प्रश्न र संवाद बढी प्रभावकारी हुन्छन्। यी सामुदायिक संवादका विचार हुन् र कुनै कानुनी व्याख्या होइनन्।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'रूढिवादी सोचले महिला र पुरुष दुवैलाई कसरी सीमित गर्छ',
        },
        {
          type: 'paragraph',
          text: 'कठोर लैङ्गिक भूमिकाले सबैको स्वतन्त्र विकासमा अवरोध पुर्‍याउँछ। छोरीहरूलाई खेलकुद, वक्तृत्व वा प्राविधिक तालिमबाट टाढा राखिँदा समुदायले आधा प्रतिभा गुमाउँछ। त्यसैगरी छोराहरूलाई खाना पकाउँदा, भाइबहिनी स्याहार्दा वा भावना व्यक्त गर्दा गिज्याइयो भने उनीहरूमा संवेदनशीलता घट्न सक्छ र मानसिक दबाब भित्रै थुप्रिन्छ। रूढिवादको सट्टा व्यक्तिगत मेहनत र रुचिलाई सम्मान गर्दा हरेक युवाले कला, विज्ञान, सीप र हेरचाहमा क्षमता देखाउन पाउँछन्।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'दैनिक व्यवहार बदल्ने रचनात्मक उपाय',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'बालबालिकाको प्रशंसा गर्दा परम्परागत लैङ्गिक अपेक्षाभन्दा उनीहरूको मेहनत, इमानदारी र सीपको कदर गर्नुहोस्।',
            'विद्यालयका कार्यक्रम र पठन कक्षमा महिला वैज्ञानिक, किसान, समुदायिक अगुवा तथा सहयोगी पुरुष अभिभावकका उदाहरण समेट्नुहोस्।',
            'महिला वा बालिकालाई होच्याउने ठट्टा चल्दा झगडा नगरी शान्तसँग "यस्तो टिप्पणी अनुचित लाग्छ" भनी मर्यादित प्रतिक्रिया दिनुहोस्।',
            'टोलका आदरणीय ज्येष्ठ नागरिक, शिक्षक र युवा क्लबलाई समेटेर पारिवारिक समता र आपसी सम्मानबारे संवाद कार्यक्रम राख्नुहोस्।',
            'घरका सबै बालबालिकालाई खेलकुद, सार्वजनिक भाषण र घरायसी जिम्मेवारीमा समान प्रोत्साहन दिनुहोस्।',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'पारिवारिक कुराकानीमा आक्षेपभन्दा धैर्यको बाटो',
        },
        {
          type: 'paragraph',
          text: 'अघिल्लो पुस्ता फरक परिस्थितिमा हुर्केको हुन सक्छ। शिक्षित र सक्षम छोरी तथा सहयोगी छोराबाट पूरै परिवार बलियो हुन्छ भन्ने सकारात्मक उदाहरणसहित ज्येष्ठ सदस्यसँग स्नेहपूर्ण संवाद गर्दा दिगो सहमति बन्छ।',
        },
        {
          type: 'quote',
          text: 'चर्को बहसभन्दा सम्मानपूर्वक सोधिएको सरल प्रश्नले समाजमा समताको बीउ अझ गहिरोसँग रोप्छ।',
          attribution: 'सामाजिक संवाद मार्गदर्शन',
        },
        {
          type: 'paragraph',
          text: 'दैनिक बोली र साना हौसलाले बिस्तारै समुदायको सोचलाई सकारात्मक दिशामा लैजान्छन्। यस्ता सामुदायिक सचेतना कार्यक्रमका लागि स्थानीय विद्यालय, महिला सञ्जाल र वडाको सामाजिक विकास एकाइसँग समन्वय गर्न सकिन्छ।',
        },
      ],
    },
  }),

  buildSampleArticle({
    id: 'preview-art-wr-8',
    slug: 'supporting-women-entrepreneurs-and-cooperatives',
    categorySlug: 'womens-rights',
    tagSlugs: ['rights', 'community'],
    authorName: 'Niraj Chaudhary',
    coverImagePath: IMG_LEDGER,
    coverImageAlt: ALT_LEDGER,
    publishedAt: '2026-10-14T04:00:00Z',
    en: {
      title: 'Practical Networking and Market Readiness for Women-Led Enterprises',
      summary:
        'Helping local women’s cooperatives and small producers improve packaging, pricing clarity, digital outreach, and peer support.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Across Nepal, women lead thriving micro-enterprises in vegetable farming, dairy collection, bamboo and dhaka weaving, spice processing, tailoring, and neighborhood retail. Many skilled producers craft dependable goods yet struggle to expand beyond immediate neighbors because of inconsistent pricing, limited transport coordination, or unfamiliarity with basic business registration and digital payments. Practical peer networks and clear costing habits help small enterprises grow sustainably without taking reckless debt. Official enterprise registration, tax exemptions, and municipal grant programs should always be confirmed directly at local municipal enterprise desks.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Moving from hobby pricing to sustainable costing',
        },
        {
          type: 'paragraph',
          text: 'A frequent pitfall for home-based producers is pricing handmade goods based solely on raw thread or grain cost while forgetting hours of skilled labor, fuel, transport, and packaging. Writing down every direct cost plus a fair value for personal time ensures each sale strengthens household income rather than draining energy. Pooling bulk raw-material orders or delivery trips through a neighborhood cooperative also lowers unit expenses for everyone in the circle.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Practical growth steps for small producers',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Keep separate notebooks for business cash flow and daily kitchen expenses so profit or loss stays crystal clear.',
            'Include clean labels with producer group contact info, weight, and date on locally packaged foods or handicrafts.',
            'Partner with nearby women’s cooperatives to share stall fees at municipal fairs and coordinate joint market transport.',
            'Use clear smartphone photos taken in natural daylight to showcase genuine craft quality to reliable wholesale buyers.',
            'Check official ward or municipal business desks for genuine skill-upgradation workshops and registration steps.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Staying safe from predatory middlemen',
        },
        {
          type: 'paragraph',
          text: 'When supplying buyers outside the district, always agree on quantities, quality grades, and payment dates in simple written notes or clear text messages before handing over large consignments.',
        },
        {
          type: 'quote',
          text: 'When women entrepreneurs share market knowledge and price their labor fairly, entire neighborhoods gain lasting livelihoods.',
          attribution: 'Local Enterprise Awareness Note',
        },
        {
          type: 'paragraph',
          text: 'Peer encouragement turns isolated home crafts into steady, respected community enterprises. Producers interested in formal enterprise registration, food-safety certification, or local cooperative credit support should consult their municipal enterprise development desk directly.',
        },
      ],
    },
    ne: {
      title: 'महिला नेतृत्वका साना उद्यम र सहकारीका लागि व्यावहारिक बजार तयारी',
      summary:
        'स्थानीय महिला उद्यमी र सहकारीले लागत हिसाब, प्याकेजिङ, डिजिटल सम्पर्क र सामूहिक सञ्जालबाट व्यवसाय कसरी सुदृढ बनाउने।',
      blocks: [
        {
          type: 'paragraph',
          text: 'नेपालका गाउँ र सहरमा महिलाहरूले तरकारी खेती, दुग्ध संकलन, ढाका तथा बाँसका सामग्री, मसला प्रशोधन, सिलाइ र साना पसलहरू सफलतापूर्वक सञ्चालन गरिरहनुभएको छ। धेरै दक्ष उत्पादकले गुणस्तरीय सामग्री बनाए पनि सही मूल्य निर्धारण, ढुवानी समन्वय वा व्यवसाय दर्ता प्रक्रियाबारे स्पष्ट जानकारी नहुँदा टोलबाहिर बजार विस्तार गर्न कठिनाइ भोग्छन्। व्यावहारिक लागत लेखा र सहकर्मी सञ्जालले अनावश्यक ऋण नलिईकनै व्यवसाय दिगो बनाउन सघाउँछन्। आधिकारिक व्यवसाय दर्ता, कर छुट वा स्थानीय अनुदानसम्बन्धी नियमका लागि सधैँ स्थानीय तहको उद्यम विकास कक्षमा बुझ्नुपर्दछ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'अन्दाजको मूल्य होइन, दिगो लागत हिसाबको अभ्यास',
        },
        {
          type: 'paragraph',
          text: 'घरेलु उद्यममा प्रायः कच्चा धागो वा अन्नको खर्च मात्र जोडेर आफ्नै सीप, श्रम घण्टा, इन्धन र प्याकेजिङ खर्च बिर्सने गरिन्छ। प्रत्येक प्रत्यक्ष खर्चसँगै आफ्नो परिश्रमको उचित पारिश्रमिक जोडेर मूल्य तोक्दा मात्र बिक्रीले परिवारको आय साँच्चै बढाउँछ। छिमेकी उद्यमीहरूको सहकारीमार्फत कच्चा पदार्थ एकमुष्ट खरिद गर्दा र सामग्री सँगै ढुवानी गर्दा सबैको लागत घट्छ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'साना उत्पादकका लागि व्यावहारिक सुधारका कदम',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'व्यवसायको आम्दानी–खर्च र घरायसी भान्साको खर्चका लागि छुट्टाछुट्टै कापी राख्नुहोस् ताकि वास्तविक नाफा–नोक्सान स्पष्ट देखियोस्।',
            'स्थानीय खाद्य तथा हस्तकला सामग्रीमा सफा प्याकेजिङसहित समूहको सम्पर्क विवरण, तौल र मिति स्पष्ट उल्लेख गर्नुहोस्।',
            'स्थानीय हाटबजार वा मेलामा स्टल खर्च बाँड्न र ढुवानी मिलाउन नजिकका महिला सहकारीसँग सहकार्य गर्नुहोस्।',
            'दिउँसोको प्राकृतिक उज्यालोमा खिचिएका सफा तस्बिरमार्फत भरपर्दा खरिदकर्तासम्म आफ्नो उत्पादनको वास्तविक गुणस्तर पुर्‍याउनुहोस्।',
            'सीप अभिवृद्धि तालिम तथा दर्ता प्रक्रियाका लागि वडा वा नगरपालिकाको आधिकारिक उद्यम शाखामा नियमित सोधपुछ गर्नुहोस्।',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'अविश्वसनीय बिचौलियाबाट जोगिने सावधानी',
        },
        {
          type: 'paragraph',
          text: 'जिल्लाबाहिरका खरिदकर्तालाई ठूलो परिमाणमा सामान पठाउनुअघि संख्या, गुणस्तर मापदण्ड र भुक्तानी मिति लिखित कागज वा स्पष्ट सन्देशमा तय गरेर मात्र कारोबार गर्नु सुरक्षित हुन्छ।',
        },
        {
          type: 'quote',
          text: 'महिला उद्यमीहरूले बजार जानकारी साटासाट गरी आफ्नो श्रमको उचित मूल्य तोक्दा पूरै समुदायको जीविका बलियो हुन्छ।',
          attribution: 'स्थानीय उद्यम सचेतना नोट',
        },
        {
          type: 'paragraph',
          text: 'आपसी सहयोग र सुव्यवस्थित हिसाबले घरभित्रको सीपलाई भरपर्दो उद्यममा रूपान्तरण गर्छ। औपचारिक व्यवसाय दर्ता, खाद्य गुणस्तर प्रमाणपत्र वा स्थानीय सहुलियत ऋणबारे आधिकारिक जानकारीका लागि नगरपालिकाको उद्यम विकास शाखामा प्रत्यक्ष सम्पर्क गर्नुपर्दछ।',
        },
      ],
    },
  }),

  buildSampleArticle({
    id: 'preview-art-wr-9',
    slug: 'safe-digital-spaces-and-online-respect',
    categorySlug: 'womens-rights',
    tagSlugs: ['rights', 'digital-safety'],
    authorName: 'Prakash Bhandari',
    coverImagePath: IMG_SCALES,
    coverImageAlt: ALT_SCALES,
    publishedAt: '2026-10-09T04:00:00Z',
    en: {
      title: 'Recognizing Online Harassment and Protecting Digital Privacy',
      summary:
        'Practical privacy settings, evidence preservation, and family support habits helping women navigate online spaces safely.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Social media, messaging apps, and online learning platforms allow women across Nepal to connect with relatives abroad, promote crafts, read news, and join civic debates. Unfortunately, unwanted messages, non-consensual sharing of photographs, fake profiles, and demeaning comments sometimes push women to retreat from public digital spaces altogether. Building practical digital hygiene and fostering supportive family responses—without blaming the target of harassment—helps everyone use technology safely. This educational note shares everyday online safety practices; formal cybercrime reporting and legal action must go through recognized law enforcement and cyber-bureau authorities.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Why victim-blaming deepens digital harm',
        },
        {
          type: 'paragraph',
          text: 'When someone experiences online impersonation or blackmail, fear of family scolding or neighborhood gossip often prevents them from speaking up early. Telling a sister, daughter, or colleague "just delete your phone" punishes the victim instead of addressing abusive behavior. Calmly listening, reassuring them that harassment is never their fault, and assisting with account security empowers timely, effective action.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Practical digital safety and privacy steps',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'Enable two-step verification and strong unique passwords on email, messaging, and social media accounts.',
            'Review profile privacy settings periodically so personal phone numbers, home locations, and private photos stay restricted.',
            'Never share private intimate images or verification passcodes even when pressured under urgency or false promises.',
            'If harassment or threats occur, save clear screenshots showing profile URLs, timestamps, and message text before blocking accounts.',
            'Use official platform reporting tools promptly and seek help from trusted adults or official cyber-reporting desks when threats persist.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Practicing everyday online respect',
        },
        {
          type: 'paragraph',
          text: 'Digital safety also depends on bystanders refusing to forward private videos, edited images, or mocking memes. Deleting harmful forwards rather than passing them along protects dignity across whole communities.',
        },
        {
          type: 'quote',
          text: 'Online respect begins when privacy is guarded carefully and bystanders refuse to amplify cruelty.',
          attribution: 'Digital Dignity Note',
        },
        {
          type: 'paragraph',
          text: 'Practical privacy settings paired with non-judgmental family support keep digital opportunities open for women and girls. Anyone facing online extortion, impersonation, or persistent digital threats should preserve evidence carefully and report promptly to official police help desks or designated cybercrime authorities.',
        },
      ],
    },
    ne: {
      title: 'अनलाइन दुर्व्यवहारको पहिचान र डिजिटल गोपनीयताको सुरक्षा',
      summary:
        'गोपनीयता सेटिङ, प्रमाण संरक्षण र दोषारोपणरहित पारिवारिक सहयोगमार्फत महिलाका लागि सुरक्षित डिजिटल परिवेश निर्माण।',
      blocks: [
        {
          type: 'paragraph',
          text: 'सामाजिक सञ्जाल, सन्देश आदानप्रदान एप र अनलाइन सिकाइ मञ्चले नेपालका महिलाहरूलाई टाढा रहेका परिवारसँग जोडिन, उद्यम प्रवर्द्धन गर्न र नागरिक संवादमा सहभागी हुन मद्दत पुर्‍याएका छन्। तर नचाहिने सन्देश, अनुमतिबिना तस्बिर साझा गर्ने कार्य, नक्कली खाता र अपमानजनक टिप्पणीका कारण कतिपय महिला डिजिटल स्थानबाटै पछि हट्न बाध्य हुन्छन्। व्यावहारिक डिजिटल सुरक्षा बानी र दोषारोपणरहित पारिवारिक सहयोगले प्रविधिको सुरक्षित प्रयोगमा मद्दत गर्छ। यहाँ सामान्य सुरक्षा उपाय दिइएको छ; औपचारिक साइबर अपराध उजुरी र कानुनी कारबाहीका लागि आधिकारिक प्रहरी तथा साइबर ब्युरो निकायमै सम्पर्क गर्नुपर्दछ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'पीडितलाई दोष दिँदा डिजिटल क्षति किन बढ्छ',
        },
        {
          type: 'paragraph',
          text: 'अनलाइनमा नक्कली खाता वा ब्ल्याकमेलको समस्या पर्दा परिवारको गाली वा टोलको चर्चा हुने डरले धेरैले सुरुमै भन्न हिचकिचाउँछन्। समस्या परेकै व्यक्तिलाई "फोन चलाउनै छोडिदेऊ" भन्नुले दुर्व्यवहार गर्नेलाई होइन, पीडितलाई नै दण्डित गर्छ। धैर्यपूर्वक कुरा सुन्ने, यो गल्ती तपाईंको होइन भनी आश्वस्त पार्ने र खाता सुरक्षित बनाउन सघाउने व्यवहारले समयमै समाधान खोज्न मद्दत गर्छ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'व्यावहारिक डिजिटल सुरक्षा र गोपनीयताका कदम',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'इमेल, सामाजिक सञ्जाल र सन्देश एपमा बलियो फरक पासवर्ड र दोहोरो प्रमाणीकरण (two-step verification) सक्रिय राख्नुहोस्।',
            'प्रोफाइल गोपनीयता सेटिङ बेलाबेलामा जाँच्नुहोस् ताकि व्यक्तिगत फोन नम्बर, ठेगाना र निजी तस्बिर अपरिचितलाई नदेखियोस्।',
            'दबाब वा झुटा आश्वासनमा परेर कहिल्यै व्यक्तिगत संवेदनशील तस्बिर वा खाताको ओटीपी कोड कसैलाई नपठाउनुहोस्।',
            'धम्की वा दुर्व्यवहार भएमा खाता ब्लक गर्नुअघि प्रोफाइल लिंक, मिति र सन्देश देखिने स्पष्ट स्क्रिनसट सुरक्षित राख्नुहोस्।',
            'सम्बन्धित एपको रिपोर्ट सुविधा प्रयोग गर्नुहोस् र निरन्तर धम्की आएमा विश्वसनीय व्यक्ति तथा आधिकारिक साइबर उजुरी निकायमा खबर गर्नुहोस्।',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'दैनिक अनलाइन मर्यादाको साझा जिम्मेवारी',
        },
        {
          type: 'paragraph',
          text: 'डिजिटल सुरक्षा केवल पासवर्डमा सीमित हुँदैन; कसैको अनुमतिबिना फैलाइएका भिडियो, तोडमोड गरिएका तस्बिर वा होच्याउने सामग्री अरूलाई नपठाउने निर्णय पनि उत्तिकै महत्त्वपूर्ण छ। यस्ता सामग्री तत्काल मेटाउने बानीले समुदायको मर्यादा जोगाउँछ।',
        },
        {
          type: 'quote',
          text: 'व्यक्तिगत गोपनीयताको सजग सुरक्षा र अरूको पीडा नफैलाउने जिम्मेवारीबाट नै सुरक्षित अनलाइन संस्कार बन्छ।',
          attribution: 'डिजिटल मर्यादा नोट',
        },
        {
          type: 'paragraph',
          text: 'सही गोपनीयता सेटिङ र परिवारको स्नेहपूर्ण साथले महिला तथा किशोरीहरूका लागि डिजिटल अवसर खुला राख्छ। अनलाइन ब्ल्याकमेल, चरित्रहत्या वा निरन्तर धम्कीको सामना गर्नुपरेमा प्रमाण सुरक्षित राखी तुरुन्तै आधिकारिक प्रहरी सहायता कक्ष वा साइबर सुरक्षा निकायमा उजुरी गर्नुपर्दछ।',
        },
      ],
    },
  }),

  buildSampleArticle({
    id: 'preview-art-wr-10',
    slug: 'women-leadership-in-local-committees',
    categorySlug: 'womens-rights',
    tagSlugs: ['rights', 'governance'],
    authorName: 'Rajendra Bista',
    coverImagePath: IMG_LEDGER,
    coverImageAlt: ALT_LEDGER,
    publishedAt: '2026-10-04T04:00:00Z',
    en: {
      title: 'Supporting Women’s Active Leadership in Local User Committees',
      summary:
        'Practical mentoring, transparent minute-keeping, and shared leadership habits enabling women to chair and guide local initiatives.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Local user committees—managing drinking water pipelines, irrigation canals, school upkeep, community forests, and neighborhood road repairs—shape daily life directly across Nepal’s wards. While women frequently contribute physical labor and regular attendance in these groups, leadership offices such as chairperson, secretary, or treasurer still require deliberate encouragement and fair skill sharing. Supporting women to step confidently into decision-making roles improves project maintenance because daily users of water taps, footpaths, and clinics bring sharp practical insight. Formal committee formation rules and audit guidelines are set by municipal regulations and relevant statutes.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Moving past token signatures toward shared authority',
        },
        {
          type: 'paragraph',
          text: 'In some user groups, a woman officer’s name appears on paperwork while informal decisions are settled elsewhere before meetings start. Genuine leadership develops when budgets, contractor bills, technical maps, and meeting decisions are reviewed openly around the table with every committee member. Pairing first-time treasurers or secretaries with experienced mentors for simple bill-verification and minute-writing sessions builds lasting confidence across the entire neighborhood.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Practical practices that strengthen inclusive leadership',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Share committee financial ledgers, measurement books, and meeting agendas openly among all office-bearers prior to approval.',
            'Offer plain-language orientation sessions on writing minutes, checking receipts, and presenting public social audits.',
            'Encourage rotating speaking order during assemblies so quieter or newer members contribute before long speeches dominate.',
            'Support joint bank signatory reviews where every signatory genuinely inspects supporting bills before signing checks.',
            'Celebrate honest, transparent local projects publicly so youth and women see civic service as respected community stewardship.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Respecting accountability over patronage',
        },
        {
          type: 'paragraph',
          text: 'Effective committee leaders—women and men alike—succeed when neighbors back transparent rules rather than personal favors. Publicly posted income-expenditure boards protect every officer from unfounded rumors.',
        },
        {
          type: 'quote',
          text: 'Leadership flourishes when practical skills, honest ledgers, and community backing are shared openly with those ready to serve.',
          attribution: 'Local Governance Practice Note',
        },
        {
          type: 'paragraph',
          text: 'Encouraging women’s active leadership strengthens everyday infrastructure care and builds future civic role models across districts. For official user-committee formation norms, quorum standards, and public audit schedules, residents should always consult their local ward office directly.',
        },
      ],
    },
    ne: {
      title: 'स्थानीय उपभोक्ता समितिमा महिलाको सक्रिय नेतृत्व विकास',
      summary:
        'पारदर्शी बैठक पुस्तिका, लेखा अभिमुखीकरण र साझा सहयोगबाट स्थानीय समितिमा महिलाको नेतृत्वदायी भूमिका सुदृढ बनाउने उपाय।',
      blocks: [
        {
          type: 'paragraph',
          text: 'नेपालका वडाहरूमा खानेपानी, सिँचाइ कुलो, विद्यालय सुधार, सामुदायिक वन र टोलको बाटो मर्मतजस्ता काम स्थानीय उपभोक्ता समितिमार्फत सञ्चालन हुन्छन्। यस्ता काममा महिलाको श्रम र उपस्थिति नियमित रहे पनि अध्यक्ष, सचिव वा कोषाध्यक्षजस्ता निर्णायक पदमा अर्थपूर्ण नेतृत्व विकास गर्न सचेत हौसला र सीप आदानप्रदान आवश्यक हुन्छ। धारा, बाटो र स्वास्थ्य सेवाका दैनिक प्रयोगकर्ताका रूपमा महिलाले ल्याउने व्यावहारिक दृष्टिकोणले योजनाको दिगोपना बढाउँछ। समिति गठन, कोरम र लेखापरीक्षणसम्बन्धी औपचारिक नियम स्थानीय तहको कार्यविधिअनुसार लागू हुन्छन्।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'औपचारिक हस्ताक्षरबाट वास्तविक नेतृत्वदायी भूमिकातर्फ',
        },
        {
          type: 'paragraph',
          text: 'कहिलेकाहीँ कागजमा महिला पदाधिकारीको नाम रहे पनि मुख्य निर्णय बैठकबाहिर अनौपचारिक रूपमा तय हुने गरेको देखिन्छ। वास्तविक नेतृत्व तब मात्र विकास हुन्छ जब बजेट, बिल भरपाइ, प्राविधिक विवरण र निर्णय पुस्तिका बैठकको टेबुलमै सबै पदाधिकारीको उपस्थितिमा खुला छलफल हुन्छ। पहिलो पटक सचिव वा कोषाध्यक्ष बनेका सदस्यलाई निर्णय लेखन र बिल रुजु गर्ने सरल अभिमुखीकरण दिइँदा पूरै टोलमा आत्मविश्वास र पारदर्शिता बढ्छ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'समावेशी समिति नेतृत्व बलियो बनाउने व्यावहारिक अभ्यास',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'स्वीकृत गर्नुअघि समितिका सबै पदाधिकारीसमक्ष आय–व्यय खाता, नापजाँच विवरण र बैठकका प्रस्ताव खुला रूपमा प्रस्तुत गर्नुहोस्।',
            'निर्णय पुस्तिका लेख्ने, रसिद जाँच्ने र सार्वजनिक सुनुवाइमा विवरण प्रस्तुत गर्ने विषयमा सरल भाषामा अभिमुखीकरण सञ्चालन गर्नुहोस्।',
            'भेलामा एकै व्यक्तिले लामो भाषण गर्नुको सट्टा नयाँ र शान्त स्वभावका सदस्यले पनि बोल्न पाउने गरी पालो मिलाउनुहोस्।',
            'संयुक्त बैंक खातामा हस्ताक्षर गर्ने सबै पदाधिकारीले भुक्तानी बिल स्वयं जाँचेर मात्र हस्ताक्षर गर्ने स्वच्छ अभ्यास कायम राख्नुहोस्।',
            'पारदर्शी र इमानदारीपूर्वक सम्पन्न स्थानीय कामको सार्वजनिक प्रशंसा गरी युवा र महिलालाई नागरिक सेवामा प्रेरित गर्नुहोस्।',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'भनसुनभन्दा नियम र पारदर्शिताको समर्थन',
        },
        {
          type: 'paragraph',
          text: 'महिला वा पुरुष जोसुकै पदाधिकारी भए पनि समुदायले व्यक्तिगत दबाबको सट्टा पारदर्शी नियमको पक्ष लिँदा काम गर्न सजिलो हुन्छ। सार्वजनिक सूचनापाटीमा खर्च विवरण टाँस्ने बानीले पदाधिकारीलाई अनावश्यक आरोपबाट जोगाउँछ।',
        },
        {
          type: 'quote',
          text: 'व्यावहारिक सीप, इमानदार लेखा र समुदायको साथ खुलेर बाँडिँदा स्थानीय नेतृत्व स्वाभाविक रूपमा फस्टाउँछ।',
          attribution: 'स्थानीय सुशासन अभ्यास नोट',
        },
        {
          type: 'paragraph',
          text: 'उपभोक्ता समितिमा महिलाको सक्रिय नेतृत्वले सामुदायिक संरचनाको दीर्घकालीन हेरचाह सुनिश्चित गर्छ। समिति गठन र सामाजिक परीक्षणसम्बन्धी आधिकारिक मापदण्ड बुझ्न सधैँ स्थानीय वडा कार्यालयमा सम्पर्क गर्नुपर्दछ।',
        },
      ],
    },
  }),
];
