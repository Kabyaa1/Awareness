-- Phase 8 Initial Sample Content Seed
-- Adds internal sample origin tracking (`is_initial_sample`) on articles and
-- idempotently seeds 8 taxonomy tags + 10 realistic bilingual articles (2 per primary category)
-- published immediately and distinguishable in the CMS so administrators can inspect, edit,
-- archive, or delete them without ever duplicating rows across repeated initialization runs.

alter table public.articles
  add column if not exists is_initial_sample boolean not null default false;

create index if not exists idx_articles_initial_sample
  on public.articles (is_initial_sample, status);

-- Seed canonical taxonomy tags idempotently.
insert into public.tags (slug, label_en, label_ne)
values
  ('literacy', 'Literacy', 'साक्षरता'),
  ('digital-safety', 'Digital Safety', 'डिजिटल सुरक्षा'),
  ('rights', 'Equal Rights', 'समान अधिकार'),
  ('safety', 'Safety', 'सुरक्षा'),
  ('climate', 'Climate', 'जलवायु'),
  ('water', 'Water & Forests', 'पानी र वन'),
  ('governance', 'Civic Duty', 'नागरिक दायित्व'),
  ('community', 'Community Care', 'सामुदायिक हेरचाह')
on conflict (slug) do nothing;

-- Helper block seeding the 10 initial sample articles idempotently by unique slug.
do $$
declare
  v_art record;
  v_cat_id uuid;
  v_article_id uuid;
  v_tag_slug text;
begin
  for v_art in
    select * from (
      values
        -- 1. Education and Literacy (2 articles)
        (
          'building-everyday-literacy-at-home',
          'education-literacy',
          true,
          '/src/assets/images/cat_education_literacy_1798090214009.jpg',
          'Flat woodblock illustration of an open book, brass inkwell, and foothills representing education and literacy.',
          'शिक्षा र साक्षरताको प्रतीक खुला किताब, मसीदानी र पहाडी फेदीको समतल चित्रण।',
          '2026-11-18T04:00:00Z'::timestamptz,
          'Building Everyday Reading and Digital Literacy at Home',
          'Simple evening routines helping families read public notices clearly and verify online messages safely without relying on unverified links.',
          '[
            {"type":"paragraph","text":"Foundational reading and digital literacy give families across Nepal practical confidence when reading school notices, health advisories, household documents, and online messages. These notes share general educational habits and do not replace formal guidance published by your local school or municipal education office."},
            {"type":"heading","level":2,"text":"Practical evening habits for families"},
            {"type":"list","ordered":true,"items":["Set aside fifteen quiet minutes each evening to read aloud together in Nepali or your family''s mother tongue.","Check unfamiliar links, voice notes, or scholarship claims with a trusted teacher before acting on or forwarding them.","Keep a dedicated notebook for school calendars, parent meeting dates, and official ward announcements."]},
            {"type":"quote","text":"Everyday reading is not only a classroom exercise; it is how families navigate public notices safely and stay engaged in learning.","attribution":"General Educational Guidance"}
          ]'::jsonb,
          1::smallint,
          'घरमै दैनिक पठन र डिजिटल साक्षरताको विकास',
          'परिवारलाई सार्वजनिक सूचना सहजै बुझ्न र अपरिचित अनलाइन सन्देश सुरक्षित रूपमा जाँच्न सहयोग गर्ने सरल सिकाइ अभ्यासहरू।',
          '[
            {"type":"paragraph","text":"आधारभूत पठन र डिजिटल साक्षरताले नेपालका परिवारहरूलाई विद्यालयको सूचना, स्वास्थ्य सन्देश, घरायसी कागजात र अनलाइन जानकारी बुझ्न व्यावहारिक आत्मविश्वास दिन्छ। यहाँ प्रस्तुत अभ्यासहरू सामान्य शैक्षिक मार्गदर्शन मात्र हुन् र सम्बन्धित विद्यालय वा स्थानीय शिक्षा शाखाका आधिकारिक सूचनाको विकल्प होइनन्।"},
            {"type":"heading","level":2,"text":"परिवारका लागि सिकाइका व्यावहारिक बानी"},
            {"type":"list","ordered":true,"items":["प्रत्येक साँझ पन्ध्र मिनेट नेपाली वा परिवारको मातृभाषामा सँगै पढ्ने र छलफल गर्ने समय छुट्याउनुहोस्।","अपरिचित अनलाइन लिंक, अडियो सन्देश वा छात्रवृत्ति दाबी अरूलाई पठाउनु वा विश्वास गर्नुअघि शिक्षकसँग पुष्टि गर्नुहोस्।","विद्यालयको पात्रो, अभिभावक बैठक र वडा कार्यालयका आधिकारिक सूचना टिपोट गर्न एउटा छुट्टै कापी राख्नुहोस्।"]},
            {"type":"quote","text":"दैनिक पठन कक्षाकोठाको अभ्यास मात्र होइन; यो सार्वजनिक सूचना सुरक्षित रूपमा बुझ्ने र सिकाइमा निरन्तर जोडिइरहने आधार हो।","attribution":"सामान्य शैक्षिक मार्गदर्शन"}
          ]'::jsonb,
          1::smallint,
          array['literacy','digital-safety']::text[]
        ),
        (
          'community-libraries-and-school-attendance',
          'education-literacy',
          false,
          '/src/assets/images/art_literacy_community_room_1798108475614.jpg',
          'Flat woodblock illustration of a quiet Nepali community reading room overlooking terraced hills.',
          'पहाडी कान्ला देखिने नेपाली सामुदायिक पठन कक्षको समतल चित्रण।',
          '2026-11-14T04:00:00Z'::timestamptz,
          'Strengthening Local Reading Rooms and Consistent School Attendance',
          'Practical ways households and neighborhood library spaces encourage steady student participation across the school calendar.',
          '[
            {"type":"paragraph","text":"Community reading rooms, local libraries, and regular parent-teacher conversations help students stay motivated throughout the academic year. While local enrollment rules and scholarship provisions must always be confirmed directly with school administrations or ward offices, families and neighbors can strengthen day-to-day attendance in simple ways."},
            {"type":"heading","level":2,"text":"How neighborhoods support consistent schooling"},
            {"type":"list","ordered":false,"items":["Ask children openly about what they enjoyed reading or found difficult during the school week.","Coordinate safe walking groups with nearby households during monsoon rains or shorter winter daylight hours.","Donate gently used storybooks or volunteer an hour a month at a local community library corner."]},
            {"type":"heading","level":3,"text":"Keeping guidance clear and verifiable"},
            {"type":"paragraph","text":"Whenever questions arise about school fee exemptions, transfer certificates, or exam schedules, consult printed notices posted at the school notice board or verified municipal channels rather than informal word of mouth."}
          ]'::jsonb,
          1::smallint,
          'सामुदायिक पठन कक्ष र नियमित विद्यालय उपस्थितिको सुदृढीकरण',
          'परिवार र स्थानीय पुस्तकालयको सहकार्यबाट विद्यार्थीहरूको नियमित विद्यालय सिकाइमा टेवा पुर्‍याउने व्यावहारिक उपायहरू।',
          '[
            {"type":"paragraph","text":"सामुदायिक पठन कक्ष, स्थानीय पुस्तकालय र अभिभावक–शिक्षकबीचको नियमित संवादले विद्यार्थीलाई शैक्षिक सत्रभरि उत्साहित राख्न मद्दत गर्छ। भर्ना नियम र छात्रवृत्ति व्यवस्थाबारे विद्यालय प्रशासन वा वडा कार्यालयबाटै आधिकारिक जानकारी लिनुपर्दछ तर परिवार र छिमेकले दैनिक विद्यालय निरन्तरतामा सरल सहयोग पुर्‍याउन सक्छन्।"},
            {"type":"heading","level":2,"text":"नियमित विद्यालय उपस्थितिका लागि सामुदायिक सहयोग"},
            {"type":"list","ordered":false,"items":["बालबालिकासँग हप्ताभरि विद्यालयमा के पढाइ भयो र के कठिन लाग्यो भनी खुला र स्नेहपूर्ण संवाद गर्नुहोस्।","वर्षायाम वा हिउँदका छोटा दिनमा छिमेकी परिवारहरूसँग मिलेर सुरक्षित रूपमा विद्यालय आउने–जाने समूह मिलाउनुहोस्।","राम्रो अवस्थामा रहेका बालकथाका पुस्तक स्थानीय सामुदायिक पुस्तकालयमा उपलब्ध गराउनुहोस् वा मासिक रूपमा स्वयंसेवा गर्नुहोस्।"]},
            {"type":"heading","level":3,"text":"आधिकारिक जानकारीको पुष्टि गर्ने बानी"},
            {"type":"paragraph","text":"विद्यालय शुल्क छुट, स्थानान्तरण प्रमाणपत्र वा परीक्षा तालिकासम्बन्धी प्रश्नमा हल्लाको भर नपरी विद्यालयको सूचनापाटी वा स्थानीय तहको आधिकारिक सूचनामार्फत नै यकिन जानकारी लिनुहोस्।"}
          ]'::jsonb,
          1::smallint,
          array['literacy','community']::text[]
        ),

        -- 2. Women's Rights and Gender Equality (2 articles)
        (
          'equal-voice-in-community-life',
          'womens-rights',
          true,
          '/src/assets/images/cat_womens_rights_1798090214138.jpg',
          'Flat woodblock illustration of balanced scales and rhododendrons inside a woven Nepali dhaka border.',
          'ढाका बुट्टाको किनाराभित्र सन्तुलित तराजु र लालीगुराँसको समतल चित्रण।',
          '2026-11-11T04:00:00Z'::timestamptz,
          'Advancing Equal Voice and Opportunity in Community Life',
          'Practical steps for welcoming equal participation across ward planning meetings, school committees, and family decisions.',
          '[
            {"type":"paragraph","text":"Respectful participation in household decisions, community committees, and public forums strengthens fairness for everyone across Nepal. This educational brief outlines constructive community practices; for binding legal procedures or official entitlements, readers should consult verified municipal legal desks or published official statutes."},
            {"type":"heading","level":2,"text":"Practical ways to encourage equal voice"},
            {"type":"list","ordered":false,"items":["Invite women, young adults, and senior community members equally into ward planning discussions and school committee meetings.","Hold neighborhood meetings at hours and venues that allow caregivers and working members to attend comfortably.","Keep shared household records—such as identity cards, bank passbooks, and land or cooperative documents—accessible and explained clearly."]},
            {"type":"quote","text":"Communities make steadier, fairer decisions when every adult voice is welcomed and heard with dignity.","attribution":"Civic Inclusion Practice Note"}
          ]'::jsonb,
          1::smallint,
          'सामुदायिक जीवनमा समान आवाज र अवसरको प्रवर्द्धन',
          'वडा तहका बैठक, विद्यालय समिति र पारिवारिक निर्णयमा समान तथा मर्यादित सहभागिता प्रवर्द्धन गर्ने व्यावहारिक कदमहरू।',
          '[
            {"type":"paragraph","text":"घरायसी निर्णय, सामुदायिक समिति र सार्वजनिक मञ्चहरूमा सम्मानजनक सहभागिताले नेपालका हरेक समुदायमा न्याय र सन्तुलन बलियो बनाउँछ। यो लेख सामुदायिक सचेतनाका सामान्य अभ्यासमा केन्द्रित छ; बाध्यकारी कानुनी प्रक्रिया वा अधिकारका लागि स्थानीय न्यायिक समिति वा आधिकारिक कानुनी पाठ हेर्नुपर्दछ।"},
            {"type":"heading","level":2,"text":"समान आवाज प्रवर्द्धन गर्ने व्यावहारिक उपाय"},
            {"type":"list","ordered":false,"items":["वडा योजना बैठक, उपभोक्ता समिति र विद्यालय व्यवस्थापन छलफलमा महिला, युवा र ज्येष्ठ सदस्यको समान सहभागिता प्रोत्साहित गर्नुहोस्।","कामकाजी तथा हेरचाहको जिम्मेवारी भएका सदस्यहरू समेत सहज रूपमा सहभागी हुन सक्ने समय र स्थानमा सामुदायिक बैठक राख्नुहोस्।","नागरिकता प्रमाणपत्र, बैंक अभिलेख र सहकारी वा सम्पत्तिसम्बन्धी महत्त्वपूर्ण कागजातबारे परिवारभित्र स्पष्ट जानकारी र पहुँच राख्नुहोस्।"]},
            {"type":"quote","text":"हरेक सदस्यको आवाजलाई मर्यादाका साथ सुनिँदा सामुदायिक निर्णयहरू अझ दिगो र निष्पक्ष हुन्छन्।","attribution":"नागरिक समावेशिता अभ्यास नोट"}
          ]'::jsonb,
          1::smallint,
          array['rights','governance']::text[]
        ),
        (
          'womens-economic-participation-and-shared-decisions',
          'womens-rights',
          false,
          '/src/assets/images/art_womens_civic_participation_1798108474500.jpg',
          'Flat woodblock illustration of a woven Nepali dhaka shuttle beside a meeting ledger and rhododendron branch.',
          'बैठक अभिलेख किताब, ढाका बुन्ने तानको सामग्री र लालीगुराँसको समतल चित्रण।',
          '2026-11-08T04:00:00Z'::timestamptz,
          'Transparent Bookkeeping and Economic Confidence for Women',
          'Why written cooperative records, financial literacy, and respectful household dialogue support lasting economic independence.',
          '[
            {"type":"paragraph","text":"Financial clarity and fair opportunity allow women entrepreneurs, farmers, artisans, and salaried workers to participate confidently in local economies. The guidance below shares everyday organizational habits while distinguishing general financial awareness from formal legal or labor compliance requirements."},
            {"type":"heading","level":2,"text":"Building transparent economic habits"},
            {"type":"list","ordered":true,"items":["Maintain written receipts, savings books, and written agreements in community cooperatives and self-help groups.","Share training notices on digital banking safety, bookkeeping, and vocational workshops broadly across local groups.","Discuss shared household budgets openly so unpaid care work and income decisions are valued transparently."]},
            {"type":"heading","level":3,"text":"When seeking formal support"},
            {"type":"paragraph","text":"Before entering loan agreements or workplace contracts, verify written terms carefully with a trusted advisor or the relevant ward office desk, and never share account passwords or identity PINs with intermediaries."}
          ]'::jsonb,
          1::smallint,
          'महिलाका लागि पारदर्शी लेखा र आर्थिक आत्मनिर्भरताको अभ्यास',
          'सहकारीमा लिखित अभिलेख, वित्तीय सचेतना र पारिवारिक संवादले कसरी दीर्घकालीन आर्थिक स्वावलम्बन बलियो बनाउँछ।',
          '[
            {"type":"paragraph","text":"आर्थिक स्पष्टता र समान अवसरले महिला उद्यमी, कृषक, कालिगढ तथा श्रमिकहरूलाई स्थानीय अर्थतन्त्रमा आत्मविश्वासका साथ सहभागी हुन मद्दत गर्छ। यहाँ दिइएका सुझावहरू सामान्य आर्थिक सचेतनाका लागि मात्र हुन् र औपचारिक श्रम वा वित्तीय नियमका लागि सम्बन्धित आधिकारिक निकायको विवरण हेर्नुपर्दछ।"},
            {"type":"heading","level":2,"text":"पारदर्शी आर्थिक अभ्यास विकास गर्ने तरिका"},
            {"type":"list","ordered":true,"items":["सामुदायिक सहकारी र स्वावलम्बन समूहमा लिखित रसिद, बचत पासबुक र स्पष्ट सम्झौता अभिलेख नियमित राख्नुहोस्।","डिजिटल बैंकिङ सुरक्षा, खातापाता व्यवस्थापन र सीप विकास तालिमका सूचनाहरू स्थानीय महिला समूहमा व्यापक रूपमा साझा गर्नुहोस्।","परिवारभित्रको घरायसी श्रम र आय–व्यय निर्णयलाई सम्मानजनक संवादसहित पारदर्शी रूपमा व्यवस्थापन गर्नुहोस्।"]},
            {"type":"heading","level":3,"text":"औपचारिक सेवा लिँदा अपनाउने सावधानी"},
            {"type":"paragraph","text":"कुनै पनि ऋण सम्झौता वा रोजगारी करारमा हस्ताक्षर गर्नुअघि लिखित सर्तहरू विश्वसनीय व्यक्ति वा स्थानीय कार्यालयबाट बुझ्नुहोस् र खाताको पासवर्ड वा पिन कहिल्यै अरूलाई नदिनुहोस्।"}
          ]'::jsonb,
          1::smallint,
          array['rights','community']::text[]
        ),

        -- 3. Child Rights and Child Protection (2 articles)
        (
          'creating-safe-and-supportive-childhood-spaces',
          'child-rights',
          false,
          '/src/assets/images/cat_child_protection_1798090214479.jpg',
          'Flat woodblock illustration of a traditional Nepali roof sheltering a paper kite, sapling, and protective hands.',
          'परम्परागत नेपाली छानामुनि चङ्गा, बिरुवा र सुरक्षात्मक हातको समतल चित्रण।',
          '2026-11-04T04:00:00Z'::timestamptz,
          'Creating Safe, Listening-First Spaces for Children at Home',
          'Everyday caregiving habits based on patient listening, non-violent routines, and clear adult trust networks.',
          '[
            {"type":"paragraph","text":"Every child benefits from calm, respectful guidance at home, in classrooms, and across neighborhood spaces. This overview focuses on everyday safeguarding practices for parents and caregivers; suspected harm or urgent danger should always be raised immediately with trusted local child-protection personnel or emergency responders."},
            {"type":"heading","level":2,"text":"Pillars of a supportive childhood environment"},
            {"type":"list","ordered":false,"items":["Listen patiently when a child expresses fear, confusion, or discomfort without dismissing or scolding them.","Use non-violent, consistent household routines that support rest, nutrition, play, and regular school attendance.","Ensure children know which trusted adults—such as a parent, teacher, or school counselor—they can speak with confidentially."]},
            {"type":"quote","text":"Safe childhoods grow when adults listen early, teach gently, and treat dignity as non-negotiable.","attribution":"Family Care Education Note"}
          ]'::jsonb,
          1::smallint,
          'घरमा बालबालिकाका लागि सुरक्षित र स्नेहपूर्ण वातावरण निर्माण',
          'धैर्यपूर्वक कुरा सुन्ने बानी, अहिंसात्मक दिनचर्या र विश्वसनीय वयस्क सहयोगमा आधारित दैनिक बाल संरक्षण अभ्यास।',
          '[
            {"type":"paragraph","text":"हरेक बालबालिकाका लागि घर, विद्यालय र समुदायमा शान्त, सुरक्षित तथा सम्मानजनक वातावरण आवश्यक हुन्छ। यहाँ अभिभावक र हेरचाहकर्ताका लागि दैनिक संरक्षण अभ्यास उल्लेख गरिएको छ; गम्भीर जोखिम वा दुर्व्यवहारको शङ्का लागेमा तुरुन्तै स्थानीय बाल संरक्षण निकाय वा आपतकालीन सेवामा सम्पर्क गर्नुपर्छ।"},
            {"type":"heading","level":2,"text":"सुरक्षित बाल्यकाल निर्माणका आधारहरू"},
            {"type":"list","ordered":false,"items":["बालबालिकाले डर, अन्योल वा असहजता व्यक्त गर्दा हप्काउने वा बेवास्ता गर्ने नगरी धैर्यपूर्वक कुरा सुन्नुहोस्।","पोषण, आराम, खेलकुद र नियमित विद्यालय अध्ययनलाई सन्तुलनमा राख्ने अहिंसात्मक घरायसी दिनचर्या अपनाउनुहोस्।","अप्ठ्यारो पर्दा अभिभावक, शिक्षक वा विश्वसनीय परामर्शदातासँग खुलेर बोल्न सक्ने विश्वास बालबालिकामा जगाउनुहोस्।"]},
            {"type":"quote","text":"वयस्कहरूले समयमै ध्यान दिएर सुन्दा र मर्यादापूर्ण व्यवहार गर्दा नै सुरक्षित बाल्यकाल सम्भव हुन्छ।","attribution":"पारिवारिक हेरचाह सचेतना नोट"}
          ]'::jsonb,
          1::smallint,
          array['safety','community']::text[]
        ),
        (
          'everyday-safety-for-children-at-school-and-online',
          'child-rights',
          false,
          '/src/assets/images/art_child_safe_schoolyard_1798108476437.jpg',
          'Flat woodblock illustration of a welcoming Nepali village schoolhouse gate, wooden bench, and bell.',
          'नेपाली विद्यालयको प्रवेशद्वार, डेस्क, किताब र घण्टी देखिने समतल चित्रण।',
          '2026-10-31T04:00:00Z'::timestamptz,
          'Practical School-Route and Online Safety Habits for Students',
          'Simple family checklists helping children commute safely and recognize when to ask trusted adults for help online.',
          '[
            {"type":"paragraph","text":"As students spend more time traveling to school and using phones or shared tablets, practical safety habits help prevent avoidable harm. The steps below offer general educational guidance; formal reporting channels and statutory procedures are governed by official local authorities."},
            {"type":"heading","level":2,"text":"Everyday school route and digital safety checklist"},
            {"type":"list","ordered":true,"items":["Review safe walking routes, road crossings, and emergency contact phone numbers together at the start of each school term.","Agree as a family not to share home addresses, school uniforms, or personal photos publicly with unknown online accounts.","Remind children that if anyone pressures them online or asks for secrecy, they can tell a caregiver immediately without fear of blame."]},
            {"type":"heading","level":3,"text":"Role of schools and community spaces"},
            {"type":"paragraph","text":"Clear school visitor registers, well-lit walkways, and open complaint boxes managed responsibly by trained school focal persons help keep learning spaces predictable and welcoming."}
          ]'::jsonb,
          1::smallint,
          'विद्यालय यात्रा र अनलाइन प्रयोगमा विद्यार्थी सुरक्षाका अभ्यास',
          'विद्यार्थीलाई सुरक्षित रूपमा विद्यालय आउजाउ गर्न र अनलाइन जोखिमबारे समयमै अभिभावकसँग कुरा गर्न सिकाउने मार्गदर्शन।',
          '[
            {"type":"paragraph","text":"विद्यार्थीहरू विद्यालय आवतजावत गर्दा र मोबाइल वा साझा उपकरण प्रयोग गर्दा सरल सुरक्षा बानीले सम्भावित जोखिम घटाउन मद्दत गर्छ। यी सामान्य शैक्षिक सुझाव हुन् र औपचारिक उजुरी वा कानुनी प्रक्रियाका लागि स्थानीय आधिकारिक संयन्त्र नै लागू हुन्छ।"},
            {"type":"heading","level":2,"text":"विद्यालय मार्ग र डिजिटल सुरक्षाका दैनिक अभ्यास"},
            {"type":"list","ordered":true,"items":["हरेक शैक्षिक सत्रको सुरुमा सुरक्षित हिँड्ने बाटो, सडक पार गर्ने नियम र आपतकालीन सम्पर्क नम्बर बालबालिकासँगै दोहोर्‍याउनुहोस्।","अपरिचित अनलाइन खातासँग घरको ठेगाना, विद्यालयको पोसाक वा व्यक्तिगत तस्बिर सार्वजनिक नगर्ने पारिवारिक नियम बनाउनुहोस्।","कसैले अनलाइन वा प्रत्यक्ष रूपमा गोप्य राख्न दबाब दिएमा दोष नलाग्ने आश्वासनसहित तुरुन्तै अभिभावकलाई बताउन सिकाउनुहोस्।"]},
            {"type":"heading","level":3,"text":"विद्यालय र सामुदायिक स्थानको भूमिका"},
            {"type":"paragraph","text":"विद्यालयमा आगन्तुक दर्ता किताब, उज्यालो बाटो र तालिमप्राप्त शिक्षकको निगरानीमा रहने सुझाव पेटिकाले सिकाइ स्थललाई अझ सुरक्षित र विश्वसनीय बनाउँछ।"}
          ]'::jsonb,
          1::smallint,
          array['safety','digital-safety']::text[]
        ),

        -- 4. Environmental Protection and Climate Change (2 articles)
        (
          'community-climate-and-watershed-care',
          'environment-climate',
          false,
          '/src/assets/images/cat_environment_climate_1798090215320.jpg',
          'Flat woodblock illustration of terraced hills, pine trees, and a clean flowing mountain river.',
          'हिमाली कान्ला, सल्लाका रुख र नदीको समतल चित्रण।',
          '2026-10-27T04:00:00Z'::timestamptz,
          'Preparing Households Calmly for Seasonal Climate Shifts',
          'Practical household habits for sorting waste, keeping local drains clear, and preparing emergency kits before heavy rains.',
          '[
            {"type":"paragraph","text":"Changing rainfall patterns, dry spells, and intense monsoon downpours affect hillside paths, farmland, and municipal neighborhoods across Nepal. These household preparation steps provide practical readiness tips, while official weather warnings and evacuation instructions should always be followed from authorized meteorological and disaster agencies."},
            {"type":"heading","level":2,"text":"Household readiness checklist"},
            {"type":"list","ordered":false,"items":["Separate kitchen compostables from clean recyclable plastics and keep batteries or chemicals away from soil and streams.","Clear household courtyard drains and neighborhood culverts calmly before peak monsoon rains arrive.","Keep essential documents, torchlights, clean drinking water, and basic medicines ready in an accessible household kit."]},
            {"type":"quote","text":"Small preventive steps taken before the rains save families from avoidable disruption later.","attribution":"Seasonal Preparedness Guidance"}
          ]'::jsonb,
          1::smallint,
          'मौसमी जलवायु परिवर्तनका लागि घरेलु पूर्वतयारी',
          'मनसुन र सुख्खा मौसमअघि फोहोर वर्गीकरण, पानी निकास सफाइ र घरायसी पूर्वतयारी सामग्री राख्ने व्यावहारिक कदमहरू।',
          '[
            {"type":"paragraph","text":"वर्षाको फेरबदल, सुख्खा अवधि र भारी मनसुनी झरीले नेपालका पहाडी बाटा, खेतीयोग्य जमिन र सहरी बस्तीहरूमा प्रत्यक्ष प्रभाव पार्छ। यहाँ दिइएका घरेलु तयारीका उपायहरू व्यावहारिक सचेतनाका लागि हुन् र मौसमी चेतावनी तथा उद्धार निर्देशन सधैँ आधिकारिक निकायबाटै पालना गर्नुपर्दछ।"},
            {"type":"heading","level":2,"text":"घरेलु पूर्वतयारी जाँचसूची"},
            {"type":"list","ordered":false,"items":["घरमै कुहिने भान्साको फोहोर र पुनःप्रयोग हुने प्लास्टिक छुट्याउनुहोस् तथा ब्याट्री र रसायनलाई माटो र खोलाबाट टाढा राख्नुहोस्।","मनसुन सुरु हुनुअघि नै आँगनको नाली र टोलका पानी निकासका मार्ग सफा राख्ने सामूहिक अभ्यास गर्नुहोस्।","महत्त्वपूर्ण कागजात, टर्चलाइट, सफा पिउने पानी र आधारभूत प्राथमिक उपचार सामग्री सहजै भेटिने झोलामा तयार राख्नुहोस्।"]},
            {"type":"quote","text":"वर्षा सुरु हुनुअघि नै गरिएको सानो पूर्वतयारीले पछि आउन सक्ने ठूला अवरोध घटाउन मद्दत गर्छ।","attribution":"मौसमी पूर्वतयारी मार्गदर्शन"}
          ]'::jsonb,
          1::smallint,
          array['climate','safety']::text[]
        ),
        (
          'protecting-local-water-sources-and-urban-trees',
          'environment-climate',
          false,
          '/src/assets/images/art_climate_stone_spout_1798108475937.jpg',
          'Flat woodblock illustration of a carved stone water spout pouring clear water into a copper vessel.',
          'पहाडी कान्लाको पृष्ठभूमिमा परम्परागत ढुङ्गेधारा र तामाको गाग्री देखिने समतल चित्रण।',
          '2026-10-24T04:00:00Z'::timestamptz,
          'Caring for Local Springs, Stone Spouts, and Shade Trees',
          'Neighborhood practices that protect spring recharge areas, encourage rainwater storage, and nurture native tree cover.',
          '[
            {"type":"paragraph","text":"Traditional stone water spouts, hill springs, community forests, and urban shade trees sustain clean water and cool neighborhoods during dry months. Community care complements—never replaces—municipal watershed management and technical water testing conducted by local water utilities."},
            {"type":"heading","level":2,"text":"Stewarding community springs and green spaces"},
            {"type":"list","ordered":true,"items":["Avoid washing vehicles, dumping ash, or throwing plastics near community stone spouts and spring recharge zones.","Collect clean rooftop rainwater in covered storage barrels for kitchen gardens and cleaning during dry periods.","Choose locally suited native saplings with ward forestry volunteers and protect young trees with simple bamboo guards."]},
            {"type":"heading","level":3,"text":"Checking drinking water safety"},
            {"type":"paragraph","text":"During seasonal flooding or turbidity after heavy rain, boil or treat household drinking water safely and rely on verified water-quality advisories issued locally."}
          ]'::jsonb,
          1::smallint,
          'स्थानीय मुहान, ढुङ्गेधारा र हरियालीको सामुदायिक संरक्षण',
          'मुहान क्षेत्र सफा राख्ने, वर्षाको पानी सङ्कलन गर्ने र स्थानीय प्रजातिका बिरुवा हुर्काउने व्यावहारिक सामुदायिक अभ्यास।',
          '[
            {"type":"paragraph","text":"परम्परागत ढुङ्गेधारा, पहाडी मुहान, सामुदायिक वन र सहरी हरियालीले सुख्खा मौसममा पानीको उपलब्धता र शीतलता जोगाउन महत्त्वपूर्ण भूमिका खेल्छन्। सामुदायिक हेरचाह स्थानीय खानेपानी संस्था र प्राविधिक परीक्षणको पूरक हो, विकल्प होइन।"},
            {"type":"heading","level":2,"text":"पानीका मुहान र हरियाली संरक्षण गर्ने उपाय"},
            {"type":"list","ordered":true,"items":["ढुङ्गेधारा र मुहान वरिपरि सवारीसाधन धुने, खरानी फाल्ने वा प्लास्टिक जम्मा गर्ने कार्य नगर्नुहोस्।","सुख्खायाममा करेसाबारी र सरसफाइका लागि छानाको सफा वर्षाको पानी ढाकिएको ट्याङ्की वा भाँडामा सङ्कलन गर्नुहोस्।","स्थानीय वन समूहको सल्लाहमा उपयुक्त स्थानीय प्रजातिका बिरुवा रोप्नुहोस् र बाख्रा वा पशुबाट जोगाउन बार लगाउनुहोस्।"]},
            {"type":"heading","level":3,"text":"पिउने पानीको सुरक्षित प्रयोग"},
            {"type":"paragraph","text":"बाढी वा भारी वर्षापछि पानी धमिलो हुँदा घरमै पानी उमालेर वा सुरक्षित विधिले शुद्ध पारेर मात्र पिउनुहोस् र स्थानीय खानेपानी सूचनामा ध्यान दिनुहोस्।"}
          ]'::jsonb,
          1::smallint,
          array['climate','water']::text[]
        ),

        -- 5. Civic Responsibilities and Citizen Rights (2 articles)
        (
          'participating-in-local-ward-planning',
          'civic-rights',
          false,
          '/src/assets/images/cat_civic_rights_1798090215646.jpg',
          'Flat woodblock illustration of a civic hall, envelope, and olive wreath representing citizen participation.',
          'नागरिक भवन, खाम र पातको घेराको समतल चित्रण।',
          '2026-10-20T04:00:00Z'::timestamptz,
          'A Practical Guide to Local Ward Participation',
          'How residents read public planning notices, share constructive neighborhood proposals, and track service receipts clearly.',
          '[
            {"type":"paragraph","text":"Constructive civic engagement connects neighbors with ward offices, schools, and local public services. This plain-language guide explains practical participation habits; for exact legal rights, appeal timelines, or official charter rules, always read the published municipal citizen charter or official legal documentation."},
            {"type":"heading","level":2,"text":"Engaging calmly in local ward processes"},
            {"type":"list","ordered":true,"items":["Review posted ward service notices and annual public consultation dates before community planning meetings.","Bring clear, solution-focused notes on shared needs—such as street drainage, clinic access, or school repairs.","Request written receipts or application token numbers when submitting formal civic requests so follow-up remains orderly."]},
            {"type":"quote","text":"Prepared citizens and transparent offices build mutual trust one neighborhood conversation at a time.","attribution":"Civic Practice Overview"}
          ]'::jsonb,
          1::smallint,
          'स्थानीय वडा सहभागिताको व्यावहारिक मार्गदर्शिका',
          'नागरिकहरूले सार्वजनिक योजना सूचना कसरी पढ्ने, सामुदायिक परामर्शमा रचनात्मक सुझाव कसरी राख्ने र निवेदन अभिलेख कसरी राख्ने।',
          '[
            {"type":"paragraph","text":"रचनात्मक नागरिक सहभागिताले टोलबासीलाई वडा कार्यालय, विद्यालय र स्थानीय सार्वजनिक सेवासँग जोड्छ। यो सरल गाइडले व्यावहारिक सहभागिताका बानी बताउँछ; आधिकारिक सेवाको समयसीमा वा कानुनी अधिकारका लागि सधैँ प्रकाशित नागरिक बडापत्र वा आधिकारिक कानुनी पाठ हेर्नुपर्दछ।"},
            {"type":"heading","level":2,"text":"स्थानीय वडा प्रक्रियामा मर्यादित सहभागिता"},
            {"type":"list","ordered":true,"items":["सामुदायिक योजना बैठकअघि वडामा टाँसिएका सेवा सूचना र वार्षिक परामर्श मिति ध्यानपूर्वक हेर्नुहोस्।","ढल निकास, स्वास्थ्य चौकी पहुँच वा विद्यालय मर्मतजस्ता साझा विषयमा स्पष्ट र समाधानमुखी सुझाव तयार पारेर राख्नुहोस्।","औपचारिक निवेदन दर्ता गर्दा दर्ता नम्बर वा रसिद लिनुहोस् जसले पछि जानकारी लिन सहज बनाउँछ।"]},
            {"type":"quote","text":"सचेत नागरिक र पारदर्शी कार्यालयबीचको संवादले नै समुदायमा आपसी विश्वास निर्माण गर्छ।","attribution":"नागरिक अभ्यास सारांश"}
          ]'::jsonb,
          1::smallint,
          array['governance','rights']::text[]
        ),
        (
          'understanding-public-notices-and-citizen-duties',
          'civic-rights',
          false,
          '/src/assets/images/art_civic_public_noticeboard_1798108475565.jpg',
          'Flat woodblock illustration of a wooden municipal notice board displaying signed civic announcements.',
          'हस्ताक्षरित सार्वजनिक सूचनाहरू टाँसिएको काठको नागरिक सूचनापाटीको समतल चित्रण।',
          '2026-10-16T04:00:00Z'::timestamptz,
          'Verifying Public Notices and Caring for Shared Civic Spaces',
          'Practical habits for checking official circulars before sharing rumors and protecting shared neighborhood facilities.',
          '[
            {"type":"paragraph","text":"Shared civic life depends both on knowing what public services exist and on caring responsibly for common spaces—roads, public taps, clinics, parks, and truthful public communication. Always distinguish unverified rumors circulated online from signed notices published by authorized institutions."},
            {"type":"heading","level":2,"text":"Everyday civic habits that strengthen public trust"},
            {"type":"list","ordered":false,"items":["Check the issuing office name, date, and official signature or web domain before trusting or resharing viral circulars.","Care for shared public infrastructure—waiting benches, streetlights, school walls, and public notice boards—as common property.","Queue courteously at service counters and assist elderly visitors or persons needing extra guidance."]},
            {"type":"heading","level":3,"text":"Verification before sharing"},
            {"type":"paragraph","text":"Paused verification prevents needless panic during weather alerts, health advisories, or administrative deadlines. When unsure about a public announcement, confirm directly through your local ward office or the named institution."}
          ]'::jsonb,
          1::smallint,
          'सार्वजनिक सूचनाको पुष्टि र साझा नागरिक सम्पत्तिको हेरचाह',
          'हल्ला फैलाउनुअघि आधिकारिक सूचना जाँच्ने बानी र सार्वजनिक स्थल तथा सेवाको मर्यादापूर्ण संरक्षण गर्ने नागरिक दायित्व।',
          '[
            {"type":"paragraph","text":"साझा नागरिक जीवन सार्वजनिक सेवाबारे जानकारी राख्नुका साथै सडक, सार्वजनिक धारा, स्वास्थ्य केन्द्र, पार्क र सत्य सार्वजनिक संवादको संरक्षणमा आधारित हुन्छ। अनलाइनमा फैलिने अप्रमाणित हल्लालाई आधिकारिक निकायले जारी गरेको हस्ताक्षरित सूचनासँग कहिल्यै नमिसाउनुहोस्।"},
            {"type":"heading","level":2,"text":"सार्वजनिक विश्वास बढाउने दैनिक नागरिक कर्तव्य"},
            {"type":"list","ordered":false,"items":["कुनै सूचना विश्वास गर्नु वा साझा गर्नुअघि जारी गर्ने कार्यालयको नाम, मिति र आधिकारिक स्रोत यकिन गर्नुहोस्।","सार्वजनिक प्रतीक्षालय, सडक बत्ती, विद्यालयको पर्खाल र सूचनापाटीलाई साझा सम्पत्तिका रूपमा सुरक्षित राख्नुहोस्।","सेवा काउन्टरमा धैर्यपूर्वक पालो कुनुहोस् र ज्येष्ठ नागरिक वा सहयोग चाहिने सेवाग्राहीलाई सहजता प्रदान गर्नुहोस्।"]},
            {"type":"heading","level":3,"text":"साझा गर्नुअघि तथ्य जाँच"},
            {"type":"paragraph","text":"मौसमी सूचना, स्वास्थ्य सचेतना वा प्रशासनिक म्यादबारे अनावश्यक भ्रम नफैलियोस् भनी शङ्कास्पद जानकारी स्थानीय वडा कार्यालय वा सम्बन्धित संस्थाबाट पुष्टि गरेर मात्र अरूलाई बताउनुहोस्।"}
          ]'::jsonb,
          1::smallint,
          array['governance','digital-safety']::text[]
        )
    ) as seed(
      slug,
      category_slug,
      is_featured,
      cover_image_path,
      cover_image_alt_en,
      cover_image_alt_ne,
      published_at,
      title_en,
      summary_en,
      blocks_en,
      read_mins_en,
      title_ne,
      summary_ne,
      blocks_ne,
      read_mins_ne,
      tag_slugs
    )
  loop
    select id into v_cat_id
    from public.awareness_categories
    where slug = v_art.category_slug
    limit 1;

    if v_cat_id is null then
      continue;
    end if;

    insert into public.articles (
      slug,
      primary_category_id,
      author_name,
      author_role_en,
      author_role_ne,
      is_featured,
      is_initial_sample,
      cover_image_path,
      cover_image_alt_en,
      cover_image_alt_ne,
      status,
      published_at
    )
    values (
      v_art.slug,
      v_cat_id,
      'Platform Editorial Desk',
      'Initial Sample Content',
      'प्रारम्भिक नमूना सामग्री',
      v_art.is_featured,
      true,
      v_art.cover_image_path,
      v_art.cover_image_alt_en,
      v_art.cover_image_alt_ne,
      'published',
      v_art.published_at
    )
    on conflict (slug) do nothing;

    select id into v_article_id
    from public.articles
    where slug = v_art.slug
    limit 1;

    if v_article_id is null then
      continue;
    end if;

    insert into public.article_categories (article_id, category_id)
    values (v_article_id, v_cat_id)
    on conflict do nothing;

    insert into public.article_translations (
      article_id,
      locale,
      title,
      summary,
      content_blocks,
      reading_time_minutes
    )
    values
      (
        v_article_id,
        'en',
        v_art.title_en,
        v_art.summary_en,
        v_art.blocks_en,
        v_art.read_mins_en
      ),
      (
        v_article_id,
        'ne',
        v_art.title_ne,
        v_art.summary_ne,
        v_art.blocks_ne,
        v_art.read_mins_ne
      )
    on conflict (article_id, locale) do nothing;

    foreach v_tag_slug in array v_art.tag_slugs
    loop
      insert into public.article_tags (article_id, tag_id)
      select v_article_id, t.id
      from public.tags t
      where t.slug = v_tag_slug
      on conflict do nothing;
    end loop;
  end loop;
end
$$;
