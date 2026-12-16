/**
 * Heritage Guide Service — connects to the Express backend /api/guide endpoint.
 * Falls back to the curated knowledge-base when the backend is unreachable.
 * Updated for 5 real Tamil Nadu monuments.
 */

import type { AIGuideRequest, AIGuideResponse, Language } from '../../types';
import { DEMO_SITES } from '../../data/demo/heritage-sites';

const API_BASE = import.meta.env.VITE_AI_API_URL || 'http://localhost:3001';

// ── Knowledge-base fallback (bilingual) ───────────────────────────────────────
const KB: Record<string, Record<string, { en: string; ta: string }>> = {
  'site-001': {
    'who built': {
      en: 'According to Christian tradition, St. Thomas the Apostle came to this hill around 72 CE. The current church was founded in 1547 by Gaspar Coelho (Vicar of Mylapore), dedicated to Our Lady of the Mount. An earlier oratory was built here by Diego Fernandes in 1523.',
      ta: 'கிறிஸ்தவ பாரம்பரியத்தின்படி, புனித தோமையார் 72 CE இல் இந்த மலைக்கு வந்தார். தற்போதைய தேவாலயம் 1547 இல் கஸ்பர் கோயெல்யோவால் நிறுவப்பட்டது.',
    },
    'steps': {
      en: 'There are 134 stone steps leading to the summit shrine, donated in 1726 by Armenian merchant Coja Petrus Uscan. The 14 Stations of the Cross are positioned along the ascent.',
      ta: '1726 இல் அர்மேனிய வணிகர் கோஜா பெட்ரஸ் உஸ்கன் நன்கொடையாக வழங்கிய 134 படிகள். 14 சிலுவை நிலையங்கள் படிக்கட்டுகளில் அமைந்துள்ளன.',
    },
    'survey': {
      en: 'In 1802, surveyor William Lambton began the Great Trigonometrical Survey of India from the plateau of St. Thomas Mount — the scientific project that eventually led to the precise measurement of Everest and the highest Himalayan peaks.',
      ta: '1802 இல் வில்லியம் லாம்ப்டன் இந்த மலையிலிருந்து இந்தியாவின் பெரும் திரிகோணமிதி அளவெடுப்பை தொடங்கினார். இது எவரெஸ்ட் உயரத்தை கணக்கிட உதவியது.',
    },
    'visit': {
      en: 'St. Thomas Mount is open daily. Entry is free. Modest dress required (shoulders and knees covered). Adjacent to Chennai International Airport. 134 steps to the summit. Best visited in the early morning or evening.',
      ta: 'புனித தோமையார் மலை தினமும் திறந்திருக்கும். நுழைவு இலவசம். ஆடை நேர்மையாக இருக்க வேண்டும். சென்னை விமான நிலையத்திற்கு அருகில் உள்ளது.',
    },
    'history': {
      en: 'St. Thomas Mount has been a pilgrimage site for nearly 2,000 years. Portuguese missionaries built the church in 1547. The 134 steps were donated in 1726. William Lambton began the Great Trigonometrical Survey here in 1802. Pope John Paul II visited in 1986. Granted National Shrine status in 2011 and elevated to Minor Basilica in 2025.',
      ta: 'புனித தோமையார் மலை கிட்டத்தட்ட 2,000 ஆண்டுகளாக யாத்திரை தளமாக உள்ளது. 1547 இல் போர்த்துகீசியர்கள் தேவாலயம் கட்டினர். 2011 இல் தேசிய ஆலயமாகவும் 2025 இல் சிறு பசிலிக்காவாகவும் அறிவிக்கப்பட்டது.',
    },
    'shop': {
      en: 'Near St. Thomas Mount you can find small stalls selling Christian devotional items (rosaries, crosses, candles) at the base of the hill. For larger shopping, Mylapore (8 km) has craft shops selling bronzes and Tanjore paintings, and T. Nagar (12 km) is Chennai\'s premier silk and textile district. No specific shops are officially endorsed — use Google Maps to find current listings.',
      ta: 'புனித தோமையார் மலையின் அடிவாரத்தில் சிறிய கடைகள் பக்தி பொருட்கள் விற்கின்றன. மயிலாப்பூர் (8 கிமீ) கைவினை கடைகளுக்கும் T. நகர் (12 கிமீ) பட்டுத் துணிகளுக்கும் புகழ்பெற்றது.',
    },
    'food': {
      en: 'Near St. Thomas Mount, traditional South Indian breakfast spots in Guindy and Pallavaram serve idli, dosa, and strong filter coffee. Mylapore (8 km) has excellent South Indian restaurants. Chennai is also famous for Chettinad cuisine — bold, aromatic dishes from the Chettinad region. Marina Beach (12 km) has evening vendors selling sundal (spiced legumes) and fresh coconut water.',
      ta: 'அருகில் உள்ள கோயம்பேடு மற்றும் பல்லாவரம் பாரம்பரிய இட்லி-தோசை உணவகங்களை கொண்டுள்ளன. மயிலாப்பூர் சிறந்த உணவு மைய்யங்களுக்கு புகழ்பெற்றது. மெரினா கடற்கரையில் மாலையில் சுண்டல் கடைகள் உள்ளன.',
    },
    'nearby shopping': {
      en: 'For shopping near St. Thomas Mount: (1) Mylapore Car Street — bronze sculptures, Tanjore paintings, brass puja items (8 km). (2) T. Nagar Ranganathan Street — silk sarees, textiles, jewellery (12 km). (3) George Town/Parry\'s — wholesale markets, spices, traditional goods (15 km). All are accessible by auto-rickshaw or Metro.',
      ta: 'அருகில் உள்ள கடைகள்: மயிலாப்பூர் (8 கிமீ) — வெண்கல சிலைகள், தஞ்சாவூர் ஓவியங்கள். T. நகர் (12 கிமீ) — பட்டு, நகை. ஜார்ஜ் டவுன் (15 கிமீ) — மொத்த சந்தை.',
    },
  },
    'who built': {
      en: 'The Shore Temple was built by Narasimhavarman II (Rajasimha) of the Pallava dynasty around 700–728 CE. The Pancha Rathas and cave temples were begun under Narasimhavarman I (Mamalla). Both kings were great patrons of Dravidian art and architecture.',
      ta: 'கடற்கரை கோயில் பல்லவ வம்சத்தின் நரசிம்மவர்மன் II (ராஜசிம்மன்) ஆல் 700-728 CE இல் கட்டப்பட்டது. பஞ்ச ரதங்கள் நரசிம்மவர்மன் I ஆட்சியில் தொடங்கப்பட்டன.',
    },
    'seven pagodas': {
      en: 'Ancient texts and 17th-century European sailors described "Seven Pagodas" at Mahabalipuram. The 2004 Indian Ocean Tsunami caused the sea to briefly recede, exposing ancient stone walls and foundations on the seabed. The Archaeological Survey of India confirmed these as 7th–8th century ruins.',
      ta: '2004 சுனாமி கடலை பின்வாங்கச் செய்து கடலடியில் கல் சுவர்களை வெளிப்படுத்தியது. இந்திய தொல்லியல் கணக்கெடுப்பு 7-8ஆம் நூற்றாண்டு சிதைவுகள் என உறுதிப்படுத்தியது.',
    },
    'pancha rathas': {
      en: 'The Pancha Rathas are five monolithic rock-cut temples, each carved from a single large granite boulder. Named after the Pandava brothers and Draupadi, they were never finished and likely served as architectural prototypes for later Dravidian temple design.',
      ta: 'பஞ்ச ரதங்கள் ஒவ்வொன்றும் ஒற்றை பாறையில் இருந்து செதுக்கப்பட்டவை. பாண்டவர்கள் மற்றும் திரவுபதியின் பெயரில் அழைக்கப்படுகின்றன. பிற்கால திராவிட கோயில் வடிவமைப்பிற்கான முன்மாதிரிகளாக விளங்கின.',
    },
    'visit': {
      en: 'Mahabalipuram is ~60 km south of Chennai via the East Coast Road. Open daily 6 AM – 6 PM. Entry fees apply — check ASI for current rates. Best visited in the early morning. The beach near the Shore Temple is pleasant in the evenings. Many sculptors and craft shops in the town.',
      ta: 'மாமல்லபுரம் சென்னையிலிருந்து 60 கிமீ தூரத்தில். தினமும் 6 AM – 6 PM திறந்திருக்கும். கட்டண நுழைவு — ASI விலை பட்டியலை சரிபார்க்கவும்.',
    },
    'when': {
      en: 'Shore Temple: c. 700–728 CE. Pancha Rathas and Arjuna\'s Penance: 7th century CE, Pallava period. UNESCO World Heritage Site since 1984.',
      ta: 'கடற்கரை கோயில்: 700-728 CE. பஞ்ச ரதங்கள்: 7ஆம் நூற்றாண்டு. 1984 முதல் யுனெஸ்கோ உலக பாரம்பரிய தளம்.',
    },
    'shop': {
      en: 'Mahabalipuram is famous for its stone sculpture workshops — dozens of open workshops line the approach roads where craftsmen carve granite and soapstone. You can watch them work and buy directly. Items range from small Natarajas (₹200+) to large sculptures. The town also has souvenir shops, shell jewellery stalls, and a Poompuhar government emporium for fixed-price crafts.',
      ta: 'மாமல்லபுரம் கல் சிற்ப கடைகளுக்கு புகழ்பெற்றது. கட்டமைப்பு சாலைகளில் திறந்த பட்டறைகளில் கைவினைஞர்கள் வேலை செய்கின்றனர். கிரானைட் நடராஜர்கள் முதல் பெரிய யானை சிலைகள் வரை கிடைக்கும்.',
    },
    'food': {
      en: 'Mahabalipuram has excellent seafood restaurants facing the Bay of Bengal — fresh fish, prawns, and crab from the morning catch. For vegetarian food, local hotels serve South Indian thali with coconut-based curries. Fresh tender coconut water from beach vendors is perfect after exploring the sun-exposed monuments.',
      ta: 'மாமல்லபுரம் கடல் உணவுக்கு புகழ்பெற்றது. கடல் உணவு உணவகங்கள் வங்காள விரிகுடாவை எதிர்நோக்கி உள்ளன. வெஜ் உணவுக்கு தென்னிந்திய தாலி உணவகங்கள் உள்ளன.',
    },
    'sculpture': {
      en: 'Mahabalipuram\'s stone carving tradition is over 1,300 years old, directly descended from the Pallava craftsmen who carved the monuments. Today\'s workshops produce granite Natarajas, elephant sculptures, temple panels, and soapstone items. Most workshops are on the road approaching the monuments — watch the craftsmen at work and purchase directly. Quality and price vary widely; bargaining is expected.',
      ta: 'மாமல்லபுரம் கல் சிற்ப பாரம்பரியம் 1,300 ஆண்டுகளுக்கும் மேலானது, நேரடியாக பல்லவ கைவினைஞர்களிலிருந்து இறங்கி வந்தது. கிரானைட் நடராஜர்கள், யானை சிற்பங்கள், கோயில் பலகைகள் கிடைக்கும்.',
    },
  },
  'site-003': {
    'troy': {
      en: 'Gingee Fort earned "Troy of the East" because of its near-impregnability: three rocky hills with near-sheer cliffs, multiple defensive walls, and granaries storing years of provisions. Rajaram (son of Shivaji) held it against Aurangzeb\'s full Mughal army for approximately eight years (1689–1698).',
      ta: 'செஞ்சி மூன்று பாறை மலைகள், செங்குத்தான மேட்டுகள் மற்றும் ஆண்டுகளுக்கு போதுமான தானியக் கிடங்கு கொண்டது. ஔரங்கசீப்பின் முழு படையும் 8 ஆண்டுகள் முற்றுகையிட்டும் கைப்பற்ற முடியவில்லை.',
    },
    'who built': {
      en: 'Originally built by the Chola dynasty in approximately the 9th century CE. Substantially expanded by the Vijayanagara Empire in the 15th century. Later captured by Shivaji (1677), used as Maratha capital by Rajaram during the Mughal siege (1689–1698), held by French East India Company (1750–1761), then by the British from 1761.',
      ta: '9ஆம் நூற்றாண்டில் சோழர்கள் கட்டினர். 15ஆம் நூற்றாண்டில் விஜயநகரம் விரிவுபடுத்தியது. 1677 சிவாஜி, 1689-1698 மராட்டியர், 1750-1761 பிரெஞ்சு, பின்னர் ஆங்கிலேயர் ஆட்சியில் இருந்தது.',
    },
    'visit': {
      en: 'Open daily ~9 AM – 5:30 PM. Entry fees apply (check ASI). Strenuous climb — wear sturdy shoes and carry water. Best visited early morning. About 160 km from Chennai via Tindivanam.',
      ta: 'தினமும் 9 AM – 5:30 PM. கட்டண நுழைவு. தீவிரமான ஏறல் — வலுவான காலணிகள் அணியவும். சென்னையிலிருந்து 160 கிமீ.',
    },
    'structures': {
      en: 'Notable structures at Gingee Fort include the Rajagiri citadel (the highest hill), the Kalyana Mahal (Royal Pavilion), a seven-storey tower, a large granary, temples, a mosque, and extensive water management systems including stepped wells.',
      ta: 'செஞ்சி கோட்டையில் குறிப்பிடத்தக்க கட்டமைப்புகள்: ராஜகிரி கோட்டை, கல்யாண மகால், ஏழு மாடி கோபுரம், பெரிய தானியக் கிடங்கு, கோயில்கள் மற்றும் நீர் மேலாண்மை அமைப்புகள்.',
    },
    'shop': {
      en: 'Gingee has very limited tourist shopping — the small town at the fort base has a local market with everyday goods. For proper shopping, head to Villupuram (40 km) or combine your visit with Pondicherry (~60 km), which has excellent craft boutiques, Auroville-made goods, handmade paper products, and artisanal incense.',
      ta: 'செஞ்சியில் சுற்றுலா கடைகள் மிகவும் குறைவு. ஷாப்பிங்கிற்கு விழுப்புரம் (40 கிமீ) அல்லது புதுச்சேரி (60 கிமீ) செல்லலாம். புதுச்சேரியில் ஆரோவில் பொருட்கள், கைவினை கடைகள் உள்ளன.',
    },
    'food': {
      en: 'Gingee town has small local restaurants (dhabas) serving simple rice meals with sambar and rasam — authentic rural Tamil Nadu food at very affordable prices. For a wider choice, combine with Pondicherry (60 km) where French-Tamil fusion cuisine, café breakfasts, and seafood are available.',
      ta: 'செஞ்சி நகரில் சிறிய உணவகங்கள் தேடி வேண்டும். எளிய சாம்பார் சாதம், ரசம் போன்ற நாட்டு தமிழ்நாடு உணவு கிடைக்கும். புதுச்சேரி (60 கிமீ) பிரெஞ்சு-தமிழ் கலப்பின சமையலுக்கு புகழ்பெற்றது.',
    },
    'pondicherry': {
      en: 'Pondicherry (Puducherry) is approximately 60 km from Gingee and makes an excellent pairing. The French Quarter has colonial-era streets, Auroville crafts, excellent cafés, and a unique blend of French and Tamil culture. Many visitors do Gingee Fort in the morning and Pondicherry in the afternoon.',
      ta: 'புதுச்சேரி செஞ்சியிலிருந்து 60 கிமீ தூரத்தில் உள்ளது. பல பயணிகள் காலையில் செஞ்சி கோட்டையும் மாலையில் புதுச்சேரியும் பார்க்கின்றனர்.',
    },
  },
  'site-004': {
    'who is kalam': {
      en: 'Dr. A.P.J. Abdul Kalam (1931–2015) was born in Rameswaram, Tamil Nadu. He led India\'s Satellite Launch Vehicle (SLV-3) programme and the Integrated Guided Missile Development Programme. He served as the 11th President of India (2002–2007) and is remembered as "the People\'s President" for his dedication to inspiring young students and his warm accessibility.',
      ta: 'டாக்டர் ஏ.பி.ஜே. அப்துல் கலாம் (1931-2015) ரமேஸ்வரத்தில் பிறந்தார். SLV-3 மற்றும் IGMDP திட்டங்களை வழிநடத்தினார். 2002-2007 வரை இந்தியாவின் 11வது குடியரசுத் தலைவராக பணியாற்றி "மக்களின் ஜனாதிபதி" என்று அழைக்கப்பட்டார்.',
    },
    'memorial': {
      en: 'The Dr. APJ Abdul Kalam National Memorial was designed and built by DRDO. Inaugurated by PM Narendra Modi on 27 July 2017, it covers 2.11 acres. The architecture blends Mughal and classical Indian styles. Four exhibition halls contain 900 paintings, 200 photographs of his work at DRDO and ISRO, missile replicas, and life-sized sculptures. A 45-foot Agni missile replica stands at the entrance.',
      ta: 'DRDO வடிவமைத்த நினைவிடம் 2017 ஜூலை 27 அன்று திறக்கப்பட்டது. நான்கு கண்காட்சி அரங்குகளில் 900 ஓவியங்கள், 200 புகைப்படங்கள், ஏவுகணை பிரதிகள் உள்ளன.',
    },
    'missiles': {
      en: 'Kalam led the IGMDP which produced the Agni, Prithvi, Akash, Trishul, and Nag missile systems. He also led the SLV-3 project that placed the Rohini satellite in orbit in 1980 — India\'s first indigenous space launch success.',
      ta: 'கலாம் IGMDP மூலம் அக்னி, பிருத்வி, ஆகாஷ், திரிஷூல், நாக் ஏவுகணைகளை வளர்த்தெடுத்தார். 1980 இல் SLV-3 ரோகினியை சுற்றுப்பாதையில் நிலைநிறுத்தியது.',
    },
    'visit': {
      en: 'Located in Peikarumbu, Rameswaram. Open daily (verify hours with Tamil Nadu Tourism). Entry fees may apply. Rameswaram is ~600 km from Chennai. The Ramanathaswamy Temple is 3.5 km away.',
      ta: 'பெய்கரும்பு, ரமேஸ்வரத்தில் உள்ளது. சென்னையிலிருந்து 600 கிமீ. ராமநாதசுவாமி கோயில் 3.5 கிமீ தூரம்.',
    },
    'born': {
      en: 'Dr. Kalam was born on 15 October 1931 in Rameswaram, Tamil Nadu, in a modest family. His father owned a boat. He delivered newspapers as a boy to support his family. Through dedication and hard work, he rose to become one of India\'s greatest scientists and ultimately President.',
      ta: 'டாக்டர் கலாம் 1931 அக்டோபர் 15 அன்று ரமேஸ்வரத்தில் ஒரு எளிமையான குடும்பத்தில் பிறந்தார். சிறுவயதில் செய்தித்தாள் விநியோகித்தார். கடுமையான உழைப்பால் இந்தியாவின் மிகச்சிறந்த விஞ்ஞானியும் குடியரசுத் தலைவரும் ஆனார்.',
    },
    'shop': {
      en: 'Near the Kalam Memorial, small stalls sell Kalam-themed souvenirs — books, posters, and model missiles. For broader shopping, the Ramanathaswamy Temple bazaar (3.5 km) sells conch shells, puja items, and devotional goods. Dr. Kalam\'s own autobiography "Wings of Fire" is available at bookshops nationally and makes a meaningful purchase from this destination.',
      ta: 'கலாம் நினைவிட அருகில் சிறிய கடைகள் புத்தகங்கள், போஸ்டர்கள் விற்கின்றன. ராமநாதசுவாமி கோயில் (3.5 கிமீ) சங்குகள், பூஜை பொருட்கள் விற்கும். "Wings of Fire" புத்தகம் நாடு முழுவதும் கிடைக்கும்.',
    },
    'food': {
      en: 'Rameswaram has excellent fresh seafood — fish curry with red rice using the morning\'s catch from the Gulf of Mannar is a local speciality. Near the Ramanathaswamy Temple, vegetarian thali restaurants serve pilgrimage-style meals. The temple bazaar has sweet stalls selling jalebi and ladoo.',
      ta: 'ரமேஸ்வரத்தில் மன்னார் வளைகுடாவிலிருந்து புதிய கடல் உணவு கிடைக்கும். ராமநாதசுவாமி கோயில் அருகில் சைவ தாலி உணவகங்கள் உள்ளன.',
    },
    'dhanushkodi': {
      en: 'Dhanushkodi is approximately 25 km from Rameswaram — a hauntingly beautiful abandoned town at the very tip of Pamban island, destroyed by the 1964 cyclone. Ruins of a church, railway station, and homes remain on the beach. Access is by jeep/SUV only. Swimming is extremely dangerous due to powerful currents where the Bay of Bengal meets the Indian Ocean.',
      ta: 'தனுஷ்கோடி ரமேஸ்வரத்திலிருந்து 25 கிமீ தூரத்தில் உள்ளது. 1964 சுழற்காற்றில் அழிக்கப்பட்ட நகரம். ஜீப் மட்டுமே செல்ல முடியும். நீச்சல் மிகவும் ஆபத்தானது.',
    },
  },
  'site-005': {
    'who built': {
      en: 'The Walajah Big Mosque was completed in 1795 by the family of Muhammad Ali Khan Wallajah, Nawab of Arcot, after he moved his court to the Triplicane area of Madras around 1768. It is now administered by the Prince of Arcot Endowments Trust.',
      ta: 'வாலாஜா பெரிய மசூதி 1795 இல் ஆற்காட்டு நவாப் முகம்மது அலி கான் வாலாஜாவின் குடும்பத்தினரால் நிறைவடைந்தது. இப்போது ஆற்காட்டு இளவரசர் அறக்கட்டளை நிர்வகிக்கிறது.',
    },
    'architecture': {
      en: 'The mosque is built entirely of granite without iron or wooden structural elements. It features two minarets (the taller reaching 40 metres), two gold-plated domes, a large prayer hall, a courtyard, and a temple tank. The minarets show Mughal architectural influence; the overall structure reflects a blend of North Indian Muslim and local South Indian building traditions.',
      ta: 'மசூதி முழுவதும் கிரானைட்டால் கட்டப்பட்டது. இரண்டு மினார்கள் (40 மீட்டர்), இரண்டு தங்க முலாம் குவிமாடங்கள். முகலாய மற்றும் தென்னிந்திய கட்டிடக்கலையின் கலவை.',
    },
    'hindu munshi': {
      en: 'A Persian chronogram at the entrance to the prayer hall was written by Raja Makhhan Lal Bahdur Khirat, the Hindu Munshi (private secretary) of the Nawab. This reflects the tradition of religious inclusivity in the Nawab\'s court. A significant portion of the mosque\'s administrative staff have been Hindu for over two centuries.',
      ta: 'தொழுகை அரங்கின் நுழைவாயிலில் உள்ள பாரசீக கல்வெட்டை நவாப்பின் இந்து முன்சி ராஜா மக்கான் லால் எழுதினார். நவாப்பின் நீதிமன்றத்தில் மதசார்பற்ற பாரம்பரியத்தின் சான்று.',
    },
    'visit': {
      en: 'The Walajah Mosque is on Triplicane High Road, Chennai. It is an active place of worship — visitors should dress modestly (cover head and shoulders, remove footwear). Particularly busy during Bakrid and Ramzan. Easily accessible by bus or auto-rickshaw from central Chennai. Recently renovated (2024–2025).',
      ta: 'திருவல்லிக்கேணி உயர் சாலையில் உள்ளது. கண்ணியமான ஆடை அணியவும் (தலையை மூடவும், காலணிகளை கழற்றவும்). 2024-2025 இல் புனரமைக்கப்பட்டது.',
    },
    'coexistence': {
      en: 'The Walajah Mosque is a symbol of Chennai\'s multi-religious heritage. The Nawab of Arcot maintained close relationships across faiths. The Hindu Munshi wrote the Persian inscription at the mosque\'s entrance. Today, a significant portion of the administrative staff are still Hindu — a tradition of coexistence maintained for over 230 years.',
      ta: 'வாலாஜா மசூதி சென்னையின் பல-மத பாரம்பரியத்தின் சின்னம். நவாப்பின் இந்து முன்சி மசூதியின் நுழைவு கல்வெட்டை எழுதினார். இன்றும் நிர்வாகிகளில் இந்துக்கள் அடங்கியுள்ளனர்.',
    },
    'shop': {
      en: 'Around the Walajah Mosque and Triplicane High Road, shops sell Islamic dress (kurta-pyjama, sherwanis), itr (non-alcoholic perfume oils), prayer caps, and devotional items. For broader shopping: T. Nagar (4 km) is Chennai\'s premier textile and silk district. Mylapore (2 km) has craft shops with bronzes and Tanjore paintings.',
      ta: 'வாலாஜா மசூதி சுற்றியுள்ள கடைகளில் குர்தா-பைஜாமா, இட்ர் (நறுமண எண்ணெய்கள்), தொழுகை தொப்பிகள் கிடைக்கும். T. நகர் (4 கிமீ) பட்டு துணிகளுக்கும் மயிலாப்பூர் (2 கிமீ) கைவினை பொருட்களுக்கும் புகழ்பெற்றவை.',
    },
    'food': {
      en: 'Triplicane is famous for its Nawabi cuisine — biryani, haleem, and kebabs with a distinctive South Indian-Nawabi character developed over 250 years. The neighbourhood\'s biryani is different from Hyderabadi or Lucknowi styles — South Indian spices, shorter rice, lighter gravies. Traditional South Indian breakfast (idli, dosa, filter coffee) is available at local hotels in the same streets.',
      ta: 'திருவல்லிக்கேணி நவாபி சமையலுக்கு புகழ்பெற்றது — பிரியாணி, ஹலீம், கபாப். இந்த பிரியாணி ஹைதராபாத் அல்லது லக்னோ பிரியாணியிலிருந்து வேறுபட்டது — தென்னிந்திய மசாலாகள், குறுகிய அரிசி.',
    },
    'biryani': {
      en: 'Triplicane biryani is a distinct regional style developed over 250 years of Nawabi-Tamil culinary fusion. It uses shorter-grain rice, South Indian spices (curry leaves, fresh coconut), and lighter gravies compared to Hyderabadi or Lucknowi biryani. Restaurants on Triplicane High Road are well-known for this style — use Google Maps to find current listings as specific restaurant names change.',
      ta: 'திருவல்லிக்கேணி பிரியாணி 250 ஆண்டுகள் நவாபி-தமிழ் சமையல் கலவையில் உருவான தனித்துவமான பாணி. தென்னிந்திய மசாலாகள், குறுகிய அரிசி பயன்படுகின்றன.',
    },
    'etiquette': {
      en: 'When visiting the Walajah Big Mosque: dress modestly — cover your head (a scarf is appropriate), shoulders, and legs. Remove footwear before entering. Avoid visiting during the five daily prayers — check prayer times on the day. Ask before photographing inside. Do not enter the prayer hall during prayers. The mosque is active and welcoming to respectful visitors of all backgrounds.',
      ta: 'வாலாஜா பெரிய மசூதி பார்வையிடும்போது: கண்ணியமான ஆடை அணியவும் (தலையை மூடவும்). காலணிகளை கழற்றவும். ஐந்து வேளை நமாஸ் நேரங்களில் வருகை தவிர்க்கவும். புகைப்பட எடுக்கும் முன் அனுமதி பெறவும்.',
    },
  },
};

function knowledgeBaseResponse(question: string, siteId: string, lang: Language): AIGuideResponse {
  const siteKB = KB[siteId];
  const site   = DEMO_SITES.find((s) => s.id === siteId);
  const q      = question.toLowerCase();

  if (siteKB) {
    for (const key of Object.keys(siteKB)) {
      if (q.includes(key)) {
        return {
          answer:      siteKB[key][lang] ?? siteKB[key].en,
          confidence:  'high',
          sources:     ['ASI Documentation', 'Verified Heritage Records'],
          suggestions: getSuggestions(siteId, lang),
          isDemo:      true,
        };
      }
    }
  }

  const name = site ? (lang === 'ta' ? site.name_ta : site.name_en) : 'this monument';
  return {
    answer: lang === 'ta'
      ? `${name} பற்றி கேட்பதற்கு நன்றி. இது ${site?.historical_period ?? 'பண்டைய காலத்தில்'} ${site?.dynasty ?? site?.builder ?? 'பண்டைய கட்டிடக்கலைஞர்களால்'} ${site?.location_name ?? 'இந்தியாவில்'} கட்டப்பட்டது. கட்டிடக்கலை, வரலாற்று நிகழ்வுகள் அல்லது சுற்றுலா தகவல்கள் பற்றி மேலும் கேளுங்கள்.`
      : `Thank you for asking about ${name}. This site dates to the ${site?.historical_period ?? 'ancient period'} and was built by ${site?.dynasty ?? site?.builder ?? 'ancient craftsmen'} in ${site?.location_name ?? 'India'}. Ask me about its architecture, history, or visitor information.`,
    confidence:  'medium',
    sources:     ['Curated heritage knowledge base'],
    suggestions: getSuggestions(siteId, lang),
    isDemo:      true,
  };
}

function getSuggestions(siteId: string, lang: Language): string[] {
  const map: Record<string, { en: string[]; ta: string[] }> = {
    'site-001': {
      en: [
        'Tell me the history of St. Thomas Mount',
        'Who built the church on St. Thomas Mount?',
        'What is the Great Trigonometrical Survey?',
        'How many steps lead to the summit?',
        'What should I know before visiting?',
        'Did the Pope visit this shrine?',
      ],
      ta: [
        'புனித தோமையார் மலையின் வரலாறு சொல்லுங்கள்',
        'மலையில் உள்ள தேவாலயம் யாரால் கட்டப்பட்டது?',
        'பெரும் திரிகோணமிதி அளவெடுப்பு என்ன?',
        'மலையுச்சிக்கு எத்தனை படிகள் உள்ளன?',
      ],
    },
    'site-002': {
      en: [
        'Who built the Shore Temple?',
        'What are the Pancha Rathas?',
        'Tell me about Arjuna\'s Penance',
        'What are the Seven Pagodas?',
        'When did Mahabalipuram become a UNESCO site?',
        'How do I get to Mahabalipuram from Chennai?',
      ],
      ta: [
        'கடற்கரை கோயிலை யார் கட்டினார்கள்?',
        'பஞ்ச ரதங்கள் என்ன?',
        'அர்ஜுனன் தவம் பற்றி சொல்லுங்கள்',
        'ஏழு தேவாலயங்கள் என்ன?',
      ],
    },
    'site-003': {
      en: [
        'Why is Gingee called Troy of the East?',
        'Who has controlled Gingee Fort over history?',
        'Tell me about the Maratha siege of Gingee',
        'What structures can I see at Gingee Fort?',
        'How do I reach Gingee Fort?',
        'Is the trek to Gingee Fort difficult?',
      ],
      ta: [
        'செஞ்சி கிழக்கின் ட்ராய் ஏன் அழைக்கப்படுகிறது?',
        'செஞ்சி கோட்டையை யார் யார் ஆண்டனர்?',
        'மராட்டிய முற்றுகை பற்றி சொல்லுங்கள்',
        'செஞ்சி கோட்டை எப்படி செல்வது?',
      ],
    },
    'site-004': {
      en: [
        'Tell me about Dr. APJ Abdul Kalam',
        'What is inside the Kalam Memorial?',
        'What missiles did Kalam develop?',
        'What awards did Dr. Kalam receive?',
        'When was the Kalam Memorial inaugurated?',
        'What inspired Dr. Kalam?',
      ],
      ta: [
        'டாக்டர் ஏ.பி.ஜே. அப்துல் கலாம் பற்றி சொல்லுங்கள்',
        'கலாம் நினைவிடத்தில் என்ன உள்ளது?',
        'கலாம் என்ன ஏவுகணைகளை உருவாக்கினார்?',
        'கலாம் நினைவிடம் எப்போது திறக்கப்பட்டது?',
      ],
    },
    'site-005': {
      en: [
        'Who built the Walajah Big Mosque?',
        'What is special about the mosque\'s architecture?',
        'Why is the Hindu Munshi inscription significant?',
        'When was the mosque renovated?',
        'What should I know before visiting the mosque?',
        'What does the mosque symbolise for Chennai?',
      ],
      ta: [
        'வாலாஜா பெரிய மசூதியை யார் கட்டினார்கள்?',
        'மசூதியின் கட்டிடக்கலை சிறப்பம்சம் என்ன?',
        'இந்து முன்சி கல்வெட்டு ஏன் முக்கியமானது?',
        'மசூதி பார்வையிட என்ன தெரிய வேண்டும்?',
      ],
    },
  };
  const entry = map[siteId];
  if (entry) return entry[lang] ?? entry.en;
  return lang === 'ta'
    ? ['யார் இதை கட்டினார்கள்?', 'இது எப்போது கட்டப்பட்டது?', 'கட்டிடக்கலை சிறப்பு என்ன?', 'சுற்றுலா தகவல்கள் சொல்லுங்கள்']
    : ['Who built this?', 'When was this built?', 'What is the architectural significance?', 'What should I know before visiting?'];
}

// ── Backend call ──────────────────────────────────────────────────────────────
async function callBackend(req: AIGuideRequest): Promise<AIGuideResponse> {
  const res = await fetch(`${API_BASE}/api/guide`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(req),
    signal: AbortSignal.timeout(20_000),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Unknown error' }));
    throw new Error(err.error ?? `HTTP ${res.status}`);
  }

  const data = await res.json();
  return {
    answer:      data.answer,
    confidence:  data.confidence ?? 'high',
    sources:     data.sources,
    suggestions: data.suggestions ?? getSuggestions(req.siteId, req.language),
    isDemo:      data.isDemo ?? false,
  };
}

// ── Public API ────────────────────────────────────────────────────────────────
export async function askHeritageGuide(req: AIGuideRequest): Promise<AIGuideResponse> {
  try {
    return await callBackend(req);
  } catch (err) {
    console.warn('[heritageGuide] Backend unavailable, using knowledge-base:', err);
    await new Promise((r) => setTimeout(r, 600 + Math.random() * 300));
    return knowledgeBaseResponse(req.question, req.siteId, req.language);
  }
}

export function getDefaultSuggestions(siteId: string, lang: Language): string[] {
  return getSuggestions(siteId, lang);
}
