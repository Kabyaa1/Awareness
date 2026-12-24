import { buildSampleArticle } from './articleBuilder';

const IMG_HILLS = '/src/assets/images/cat_environment_climate_1798090215320.jpg';
const IMG_SPOUT = '/src/assets/images/art_climate_stone_spout_1798108475937.jpg';

const ALT_HILLS = {
  en: 'Flat woodblock illustration of terraced hills, pine trees, and a clean flowing mountain river.',
  ne: 'हिमाली कान्ला, सल्लाका रुख र नदीको समतल चित्रण।',
};

const ALT_SPOUT = {
  en: 'Flat woodblock illustration of a carved stone water spout pouring clear water into a copper vessel.',
  ne: 'पहाडी कान्लाको पृष्ठभूमिमा परम्परागत ढुङ्गेधारा र तामाको गाग्री देखिने समतल चित्रण।',
};

/** 10 bilingual sample articles for Environmental Protection and Climate Change. */
export const ENVIRONMENT_CLIMATE_ARTICLES = [
  buildSampleArticle({
    id: 'preview-art-ec-1',
    slug: 'community-climate-and-watershed-care',
    categorySlug: 'environment-climate',
    tagSlugs: ['climate', 'safety'],
    authorName: 'Prakash Bhandari',
    coverImagePath: IMG_HILLS,
    coverImageAlt: ALT_HILLS,
    publishedAt: '2026-11-17T04:00:00Z',
    en: {
      title: 'Preparing Households Calmly for Seasonal Climate Shifts',
      summary:
        'Practical household habits for sorting waste, keeping local drains clear, and preparing emergency kits before heavy rains.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Changing rainfall patterns, prolonged winter dry spells, sudden hailstorms, and intense monsoon downpours affect hillside footpaths, farmlands, and urban neighborhoods across Nepal. While long-term climate adaptation requires coordinated public infrastructure and technical forecasting, ordinary households can reduce day-to-day disruption considerably through simple seasonal readiness habits. Preparing early—before monsoon clouds arrive or dry winds pick up—keeps families calmer and reduces damage around homes and courtyards. These preparedness notes provide practical household tips; official weather warnings, flood alerts, and evacuation instructions should always be followed from authorized meteorological and disaster agencies.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Preventing small clogs from becoming neighborhood floods',
        },
        {
          type: 'paragraph',
          text: 'In many towns and hillside settlements, seasonal street flooding happens not only because of heavy rainfall, but also because plastic wrappers, construction rubble, and fallen leaves clog roadside culverts over the dry months. Taking half a Saturday morning with neighbors before monsoon onset to clear courtyard drains, check roof gutters, and secure loose tin sheets prevents sudden indoor water damage. Similarly, keeping dry leaves and weeds trimmed around rural homesteads lowers wildfire vulnerability during windy spring weeks.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Practical household seasonal readiness checklist',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'Separate compostable kitchen scraps from dry recyclables and keep batteries, expired chemicals, and paints away from soil and streams.',
            'Clear courtyard channels, roof downspouts, and neighborhood drainage grates calmly ahead of peak monsoon rains.',
            'Store family identity copies, clinic cards, flashlights, extra dry batteries, clean water containers, and basic first-aid items in an accessible dry bag.',
            'Avoid building or piling heavy soil right against unstable retaining walls or blocking natural slope runoff channels.',
            'Save verified local municipal emergency desk numbers and tune into official weather bulletins rather than rumors.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Checking on elderly neighbors and children',
        },
        {
          type: 'paragraph',
          text: 'Seasonal heatwaves, cold waves, and heavy storms affect older residents, infants, and people with mobility challenges first. A quick neighborhood check-in to ensure elders have safe drinking water, warm blankets, or clear walking steps turns preparedness into shared community care.',
        },
        {
          type: 'quote',
          text: 'Small preventive steps taken calmly before severe seasons save households from avoidable disruption later.',
          attribution: 'Seasonal Preparedness Guidance',
        },
        {
          type: 'paragraph',
          text: 'Steady seasonal preparation protects property, drinking water, and daily livelihoods across every elevation. For official meteorological advisories, river-level alerts, or municipal relief guidelines, residents should rely strictly on authorized national weather and disaster management channels.',
        },
      ],
    },
    ne: {
      title: 'मौसमी जलवायु परिवर्तनका लागि घरेलु पूर्वतयारी',
      summary:
        'मनसुन र सुख्खा मौसमअघि फोहोर वर्गीकरण, पानी निकास सफाइ र घरायसी पूर्वतयारी सामग्री राख्ने व्यावहारिक कदमहरू।',
      blocks: [
        {
          type: 'paragraph',
          text: 'वर्षाको अनियमितता, लामो हिउँदे सुख्खायाम, असिना र भारी मनसुनी झरीले नेपालका पहाडी गोरेटो, खेतीयोग्य जमिन र सहरी बस्तीहरूमा प्रत्यक्ष प्रभाव पारिरहेका छन्। दीर्घकालीन जलवायु अनुकूलनका लागि सार्वजनिक पूर्वाधार र प्राविधिक पूर्वानुमान आवश्यक भए पनि सामान्य परिवारले सरल मौसमी पूर्वतयारीबाट दैनिक जोखिम निकै घटाउन सक्छन्। मनसुन सुरु हुनुअघि वा सुक्खा हावा चल्नुअघि नै गरिने तयारीले घरआँगनको क्षति कम गर्छ र परिवारलाई ढुक्क बनाउँछ। यहाँ दिइएका घरेलु तयारीका उपायहरू व्यावहारिक सचेतनाका लागि हुन् र मौसमी चेतावनी तथा उद्धार निर्देशन सधैँ आधिकारिक निकायबाटै पालना गर्नुपर्दछ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'साना नाली थुनिँदा हुने टोलस्तरीय डुबान रोक्ने उपाय',
        },
        {
          type: 'paragraph',
          text: 'धेरैजसो सहर र पहाडी बस्तीमा डुबान भारी वर्षाले मात्र होइन, सुख्खा महिनामा सडक छेउका कल्भर्ट र नालीमा थुप्रिएको प्लास्टिक, निर्माण फोहोर र पातपतिङ्गरले गर्दा पनि हुन्छ। मनसुन भित्रिनुअघि नै छिमेकीहरूसँग मिलेर आँगनको नाली, छानाको पानी बग्ने पाइप र टोलका ढल सफा गर्दा आकस्मिक क्षति टर्छ। त्यस्तै वसन्तको हावाहुरी चल्ने सुक्खा समयमा घरवरिपरिको सुकेको झारपात सफा राख्दा आगलागीको जोखिम पनि घट्छ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'घरेलु मौसमी पूर्वतयारी जाँचसूची',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'घरमै कुहिने भान्साको फोहोर र पुनःप्रयोग हुने सामग्री छुट्याउनुहोस् तथा ब्याट्री, रसायन र म्याद नाघेका औषधि माटो र खोलामा नफाल्नुहोस्।',
            'मनसुन सुरु हुनुअघि नै आँगनको नाली, छानाको बलेँसी र टोलका पानी निकासका मार्ग सफा राख्ने सामूहिक अभ्यास गर्नुहोस्।',
            'महत्त्वपूर्ण कागजात, टर्चलाइट, अतिरिक्त ब्याट्री, सफा पिउने पानी र आधारभूत प्राथमिक उपचार सामग्री सहजै भेटिने झोलामा तयार राख्नुहोस्।',
            'भिरालो जमिनको पर्खाल नजिक अनावश्यक भारी माटो नथुपार्नुहोस् र प्राकृतिक पानी बग्ने खोल्सा थुन्ने काम नगर्नुहोस्।',
            'अफवाहको सट्टा स्थानीय विपद् व्यवस्थापन सम्पर्क नम्बर सुरक्षित राख्नुहोस् र आधिकारिक मौसम बुलेटिन सुन्नुहोस्।',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'ज्येष्ठ नागरिक र बालबालिकाको विशेष हेरचाह',
        },
        {
          type: 'paragraph',
          text: 'अत्यधिक गर्मी, शीतलहर वा भारी वर्षाले ज्येष्ठ नागरिक, साना बालबालिका र हिँडडुल गर्न कठिन भएका व्यक्तिलाई सबैभन्दा छिटो असर पार्छ। छिमेकी ज्येष्ठ सदस्यसँग सफा पानी, न्यानो कपडा र सुरक्षित हिँड्ने बाटो छ कि छैन भनी सोधपुछ गर्नु असल सामुदायिक संस्कार हो।',
        },
        {
          type: 'quote',
          text: 'वर्षा वा सुख्खा याम सुरु हुनुअघि नै गरिएको सानो पूर्वतयारीले पछि आउन सक्ने ठूला अवरोध घटाउन मद्दत गर्छ।',
          attribution: 'मौसमी पूर्वतयारी मार्गदर्शन',
        },
        {
          type: 'paragraph',
          text: 'नियमित मौसमी तयारीले घरसम्पत्ति, पिउने पानी र दैनिक जीविका जोगाउन मद्दत पुर्‍याउँछ। आधिकारिक मौसम पूर्वानुमान, नदी सतहको सूचना वा राहत निर्देशनका लागि सधैँ मान्यताप्राप्त मौसम तथा विपद् व्यवस्थापन निकायको सूचना पालना गर्नुपर्दछ।',
        },
      ],
    },
  }),

  buildSampleArticle({
    id: 'preview-art-ec-2',
    slug: 'protecting-local-water-sources-and-urban-trees',
    categorySlug: 'environment-climate',
    tagSlugs: ['climate', 'water'],
    authorName: 'Srijana Karki',
    coverImagePath: IMG_SPOUT,
    coverImageAlt: ALT_SPOUT,
    publishedAt: '2026-11-12T04:00:00Z',
    en: {
      title: 'Caring for Local Springs, Stone Spouts, and Shade Trees',
      summary:
        'Neighborhood practices that protect spring recharge areas, encourage rainwater storage, and nurture native tree cover.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Traditional stone water spouts, hill springs, community ponds, and neighborhood shade trees sustain clean water access and cool microclimates across Nepal’s dry months. Even where piped municipal supply serves households, local springs and *dhunge dhara* remain irreplaceable lifelines during pipeline repairs or dry spring weeks. Protecting recharge slopes above springs and caring for young street saplings cost little yet preserve heritage and groundwater for decades. Community stewardship complements—never replaces—formal municipal watershed planning and technical water testing conducted by local utilities.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Why recharge zones matter as much as the spout itself',
        },
        {
          type: 'paragraph',
          text: 'Scrubbing stone basins keeps spouts tidy, yet spring flow ultimately depends on soil and tree roots upslope absorbing monsoon rain slowly into underground aquifers. Paving every square meter of hill slopes or dumping soap water and plastic uphill starves traditional spouts over time. Leaving permeable soil patches, planting deep-rooted native shrubs, and digging simple recharge pits upslope allow rainwater to sink back into the ground naturally instead of rushing away as muddy runoff.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Stewarding community springs and green spaces',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Avoid washing motorbikes, dumping ash, or discarding plastics near community stone spouts, wells, and spring recharge zones.',
            'Collect clean rooftop rainwater in covered storage barrels for kitchen gardens and courtyard cleaning during dry months.',
            'Plant locally suited native tree saplings alongside ward forestry volunteers and guard young trunks with simple bamboo fences.',
            'Keep traditional neighborhood ponds (*pokhari*) free of solid waste so groundwater recharge continues quietly year-round.',
            'Boil or treat drinking water safely whenever heavy rains cause turbidity, and follow local water-quality advisories.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Caring for saplings beyond planting day',
        },
        {
          type: 'paragraph',
          text: 'One weekend of ceremonial tree planting achieves little if saplings dry out three months later. Assigning neighborhood households or school eco-clubs to water and mulch nearby young trees during winter ensures planted saplings grow into lasting canopy shade.',
        },
        {
          type: 'quote',
          text: 'Protecting the soil uphill and keeping stone spouts clean preserves both living heritage and tomorrow’s drinking water.',
          attribution: 'Watershed Stewardship Note',
        },
        {
          type: 'paragraph',
          text: 'Healthy local water sources and shaded walkways make villages and towns noticeably cooler and more livable. For formal water testing, spring-mapping permissions, or municipal forestry programs, residents should coordinate with local water user committees and ward environmental desks.',
        },
      ],
    },
    ne: {
      title: 'स्थानीय मुहान, ढुङ्गेधारा र हरियालीको सामुदायिक संरक्षण',
      summary:
        'मुहान क्षेत्र सफा राख्ने, वर्षाको पानी सङ्कलन गर्ने र स्थानीय प्रजातिका बिरुवा हुर्काउने व्यावहारिक सामुदायिक अभ्यास।',
      blocks: [
        {
          type: 'paragraph',
          text: 'परम्परागत ढुङ्गेधारा, पहाडी मुहान, सामुदायिक पोखरी र टोलको हरियालीले नेपालको सुख्खायाममा पानीको उपलब्धता र शीतलता जोगाउन महत्त्वपूर्ण भूमिका खेल्छन्। पाइपबाट पानी आउने बस्तीमा पनि मर्मतको समय वा खडेरीमा स्थानीय मुहान र ढुङ्गेधारा जीवनरेखाका रूपमा उपयोगी हुन्छन्। मुहानमाथिको रिचार्ज क्षेत्र जोगाउनु र रोपिएका बिरुवा हुर्काउनु कम खर्चिलो तर दीर्घकालीन लाभ दिने सामुदायिक कार्य हो। सामुदायिक हेरचाह स्थानीय खानेपानी संस्था र प्राविधिक परीक्षणको पूरक हो, विकल्प होइन।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'धारा मात्र होइन, मुहानमाथिको जमिन जोगाउने महत्त्व',
        },
        {
          type: 'paragraph',
          text: 'ढुङ्गेधाराको तल्लो भाग सफा राख्नुका साथै पानी आउने माथिल्लो भिरालो जमिनमा रूखबिरुवा र माटो जोगिनु उत्तिकै जरूरी हुन्छ। भिरालो जमिन जताततै पक्की ढलान गर्दा वा मुहानमाथि फोहोर र साबुन पानी बगाउँदा बिस्तारै पानीको स्रोत सुक्दै जान्छ। माटो खुला राख्ने, गहिरो जरा हुने स्थानीय वनस्पति हुर्काउने र साना रिचार्ज खाल्डा बनाउने अभ्यासले वर्षाको पानीलाई जमिनमुनि रसाउन मद्दत गर्छ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'पानीका मुहान र हरियाली संरक्षण गर्ने उपाय',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'ढुङ्गेधारा, कुवा र मुहान वरिपरि सवारीसाधन धुने, खरानी फाल्ने वा प्लास्टिक जम्मा गर्ने कार्य नगर्नुहोस्।',
            'सुख्खायाममा करेसाबारी र सरसफाइका लागि छानाको सफा वर्षाको पानी ढाकिएको ट्याङ्की वा ड्रममा सङ्कलन गर्नुहोस्।',
            'स्थानीय वन समूहको सल्लाहमा उपयुक्त स्थानीय प्रजातिका बिरुवा रोप्नुहोस् र पशुचौपायाबाट जोगाउन बाँसको बार लगाउनुहोस्।',
            'परम्परागत पोखरीहरूमा फोहोर नफाली सफा राख्नुहोस् जसले वर्षैभरि भूमिगत पानी पुनर्भरणमा सहयोग पुर्‍याउँछ।',
            'बाढी वा भारी वर्षापछि पानी धमिलो हुँदा घरमै पानी उमालेर वा शुद्ध पारेर मात्र पिउनुहोस् र स्थानीय खानेपानी सूचना हेर्नुहोस्।',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'वृक्षारोपणको दिनपछि पनि बिरुवाको निरन्तर स्याहार',
        },
        {
          type: 'paragraph',
          text: 'एक दिन तामझामका साथ बिरुवा रोपेर हिउँदमा पानी नहाल्दा बिरुवा सुक्ने गर्छन्। विद्यालयको इको–क्लब वा नजिकका परिवारलाई नजिकैका बिरुवामा पानी र मल हाल्ने जिम्मा बाँड्दा ती बिरुवा हुर्केर शीतल छहारी बन्छन्।',
        },
        {
          type: 'quote',
          text: 'माथिल्लो माटो जोगाउनु र ढुङ्गेधारा सफा राख्नु भनेको जीवित सम्पदा र भोलिको पिउने पानी दुवै सुरक्षित राख्नु हो।',
          attribution: 'जलस्रोत संरक्षण नोट',
        },
        {
          type: 'paragraph',
          text: 'स्वच्छ स्थानीय मुहान र हरियाली बाटोले गाउँसहर दुवैलाई शीतल र बस्नयोग्य बनाउँछ। पानीको गुणस्तर परीक्षण वा सामुदायिक वन कार्यक्रमसम्बन्धी आधिकारिक कार्यका लागि स्थानीय खानेपानी समिति र वडा वातावरण कक्षसँग समन्वय गर्नुपर्दछ।',
        },
      ],
    },
  }),

  buildSampleArticle({
    id: 'preview-art-ec-3',
    slug: 'household-composting-and-waste-segregation',
    categorySlug: 'environment-climate',
    tagSlugs: ['climate', 'community'],
    authorName: 'Bimala Gurung',
    coverImagePath: IMG_HILLS,
    coverImageAlt: ALT_HILLS,
    publishedAt: '2026-11-07T04:00:00Z',
    en: {
      title: 'Practical Kitchen Composting and Clean Neighborhood Waste Habits',
      summary:
        'Simple ways urban and rural households separate organic scraps from dry waste, cut odors, and enrich home soil.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Every household produces kitchen vegetable peels, tea leaves, paper, packaging, and occasional broken items. When wet food scraps and dry plastics mix inside one bag, collection bins smell, stray animals scatter garbage across alleys, and municipal landfills fill rapidly with material that could easily nourish soil instead. Separating wet organic waste from dry recyclables right inside the kitchen takes only two small bins and cuts household garbage volume dramatically. Official municipal collection schedules, tipping rules, and hazardous waste disposal protocols are set by local municipal sanitation offices.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Turning kitchen scraps into odor-free compost',
        },
        {
          type: 'paragraph',
          text: 'Many apartment residents hesitate to compost because they worry about foul smells or flies. Odors happen only when wet kitchen scraps sit sealed without air or dry brown material. Layering vegetable peels and fruit skins with shredded dry leaves, sawdust, or torn unbleached cardboard inside a perforated clay pot or ventilated bucket keeps moisture balanced and microbes working quietly. Within weeks, dark crumbly compost enriches flower pots, rooftop containers, or kitchen gardens naturally.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Clean household waste-sorting habits',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'Keep two clearly distinct bins at home: one for wet organic scraps and one for clean, dry recyclables like bottles, paper, and metal.',
            'Rinse dairy pouches or oil bottles briefly before placing them in dry recycling so pests stay away.',
            'Never burn plastic wrappers, old tires, or synthetic foam in open yards, as smoke harms neighbors’ lungs directly.',
            'Store used batteries, broken fluorescent bulbs, and medical sharps separately in a sturdy box rather than tossing them into regular trash.',
            'Follow local municipal collection bells and place tied bags outside only on scheduled pickup mornings.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Neighborhood teamwork keeps lanes clean',
        },
        {
          type: 'paragraph',
          text: 'When households along a street adopt two-bin sorting together and share simple compost tips with new tenants, alleys stay noticeably cleaner and local sanitation workers handle safer, lighter loads.',
        },
        {
          type: 'quote',
          text: 'Sorting waste at the kitchen sink is one of the simplest daily gifts a household can offer its neighborhood.',
          attribution: 'Clean Neighborhood Note',
        },
        {
          type: 'paragraph',
          text: 'Thoughtful composting and clean dry-waste sorting save soil nutrients while keeping streams and streets cleaner. For official collection routes, ward compost-bin subsidies, or hazardous waste drop-off sites, residents should contact their local municipal sanitation department.',
        },
      ],
    },
    ne: {
      title: 'भान्साबाटै कम्पोस्ट मल निर्माण र फोहोर वर्गीकरणको अभ्यास',
      summary:
        'गाउँ र सहरका घरपरिवारले कुहिने र नकुहिने फोहोर अलग राख्दै गन्धरहित कम्पोस्ट मल बनाउने सरल घरेलु तरिका।',
      blocks: [
        {
          type: 'paragraph',
          text: 'हरेक घरको भान्साबाट तरकारीका बोक्रा, चियापत्ती, कागज, प्लास्टिक र कहिलेकाहीँ टुटेफुटेका सामग्री निस्कन्छन्। भिजेको भान्साको फोहोर र सुक्खा प्लास्टिक एउटै झोलामा मिसाइँदा टोलमा दुर्गन्ध फैलन्छ, छाडा पशुले फोहोर छर्छन् र माटोमा मिल्न सक्ने जैविक तत्त्वसमेत ल्यान्डफिलमा थुप्रिन्छ। भान्सामै दुईवटा छुट्टाछुट्टै बाल्टिन राख्ने सरल बानीले घरबाट निस्कने फोहोरको मात्रा निकै घटाउँछ। फोहोर संकलन तालिका र हानिकारक फोहोर व्यवस्थापन नियम स्थानीय तहको सरसफाइ शाखाअनुसार लागू हुन्छन्।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'भान्साको फोहोरबाट गन्धरहित कम्पोस्ट मल बनाउने उपाय',
        },
        {
          type: 'paragraph',
          text: 'सहरका धेरै परिवारले गन्ध वा झिँगा आउने डरले घरमा कम्पोस्ट बनाउन हिचकिचाउँछन्। हावा नछिर्ने गरी बन्द भाँडोमा भिजेको फोहोर थुप्रिँदा मात्र दुर्गन्ध आउँछ। साना प्वाल पारिएको माटोको घ्याम्पो वा बाल्टिनमा तरकारीका बोक्रासँगै सुकेका पात, काठको धुलो वा सफा कागजका टुक्रा तह मिलाएर राख्दा चिस्यान सन्तुलित रहन्छ। केही हप्तामै बन्ने मल कौसी खेती, गमला वा करेसाबारीका लागि निकै उपयोगी हुन्छ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'घरमै फोहोर वर्गीकरणका सफा बानी',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'घरमा सधैँ दुई फरक भाँडो राख्नुहोस्: एउटा कुहिने जैविक फोहोरका लागि र अर्को सुक्खा पुनःप्रयोग हुने सिसा, कागज र धातुका लागि।',
            'दूध वा तेलको खाली प्याकेट सुक्खा फोहोरमा राख्नुअघि हल्का पखाल्दा झिँगा वा कमिला लाग्दैन।',
            'आँगन वा बाटोमा प्लास्टिक, टायर वा फोम कहिल्यै नजलाउनुहोस्, किनकि त्यसको विषाक्त धुवाँले परिवार र छिमेकीको फोक्सोमा असर गर्छ।',
            'प्रयोग गरिएका ब्याट्री, फुटेका बल्ब र स्वास्थ्यजन्य धारिला सामग्री नियमित फोहोरमा नमिसाई बलियो बट्टामा अलग सुरक्षित राख्नुहोस्।',
            'नगरपालिकाको फोहोर गाडी आउने निर्धारित समय र दिनमा मात्र बाहिर फोहोर निकाल्ने नियम पालना गर्नुहोस्।',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'टोलको सहकार्यबाट सफा गल्ली र सुरक्षित काम',
        },
        {
          type: 'paragraph',
          text: 'एउटै टोलका सबै घरपरिवारले दुई बाल्टिन प्रणाली अपनाउँदा र नयाँ डेरावालाहरूलाई पनि सिकाउँदा गल्ली सफा रहन्छ र सरसफाइकर्मीहरूको काम पनि सुरक्षित र सहज बन्छ।',
        },
        {
          type: 'quote',
          text: 'भान्साबाटै फोहोर छुट्याउनु हरेक घरले आफ्नो टोललाई दिन सक्ने सबैभन्दा सरल र उपयोगी योगदान हो।',
          attribution: 'स्वच्छ टोल सचेतना नोट',
        },
        {
          type: 'paragraph',
          text: 'सचेत फोहोर वर्गीकरण र कम्पोस्ट निर्माणले माटोको उर्वरता जोगाउँदै खोला र सडक सफा राख्छ। फोहोर संकलन मार्ग वा कम्पोस्ट बिन सहयोग कार्यक्रमबारे जानकारी लिन स्थानीय तहको सरसफाइ शाखामा सम्पर्क गर्नुपर्दछ।',
        },
      ],
    },
  }),

  buildSampleArticle({
    id: 'preview-art-ec-4',
    slug: 'reducing-single-use-plastics-in-local-markets',
    categorySlug: 'environment-climate',
    tagSlugs: ['climate', 'community'],
    authorName: 'Rajendra Bista',
    coverImagePath: IMG_HILLS,
    coverImageAlt: ALT_HILLS,
    publishedAt: '2026-11-02T04:00:00Z',
    en: {
      title: 'Reusable Bags and Practical Steps to Cut Single-Use Plastics',
      summary:
        'Realistic shopping, festival, and tea-stall habits helping households and local shops replace thin disposable plastics.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Thin plastic carry bags, disposable foam plates, and tiny plastic straws appear at nearly every corner market, yet blow easily into irrigation canals, pastures, and hillside trails where they linger for decades. Cutting single-use plastics does not require perfection overnight; keeping cloth bags in baskets, carrying a personal water bottle, and choosing reusable plates at neighborhood gatherings steadily shrink waste. When buyers politely refuse extra bags for small items and shopkeepers encourage cloth totes, cleaner habits spread naturally across local markets. Official municipal plastic restrictions and merchant regulations are enforced by local authorities.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Why small daily swaps beat dramatic pledges',
        },
        {
          type: 'paragraph',
          text: 'Many households already own sturdy cloth bags, woven *doko* baskets, or steel tiffin boxes sitting unused inside cupboards while thin bags pile up under the sink each week. The key obstacle is habit, not cost. Hanging two folded cloth bags right beside the front door or tucking one inside every backpack and scooter seat ensures reusable carriers are actually on hand during impromptu evening vegetable stops.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Practical ways households and vendors cut plastic waste',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Keep lightweight folded cloth bags near house keys, school packs, and bicycle baskets for everyday shopping.',
            'Carry a clean steel or durable water bottle during travel and errands instead of buying single-use bottled water daily.',
            'Politely say "no bag needed" when buying single wrapped goods, bread loaves, or small items that fit directly into a pocket or purse.',
            'Use steel plates, leaf *tapari*, or washable cups at neighborhood feasts, weddings, and school events instead of foam disposables.',
            'Support local shopkeepers and vegetable sellers who offer paper wraps or welcome customers’ own containers.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Protecting livestock and soil from stray wrappers',
        },
        {
          type: 'paragraph',
          text: 'In rural areas and peri-urban fringes, stray cattle and goats frequently swallow discarded food-scented plastic bags along roadsides. Securing market waste and cutting bag demand protects animal health as well as drains and fields.',
        },
        {
          type: 'quote',
          text: 'One sturdy cloth bag carried routinely replaces hundreds of fragile wrappers destined for drains and fields.',
          attribution: 'Market Sustainability Note',
        },
        {
          type: 'paragraph',
          text: 'Practical choices by ordinary shoppers and caring vendors keep waterways, farmlands, and footpaths noticeably cleaner across Nepal. For official municipal rules regarding single-use bag bans or commercial packaging standards, consult your local municipality office.',
        },
      ],
    },
    ne: {
      title: 'स्थानीय बजारमा पुनःप्रयोग हुने झोला र एकपटक प्रयोग हुने प्लास्टिक न्यूनीकरण',
      summary:
        'कपडाको झोला, स्टिलका भाँडा र सजग किनमेल बानीबाट घर तथा बजारमा पातला प्लास्टिक झोलाको प्रयोग घटाउने उपाय।',
      blocks: [
        {
          type: 'paragraph',
          text: 'सब्जी मण्डीदेखि किराना पसलसम्म सहजै दिइने पातला प्लास्टिकका झोला, फोमका थाल र स्ट्रहरू हावा र पानीसँगै सिँचाइ कुलो, चौर र पहाडी गोरेटोमा छरिन्छन् र दशकौँसम्म माटोमा गल्दैनन्। एकै दिनमा शून्य प्लास्टिक सम्भव नभए पनि किनमेलमा कपडाको झोला बोक्ने, आफ्नै पानीको बोतल राख्ने र भोजभतेरमा धुने वा पातका थाल प्रयोग गर्ने बानीले फोहोर निकै घटाउँछ। ग्राहकले अनावश्यक झोला अस्वीकार गर्दा र पसलेले पुनःप्रयोग हुने झोलालाई प्रोत्साहन गर्दा बजारमा स्वच्छ संस्कार फैलिन्छ। प्लास्टिक निषेधसम्बन्धी आधिकारिक नियम स्थानीय तहले लागू गर्दछ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'ठूला प्रतिज्ञाभन्दा सानो दैनिक बानी किन प्रभावकारी हुन्छ',
        },
        {
          type: 'paragraph',
          text: 'धेरै घरमा दराजभित्र बलिया कपडाका झोला, डोको वा टिफिन बट्टा हुँदाहुँदै पनि किनमेलमा निस्कँदा बिर्सिने भएकाले भान्सामा पातला प्लास्टिक झोला थुप्रिन्छन्। मुख्य बाधा खर्च होइन, सम्झने बानी हो। घरको मूल ढोकाको साँचो राख्ने ठाउँमै दुईवटा कपडाका झोला झुन्ड्याउने वा झोला र स्कुटरको सिटमुनि एउटा फोल्ड गरिएको झोला राख्ने बानीले साँझको आकस्मिक किनमेलमा पनि काम दिन्छ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'ग्राहक र पसलेले अपनाउन सक्ने व्यावहारिक कदम',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'दैनिक किनमेलका लागि साँचो, स्कुल झोला वा साइकल टोकरीसँगै हल्का कपडाको झोला राख्ने बानी बसाल्नुहोस्।',
            'यात्रा र कार्यालय जाँदा दिनहुँ एकपटक फ्याँकिने प्लास्टिक बोतल किन्नुको साटो सफा स्टिल वा टिकाउ पानीको बोतल बोक्नुहोस्।',
            'प्याक गरिएका साना सामान वा हातैमा अट्ने सामग्री किन्दा विनम्रतापूर्वक "प्लास्टिक झोला चाहिँदैन" भन्नुहोस्।',
            'टोलका भोज, व्रतबन्ध, विवाह र विद्यालय कार्यक्रममा फोमका थालको सट्टा स्टिलका भाँडा वा परम्परागत दुना–टपरी प्रयोग गर्नुहोस्।',
            'ग्राहकले ल्याएको भाँडा वा झोलामा सामान दिन उत्साहित गर्ने स्थानीय किराना तथा तरकारी व्यवसायीलाई साथ दिनुहोस्।',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'छाडा पशुचौपाया र खेतबारी जोगाउने सजगता',
        },
        {
          type: 'paragraph',
          text: 'ग्रामीण तथा अर्धसहरी सडक छेउमा फ्याँकिएका खानेकुराको गन्ध आउने प्लास्टिक झोला गाईबस्तुले निल्दा गम्भीर स्वास्थ्य समस्या आउँछ। प्लास्टिकको माग घटाउनु र फोहोर सुरक्षित राख्नु पशु स्वास्थ्य र खेती दुवैका लागि हितकर हुन्छ।',
        },
        {
          type: 'quote',
          text: 'नियमित प्रयोग गरिने एउटा बलियो कपडाको झोलाले नाली र खेतमा पुग्ने सयौँ पातला प्लास्टिकलाई रोक्छ।',
          attribution: 'दिगो बजार सचेतना नोट',
        },
        {
          type: 'paragraph',
          text: 'सचेत उपभोक्ता र सहयोगी व्यापारीको सानो प्रयासले खोला, खेतबारी र पैदल बाटाहरू सफा राख्न मद्दत पुर्‍याउँछ। एकपटक प्रयोग हुने प्लास्टिक प्रतिबन्धसम्बन्धी स्थानीय नियम बुझ्न सम्बन्धित नगरपालिका कार्यालयमा सम्पर्क गर्नुपर्दछ।',
        },
      ],
    },
  }),

  buildSampleArticle({
    id: 'preview-art-ec-5',
    slug: 'sustainable-community-forestry-and-fire-prevention',
    categorySlug: 'environment-climate',
    tagSlugs: ['climate', 'water'],
    authorName: 'Suman Adhikari',
    coverImagePath: IMG_HILLS,
    coverImageAlt: ALT_HILLS,
    publishedAt: '2026-10-27T04:00:00Z',
    en: {
      title: 'Dry-Season Forest Fire Prevention and Community Stewardship',
      summary:
        'Practical ways hillside residents, herders, and community forest user groups prevent dry-season wildfires and protect young trees.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Every spring across Nepal’s hills and lowlands, dry leaves, pine needles, and brisk winds turn careless sparks into fast-spreading forest fires that fill valleys with smoke, char young saplings, threaten homes, and dry out hillside springs. Most dry-season fires start accidentally from unguarded farm clearing burns, discarded cigarette butts, or unattended campfires rather than lightning. Community vigilance—led calmly by local forest user groups, farmers, and ward volunteers—prevents tremendous ecological and health loss. Official forest fire management rules, controlled burning permissions, and firefighting coordination remain under forestry offices and local emergency authorities.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Clearing firebreaks before wind seasons peak',
        },
        {
          type: 'paragraph',
          text: 'Raking dried pine needles and dead brush away from footpaths, boundary trails, and household roofs creates natural firebreaks that slow ground flames if a spark lands nearby. Careful timing of agricultural residue management—choosing calm, damp mornings rather than windy afternoons, or composting crop stalks into soil mulch instead of burning them—keeps fire safely away from tree lines while returning nutrients back to farmland.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Community habits that prevent forest fires',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'Never toss lit matchsticks or cigarette ends along forest trails, pasture ridges, or highway shoulders.',
            'Maintain cleared firelines along community forest borders and around rural schools and homes before dry spring winds arrive.',
            'Choose composting or mulching over open field burning wherever possible, and obey local forest-group burn restrictions.',
            'Ensure outdoor cooking fires used during picnics or herding trips are soaked completely with water and cold to the touch before leaving.',
            'Report smoke plumes early to community forest focal persons, ward offices, or local emergency responders rather than trying dangerous solo rescues in high winds.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Why forest protection keeps air and water healthier',
        },
        {
          type: 'paragraph',
          text: 'Intact undergrowth beneath community forests cushions heavy monsoon rain against landslides and filters valley air. Protecting forests from spring smoke protects children’s and elders’ lungs across whole districts.',
        },
        {
          type: 'quote',
          text: 'A single careless spark can erase twenty years of patient forest growth; shared vigilance keeps hills green and skies clear.',
          attribution: 'Community Forestry Practice Note',
        },
        {
          type: 'paragraph',
          text: 'Community forests thrive when everyday caution matches the dedication of local forest guards and user groups. For formal fire-season advisories, forest protection rules, or volunteer fireline coordination, always work through your local Community Forest User Group and division forest office.',
        },
      ],
    },
    ne: {
      title: 'सुख्खायाममा डढेलो रोकथाम र सामुदायिक वनको संरक्षण',
      summary:
        'पहाडी र तराई बस्तीमा सामुदायिक वन समूह, कृषक र स्थानीयवासीले वसन्तको सुक्खा याममा डढेलोबाट वन जोगाउने उपाय।',
      blocks: [
        {
          type: 'paragraph',
          text: 'हरेक वसन्त ऋतुमा सुकेका पात, सल्लाको खोटो र तेज हावाले गर्दा सानो लापरबाहीबाटै तीव्र वन डढेलो फैलने गर्छ, जसले उपत्यकामा धुवाँ भर्छ, कलिला बिरुवा नष्ट गर्छ, बस्ती जोखिममा पार्छ र पानीका मुहान सुकाउँछ। धेरैजसो डढेलो प्राकृतिक कारणले होइन, बाली अवशेष जलाउँदा गरिएको असावधानी, चुरोटको ठुटा वा राम्ररी ननिभाइएको आगोबाट सुरु हुन्छ। सामुदायिक वन उपभोक्ता समूह, किसान र युवाको सजग सहकार्यले ठूलो पर्यावरिक र स्वास्थ्य क्षति जोगाउन सक्छ। वन डढेलो नियन्त्रण र कानुनी कारबाही वन कार्यालय र विपद् निकायको मातहतमा रहन्छन्।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'हावा चल्ने यामअघि नै अग्निरेखा सफा गर्ने अभ्यास',
        },
        {
          type: 'paragraph',
          text: 'गोरेटो बाटो, वन सिमाना र घरगोठ वरिपरि थुप्रिएका सुकेका पात र झारपात बेलैमा पन्छाएर अग्निरेखा बनाउँदा आगो सहजै फैलिन पाउँदैन। खेतबारीको झार वा नल पराल दिउँसोको तेज हावामा जलाउनुको सट्टा माटोमा कुहाएर मल वा छापो बनाउँदा माटो पनि उर्वर हुन्छ र वन पनि जोगिन्छ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'डढेलो रोकथामका लागि सामुदायिक सजगताका कदम',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'वनको गोरेटो, खर्क वा राजमार्ग छेउमा बलेको सलाई वा चुरोटको ठुटा कहिल्यै नफाल्नुहोस्।',
            'सुक्खा हावा सुरु हुनुअघि नै सामुदायिक वनको सिमाना, विद्यालय र बस्ती वरिपरि सुकेका पात हटाई अग्निरेखा सुरक्षित बनाउनुहोस्।',
            'खेतबारीमा आगो लगाउनुको सट्टा झारपात कम्पोस्ट बनाउने बानी अपनाउनुहोस् र वन समूहका सुरक्षा नियम पालना गर्नुहोस्।',
            'वनभोज वा गोठाला जाँदा बालिएको आगो हिँड्नुअघि पानी हालेर पूर्ण चिसो भएको यकिन गरेर मात्र छोड्नुहोस्।',
            'कतै धुवाँ देखिएमा तेज हावामा एक्लै जोखिम नमोली तुरुन्तै सामुदायिक वन समिति, वडा कार्यालय वा सुरक्षा निकायमा खबर गर्नुहोस्।',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'वन सुरक्षा र स्वच्छ हावापानीबीचको सम्बन्ध',
        },
        {
          type: 'paragraph',
          text: 'सुरक्षित वनको तल्लो झारपातले मनसुनको भारी वर्षामा पहिरो रोक्छ र मुहान जोगाउँछ। डढेलो रोकिँदा बालबालिका र ज्येष्ठ नागरिकले वसन्त ऋतुमा सफा हावामा सास फेर्न पाउँछन्।',
        },
        {
          type: 'quote',
          text: 'एउटा सानो लापरबाहीले बीस वर्षको हरियाली खरानी बनाउन सक्छ; सामूहिक सजगताले नै पहाड र आकाश स्वच्छ राख्छ।',
          attribution: 'सामुदायिक वन अभ्यास नोट',
        },
        {
          type: 'paragraph',
          text: 'वन हेरालु, किसान र स्थानीयवासीको साझा जिम्मेवारीबाट सामुदायिक वन सुरक्षित रहन्छ। वन सुरक्षा नियम र डढेलो नियन्त्रण समन्वयका लागि सधैँ स्थानीय सामुदायिक वन उपभोक्ता समूह र डिभिजन वन कार्यालयसँग सहकार्य गर्नुपर्दछ।',
        },
      ],
    },
  }),

  buildSampleArticle({
    id: 'preview-art-ec-6',
    slug: 'rainwater-harvesting-for-hill-and-urban-homes',
    categorySlug: 'environment-climate',
    tagSlugs: ['water', 'climate'],
    authorName: 'Kopila Shrestha',
    coverImagePath: IMG_SPOUT,
    coverImageAlt: ALT_SPOUT,
    publishedAt: '2026-10-22T04:00:00Z',
    en: {
      title: 'Safe Rooftop Rainwater Collection for Dry-Season Household Use',
      summary:
        'Practical gutter cleaning, first-flush care, and covered storage tips for families capturing monsoon water responsibly.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Across hill ridge settlements with distant springs and dense urban wards facing dry-season tap shortages, capturing monsoon rainwater from clean roofs offers practical household relief. Even modest drums or covered cisterns connected to existing roof gutters supply water for laundry, toilet flushing, kitchen gardens, and livestock—easing demand on municipal pipelines and community spouts during lean months. Keeping collected water clean and mosquito-free requires simple routine maintenance rather than complex machinery. These tips cover general non-potable household storage habits; formal plumbing codes and drinking-water treatment standards must follow municipal guidelines and certified water testing.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Why covered tanks and first-rain flushing matter',
        },
        {
          type: 'paragraph',
          text: 'Roofs collect dust, bird droppings, and dry leaves between rainstorms. Letting the first ten minutes of heavy rain wash the roof clean before directing water into storage barrels—often via a simple removable pipe elbow—keeps tank sediment low. Equally important is sealing storage drums tightly with fine mesh screens and solid lids so sunlight does not encourage algae and mosquitoes cannot breed inside standing household water.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Simple practices for safe household rainwater storage',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Clean roof gutters and wire leaf guards before monsoon onset so leaves do not rot inside pipes.',
            'Divert the first dusty minutes of rainfall away from clean storage barrels onto garden beds instead.',
            'Cover every storage barrel, tank, and overflow vent tightly with fine mosquito mesh and secure lids.',
            'Place storage barrels on level, sturdy stone or concrete bases well clear of house foundations.',
            'Keep harvested water clearly designated for washing and gardening unless treated specifically to verified drinking standards.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Pairing rainwater collection with groundwater recharge',
        },
        {
          type: 'paragraph',
          text: 'When storage barrels fill completely during peak July storms, directing overflow pipes toward permeable soil soak pits or garden trenches feeds local wells quietly instead of flooding street drains.',
        },
        {
          type: 'quote',
          text: 'Catching clean rain respectfully during monsoon months eases dry-season strain for the entire neighborhood.',
          attribution: 'Water Conservation Note',
        },
        {
          type: 'paragraph',
          text: 'Thoughtful rooftop harvesting turns seasonal cloudbursts from courtyard runoff into dependable household support. Homeowners planning larger underground cisterns or drinking-water filtration should consult qualified municipal engineers and local water authorities.',
        },
      ],
    },
    ne: {
      title: 'सुख्खायामका लागि घरको छानाबाट सुरक्षित वर्षाको पानी सङ्कलन',
      summary:
        'छाना र नाली सफाइ, सुरुवाती पानी छुट्याउने र लामखुट्टेरहित ढाकिएको भण्डारणमार्फत वर्षाको पानी सदुपयोग गर्ने उपाय।',
      blocks: [
        {
          type: 'paragraph',
          text: 'पानीको मुहान टाढा भएका पहाडी बस्ती र धारामा कम पानी आउने सहरी क्षेत्र दुवैमा मनसुनको वर्षाको पानी सफा छानाबाट सङ्कलन गर्नु अत्यन्त उपयोगी उपाय हो। सामान्य ड्रम वा ढाकिएको ट्याङ्कीमा जम्मा गरिएको पानीले लुगा धुने, सरसफाइ गर्ने, करेसाबारी र पशुचौपायाका लागि सहजता दिई सुख्खायाममा पाइप र ढुङ्गेधारामा पर्ने चाप घटाउँछ। सङ्कलित पानी सफा र लामखुट्टेरहित राख्न जटिल प्रविधि होइन, नियमित सरसफाइ काफी हुन्छ। यहाँ घरायसी उपयोगका सामान्य उपाय दिइएका छन्; पिउने पानीको शुद्धता र निर्माण मापदण्डका लागि नगरपालिका र प्राविधिक मापदण्ड पालना गर्नुपर्दछ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'सुरुवाती धुलो बगाउने र ट्याङ्की छोपेर राख्ने महत्त्व',
        },
        {
          type: 'paragraph',
          text: 'सुख्खा दिनमा घरको छानामा धुलो, चराको बिस्टा र पातपतिङ्गर जम्मा हुन्छन्। वर्षा सुरु भएको पहिलो दश मिनेटको पानी सफा ड्रममा नलगाई बगैँचा वा नालीमा बगाएर छाना पखालिएपछि मात्र भण्डारण गर्दा पानी सफा रहन्छ। साथै ड्रम वा ट्याङ्कीको मुख जाली र बलियो बिर्कोले राम्ररी छोप्दा लेउ लाग्न पाउँदैन र लामखुट्टे पनि फैलन सक्दैन।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'वर्षाको पानी सुरक्षित भण्डारणका सरल अभ्यास',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'मनसुन सुरु हुनुअघि नै छानाको बलेँसी र पाइपको जाली सफा गर्नुहोस् ताकि पात कुहिएर पानी फोहोर नहोस्।',
            'परेको सुरुवाती धुलो मिसिएको पानी भण्डारण भाँडोमा नलगाई करेसाबारी वा माटोमा पठाउनुहोस्।',
            'सबै पानीका ड्रम, ट्याङ्की र अतिरिक्त पानी बग्ने पाइपमा मसिना जाली र कसिलो बिर्को अनिवार्य राख्नुहोस्।',
            'भरिएको ट्याङ्कीको भार थाम्न सक्ने समतल र बलियो जगमा घरको भित्ताबाट थोरै दूरी राखेर राख्नुहोस्।',
            'विशेष परीक्षण र शुद्धीकरणबिना सङ्कलित पानीलाई पिउनका लागि होइन, सरसफाइ र सिँचाइका लागि छुट्याएर प्रयोग गर्नुहोस्।',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'बढी भएको पानी जमिनमुनि रसाउने व्यवस्था',
        },
        {
          type: 'paragraph',
          text: 'साउन–भदौको ठूलो झरीमा ट्याङ्की भरिएर बग्ने पानीलाई सडकमा नबगाई करेसाबारी वा रिचार्ज खाल्डोमा पठाउँदा टोलको भूमिगत जलसतह कायम रहन मद्दत पुग्छ।',
        },
        {
          type: 'quote',
          text: 'मनसुनको सफा आकाशे पानी जोगाउने बानीले सुख्खायाममा पूरै बस्तीको पानी संकट हल्का पार्छ।',
          attribution: 'जल संरक्षण सचेतना नोट',
        },
        {
          type: 'paragraph',
          text: 'सुव्यवस्थित रूपमा वर्षाको पानी सङ्कलन गर्दा आँगनको पानी खेर नगई परिवारको दैनिक काममा उपयोगी हुन्छ। ठूला भूमिगत ट्याङ्की निर्माण वा पिउने पानी प्रशोधनका लागि योग्य इन्जिनियर र स्थानीय खानेपानी प्राविधिकको सल्लाह लिनुपर्दछ।',
        },
      ],
    },
  }),

  buildSampleArticle({
    id: 'preview-art-ec-7',
    slug: 'clean-air-and-smokeless-cooking-habits',
    categorySlug: 'environment-climate',
    tagSlugs: ['climate', 'safety'],
    authorName: 'Anjana Poudel',
    coverImagePath: IMG_HILLS,
    coverImageAlt: ALT_HILLS,
    publishedAt: '2026-10-17T04:00:00Z',
    en: {
      title: 'Protecting Indoor and Neighborhood Air Quality Through Everyday Choices',
      summary:
        'Practical ventilation, dry-wood and clean-cooking habits, and smoke-free yard routines supporting family lung health.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Clean air matters as deeply inside rural kitchens and urban bedrooms as it does along city highways. Indoor smoke from damp firewood in poorly ventilated rooms irritates eyes and lungs—affecting cooks, infants, and grandparents resting nearby every day. Outside, burning household plastic trash, autumn weeds, or dusty construction debris worsens winter haze across valleys and towns. Improving everyday air quality begins with realistic, affordable choices families and neighborhoods control directly. Official ambient air quality advisories and health guidance should always be checked with municipal health and environment agencies.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Simple kitchen improvements make breathing easier',
        },
        {
          type: 'paragraph',
          text: 'Even where families rely on firewood or crop residues for cooking, small practical habits cut smoke dramatically. Drying split firewood thoroughly under dry eaves before burning, keeping stove chimneys clear of soot, and adding a cross-ventilation window or chimney hood vents harsh smoke outside rather than trapping it indoors. Wherever households can combine cleaner options—such as improved mud stoves, biogas, solar cookers, or electric induction during off-peak power—indoor air stays noticeably fresher.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Everyday habits for cleaner indoor and outdoor air',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'Keep kitchen windows or high air vents open while cooking so steam and smoke escape steadily.',
            'Dry firewood thoroughly before use and clean stove flues regularly to keep combustion cleaner and cut soot.',
            'Avoid burning plastic bags, painted wood, foam, or rubber scraps indoors or in neighborhood ditches.',
            'Sweep dusty courtyards lightly dampened rather than kicking dry dust clouds into children’s play spaces.',
            'Check local clean-air alerts on smoky winter mornings and encourage walking or shared public transit for short errands.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Protecting sensitive family members on hazy days',
        },
        {
          type: 'paragraph',
          text: 'Children, pregnant women, older residents, and anyone with asthma feel poor air first. Scheduling strenuous outdoor exercise away from rush-hour roads and seeking timely health-post care for lingering coughs protects long-term breathing comfort.',
        },
        {
          type: 'quote',
          text: 'Every ventilated kitchen and every unburned pile of plastic leaves cleaner air for everyone sharing the valley.',
          attribution: 'Clean Air Awareness Note',
        },
        {
          type: 'paragraph',
          text: 'Clean breathing spaces at home and across neighborhoods support daily stamina and healthier aging. For persistent respiratory symptoms always consult qualified health workers, and check municipal environment updates for official air-quality alerts.',
        },
      ],
    },
    ne: {
      title: 'दैनिक बानीबाट घरभित्र र टोलको स्वच्छ हावा जोगाउने उपाय',
      summary:
        'भान्सामा हावा खेल्ने व्यवस्था, सुकेको दाउरा वा स्वच्छ चुलो प्रयोग र फोहोर नजलाउने बानीले परिवारको श्वासप्रश्वास कसरी जोगाउँछ।',
      blocks: [
        {
          type: 'paragraph',
          text: 'स्वच्छ हावा सहरका व्यस्त सडकमा मात्र होइन, गाउँको भान्सा र सुत्ने कोठाभित्र पनि उत्तिकै आवश्यक छ। हावा नखेल्ने कोठामा चिसो दाउरा बाल्दा निस्कने धुवाँले खाना पकाउने सदस्य, साना शिशु र ज्येष्ठ नागरिकको आँखा र फोक्सोमा दैनिक असर पुर्‍याउँछ। बाहिर टोलमा प्लास्टिक फोहोर, झारपात वा निर्माण धुलो जलाउँदा हिउँदको हुस्सु र प्रदूषण अझै बाक्लो हुन्छ। दैनिक हावा स्वच्छ राख्न महँगो प्रविधि होइन, घरपरिवारले सजिलै अपनाउन सक्ने व्यावहारिक कदमहरू उपयोगी हुन्छन्। आधिकारिक वायु गुणस्तर सूचनाका लागि स्थानीय वातावरण र स्वास्थ्य निकायको जानकारी हेर्नुपर्दछ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'भान्साको सानो सुधारले सास फेर्न ल्याउने सहजता',
        },
        {
          type: 'paragraph',
          text: 'जहाँ खाना पकाउन दाउरा वा कृषि अवशेष प्रयोग हुन्छ, त्यहाँ पनि सानो सावधानीले धुवाँ निकै घटाउन सकिन्छ। दाउरा ओस नलाग्ने ठाउँमा राम्ररी सुकाएर मात्र प्रयोग गर्नु, सुधारिएको माटोको चुलोको चिम्नी समयसमयमा सफा गर्नु र भान्सामा झ्याल वा धुवाँ निस्कने भेन्टिलेसन राख्नु अत्यन्त लाभदायक हुन्छ। सम्भव भएका घरपरिवारले बायोग्यास, सौर्य ऊर्जा वा विद्युतीय चुलोको सहारा लिँदा भान्साको हावा झनै स्वच्छ रहन्छ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'स्वच्छ हावाका लागि दैनिक व्यावहारिक बानी',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'खाना पकाउँदा बाफ र धुवाँ बाहिर जान सकोस् भनी भान्साको झ्याल वा माथिल्लो हावा प्वाल खुला राख्नुहोस्।',
            'दाउरा राम्ररी सुकाएर प्रयोग गर्नुहोस् र चुलोको चिम्नी नियमित सफा राख्नुहोस् ताकि धुवाँ र मोसो कम होस्।',
            'घरभित्र वा टोलको नालीमा प्लास्टिक, रङ्गाइएको काठ, फोम वा टायर कहिल्यै नजलाउनुहोस्।',
            'सुक्खा आँगन र बाटो बढार्दा धुलो उडेर बालबालिकाको मुखमा नपरोस् भनी हल्का पानी छर्केर सफा गर्नुहोस्।',
            'प्रदूषित बिहानीमा स्थानीय स्वास्थ्य सूचनामा ध्यान दिनुहोस् र नजिकको कामका लागि पैदल हिँड्ने वा सार्वजनिक यातायात प्रयोग गर्ने बानी बसाल्नुहोस्।',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'धुवाँ र धुलो भएको दिनमा संवेदनशील सदस्यको हेरचाह',
        },
        {
          type: 'paragraph',
          text: 'बालबालिका, गर्भवती महिला, ज्येष्ठ नागरिक र दमका बिरामीलाई दूषित हावाले छिटो असर गर्छ। व्यस्त सडक छेउमा कडा व्यायाम नगर्ने र लगातार खोकी लागेमा स्वास्थ्य चौकीमा जाँच गराउने बानीले दीर्घकालीन रोगबाट बचाउँछ।',
        },
        {
          type: 'quote',
          text: 'हावा खेल्ने भान्सा र नजलाइएको प्लास्टिकको प्रत्येक थुप्रोले एउटै उपत्यकामा बस्ने सबैलाई सफा सास छोड्छ।',
          attribution: 'स्वच्छ वायु सचेतना नोट',
        },
        {
          type: 'paragraph',
          text: 'घर र टोलमा स्वच्छ हावाको वातावरणले स्वास्थ्य र कार्यक्षमता दुवै बढाउँछ। लगातार श्वासप्रश्वास समस्या देखिएमा स्वास्थ्यकर्मीसँग परामर्श लिनुहोस् र आधिकारिक वायु गुणस्तर अद्यावधिकका लागि स्थानीय निकायका सूचना पालना गर्नुहोस्।',
        },
      ],
    },
  }),

  buildSampleArticle({
    id: 'preview-art-ec-8',
    slug: 'soil-conservation-and-terrace-care-in-hills',
    categorySlug: 'environment-climate',
    tagSlugs: ['climate', 'water'],
    authorName: 'Meena Rai',
    coverImagePath: IMG_HILLS,
    coverImageAlt: ALT_HILLS,
    publishedAt: '2026-10-12T04:00:00Z',
    en: {
      title: 'Protecting Topsoil, Retaining Walls, and Rural Trails Before Monsoon',
      summary:
        'Practical terrace drainage, grass-strip planting, and stone-wall maintenance habits helping hill communities reduce erosion.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Across Nepal’s mid-hills and steep valley rims, fertile topsoil and safe footpaths depend on thoughtful terrace upkeep year after year. Intense cloudbursts can strip bare slopes rapidly when drainage paths are blocked, retaining walls crack unnoticed, or trees are cleared hastily above trails. Traditional Nepali farming wisdom—combining neatly leveled terraces, deep-rooted fodder grasses on terrace risers, and careful stone-wall repairs—already demonstrates sustainable slope stewardship. These awareness points summarize practical community upkeep; engineering design for major roadside retaining walls and landslide stabilization requires qualified civil and geotechnical specialists.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Keeping slope water slow and guided rather than trapped',
        },
        {
          type: 'paragraph',
          text: 'Excess rainwater causes most small terrace slips not simply because water flows downhill, but because blocked channels force water to pool behind stone walls until soil turns heavy and slumps. Maintaining gentle, grass-lined drainage ditches that guide excess runoff safely toward rocky natural gullies relieves water pressure behind terrace edges without scouring fertile crop beds.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Practical slope and soil care steps for rural communities',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Plant deep-rooted local grasses, bamboo, or broom grass (*amriso*) along terrace risers and footpath banks to hold soil firmly.',
            'Inspect stone retaining walls and trail culverts every spring and repair loose stones calmly before heavy July rains.',
            'Avoid dumping excavated road soil loosely over steep farm borders or natural stream beds.',
            'Keep crop mulch, farmyard compost, and cover crops over bare soil between planting seasons to reduce splash erosion.',
            'Report fresh hillside ground cracks or bulging retaining walls promptly to ward officials rather than ignoring early signs.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Balancing road access with slope stability',
        },
        {
          type: 'paragraph',
          text: 'Rural feeder trails and roads serve vital clinic and market needs, yet unguided heavy excavation without side drains often triggers recurring monsoon blockages. Encouraging communities to ask for proper drainage planning during local road consultations protects fields below as well as travelers above.',
        },
        {
          type: 'quote',
          text: 'Guided water and rooted hillsides preserve fertile terraces and keep neighborhood trails passable across seasons.',
          attribution: 'Hillside Stewardship Note',
        },
        {
          type: 'paragraph',
          text: 'Careful seasonal terrace maintenance sustains rural food security and safer travel across mountain wards. Whenever deep slope cracks, structural wall bulges, or active landslide hazards appear, residents should vacate danger spots immediately and notify local engineering and disaster authorities.',
        },
      ],
    },
    ne: {
      title: 'मनसुनअघि पहाडी खेतबारीको माटो, पर्खाल र ग्रामीण गोरेटो संरक्षण',
      summary:
        'कान्लामा घाँस रोप्ने, पानी निकास खुला राख्ने र ढुङ्गे पर्खाल मर्मत गर्ने व्यावहारिक अभ्यासले भूक्षय कसरी कम गर्छ।',
      blocks: [
        {
          type: 'paragraph',
          text: 'नेपालका मध्यपहाडी क्षेत्र र भिराला बस्तीहरूमा उर्वर माटो र सुरक्षित गोरेटो बाटो जोगाउन खेतका कान्ला र पर्खालको नियमित हेरचाह अपरिहार्य हुन्छ। पानी निकासको नाली थुनिँदा, पर्खालका चिरिएका ढुङ्गा मर्मत नहुँदा वा भिरालो पाखामा बिरुवा नासिँदा भारी झरीले माटो बगाउने जोखिम बढ्छ। कान्ला सम्याउने, डिलमा बलियो जरा हुने घाँस रोप्ने र ढुङ्गे पर्खाल मर्मत गर्ने परम्परागत नेपाली कृषि सीप दिगो भू-संरक्षणका उत्कृष्ट उदाहरण हुन्। ठूला सडक पर्खाल वा पहिरो रोकथामका लागि भने योग्य प्राविधिक तथा इन्जिनियरको डिजाइन आवश्यक हुन्छ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'भिरालो जमिनमा पानी थुनेर होइन, सुरक्षित निकास दिएर बगाउने',
        },
        {
          type: 'paragraph',
          text: 'धेरैजसो साना कान्ला भत्कनुको कारण पानी ओरालो बग्नु मात्र होइन, निकास थुनिएर पर्खाल पछाडि पानी जम्नु हो। घाँसले ढाकिएको सानो नालीमार्फत अतिरिक्त वर्षाको पानीलाई सुरक्षित रूपमा प्राकृतिक खोल्सीतर्फ पठाउँदा पर्खालपछाडिको दबाब घट्छ र खेतको मलिलो माटो पनि बगेर जाँदैन।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'ग्रामीण समुदायले अपनाउन सक्ने भू-संरक्षणका कदम',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'खेतका कान्ला, डिल र गोरेटो छेउमा माटो समात्न सक्ने अम्रिसो, नेपियर, बाँस वा स्थानीय घाँसका बिरुवा रोप्नुहोस्।',
            'असार–साउनको भारी झरी सुरु हुनुअघि नै वसन्त याममै खेतका ढुङ्गे पर्खाल र बाटोको नाली जाँचेर खुकुलो ढुङ्गा मर्मत गर्नुहोस्।',
            'सडक वा घर खन्दा निस्किएको खुकुलो माटो सिधै तल्लो खेत वा खोलाको किनारामा नफाल्नुहोस्।',
            'बाली भित्र्याएपछि खाली जमिनमा पातपतिङ्गर वा छापो राखेर वर्षाको थोपाले माटो बगाउनबाट जोगाउनुहोस्।',
            'पाखामा नयाँ चिरा परेको वा पर्खाल बाहिर निस्किएको देखिएमा बेवास्ता नगरी तुरुन्तै वडा कार्यालयमा जानकारी गराउनुहोस्।',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'सडक पहुँच र भिरालो जमिनको स्थिरताबीच सन्तुलन',
        },
        {
          type: 'paragraph',
          text: 'ग्रामीण सडकले स्वास्थ्य चौकी र बजार पुग्न सहज बनाउँछ, तर पानी निकासको नाली नबनाई भिरालो काट्दा मनसुनमा बारम्बार पहिरो र बाटो बन्द हुने समस्या आउँछ। स्थानीय योजना बैठकमा नाली र पर्खालसहितको दिगो बाटो माग गर्नु सबैको हितमा हुन्छ।',
        },
        {
          type: 'quote',
          text: 'नियन्त्रित पानी निकास र जरा बाँधिएको पाखाले नै उब्जाउ कान्ला र सुरक्षित बाटो जोगाउँछ।',
          attribution: 'पहाडी भू-संरक्षण नोट',
        },
        {
          type: 'paragraph',
          text: 'नियमित मौसमी मर्मतसम्भारले ग्रामीण खाद्य सुरक्षा र यातायात सुरक्षालाई दिगो बनाउँछ। यदि जमिनमा गहिरो चिरा परेमा, पर्खाल लच्किएमा वा पहिरोको सक्रिय जोखिम देखिएमा तुरुन्तै सुरक्षित स्थानमा सरेर स्थानीय प्राविधिक र विपद् निकायलाई खबर गर्नुपर्दछ।',
        },
      ],
    },
  }),

  buildSampleArticle({
    id: 'preview-art-ec-9',
    slug: 'youth-eco-clubs-and-neighborhood-stewardship',
    categorySlug: 'environment-climate',
    tagSlugs: ['climate', 'community'],
    authorName: 'Niraj Chaudhary',
    coverImagePath: IMG_SPOUT,
    coverImageAlt: ALT_SPOUT,
    publishedAt: '2026-10-07T04:00:00Z',
    en: {
      title: 'Organizing Meaningful Youth Environmental Actions Without Littering',
      summary:
        'Practical ideas for school eco-clubs and youth groups—seedling nurseries, waste audits, zero-plastic events, and water care.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Young students and neighborhood youth clubs across Nepal bring tremendous energy to protecting rivers, schoolyards, and parks. However, one-off awareness rallies sometimes ironically leave behind printed banners, plastic water bottles, and discarded snack wrappers right after speeches conclude. Shifting toward practical, ongoing eco-club projects—such as keeping school waste bins sorted, maintaining native flower beds, tracking water leaks, and running plastic-free sports tournaments—helps youths experience real, visible stewardship rather than symbolic slogans. School-based environmental initiatives should always operate with teacher supervision and appropriate outdoor safety precautions.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Turning one-day campaigns into lasting habits',
        },
        {
          type: 'paragraph',
          text: 'Picking up litter once a year teaches far less than examining why wrappers accumulate beside a school tuck shop or bus stop in the first place. When students conduct a calm twenty-minute visual audit of school grounds—noting missing trash bins, leaking taps, or unshaded corners—they identify practical fixes the whole student body can champion. Replacing printed vinyl banners with reusable hand-painted cloth signs also models sustainability directly.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Meaningful activities for youth eco-clubs',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'Check school drinking taps and toilet valves weekly with maintenance staff to stop silent water leaks early.',
            'Maintain a small campus compost pit and herb garden where kitchen peelings nourish marigolds and vegetables.',
            'Run annual sports meets and cultural programs completely free of disposable plastic water bottles and foam plates.',
            'Build reusable cloth banners and chalk notices instead of single-use vinyl prints for club awareness days.',
            'Equip cleanup volunteers with sturdy gloves, tongs, covered footwear, and adult oversight—never handling medical or sharp waste bare-handed.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Respecting safety during outdoor cleanups',
        },
        {
          type: 'paragraph',
          text: 'Cleanups near riverbanks, drains, or roadsides require clear boundaries, high-visibility supervision, and firm rules against touching broken glass, batteries, or unknown chemical containers without trained municipal sanitation help.',
        },
        {
          type: 'quote',
          text: 'Real environmental leadership begins when young people redesign everyday habits so fewer messes are made tomorrow.',
          attribution: 'Youth Eco-Club Guidance',
        },
        {
          type: 'paragraph',
          text: 'Thoughtful student projects inspire households across entire wards by showing practical solutions in action. Youth clubs planning larger neighborhood river cleanups or tree plantings should always coordinate safety and disposal logistics with their school administration and local ward office.',
        },
      ],
    },
    ne: {
      title: 'युवा इको-क्लब र फोहोर नछोडी गरिने अर्थपूर्ण वातावरणीय कार्य',
      summary:
        'विद्यालयका इको-क्लब र युवा समूहले बिरुवा नर्सरी, पानी चुहावट जाँच र प्लास्टिकमुक्त कार्यक्रममार्फत दिगो संरक्षण कसरी गर्ने।',
      blocks: [
        {
          type: 'paragraph',
          text: 'नेपालका विद्यालय र टोलका युवा क्लबहरू नदी, चौर र उद्यान जोगाउन निकै उत्साही देखिन्छन्। तर कहिलेकाहीँ एकदिने सचेतना र्‍याली सकिएपछि मञ्च वरिपरि फ्लेक्स ब्यानर, पानीका खाली बोतल र खाजाका प्याकेट नै छरिएर रहेका पाइन्छन्। भाषण र एकदिने कार्यक्रमको साटो विद्यालयमा फोहोर वर्गीकरण, पानी चुहावट जाँच, सानो नर्सरी निर्माण र प्लास्टिकमुक्त खेलकुद प्रतियोगिताजस्ता निरन्तर गतिविधि गर्दा युवाले वास्तविक संरक्षण अनुभव गर्छन्। विद्यालयस्तरीय यस्ता कार्य शिक्षकको निगरानी र सुरक्षा सावधानीसहित सञ्चालन गर्नुपर्दछ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'एकदिने अभियानलाई दीर्घकालीन बानीमा बदल्ने',
        },
        {
          type: 'paragraph',
          text: 'वर्षमा एकपटक फोहोर टिप्नुभन्दा क्यान्टिन वा बस बिसौनीमा फोहोर किन थुप्रिन्छ भनी बुझ्नु अझ उपयोगी हुन्छ। विद्यार्थीहरूले विद्यालय परिसरको बीस मिनेटको निरीक्षण गरेर कहाँ डस्टबिन नपुगेको छ, कुन धारा चुहिएको छ वा कहाँ छहारीको बिरुवा आवश्यक छ भनी पहिचान गर्दा समाधान सजिलै निस्कन्छ। एकपटक प्रयोग हुने फ्लेक्स ब्यानरको सट्टा पुनःप्रयोग हुने कपडाको ब्यानर प्रयोग गर्नु आफैँमा राम्रो उदाहरण हो।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'युवा इको-क्लबका लागि अर्थपूर्ण गतिविधिहरू',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'विद्यालयका खानेपानी धारा र शौचालयका ट्यांकीमा पानी चुहावट छ वा छैन भनी साप्ताहिक जाँच गरी तुरुन्तै मर्मतका लागि खबर गर्नुहोस्।',
            'विद्यालयको कुनामा सानो कम्पोस्ट खाडल र बगैँचा बनाएर कुहिने फोहोरबाट सयपत्री फूल वा तरकारी हुर्काउनुहोस्।',
            'वार्षिक खेलकुद तथा सांस्कृतिक कार्यक्रमलाई एकपटक प्रयोग हुने प्लास्टिक बोतल र थालबिना सम्पन्न गर्ने नियम बनाउनुहोस्।',
            'चेतना दिवसका लागि फ्लेक्सको सट्टा बारम्बार लेख्न मिल्ने कपडा वा कालोपाटीको सूचना प्रयोग गर्नुहोस्।',
            'सरसफाइ अभियानमा बाक्लो पन्जा, चिम्टा, बन्द जुत्ता र वयस्कको निगरानी अनिवार्य राख्नुहोस् तथा धारिलो वा स्वास्थ्यजन्य फोहोर नाङ्गो हातले नछुनुहोस्।',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'बाहिरी सरसफाइमा सुरक्षा सीमाको पालना',
        },
        {
          type: 'paragraph',
          text: 'खोला किनारा, नाली वा सडक छेउको सरसफाइमा स्पष्ट सुरक्षा दूरी, शिक्षकको उपस्थिति र सिसा, ब्याट्री वा अज्ञात रसायन नछुने कडा नियम पालन गर्नुपर्दछ।',
        },
        {
          type: 'quote',
          text: 'भोलि फोहोर नै नबनोस् भनी आजैका बानी सुधार गर्नु नै युवाहरूको सच्चा वातावरणीय नेतृत्व हो।',
          attribution: 'युवा इको-क्लब मार्गदर्शन',
        },
        {
          type: 'paragraph',
          text: 'विद्यार्थीका व्यावहारिक पहलले विद्यालय हुँदै टोलका घरपरिवारसम्म सकारात्मक सन्देश पुर्‍याउँछ। ठूला टोल सरसफाइ वा वृक्षारोपण कार्यक्रमका लागि सधैँ विद्यालय प्रशासन र स्थानीय वडा कार्यालयसँग समन्वय गर्नुपर्दछ।',
        },
      ],
    },
  }),

  buildSampleArticle({
    id: 'preview-art-ec-10',
    slug: 'climate-smart-kitchen-gardens-for-families',
    categorySlug: 'environment-climate',
    tagSlugs: ['climate', 'community'],
    authorName: 'Rajendra Bista',
    coverImagePath: IMG_HILLS,
    coverImageAlt: ALT_HILLS,
    publishedAt: '2026-10-02T04:00:00Z',
    en: {
      title: 'Resilient Home Kitchen Gardens Across Changing Seasons',
      summary:
        'Practical soil mulching, companion planting, seed saving, and water-wise garden habits for rural yards and urban rooftops.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Whether a household tends a hillside terrace plot, a Tarai backyard, or recycled crates on a city rooftop, home kitchen gardens offer fresh greens, lower grocery spending, and hands-on ecological learning for children. As rainfall arrives in sharper bursts separated by longer dry stretches, simple water-wise and soil-protecting garden habits help crops handle weather swings calmly without heavy chemical inputs. These practical pointers complement formal agricultural extension services provided by municipal agriculture offices and local cooperatives.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Keeping moisture in soil during dry weeks',
        },
        {
          type: 'paragraph',
          text: 'Leaving garden soil bare under fierce midday sun bakes the surface hard and dries out shallow vegetable roots rapidly. Spreading a light layer of dried straw, shredded leaves, or dry grass clippings (*mulch*) around tomato, bean, and leafy green stems keeps soil noticeably cooler, cuts watering needs, and slows weed growth naturally. Watering early in the morning or after sunset rather than midday also helps plants absorb moisture before evaporation.',
        },
        {
          type: 'heading',
          level: 2,
          text: 'Simple seasonal steps for kitchen gardens',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Enrich beds and pots with cured household kitchen compost instead of relying heavily on synthetic fertilizers.',
            'Protect soil moisture with dry leaf or straw mulch around growing stems and water gently at plant bases.',
            'Pair diverse local crops—such as marigolds alongside tomatoes or climbing beans with corn—to invite helpful pollinators and deter pests gently.',
            'Save clean, dry seeds from hardy local vegetable varieties in labeled glass jars for the following planting season.',
            'Use raised containers or good drainage holes in rooftop gardens so intense monsoon showers do not waterlog roots or stain slabs.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Checking safe pest care around children',
        },
        {
          type: 'paragraph',
          text: 'Because kitchen gardens sit right beside family doors and play spaces, avoiding harsh sprays and prioritizing hand-picking pests, neem-based preparations, or ash barriers keeps fresh greens safe for immediate home cooking.',
        },
        {
          type: 'quote',
          text: 'Healthy living soil nourished by kitchen compost turns even a narrow doorstep patch into resilient nourishment.',
          attribution: 'Home Gardening Note',
        },
        {
          type: 'paragraph',
          text: 'Tending a few hardy greens teaches children patience, seasons, and care for earthworms and pollinators alike. Farmers and urban gardeners seeking region-specific crop calendars, soil testing, or pest-management advice should consult their local municipal agriculture service center.',
        },
      ],
    },
    ne: {
      title: 'बदलँदो मौसमअनुसार घरआँगन र कौसीमा दिगो करेसाबारी अभ्यास',
      summary:
        'माटोमा छापो हाल्ने, स्थानीय बीउ जोगाउने, पानीको बचत र कम्पोस्ट प्रयोगबाट परिवारका लागि ताजा तरकारी उब्जाउने तरिका।',
      blocks: [
        {
          type: 'paragraph',
          text: 'पहाडी आँगन, तराईको बारी वा सहरको कौसीमा राखिएको सानो गमला जे भए पनि घरकै करेसाबारीले परिवारलाई ताजा हरियो तरकारी दिन्छ, खर्च घटाउँछ र बालबालिकालाई प्रकृतिको नजिक ल्याउँछ। आजभोलि वर्षा कहिले एकैपटक भारी पर्ने र कहिले लामो खडेरी लाग्ने हुँदा माटो र पानी जोगाउने सरल करेसाबारी विधि अपनाउनु निकै उपयोगी हुन्छ। यी व्यावहारिक उपायहरूले स्थानीय तहको कृषि सेवा केन्द्र र सहकारीबाट दिइने प्राविधिक परामर्शलाई पूरक सहयोग गर्छन्।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'सुख्खा दिनमा माटोको चिस्यान जोगाइराख्ने उपाय',
        },
        {
          type: 'paragraph',
          text: 'दिउँसोको चर्को घाममा खाली छोडिएको माटो छिट्टै कडा हुन्छ र बिरुवाको जरा सुक्न थाल्छ। गोलभेँडा, सिमी वा सागको फेद वरिपरि सुकेको पराल, घाँस वा पातपतिङ्गरको पातलो तह (छापो) बिछ्याउँदा माटो शीतल रहन्छ, कम पानीले पुग्छ र झार पनि कम उम्रन्छ। दिउँसो घाममा भन्दा बिहान वा साँझपख बिरुवाको फेदमा पानी हाल्दा वाफ बनेर खेर जाने क्रम घट्छ।',
        },
        {
          type: 'heading',
          level: 2,
          text: 'करेसाबारी र कौसी खेतीका सरल मौसमी कदम',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'रासायनिक मलमा मात्र भर नपरी घरमै बनाइएको पाकेको कम्पोस्ट मलले बारी र गमलाको माटो उर्वर बनाउनुहोस्।',
            'बिरुवाको फेदमा सुकेको पात वा परालको छापो राख्नुहोस् र बोट भिजाउनुको सट्टा जरामा बिस्तारै पानी हाल्नुहोस्।',
            'गोलभेँडासँगै सयपत्री फूल वा मकैसँगै सिमीजस्ता मिश्रित बाली लगाउँदा परागसेचन गर्ने कीरा आकर्षित हुन्छन् र रोगकीरा कम लाग्छ।',
            'राम्रो फलेका स्थानीय जातका तरकारीको बीउ राम्ररी सुकाएर सफा सिसीमा नाम र मिति लेखी अर्को यामका लागि सुरक्षित राख्नुहोस्।',
            'कौसीमा रोपिएका गमला वा बाकसमा पानी जम्न नदिन तल पानी तर्किने प्वाल र उठेको टेको राख्नुहोस् ताकि मनसुनमा जरा नकुहिऊन्।',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'घरछेउको बारीमा सुरक्षित कीरा नियन्त्रण',
        },
        {
          type: 'paragraph',
          text: 'करेसाबारी घरको ढोका र बालबालिका खेल्ने ठाउँ नजिकै हुने भएकाले कडा रासायनिक विषादी प्रयोग नगर्नु सुरक्षित हुन्छ। हातले कीरा टिप्ने, नीमको झोल वा खरानी प्रयोग गर्ने सुरक्षित विधिले भान्सामा रसायनरहित सागसब्जी पुर्‍याउँछ।',
        },
        {
          type: 'quote',
          text: 'भान्साको कम्पोस्टले पोषित जीवित माटोले सानो कौसी वा आँगनलाई पनि वर्षैभरि ताजा पोषणको स्रोत बनाउँछ।',
          attribution: 'घरेलु करेसाबारी सचेतना नोट',
        },
        {
          type: 'paragraph',
          text: 'आफ्नै हातले सागसब्जी हुर्काउँदा बालबालिकाले मौसम, धैर्य र माटोको महत्त्व प्रत्यक्ष सिक्छन्। क्षेत्रअनुसारको बाली पात्रो, माटो परीक्षण र कृषि प्राविधिक सल्लाहका लागि स्थानीय तहको कृषि विकास शाखामा सम्पर्क गर्नुपर्दछ।',
        },
      ],
    },
  }),
];
