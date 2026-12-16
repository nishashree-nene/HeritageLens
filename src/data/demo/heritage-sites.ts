import type { HeritageSite, HeritageTimeline, Artifact, Story, Quiz, NearbyPlace, HeritageSource, Reconstruction } from '../../types';

export const DEMO_SITES: HeritageSite[] = [
  /* site-001: St. Thomas Mount */
  {
    id: 'site-001',
    name_en: 'St. Thomas Mount',
    name_ta: 'புனித தோமையார் மலை (சான் தோமே மலை)',
    slug: 'st-thomas-mount',
    description_en: "St. Thomas Mount (Parangimalai) in Chennai is a small hillock traditionally associated with the martyrdom of St. Thomas the Apostle in 72 CE. The hilltop National Shrine Basilica — designated a minor basilica in 2025 — offers panoramic views of Chennai and draws pilgrims, historians, and tourists from across the world.",
    description_ta: "சென்னையில் உள்ள புனித தோமையார் மலை, 72 CE இல் புனித தோமையாரின் தியாகத்துடன் தொடர்புடைய ஒரு சிறிய மலை. இந்த மலையுச்சி தேசிய ஆலயம் சென்னையின் பரந்த காட்சியை வழங்குகிறது மற்றும் உலகம் முழுவதும் இருந்து யாத்திரிகர்களை ஈர்க்கிறது.",
    history_en: `St. Thomas Mount, known in Tamil as Parangimalai, is a hillock in the Chennai district rising about 91 metres above sea level. According to Christian tradition, St. Thomas the Apostle — one of the twelve disciples of Jesus — travelled to India and preached in various parts of South India before being martyred here around 72 CE.

In 1523, Portuguese missionary Diego Fernandes built a small oratory on the summit, reportedly on the foundations of an earlier, older structure. The Vicar of Mylapore, Gaspar Coelho, laid the foundation for a larger church in 1547 and dedicated it to Our Lady of the Mount. This church is believed to have served as a lighthouse for Portuguese and Armenian ships navigating the Indian coastline during the 16th century.

A flight of 134 steps — donated in 1726 by Armenian merchant Coja Petrus Uscan — leads to the summit, lined with 14 Stations of the Cross. At the top stands the historic shrine that houses what is locally believed to be a relic associated with St. Thomas.

In 1802, the great surveyor William Lambton began the Great Trigonometrical Survey of India from the plateau of St. Thomas Mount, making it a landmark in the history of Indian scientific exploration.

Pope John Paul II visited the shrine in 1986, underscoring its global spiritual significance. In 2011, the Catholic Bishops' Conference of India formally granted it the status of a "National Shrine," and in 2025, it was elevated to a minor basilica.

The hill is also a site of geological interest: the Geological Survey of India has declared the exposed charnockite rock outcrops at St. Thomas Mount a national monument for their scientific importance.`,
    history_ta: `புனித தோமையார் மலை (பரங்கிமலை) சென்னையில் கடல் மட்டத்திலிருந்து சுமார் 91 மீட்டர் உயரத்தில் அமைந்துள்ளது. கிறிஸ்தவ பாரம்பரியத்தின்படி, இயேசுவின் பன்னிரண்டு சீடர்களில் ஒருவரான புனித தோமையார் 72 CE இல் இங்கு தியாகி ஆனதாக நம்பப்படுகிறது.

1523 இல் போர்த்துகீசிய மிஷனரி டியாகோ ஃபெர்னாண்டஸ் மலையுச்சியில் ஒரு சிறிய தேவாலயம் கட்டினார். 1547 இல் கஸ்பர் கோயெல்யோ பெரிய தேவாலயத்திற்கு அடிக்கல் நாட்டினார். 1726 இல் அர்மேனிய வணிகர் கோஜா பெட்ரஸ் உஸ்கன் 134 படிகளை அன்பளிப்பாக வழங்கினார்.

1802 இல் வில்லியம் லாம்ப்டன் இந்த மலையிலிருந்து இந்தியாவின் பெரும் திரிகோணமிதி அளவெடுப்பை தொடங்கினார். 1986 இல் திருத்தந்தை ஜான் பால் II இந்த ஆலயத்தை தரிசித்தார். 2011 இல் தேசிய ஆலயம் என்ற அந்தஸ்து வழங்கப்பட்டது, 2025 இல் சிறு பசிலிக்கா ஆக உயர்த்தப்பட்டது.`,
    location_name: 'Chennai, Tamil Nadu',
    latitude: 13.0078,
    longitude: 80.1925,
    heritage_type: 'religious',
    historical_period: 'Ancient to Colonial Period (72 CE – present)',
    construction_date: 'Church: 1547 CE (Portuguese)',
    builder: 'Portuguese missionaries; original tradition: St. Thomas the Apostle',
    dynasty: 'N/A (Colonial / Christian heritage)',
    current_condition: 'Excellent condition. Active National Shrine Basilica with continuous maintenance by the Archdiocese of Madras-Mylapore.',
    preservation_status: 'excellent',
    featured_image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/Aerial_SE_St_Thomas_Mount_Chennai_Jul25_R16_07931.jpg/1280px-Aerial_SE_St_Thomas_Mount_Chennai_Jul25_R16_07931.jpg',
    ar_available: false,
    model_available: false,
    verification_status: 'verified',
    is_unesco: false,
    tags: ['Christian Heritage', 'Pilgrimage', 'Portuguese', 'Colonial', 'National Shrine', 'Chennai'],
    images: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/Aerial_SE_St_Thomas_Mount_Chennai_Jul25_R16_07931.jpg/1280px-Aerial_SE_St_Thomas_Mount_Chennai_Jul25_R16_07931.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Interior_Nave_Thomas_Church_Mount_Chennai_Aug22_A7C_02257.jpg/1280px-Interior_Nave_Thomas_Church_Mount_Chennai_Aug22_A7C_02257.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/North_Facade_Adoration_Chapel_Thomas_Mount_Aug22_A7C_02286.jpg/1280px-North_Facade_Adoration_Chapel_Thomas_Mount_Aug22_A7C_02286.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/Chennai_from_St._Thomas_Mount.jpg/1280px-Chennai_from_St._Thomas_Mount.jpg',
    ],
    past_image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Interior_Nave_Thomas_Church_Mount_Chennai_Aug22_A7C_02257.jpg/1280px-Interior_Nave_Thomas_Church_Mount_Chennai_Aug22_A7C_02257.jpg',
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  },
  /* site-002: Mahabalipuram */
  {
    id: 'site-002',
    name_en: 'Mahabalipuram (Mamallapuram)',
    name_ta: 'மாமல்லபுரம் (மகாபலிபுரம்)',
    slug: 'mahabalipuram',
    description_en: "Mahabalipuram (also called Mamallapuram) is an ancient coastal town in Tamil Nadu, 60 km south of Chennai. Its Pallava-era rock-cut temples, shore temples, monolithic rathas, and open-air bas-reliefs form a UNESCO World Heritage Site and represent the earliest and most exquisite examples of Dravidian architecture.",
    description_ta: "மாமல்லபுரம் (மகாபலிபுரம்) சென்னையிலிருந்து 60 கிமீ தூரத்தில் தமிழ்நாட்டின் கடலோர நகரமாகும். இதன் பல்லவ காலத்து பாறை வெட்டு கோயில்கள், கடற்கரை கோயில், ஐந்து ரதங்கள் மற்றும் திறந்தவெளி கல்நிறைவுகள் யுனெஸ்கோ உலக பாரம்பரிய தளத்தை உருவாக்குகின்றன.",
    history_en: `Mahabalipuram (ancient name: Mamallapuram) was developed as the principal port city of the Pallava dynasty, particularly under Narasimhavarman I (known as "Mamalla" — the Great Wrestler) and his successors in the 7th–8th centuries CE.

The site is famous for its Shore Temple — one of the oldest structural (free-standing) stone temples in South India, built around 700–728 CE under Narasimhavarman II (Rajasimha). It stands on the shore of the Bay of Bengal and is dedicated to Shiva. Its twin towers and carved walls have withstood sea winds and spray for over 1,300 years.

The Pancha Rathas (Five Rathas) are five monolithic rock-cut temples, each carved from a single large boulder. Named after the five Pandava brothers and their shared wife Draupadi, they were never finished and likely served as architectural prototypes or models for later Dravidian temple design.

Arjuna's Penance (also called the Descent of the Ganges) is a massive open-air bas-relief — one of the largest in the world — carved into two giant adjacent boulders. It depicts the descent of the River Ganga to earth, with hundreds of gods, humans, animals, and celestial beings carved in exquisite detail.

The site also includes the Krishna's Butter Ball (a giant balanced boulder), numerous mandapas (rock-cut cave temples), and the Varaha Cave Temple.

In 1984, the Group of Monuments at Mahabalipuram was designated a UNESCO World Heritage Site for its "outstanding testimony to the Pallava civilisation." Following the 2004 Indian Ocean Tsunami, the receding waters temporarily exposed ancient stone walls and structural remains on the seabed near the Shore Temple — lending credibility to the long-standing legend of the "Seven Pagodas" of Mahabalipuram.`,
    history_ta: `மாமல்லபுரம் பல்லவ வம்சத்தின் முக்கிய துறைமுக நகரமாக வளர்ந்தது. கடற்கரை கோயில் 700-728 CE இல் நரசிம்மவர்மன் II ஆல் கட்டப்பட்டது. பஞ்ச ரதங்கள் ஒற்றை பாறைகளில் இருந்து செதுக்கப்பட்டன. அர்ஜுனன் தவம் உலகின் மிகப்பெரிய திறந்தவெளி கல்நிறைவுகளில் ஒன்றாகும். 1984 இல் யுனெஸ்கோ உலக பாரம்பரிய தளமாக அறிவிக்கப்பட்டது.`,
    location_name: 'Mahabalipuram, Tamil Nadu',
    latitude: 12.6173,
    longitude: 80.1993,
    heritage_type: 'temple',
    historical_period: 'Pallava Period (7th–8th Century CE)',
    construction_date: 'Shore Temple: c. 700–728 CE; Pancha Rathas: 7th Century CE',
    builder: 'Narasimhavarman I & Narasimhavarman II (Pallava dynasty)',
    dynasty: 'Pallava Dynasty',
    current_condition: 'Shore Temple: weathered but structurally sound, ongoing ASI conservation. Pancha Rathas and Arjuna\'s Penance: well preserved.',
    preservation_status: 'good',
    featured_image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Shore_Temple_2.jpg/1280px-Shore_Temple_2.jpg',
    ar_available: true,
    model_available: true,
    verification_status: 'verified',
    is_unesco: true,
    tags: ['UNESCO', 'Pallava', 'Shore Temple', 'Pancha Rathas', 'Dravidian', 'Rock-cut'],
    images: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Shore_Temple_2.jpg/1280px-Shore_Temple_2.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/Pancha_Rathas_Mahabalipuram_2007.jpg/1280px-Pancha_Rathas_Mahabalipuram_2007.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Arjuna%27s_Penance.jpg/1280px-Arjuna%27s_Penance.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Shore_temple_1.jpg/1280px-Shore_temple_1.jpg',
    ],
    past_image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/Pancha_Rathas_Mahabalipuram_2007.jpg/1280px-Pancha_Rathas_Mahabalipuram_2007.jpg',
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  },
  /* site-003: Gingee Fort */
  {
    id: 'site-003',
    name_en: 'Gingee Fort',
    name_ta: 'செஞ்சி கோட்டை',
    slug: 'gingee-fort',
    description_en: "Gingee Fort (also spelled Jinji or Senji), known as the \"Troy of the East,\" is one of India's most formidable hilltop fortresses. Spread across three rocky hills — Rajagiri, Krishnagiri, and Chandrayandurg — in Villupuram district, Tamil Nadu, it spans over 11 square kilometres of fortified terrain shaped by centuries of dynastic history.",
    description_ta: "கிழக்கின் ட்ராய் என்று அழைக்கப்படும் செஞ்சி கோட்டை, இந்தியாவில் மிகவும் வலிமையான கோட்டைகளில் ஒன்றாகும். விழுப்புரம் மாவட்டத்தில் மூன்று பாறை மலைகளில் — ராஜகிரி, கிருஷ்ணகிரி மற்றும் சந்திரயன்துர்கம் — பரந்து விரிந்துள்ளது.",
    history_en: `The origins of Gingee Fort date to approximately the 9th century CE under the Chola dynasty, though the site may have been strategically used even earlier. The fort was substantially developed and expanded by the Vijayanagara Empire in the 15th century CE.

The three hills — Rajagiri (the highest, with near-sheer cliffs on three sides), Krishnagiri, and Chandrayandurg — form a natural fortification dramatically enhanced by concentric stone walls, watchtowers, granaries, water tanks, audience halls, and temples. The fort spans over 11 square kilometres.

In 1677, the Maratha king Chhatrapati Shivaji captured the fort. After Shivaji's death, his son Rajaram used Gingee as his headquarters and capital while evading the forces of Mughal Emperor Aurangzeb. Aurangzeb's general Zulfikar Khan besieged the fort for approximately eight years (1689–1698) — one of the longest sieges in South Indian history. The fort's granaries reportedly held up to seven years of provisions, enabling this remarkable resistance. The Marathas called it "Troy of the East" in acknowledgement of its near-impregnability.

The French East India Company, recognising its strategic value, held the fort as their South India headquarters between approximately 1750 and 1761. British forces captured Gingee in 1761.

Notable structures within the complex include: the Kalyana Mahal (Royal Pavilion), a seven-storey tower, a large granary, temples, a mosque, and the stepped wells and water management systems that supported long-term occupation. Today Gingee Fort is an ASI-protected monument.`,
    history_ta: `செஞ்சி கோட்டையின் தோற்றம் சுமார் 9ஆம் நூற்றாண்டு சோழர் காலத்தில் தொடங்குகிறது. 15ஆம் நூற்றாண்டில் விஜயநகர சாம்ராஜ்யத்தால் விரிவுபடுத்தப்பட்டது. 1677 இல் சிவாஜி கோட்டையை கைப்பற்றினார். ஔரங்கசீப்பின் படைகளுக்கு எதிராக ராஜாராம் 8 ஆண்டுகள் இதை பாதுகாத்தார். 1750-1761 வரை பிரெஞ்சு கிழக்கிந்திய கம்பெனி இதை தலைமையிடமாக வைத்திருந்தது. 1761 இல் ஆங்கிலேயர்கள் கைப்பற்றினர்.`,
    location_name: 'Gingee, Villupuram District, Tamil Nadu',
    latitude: 12.2508,
    longitude: 79.4158,
    heritage_type: 'fort',
    historical_period: 'Multi-period: Chola to British (9th–18th Century CE)',
    construction_date: '9th Century CE (Chola); major expansion 15th Century CE (Vijayanagara)',
    builder: 'Multiple dynasties: Chola, Vijayanagara, Maratha, Mughal, French',
    dynasty: 'Chola / Vijayanagara / Maratha / Mughal / French',
    current_condition: 'Partially ruined. Several structures well preserved. ASI-protected monument. Strenuous trek required.',
    preservation_status: 'fair',
    featured_image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/Rajagiri_citadel_of_Gingee_Fort.jpg/1280px-Rajagiri_citadel_of_Gingee_Fort.jpg',
    ar_available: true,
    model_available: false,
    verification_status: 'verified',
    is_unesco: false,
    tags: ['Fort', 'Military', 'Maratha', 'Vijayanagara', 'Multi-dynasty', 'Trekking'],
    images: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/Rajagiri_citadel_of_Gingee_Fort.jpg/1280px-Rajagiri_citadel_of_Gingee_Fort.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/Gingee_Fort_Krishnagiri.jpg/1280px-Gingee_Fort_Krishnagiri.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/Rajagiri_citadel_of_Gingee_Fort.jpg/800px-Rajagiri_citadel_of_Gingee_Fort.jpg',
    ],
    past_image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/Gingee_Fort_Krishnagiri.jpg/1280px-Gingee_Fort_Krishnagiri.jpg',
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  },
  /* site-004: Dr. APJ Abdul Kalam National Memorial */
  {
    id: 'site-004',
    name_en: 'Dr. APJ Abdul Kalam National Memorial',
    name_ta: 'டாக்டர் ஏ.பி.ஜே. அப்துல் கலாம் தேசிய நினைவிடம்',
    slug: 'apj-kalam-memorial',
    description_en: "The Dr. APJ Abdul Kalam National Memorial in Rameswaram, Tamil Nadu, is a tribute to Dr. A.P.J. Abdul Kalam — scientist, aerospace engineer, and 11th President of India. Designed and built by DRDO and inaugurated on 27 July 2017 by Prime Minister Narendra Modi, the memorial blends Mughal and classical Indian architecture and houses four thematic exhibition halls celebrating Kalam's life, science, and vision.",
    description_ta: "ரமேஸ்வரத்தில் உள்ள டாக்டர் ஏ.பி.ஜே. அப்துல் கலாம் தேசிய நினைவிடம் இந்தியாவின் 11வது குடியரசுத் தலைவர் மற்றும் விண்வெளி விஞ்ஞானி டாக்டர் கலாமுக்கு அர்ப்பணிக்கப்பட்டது. 2017 ஆம் ஆண்டில் திறக்கப்பட்ட இந்த நினைவிடம் கலாமின் வாழ்க்கை, அறிவியல் மற்றும் தொழில்நுட்ப பங்களிப்புகளை கொண்டாடுகிறது.",
    history_en: `Dr. Avul Pakir Jainulabdeen Abdul Kalam was born on 15 October 1931 in Rameswaram, Tamil Nadu, into a modest family. He became one of India's most celebrated scientists and statesman — a pivotal figure in the development of India's civilian space programme and its military missile programme.

As a scientist at DRDO and ISRO, Kalam played a leading role in developing the Satellite Launch Vehicle (SLV-3) and the Integrated Guided Missile Development Programme (IGMDP), which produced the Agni, Prithvi, Akash, Trishul, and Nag missiles. He was awarded the Bharat Ratna, India's highest civilian honour, in 1997.

Dr. Kalam served as the 11th President of India from 2002 to 2007, earning the title "the People's President" for his accessibility, warmth, and lifelong dedication to inspiring young students across the country. He passed away on 27 July 2015 while delivering a lecture at IIM Shillong.

Following his death, the Government of India decided to build a national memorial in his hometown of Rameswaram. The Defence Research and Development Organisation (DRDO) designed and constructed the memorial on approximately 2.11 acres in Peikarumbu, Rameswaram — near the location of his ancestral home. Construction engaged 500 workers. Prime Minister Narendra Modi officially inaugurated the memorial on 27 July 2017, the second anniversary of Kalam's passing.

The memorial's architecture blends Mughal and classical Indian styles as a deliberate symbol of national integration. Its main entrance evokes the India Gate, the hallway interior echoes the Brihadisvara Temple of Thanjavur, and the wooden doors are crafted in the Chettinad style. At the northern end, a circular sepulchre houses Kalam's grave, beneath a central dome that shelters a bronze statue of Kalam playing the veena. Four interconnected display halls — Children's Square, Scientist Square, Motivation Square, and Lecture Square — contain replicas of missiles and rockets, 900 paintings and murals, 200 photographs documenting his work at DRDO and ISRO, and life-sized sculptures depicting Kalam at different ages. A 45-foot replica of the Agni missile stands at the entrance.`,
    history_ta: `டாக்டர் அப்துல் பகீர் ஜைனுலாப்தீன் அப்துல் கலாம் 1931 அக்டோபர் 15 அன்று ரமேஸ்வரத்தில் பிறந்தார். DRDO மற்றும் ISRO இல் விஞ்ஞானியாக SLV-3 மற்றும் IGMDP கணை திட்டங்களில் முக்கிய பங்கு வகித்தார். 1997 இல் பாரத ரத்னா வழங்கப்பட்டது. 2002-2007 வரை இந்தியாவின் 11வது குடியரசுத் தலைவராக பணியாற்றினார். 2015 ஆம் ஆண்டு IIM ஷில்லாங்கில் விரிவுரை நிகழ்த்தும்போது மரணமடைந்தார்.

DRDO வடிவமைத்த நினைவிடம் 2.11 ஏக்கரில் அமைந்துள்ளது. 2017 ஜூலை 27 அன்று பிரதம மந்திரி நரேந்திர மோடி திறந்து வைத்தார். நான்கு கண்காட்சி அரங்குகள், ஏவுகணை பிரதிகள், 900 ஓவியங்கள் மற்றும் 200 புகைப்படங்கள் கலாமின் வாழ்க்கையை விவரிக்கின்றன.`,
    location_name: 'Rameswaram, Tamil Nadu',
    latitude: 9.2876,
    longitude: 79.3195,
    heritage_type: 'memorial',
    historical_period: 'Modern Era (inaugurated 2017)',
    construction_date: '2017 CE',
    builder: 'Defence Research and Development Organisation (DRDO)',
    dynasty: 'Government of India',
    current_condition: 'Excellent. Well maintained and actively visited. Major tourist and educational attraction.',
    preservation_status: 'excellent',
    featured_image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/APJ_Abdul_Kalam_Memorial_in_Rameshwaram.jpg/1280px-APJ_Abdul_Kalam_Memorial_in_Rameshwaram.jpg',
    ar_available: false,
    model_available: false,
    verification_status: 'verified',
    is_unesco: false,
    tags: ['Memorial', 'Science', 'Education', 'Modern', 'Rameswaram', 'DRDO', 'National Monument'],
    images: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/APJ_Abdul_Kalam_Memorial_in_Rameshwaram.jpg/1280px-APJ_Abdul_Kalam_Memorial_in_Rameshwaram.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Kalam_Memorial_7.jpg/1280px-Kalam_Memorial_7.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/House_of_Abdul_Kalam.jpg/1280px-House_of_Abdul_Kalam.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Dr._A.P.J._Abdul_Kalam_Memorial%2C_Rameswaram.jpg/1280px-Dr._A.P.J._Abdul_Kalam_Memorial%2C_Rameswaram.jpg',
    ],
    past_image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/House_of_Abdul_Kalam.jpg/1280px-House_of_Abdul_Kalam.jpg',
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  },
  /* site-005: Walajah Big Mosque */
  {
    id: 'site-005',
    name_en: 'Walajah Big Mosque (Triplicane)',
    name_ta: 'வாலாஜா பெரிய மசூதி (திருவல்லிக்கேணி)',
    slug: 'walajah-big-mosque',
    description_en: "The Walajah Big Mosque (Triplicane Big Mosque), located on Triplicane High Road in Chennai, is the largest and one of the oldest mosques in the city. Completed in 1795 by the family of Muhammad Ali Khan Wallajah — the Nawab of Arcot — it is a magnificent example of Mughal-influenced mosque architecture built entirely of granite, and a cherished symbol of Chennai's multi-religious heritage.",
    description_ta: "சென்னையின் திருவல்லிக்கேணி உயர் சாலையில் அமைந்துள்ள வாலாஜா பெரிய மசூதி நகரின் மிகப்பெரியதும் பழமையதுமான மசூதிகளில் ஒன்றாகும். 1795 இல் ஆற்காட்டு நவாப் முகம்மது அலி கான் வாலாஜாவின் குடும்பத்தினரால் கட்டப்பட்டது. சென்னையின் பல-மத பாரம்பரியத்தின் அடையாளம்.",
    history_en: `The Walajah Big Mosque — officially known as the Triplicane Big Mosque — takes its name from Muhammad Ali Khan Wallajah, the Nawab of Arcot, who had moved to the Triplicane area of Madras (Chennai) around 1768. The mosque was completed in 1795 by his family.

The mosque stands as a remarkable example of Mughal-influenced architecture combined with local building traditions. The entire structure is constructed of granite without the use of iron or wooden structural elements — a technically demanding achievement. It features two distinctive minarets (the taller reaching 40 metres), two gold-plated domes, a spacious prayer hall capable of accommodating thousands of worshippers, a large temple tank to the north, and a broad courtyard. Its architecture bears the influence of North Indian Muslim building traditions, brought by communities who settled in Madras with the Nawab.

A notable aspect of the mosque's history is its tradition of inclusivity: the Nawabs of Arcot maintained close relationships with people of all faiths. A chronogram at the entrance to the prayer hall was written by Raja Makhhan Lal Bahdur Khirat — the Hindu Munshi (private secretary) of the Nawab. Today, a significant portion of the mosque's administrative staff are Hindus, reflecting the harmonious cultural coexistence at the heart of this heritage site.

The mosque is administered by the Prince of Arcot Endowments Trust. It is an active place of worship that draws thousands of devotees during festivals such as Bakrid and Ramzan, when worshippers fill both the interior and the surrounding grounds. In early 2025, the mosque reopened after a major renovation by the Prince of Arcot Endowments.

The Walajah Mosque stands not only as an architectural landmark but also as a living symbol of the cultural and religious pluralism that has characterised the Triplicane neighbourhood of Chennai for over two centuries.`,
    history_ta: `வாலாஜா பெரிய மசூதி ஆற்காட்டு நவாப் முகம்மது அலி கான் வாலாஜாவின் பெயரை பெற்றது. 1795 இல் அவரது குடும்பத்தினரால் கட்டப்பட்டது. இரும்பு அல்லது மரம் பயன்படுத்தாமல் முழுவதும் கிரானைட்டால் கட்டப்பட்டது. இரண்டு மினார்கள் (உயரமானது 40 மீட்டர்), இரண்டு தங்க முலாம் பூசிய குவிமாடங்கள் சிறப்பம்சங்கள். நவாப்பின் இந்து முன்சி ராஜா மக்கான் லால் கிரத் எழுதிய பாரசீக நினைவுப் பதிவு நுழைவாயிலில் உள்ளது.`,
    location_name: 'Triplicane, Chennai, Tamil Nadu',
    latitude: 13.0600,
    longitude: 80.2700,
    heritage_type: 'mosque',
    historical_period: 'Late 18th Century CE (1795)',
    construction_date: '1795 CE',
    builder: "Family of Muhammad Ali Khan Wallajah, Nawab of Arcot",
    dynasty: 'Nawabs of Arcot',
    current_condition: 'Excellent condition. Recently renovated (2024–2025) by Prince of Arcot Endowments Trust. Active place of worship.',
    preservation_status: 'excellent',
    featured_image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/Wallajah_Mosque%2C_built_by_the_Nawab_of_the_Carnatic_in_1795%2C_Chennai_%285%29.jpg/1280px-Wallajah_Mosque%2C_built_by_the_Nawab_of_the_Carnatic_in_1795%2C_Chennai_%285%29.jpg',
    ar_available: false,
    model_available: false,
    verification_status: 'verified',
    is_unesco: false,
    tags: ['Mosque', 'Islamic Heritage', 'Nawab of Arcot', 'Mughal', 'Colonial', 'Chennai', 'Triplicane'],
    images: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/Wallajah_Mosque%2C_built_by_the_Nawab_of_the_Carnatic_in_1795%2C_Chennai_%285%29.jpg/1280px-Wallajah_Mosque%2C_built_by_the_Nawab_of_the_Carnatic_in_1795%2C_Chennai_%285%29.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/WALAJA_BIG_MOSQUE_%28TRIPLICANE%29_-_panoramio.jpg/1280px-WALAJA_BIG_MOSQUE_%28TRIPLICANE%29_-_panoramio.jpg',
    ],
    past_image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/WALAJA_BIG_MOSQUE_%28TRIPLICANE%29_-_panoramio.jpg/1280px-WALAJA_BIG_MOSQUE_%28TRIPLICANE%29_-_panoramio.jpg',
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  },
];

export const DEMO_TIMELINES: HeritageTimeline[] = [
  // St. Thomas Mount
  { id: 't-001', heritage_site_id: 'site-001', year_label: '72 CE', sort_order: 1,
    title_en: 'Martyrdom of St. Thomas (Traditional)', title_ta: 'புனித தோமையாரின் தியாகம் (பாரம்பரியம்)',
    description_en: 'According to Christian tradition, St. Thomas the Apostle was martyred on this hillock around 72 CE. This belief has made the site a pilgrimage destination for nearly two millennia.',
    description_ta: 'கிறிஸ்தவ பாரம்பரியத்தின்படி, புனித தோமையார் சுமார் 72 CE இல் இங்கு தியாகி ஆனதாக நம்பப்படுகிறது. இந்த நம்பிக்கை இரண்டு ஆயிரம் ஆண்டுகளாக இந்த இடத்தை யாத்திரை தளமாக ஆக்கியுள்ளது.' },
  { id: 't-002', heritage_site_id: 'site-001', year_label: '1523 CE', sort_order: 2,
    title_en: 'Portuguese Oratory Built', title_ta: 'போர்த்துகீசிய பேச்சரம் கட்டப்பட்டது',
    description_en: 'Portuguese missionary Diego Fernandes built a small oratory on the summit, reportedly on the foundations of an earlier structure.',
    description_ta: 'போர்த்துகீசிய மிஷனரி டியாகோ ஃபெர்னாண்டஸ் மலையுச்சியில் ஒரு சிறிய தேவாலயம் கட்டினார்.' },
  { id: 't-003', heritage_site_id: 'site-001', year_label: '1547 CE', sort_order: 3,
    title_en: 'Church of Our Lady of the Mount Founded', title_ta: 'மலையின் அன்னை தேவாலயம் நிறுவப்பட்டது',
    description_en: 'Gaspar Coelho, Vicar of Mylapore, laid the foundation for the larger church dedicated to Our Lady of the Mount. It served as a lighthouse for Portuguese and Armenian ships.',
    description_ta: 'மயிலாப்பூர் விகாரி கஸ்பர் கோயெல்யோ மலையின் அன்னைக்கு அர்ப்பணிக்கப்பட்ட பெரிய தேவாலயத்திற்கு அடிக்கல் நாட்டினார்.' },
  { id: 't-004', heritage_site_id: 'site-001', year_label: '1726 CE', sort_order: 4,
    title_en: '134 Steps Donated', title_ta: '134 படிகள் நன்கொடையாக வழங்கப்பட்டன',
    description_en: 'Armenian merchant Coja Petrus Uscan donated the flight of 134 steps leading to the summit, with 14 Stations of the Cross positioned along the path.',
    description_ta: 'அர்மேனிய வணிகர் கோஜா பெட்ரஸ் உஸ்கன் 134 படிகளை அன்பளிப்பாக வழங்கினார்.' },
  { id: 't-005', heritage_site_id: 'site-001', year_label: '1802 CE', sort_order: 5,
    title_en: 'Great Trigonometrical Survey Begins', title_ta: 'பெரும் திரிகோணமிதி அளவெடுப்பு தொடங்கியது',
    description_en: 'Surveyor William Lambton began the Great Trigonometrical Survey of India from the plateau of St. Thomas Mount — a landmark in Indian scientific history.',
    description_ta: 'வில்லியம் லாம்ப்டன் இந்த மலையிலிருந்து இந்தியாவின் பெரும் திரிகோணமிதி அளவெடுப்பை தொடங்கினார்.' },
  { id: 't-006', heritage_site_id: 'site-001', year_label: '1986 CE', sort_order: 6,
    title_en: 'Papal Visit', title_ta: 'திருத்தந்தையின் வருகை',
    description_en: 'Pope John Paul II visited the St. Thomas Mount Church, underscoring its global spiritual significance.',
    description_ta: 'திருத்தந்தை ஜான் பால் II புனித தோமையார் மலை தேவாலயத்தை தரிசித்தார்.' },
  { id: 't-007', heritage_site_id: 'site-001', year_label: '2011 CE', sort_order: 7,
    title_en: 'National Shrine Status Granted', title_ta: 'தேசிய ஆலயம் அந்தஸ்து வழங்கப்பட்டது',
    description_en: 'The Catholic Bishops Conference of India formally granted the shrine National Shrine status, and in 2025 it was further elevated to a Minor Basilica.',
    description_ta: 'இந்திய கத்தோலிக்க ஆயர்கள் மாநாடு தேசிய ஆலயம் அந்தஸ்து வழங்கியது. 2025 இல் சிறு பசிலிக்காவாக உயர்த்தப்பட்டது.' },
  // Mahabalipuram
  { id: 't-008', heritage_site_id: 'site-002', year_label: '630 CE', sort_order: 1,
    title_en: 'Narasimhavarman I Establishes Port', title_ta: 'நரசிம்மவர்மன் I துறைமுகம் நிறுவினார்',
    description_en: 'Narasimhavarman I (Mamalla) establishes Mahabalipuram as a major Pallava port and begins rock-cut cave temples and sculptures.',
    description_ta: 'நரசிம்மவர்மன் I மாமல்லபுரத்தை முக்கிய பல்லவ துறைமுகமாக நிறுவி பாறை வெட்டு கோயில்களை தொடங்கினார்.' },
  { id: 't-009', heritage_site_id: 'site-002', year_label: '700 CE', sort_order: 2,
    title_en: 'Shore Temple Construction', title_ta: 'கடற்கரை கோயில் கட்டுமானம்',
    description_en: 'Narasimhavarman II (Rajasimha) constructs the Shore Temple using granite, pioneering the transition from rock-cut to free-standing stone temple architecture.',
    description_ta: 'நரசிம்மவர்மன் II கடற்கரை கோயிலை கிரானைட்டில் கட்டி பாறை வெட்டிலிருந்து தனி கட்டமைப்பு கோயில் கட்டிடக்கலைக்கு மாற்றத்தை தொடங்கினார்.' },
  { id: 't-010', heritage_site_id: 'site-002', year_label: '1984 CE', sort_order: 3,
    title_en: 'UNESCO World Heritage Site', title_ta: 'யுனெஸ்கோ உலக பாரம்பரிய தளம்',
    description_en: 'The Group of Monuments at Mahabalipuram is designated a UNESCO World Heritage Site, recognised for its outstanding Pallava architectural legacy.',
    description_ta: 'மாமல்லபுரத்தின் நினைவுச்சின்னங்கள் குழு யுனெஸ்கோ உலக பாரம்பரிய தளமாக அறிவிக்கப்பட்டது.' },
  { id: 't-011', heritage_site_id: 'site-002', year_label: '2004 CE', sort_order: 4,
    title_en: 'Tsunami Reveals Submerged Ruins', title_ta: 'சுனாமி மூழ்கிய சிதைவுகளை வெளிப்படுத்தியது',
    description_en: 'The 2004 Indian Ocean Tsunami temporarily exposes ancient stone walls and foundations on the seabed near the Shore Temple, supporting the "Seven Pagodas" legend.',
    description_ta: '2004 சுனாமி கடலடியில் பழங்கால கட்டமைப்பு சிதைவுகளை வெளிப்படுத்தி "ஏழு தேவாலயங்கள்" புராணக்கதையை வலுப்படுத்தியது.' },
  // Gingee Fort
  { id: 't-012', heritage_site_id: 'site-003', year_label: '9th Century CE', sort_order: 1,
    title_en: 'Chola Origins', title_ta: 'சோழர் தோற்றம்',
    description_en: 'The earliest fortification at Gingee dates to approximately the 9th century CE under the Chola dynasty, taking strategic advantage of the three rocky hills.',
    description_ta: 'செஞ்சியில் மிகவும் பழமையான கோட்டை கட்டுமானம் சோழர் வம்சத்தின் கீழ் 9ஆம் நூற்றாண்டில் தொடங்கியது.' },
  { id: 't-013', heritage_site_id: 'site-003', year_label: '15th Century CE', sort_order: 2,
    title_en: 'Vijayanagara Major Expansion', title_ta: 'விஜயநகர விரிவாக்கம்',
    description_en: 'The Vijayanagara Empire substantially expands and strengthens the fort, adding major defensive walls, the Kalyana Mahal, and other key structures.',
    description_ta: 'விஜயநகர சாம்ராஜ்யம் கோட்டையை கணிசமாக விரிவுபடுத்தியது — கல்யாண மகால், பாதுகாப்பு சுவர்கள் சேர்க்கப்பட்டன.' },
  { id: 't-014', heritage_site_id: 'site-003', year_label: '1677 CE', sort_order: 3,
    title_en: 'Shivaji Captures Gingee', title_ta: 'சிவாஜி செஞ்சியை கைப்பற்றினார்',
    description_en: 'Chhatrapati Shivaji captures Gingee Fort, adding it to his Maratha territories.',
    description_ta: 'சத்ரபதி சிவாஜி செஞ்சி கோட்டையை கைப்பற்றினார்.' },
  { id: 't-015', heritage_site_id: 'site-003', year_label: '1689–1698 CE', sort_order: 4,
    title_en: 'The Great Mughal Siege', title_ta: 'முகலாய பெரும் முற்றுகை',
    description_en: "Rajaram (Shivaji's son) uses Gingee as his capital. Aurangzeb's general Zulfikar Khan besieges the fort for ~8 years — one of the longest sieges in South Indian history.",
    description_ta: 'ராஜாராம் செஞ்சியை தலைநகராக பயன்படுத்தினார். ஔரங்கசீப்பின் படை சுமார் 8 ஆண்டுகள் முற்றுகையிட்டது.' },
  { id: 't-016', heritage_site_id: 'site-003', year_label: '1750–1761 CE', sort_order: 5,
    title_en: 'French East India Company Headquarters', title_ta: 'பிரெஞ்சு கிழக்கிந்திய கம்பெனி தலைமையிடம்',
    description_en: 'The French East India Company holds Gingee Fort as their South India headquarters, a testament to its enduring strategic value.',
    description_ta: 'பிரெஞ்சு கிழக்கிந்திய கம்பெனி செஞ்சியை தென்னிந்தியா தலைமையிடமாக வைத்திருந்தது.' },
  { id: 't-017', heritage_site_id: 'site-003', year_label: '1761 CE', sort_order: 6,
    title_en: 'British Capture', title_ta: 'ஆங்கிலேயர் கைப்பற்றல்',
    description_en: 'British forces capture Gingee Fort from the French, ending its role as an active military stronghold.',
    description_ta: 'ஆங்கிலேயர் பிரெஞ்சிடமிருந்து செஞ்சியை கைப்பற்றினர்.' },
  // APJ Kalam Memorial
  { id: 't-018', heritage_site_id: 'site-004', year_label: '15 Oct 1931', sort_order: 1,
    title_en: 'APJ Abdul Kalam Born in Rameswaram', title_ta: 'அப்துல் கலாம் ரமேஸ்வரத்தில் பிறந்தார்',
    description_en: 'Avul Pakir Jainulabdeen Abdul Kalam is born in Rameswaram, Tamil Nadu, in a modest family. He would go on to become one of India\'s greatest scientists and statesmen.',
    description_ta: 'அவுல் பகீர் ஜைனுலாப்தீன் அப்துல் கலாம் ரமேஸ்வரத்தில் ஒரு எளிமையான குடும்பத்தில் பிறந்தார்.' },
  { id: 't-019', heritage_site_id: 'site-004', year_label: '1980 CE', sort_order: 2,
    title_en: 'SLV-3 Success — India Reaches Space', title_ta: 'SLV-3 வெற்றி — இந்தியா விண்ணை எட்டியது',
    description_en: 'Kalam\'s team successfully launches the SLV-3, placing the Rohini satellite in orbit. India joins the small club of space-faring nations.',
    description_ta: 'கலாமின் குழு SLV-3 ஐ வெற்றிகரமாக ஏவி ரோகினி செயற்கைக்கோளை சுற்றுப்பாதையில் நிலைநிறுத்தியது.' },
  { id: 't-020', heritage_site_id: 'site-004', year_label: '1997 CE', sort_order: 3,
    title_en: 'Bharat Ratna Awarded', title_ta: 'பாரத ரத்னா வழங்கப்பட்டது',
    description_en: 'Dr. Kalam receives the Bharat Ratna — India\'s highest civilian honour — for his outstanding contributions to science, technology, and national service.',
    description_ta: 'டாக்டர் கலாம் விஞ்ஞானம், தொழில்நுட்பம் மற்றும் தேசத்திற்கான சேவைக்காக பாரத ரத்னா பெற்றார்.' },
  { id: 't-021', heritage_site_id: 'site-004', year_label: '2002–2007 CE', sort_order: 4,
    title_en: '11th President of India', title_ta: 'இந்தியாவின் 11வது குடியரசுத் தலைவர்',
    description_en: 'Dr. Kalam serves as the 11th President of India, earning the title "the People\'s President" for his warmth, accessibility, and inspiration of millions of young students.',
    description_ta: 'டாக்டர் கலாம் இந்தியாவின் 11வது குடியரசுத் தலைவராக பணியாற்றி "மக்களின் ஜனாதிபதி" என்று அழைக்கப்பட்டார்.' },
  { id: 't-022', heritage_site_id: 'site-004', year_label: '27 Jul 2015', sort_order: 5,
    title_en: 'Kalam Passes Away', title_ta: 'கலாம் மரணமடைந்தார்',
    description_en: 'Dr. Kalam passes away while delivering a lecture at IIM Shillong. He is buried in Rameswaram with full state honours.',
    description_ta: 'டாக்டர் கலாம் IIM ஷில்லாங்கில் விரிவுரை நிகழ்த்தும்போது மரணமடைந்தார். ரமேஸ்வரத்தில் அரசு மரியாதையுடன் அடக்கம் செய்யப்பட்டார்.' },
  { id: 't-023', heritage_site_id: 'site-004', year_label: '27 Jul 2017', sort_order: 6,
    title_en: 'National Memorial Inaugurated', title_ta: 'தேசிய நினைவிடம் திறக்கப்பட்டது',
    description_en: 'Prime Minister Narendra Modi inaugurates the Dr. APJ Abdul Kalam National Memorial on the second anniversary of Kalam\'s passing. The memorial is designed and built by DRDO.',
    description_ta: 'பிரதம மந்திரி நரேந்திர மோடி கலாமின் இரண்டாம் நினைவு தினத்தில் தேசிய நினைவிடத்தை திறந்து வைத்தார்.' },
  // Walajah Mosque
  { id: 't-024', heritage_site_id: 'site-005', year_label: 'c. 1768 CE', sort_order: 1,
    title_en: 'Nawab Wallajah Moves to Triplicane', title_ta: 'நவாப் வாலாஜா திருவல்லிக்கேணிக்கு வந்தார்',
    description_en: 'Muhammad Ali Khan Wallajah, Nawab of Arcot, moves to the Triplicane area of Madras (Chennai). Around 20,000 Rowther Muslims move with him, making it the largest Muslim community in South India outside Hyderabad.',
    description_ta: 'ஆற்காட்டு நவாப் முகம்மது அலி கான் வாலாஜா திருவல்லிக்கேணிக்கு வந்தார். சுமார் 20,000 ரவுத்தர் முஸ்லிம்கள் அவருடன் வந்தனர்.' },
  { id: 't-025', heritage_site_id: 'site-005', year_label: '1795 CE', sort_order: 2,
    title_en: 'Walajah Big Mosque Completed', title_ta: 'வாலாஜா பெரிய மசூதி கட்டி முடிக்கப்பட்டது',
    description_en: 'The Walajah Big Mosque is completed by the family of Muhammad Ali Khan Wallajah. Built entirely of granite without iron or wood, it becomes the largest mosque in Madras.',
    description_ta: 'வாலாஜா பெரிய மசூதி முகம்மது அலி கான் வாலாஜாவின் குடும்பத்தினரால் நிறைவடைந்தது. முழுவதும் கிரானைட்டால் கட்டப்பட்ட மதராஸின் மிகப்பெரிய மசூதி ஆனது.' },
  { id: 't-026', heritage_site_id: 'site-005', year_label: '19th Century CE', sort_order: 3,
    title_en: 'Minarets and Gold Finials Added', title_ta: 'மினார்கள் மற்றும் தங்க உச்சிகள் சேர்க்கப்பட்டன',
    description_en: 'Under Azam Jah, the mosque\'s minarets are modified and golden finials are added to the spires, enhancing the Mughal architectural character of the complex.',
    description_ta: 'அசம் ஜாவின் ஆட்சியில் மினார்கள் மாற்றியமைக்கப்பட்டு தங்க உச்சிகள் சேர்க்கப்பட்டன.' },
  { id: 't-027', heritage_site_id: 'site-005', year_label: '2024–2025 CE', sort_order: 4,
    title_en: 'Major Renovation', title_ta: 'பெரும் புனரமைப்பு',
    description_en: 'The Prince of Arcot Endowments Trust completes a major renovation of the Walajah Big Mosque. The mosque reopens to much celebration as a renewed landmark of Chennai\'s heritage.',
    description_ta: 'ஆற்காட்டு இளவரசர் அறக்கட்டளை பெரும் புனரமைப்பை நிறைவு செய்தது. மசூதி சென்னையின் பாரம்பரிய அடையாளமாக மீண்டும் திறக்கப்பட்டது.' },
];

export const DEMO_ARTIFACTS: Artifact[] = [
  // St. Thomas Mount
  {
    id: 'art-001', heritage_site_id: 'site-001',
    name_en: 'The Bleeding Cross', name_ta: 'இரத்தம் சிந்திய சிலுவை',
    description_en: 'A large stone cross at the St. Thomas Mount shrine, associated by local tradition with St. Thomas. Markings on the cross have been interpreted by local tradition as signs of the Apostle\'s presence. The cross is preserved inside the church.',
    description_ta: 'புனித தோமையார் மலை ஆலயத்தில் உள்ள ஒரு பெரிய கல் சிலுவை. இது புனித தோமையாருடன் தொடர்புடையது என்று உள்ளூர் பாரம்பரியம் கூறுகிறது.',
    image_url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Interior_Nave_Thomas_Church_Mount_Chennai_Aug22_A7C_02257.jpg/800px-Interior_Nave_Thomas_Church_Mount_Chennai_Aug22_A7C_02257.jpg',
    historical_period: 'Ancient — exact date unverified', source_reference: 'Catholic Bishops Conference of India; local shrine records',
  },
  {
    id: 'art-002', heritage_site_id: 'site-001',
    name_en: 'The 134 Steps', name_ta: '134 படிகள்',
    description_en: 'A flight of 134 stone steps donated in 1726 by Armenian merchant Coja Petrus Uscan. The steps lead from the base of the hill to the summit shrine, with 14 Stations of the Cross positioned along the ascent.',
    description_ta: '1726 இல் அர்மேனிய வணிகர் கோஜா பெட்ரஸ் உஸ்கன் நன்கொடையாக வழங்கிய 134 கல் படிகள். ஏறும்போது 14 சிலுவை நிலையங்கள் அமைந்துள்ளன.',
    image_url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/North_Facade_Adoration_Chapel_Thomas_Mount_Aug22_A7C_02286.jpg/800px-North_Facade_Adoration_Chapel_Thomas_Mount_Aug22_A7C_02286.jpg',
    historical_period: '1726 CE', source_reference: 'St. Thomas Mount Shrine records; The Hindu archives',
  },
  // Mahabalipuram
  {
    id: 'art-003', heritage_site_id: 'site-002',
    name_en: "Arjuna's Penance (Descent of the Ganges)", name_ta: 'அர்ஜுனன் தவம் (கங்கை அவதரணம்)',
    description_en: 'One of the largest open-air bas-reliefs in the world, carved into two giant boulders. Measuring approximately 29m × 13m, it depicts the descent of the River Ganga with hundreds of figures — gods, humans, animals, and celestial beings — carved with extraordinary detail.',
    description_ta: 'உலகின் மிகப்பெரிய திறந்தவெளி கல்நிறைவுகளில் ஒன்று. சுமார் 29மீ × 13மீ அளவுள்ள இந்த சிற்பத்தில் தெய்வங்கள், மனிதர்கள், விலங்குகள் என நூற்றுக்கணக்கான உருவங்கள் செதுக்கப்பட்டுள்ளன.',
    image_url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Arjuna%27s_Penance.jpg/800px-Arjuna%27s_Penance.jpg',
    historical_period: '7th Century CE (Pallava)', source_reference: 'UNESCO World Heritage Documentation; Archaeological Survey of India',
  },
  {
    id: 'art-004', heritage_site_id: 'site-002',
    name_en: 'Pancha Rathas (Five Rathas)', name_ta: 'பஞ்ச ரதங்கள்',
    description_en: 'Five monolithic rock-cut temples, each carved from a single large granite boulder. Named after the five Pandava brothers and Draupadi, they were never finished and served as architectural prototypes. Each ratha exhibits a distinct architectural style.',
    description_ta: 'ஒவ்வொன்றும் ஒற்றை பாறையில் இருந்து செதுக்கப்பட்ட ஐந்து ஒற்றைக்கல் கோயில்கள். பாண்டவர்களின் பெயரில் அழைக்கப்படும் இவை கட்டிடக்கலை முன்மாதிரிகளாக விளங்கின.',
    image_url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/Pancha_Rathas_Mahabalipuram_2007.jpg/800px-Pancha_Rathas_Mahabalipuram_2007.jpg',
    historical_period: '7th Century CE (Pallava)', source_reference: 'UNESCO World Heritage Documentation; K.R. Srinivasan, Pallavas of Kanchi',
  },
  // Gingee Fort
  {
    id: 'art-005', heritage_site_id: 'site-003',
    name_en: 'Kalyana Mahal (Royal Pavilion)', name_ta: 'கல்யாண மகால் (அரச மண்டபம்)',
    description_en: 'A prominent structure within the Gingee Fort complex, the Kalyana Mahal (Royal Pavilion) is believed to have served royal functions. It is a notable example of the Vijayanagara-era construction at the site.',
    description_ta: 'செஞ்சி கோட்டை வளாகத்தில் உள்ள முக்கியமான கட்டமைப்பு, கல்யாண மகால் விஜயநகர காலத்து கட்டிடக்கலையின் சான்று.',
    image_url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/Rajagiri_citadel_of_Gingee_Fort.jpg/800px-Rajagiri_citadel_of_Gingee_Fort.jpg',
    historical_period: '15th–17th Century CE (Vijayanagara)', source_reference: 'Archaeological Survey of India',
  },
  // Kalam Memorial
  {
    id: 'art-006', heritage_site_id: 'site-004',
    name_en: 'Agni Missile Replica (45-ft)', name_ta: 'அக்னி ஏவுகணை பிரதி (45 அடி)',
    description_en: 'A 45-foot tall replica of the Agni missile stands at the entrance of the memorial, symbolising India\'s indigenous missile development programme that Kalam led. The theme "unity in diversity" is represented around it.',
    description_ta: '45 அடி உயர அக்னி ஏவுகணை பிரதி நினைவிட நுழைவாயிலில் நிற்கிறது. கலாம் வழிநடத்திய இந்தியாவின் சொந்த ஏவுகணை திட்டத்தின் சின்னம்.',
    image_url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Kalam_Memorial_7.jpg/800px-Kalam_Memorial_7.jpg',
    historical_period: 'Inaugurated 2017 CE', source_reference: 'DRDO; Press Information Bureau, Government of India',
  },
  {
    id: 'art-007', heritage_site_id: 'site-004',
    name_en: 'Four Exhibition Halls', name_ta: 'நான்கு கண்காட்சி அரங்குகள்',
    description_en: 'Four interconnected display halls — Children\'s Square, Scientist Square, Motivation Square, and Lecture Square — house 900 paintings, 200 photographs of Kalam\'s work at DRDO and ISRO, replicas of rockets and missiles, and life-sized sculptures.',
    description_ta: 'நான்கு தொடர்புடைய கண்காட்சி அரங்குகளில் 900 ஓவியங்கள், 200 புகைப்படங்கள், ஏவுகணை பிரதிகள் மற்றும் கலாமின் சிலைகள் உள்ளன.',
    image_url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/APJ_Abdul_Kalam_Memorial_in_Rameshwaram.jpg/800px-APJ_Abdul_Kalam_Memorial_in_Rameshwaram.jpg',
    historical_period: 'Inaugurated 2017 CE', source_reference: 'DRDO; The Hindu; Financial Express',
  },
  // Walajah Mosque
  {
    id: 'art-008', heritage_site_id: 'site-005',
    name_en: 'Twin Minarets and Gold-Plated Domes', name_ta: 'இரட்டை மினார்கள் மற்றும் தங்க முலாம் குவிமாடங்கள்',
    description_en: 'The mosque features two distinctive minarets, the tallest reaching 40 metres, and two gold-plated domes. The minarets are characteristic of Mughal architectural influence, modified under Azam Jah with the addition of golden finials.',
    description_ta: 'மசூதியில் இரண்டு தனித்துவமான மினார்கள் உள்ளன (உயரமானது 40 மீட்டர்) மற்றும் இரண்டு தங்க முலாம் பூசிய குவிமாடங்கள். இவை முகலாய கட்டிடக்கலை செல்வாக்கை காட்டுகின்றன.',
    image_url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/Wallajah_Mosque%2C_built_by_the_Nawab_of_the_Carnatic_in_1795%2C_Chennai_%285%29.jpg/800px-Wallajah_Mosque%2C_built_by_the_Nawab_of_the_Carnatic_in_1795%2C_Chennai_%285%29.jpg',
    historical_period: '1795 CE; modified 19th century', source_reference: 'Muthiah, S. Madras Chennai: A 400-year Record; Prince of Arcot Endowments',
  },
];

export const DEMO_STORIES: Story[] = [
  {
    id: 'story-001', heritage_site_id: 'site-001',
    title_en: 'The Apostle on the Hill', title_ta: 'மலையில் அப்போஸ்தலர்',
    content_en: `Stand at the foot of these 134 steps and look up.

For nearly two thousand years, pilgrims have made this same climb — some barefoot, some in prayer, all drawn by a tradition that connects this small hillock in Chennai to one of the most remarkable journeys in the history of Christianity.

According to Christian tradition, St. Thomas the Apostle — one of the twelve disciples of Jesus — sailed to India around 52 CE and spent years preaching along the Malabar and Coromandel coasts. He is said to have established several communities of believers before being martyred on this very hill, around 72 CE.

Whether or not every detail of this tradition can be historically verified, what is certain is that this site has been a place of devotion for an extraordinarily long time. When Portuguese missionaries arrived in the early 16th century, they found existing religious activity here, and built their church reportedly on the foundations of an even older structure.

In 1802, the great surveyor William Lambton began the Grand Trigonometrical Survey of India from this plateau — the scientific mapping project that would, decades later, locate the exact height of the highest mountain on Earth.

History has a way of layering itself in places like this. A site of ancient tradition became a colonial lighthouse, a scientific datum point, and today, a National Shrine Basilica.

When you stand on the summit and look out across Chennai — the airport runways, the sea shimmering in the distance, the city spread below — you are standing on a hill that has witnessed nearly two millennia of human story.`,
    content_ta: `இந்த 134 படிகளின் அடிவாரத்தில் நின்று மேல் நோக்கி பாருங்கள்.

கிட்டத்தட்ட இரண்டாயிரம் ஆண்டுகளாக, யாத்திரிகர்கள் இதே ஏறுகோணத்தை மேற்கொண்டனர் — சிலர் வெறுங்காலில், சிலர் பிரார்த்தனையில், அனைவரும் ஒரு பாரம்பரியத்தால் ஈர்க்கப்பட்டனர்.

கிறிஸ்தவ பாரம்பரியத்தின்படி, இயேசுவின் பன்னிரண்டு சீடர்களில் ஒருவரான புனித தோமையார் சுமார் 52 CE இல் இந்தியா வந்தார். ஆண்டுகளாக பல சமூகங்களை நிறுவிய பிறகு, சுமார் 72 CE இல் இந்த மலையிலேயே தியாகி ஆனார்.

1802 இல் வில்லியம் லாம்ப்டன் இந்த மலையிலிருந்து இந்தியாவின் பெரும் திரிகோணமிதி அளவெடுப்பை தொடங்கினார் — இந்த அறிவியல் திட்டம் தசாப்தங்களுக்கு பிறகு பூமியின் மிக உயரமான மலையின் சரியான உயரத்தை கண்டுபிடிக்க உதவியது.

நீங்கள் மலையுச்சியில் நின்று சென்னையை பார்க்கும்போது, கிட்டத்தட்ட இரண்டாயிரம் ஆண்டுகளின் மனித வரலாற்றை நேரில் கண்ட ஒரு மலையில் நிற்கிறீர்கள்.`,
    verification_status: 'partial', author: 'HeritageLens Research Team',
  },
  {
    id: 'story-002', heritage_site_id: 'site-002',
    title_en: 'The Seven Pagodas and the Sea', title_ta: 'ஏழு தேவாலயங்களும் கடலும்',
    content_en: `The Shore Temple has stood at the edge of the Bay of Bengal for over 1,300 years. For centuries, sailors approaching Mahabalipuram used it as a landmark. But for just as long, there was a persistent whisper among mariners, traders, and chroniclers: there were once more.

Ancient texts and 17th-century European sailors' accounts described "Seven Pagodas" at Mahabalipuram. Only one was visible. The others, scholars thought, might be legend.

Then came 26 December 2004.

When the great Indian Ocean Tsunami struck the Tamil Nadu coast, something extraordinary happened at Mahabalipuram. Just before the massive waves arrived, the sea retreated further than anyone had ever seen. Fishermen on the shore watched in disbelief as the seabed was briefly exposed — and with it, shapes emerged that did not belong to the natural ocean floor.

Stone walls. Carved pillars. Structural foundations.

They were visible for only minutes before the tsunami waves crashed back in. But they had been seen — and photographed. Subsequent surveys by the Archaeological Survey of India and international teams confirmed that ancient structural remains lay offshore, dating to the 7th–8th centuries CE.

The Shore Temple you see today may be the last survivor of a much larger complex. The sea, it seems, has been keeping a secret for over a thousand years.`,
    content_ta: `கடற்கரை கோயில் 1,300 ஆண்டுகளுக்கும் மேலாக வங்காள விரிகுடாவின் விளிம்பில் நிற்கிறது.

பழங்கால நூல்கள் மற்றும் 17ஆம் நூற்றாண்டு ஐரோப்பிய மாலுமிகளின் கணக்குகள் மாமல்லபுரத்தில் "ஏழு தேவாலயங்கள்" பற்றி விவரித்தன. ஒன்று மட்டுமே தெரிந்தது.

2004 டிசம்பர் 26 அன்று இந்திய மகா சமுத்திர சுனாமி தமிழ்நாடு கரையை தாக்கியது. மாமல்லபுரத்தில் ஒரு அசாதாரண நிகழ்வு நடந்தது: அலைகள் வருவதற்கு முன் கடல் வழக்கத்திற்கு மாறாக பின்வாங்கியது.

மீனவர்கள் கடல்தளத்தில் கல் சுவர்கள், செதுக்கப்பட்ட தூண்கள், கட்டமைப்பு அடித்தளங்களை கண்டனர். இந்திய தொல்லியல் கணக்கெடுப்பு குழுக்கள் இவை 7-8ஆம் நூற்றாண்டு சிதைவுகள் என உறுதிப்படுத்தின.

கடல் ஆயிரம் ஆண்டுகளாக ஒரு ரகசியத்தை வைத்திருந்தது போல் தெரிகிறது.`,
    verification_status: 'verified', author: 'HeritageLens Research Team',
  },
  {
    id: 'story-003', heritage_site_id: 'site-003',
    title_en: 'Troy of the East', title_ta: 'கிழக்கின் ட்ராய்',
    content_en: `In 1677, Chhatrapati Shivaji rode north from the Deccan and captured Gingee Fort. To the Marathas, it was a prize worth having — three rocky hills rising from the plains of the Eastern Ghats, with near-vertical cliffs that made assault almost impossible, granaries stocked for years, and walls layered three deep.

When Shivaji died, his son Rajaram made it something more: the capital of Maratha resistance. With the full weight of the Mughal Empire pressing down on him, Rajaram held Gingee for eight years — 1689 to 1698 — against the armies of Aurangzeb's general, Zulfikar Khan.

Eight years. It is one of the longest sieges in South Indian history.

The Marathas themselves called it the "Troy of the East." The comparison was apt. Like Troy, Gingee seemed destined to fall — and like Troy, it held far longer than anyone thought possible.

When you climb Rajagiri today — its sheer cliffs still standing, its granary still identifiable, its walls still tracing the contours of the hill — try to imagine it garrisoned, besieged, alive with soldiers and strategy and the desperate calculation of survival.

Then look out from the summit. The plains stretch out in every direction for miles. You can see why this place mattered.`,
    content_ta: `1677 இல் சத்ரபதி சிவாஜி தக்காணத்திலிருந்து வடக்கே வந்து செஞ்சி கோட்டையை கைப்பற்றினார். மூன்று பாறை மலைகள், செங்குத்தான மேட்டுகள், ஆண்டுகளுக்கு போதுமான தானியக் கிடங்கு, மூன்று அடுக்கு சுவர்கள் — இது மராட்டியர்களுக்கு ஒரு பெரும் சொத்து.

சிவாஜி இறந்த பிறகு, அவர் மகன் ராஜாராம் செஞ்சியை மராட்டிய எதிர்ப்பின் தலைமையிடமாக மாற்றினார். ஔரங்கசீப்பின் படைத்தளபதி சுல்பிக்கார் கானுக்கு எதிராக 1689 முதல் 1698 வரை 8 ஆண்டுகள் கோட்டையை பாதுகாத்தார்.

இந்த முற்றுகை தென்னிந்திய வரலாற்றில் மிக நீண்ட முற்றுகைகளில் ஒன்று.

மராட்டியர்கள் இதை "கிழக்கின் ட்ராய்" என்று அழைத்தனர். ராஜகிரியில் ஏறும்போது, இந்த சுவர்கள் ஒரு காலத்தில் படைவீரர்களால் நிரம்பி, வியூகங்கள் தீட்டப்பட்டன என்பதை உணர முயற்சியுங்கள்.`,
    verification_status: 'verified', author: 'HeritageLens Research Team',
  },
  {
    id: 'story-004', heritage_site_id: 'site-004',
    title_en: 'The Boy from Rameswaram', title_ta: 'ரமேஸ்வரத்தின் சிறுவன்',
    content_en: `There is a small house in Rameswaram that looks like many others in the town — modest, whitewashed, unremarkable from the outside. But this is where Avul Pakir Jainulabdeen Abdul Kalam grew up, and from here he set out on one of the most extraordinary journeys in the history of Indian science.

He was born in 1931, the son of a boat owner. He delivered newspapers as a boy to help support his family. He studied, worked hard, and eventually reached ISRO and DRDO — the institutions that would shape India's future in space and defence.

When Kalam's team launched the SLV-3 in 1980, placing the Rohini satellite in orbit, India joined the small club of nations that could independently reach space. The Agni missile, the Prithvi missile — these were not just weapons; they were proof that an independent India could be self-reliant in the most demanding of technologies.

When he became President in 2002, he did not stop inspiring. He visited schools, met students by the thousands, answered letters, and told every young person who would listen: dream, and dream big.

The memorial built around his tomb is not a monument to power. It is a monument to possibility — the idea that a boy who delivered newspapers in a small town can, through dedication, move a nation.

Walk through its halls. Look at the photographs of rockets being assembled in workshops, of a scientist hunched over calculations, of a President surrounded by children.

Then carry something of that story with you when you leave.`,
    content_ta: `ரமேஸ்வரத்தில் ஒரு சிறிய வீடு உள்ளது. இங்குதான் அவுல் பகீர் ஜைனுலாப்தீன் அப்துல் கலாம் வளர்ந்தார்.

1931 இல் படகு உரிமையாளரின் மகனாக பிறந்தார். சிறுவயதில் செய்தித்தாள் விநியோகித்தார். கடுமையாக படித்து ISRO மற்றும் DRDO ஐ சென்றடைந்தார்.

1980 இல் SLV-3 ஏவலுடன் இந்தியா சுதந்திரமாக விண்ணை எட்டியது. 2002 இல் குடியரசுத் தலைவராக பதவியேற்ற பிறகும் அவர் பள்ளிகளுக்கு சென்று மாணவர்களை சந்தித்தார், கனவு காண சொன்னார்.

கலாமின் கல்லறையை சுற்றி கட்டப்பட்ட நினைவிடம் வல்லமையின் நினைவகம் அல்ல — சாத்தியத்தின் நினைவகம். ஒரு சிறிய நகரில் செய்தித்தாள் விநியோகித்த சிறுவன் ஒரு நாட்டை நகர்த்த முடியும் என்ற கருத்தின் நினைவகம்.`,
    verification_status: 'verified', author: 'HeritageLens Research Team',
  },
  {
    id: 'story-005', heritage_site_id: 'site-005',
    title_en: 'The Mosque Built in Granite and Trust', title_ta: 'கிரானைட் மற்றும் நம்பிக்கையால் கட்டப்பட்ட மசூதி',
    content_en: `In the heart of Triplicane, Chennai, there stands a mosque that tells you two stories at once.

The first is architectural. The Walajah Big Mosque, completed in 1795, was built entirely of granite — no iron, no wooden structural elements. At a time when construction of this scale almost always relied on timber framing, its builders chose granite. The two minarets rise towards the sky; the gold-plated domes catch the light. The whole structure was assembled without the use of mortar in its structural walls — the same ancient technique that holds the Shore Temple together along the coast.

The second story is human. At the entrance to the prayer hall, there is a chronogram — an inscription in Persian. It was not written by a Muslim scholar. It was written by Raja Makhhan Lal Bahdur Khirat, the Hindu Munshi — private secretary — of the Nawab.

This was not unusual in the Nawab of Arcot's court. He was known for his relationships across communities, for appointing people based on ability rather than faith. Today, a significant portion of the mosque's administrative staff are still Hindu — a tradition that has continued for over two centuries.

When you visit the Walajah Big Mosque, you are not visiting a monument to any single religion. You are visiting a monument to the idea that a city can hold many traditions at once, and that the finest things it builds can carry all of them within their walls.`,
    content_ta: `திருவல்லிக்கேணியின் நடுவில் ஒரு மசூதி ஒரே நேரத்தில் இரண்டு கதைகளை சொல்கிறது.

முதல் கதை கட்டிடக்கலை. 1795 இல் நிறைவடைந்த வாலாஜா பெரிய மசூதி முழுவதும் கிரானைட்டால் கட்டப்பட்டது — இரும்பு இல்லை, மர கட்டமைப்பு இல்லை. இரண்டு மினார்கள் வானை நோக்கி உயர்கின்றன; தங்க முலாம் குவிமாடங்கள் வெளிச்சத்தை ஏற்கின்றன.

இரண்டாவது கதை மனித உறவு. தொழுகை அரங்கின் நுழைவாயிலில் ஒரு பாரசீக கல்வெட்டு உள்ளது. அதை ஒரு முஸ்லிம் அல்ல — நவாப்பின் இந்து முன்சி ராஜா மக்கான் லால் எழுதினார்.

இன்றும் மசூதியின் நிர்வாகிகளில் கணிசமான பகுதியினர் இந்துக்கள் — இரண்டு நூற்றாண்டுகளாக தொடர்ந்து வரும் ஒரு மரபு.

வாலாஜா பெரிய மசூதியை நீங்கள் பார்வையிடும்போது, ஒரே மதத்தின் நினைவகத்தை மட்டுமல்ல — ஒரு நகரம் பல பாரம்பரியங்களை ஒரே நேரத்தில் தாங்கக்கூடும் என்ற கருத்தின் நினைவகத்தை பார்வையிடுகிறீர்கள்.`,
    verification_status: 'verified', author: 'HeritageLens Research Team',
  },
];

export const DEMO_QUIZZES: Quiz[] = [
  {
    id: 'quiz-001', heritage_site_id: 'site-001',
    title: 'St. Thomas Mount — Heritage Quiz',
    description: 'Test your knowledge of this ancient Christian pilgrimage site in Chennai',
    questions: [
      {
        id: 'q-001', quiz_id: 'quiz-001', question_type: 'multiple_choice', sort_order: 1,
        question: 'According to Christian tradition, what happened to St. Thomas on this hill?',
        question_ta: 'கிறிஸ்தவ பாரம்பரியத்தின்படி, இந்த மலையில் புனித தோமையாருக்கு என்ன நேர்ந்தது?',
        explanation: 'According to Christian tradition, St. Thomas the Apostle was martyred on this hillock around 72 CE. This tradition has made it a pilgrimage site for nearly two thousand years.',
        options: [
          { id: 'o-001', question_id: 'q-001', option_text: 'He was martyred around 72 CE', option_text_ta: 'அவர் 72 CE இல் தியாகி ஆனார்', is_correct: true },
          { id: 'o-002', question_id: 'q-001', option_text: 'He built a large cathedral', option_text_ta: 'அவர் ஒரு பெரிய தேவாலயம் கட்டினார்', is_correct: false },
          { id: 'o-003', question_id: 'q-001', option_text: 'He lived here for 30 years', option_text_ta: 'அவர் இங்கே 30 ஆண்டுகள் வாழ்ந்தார்', is_correct: false },
          { id: 'o-004', question_id: 'q-001', option_text: 'He founded a university', option_text_ta: 'அவர் ஒரு பல்கலைக்கழகம் நிறுவினார்', is_correct: false },
        ],
      },
      {
        id: 'q-002', quiz_id: 'quiz-001', question_type: 'multiple_choice', sort_order: 2,
        question: 'Who donated the 134 steps leading to the summit in 1726?',
        question_ta: '1726 இல் மலையுச்சிக்கு வழிவகுக்கும் 134 படிகளை யார் நன்கொடையாக வழங்கினார்?',
        explanation: 'Armenian merchant Coja Petrus Uscan donated the 134 steps in 1726. The steps have 14 Stations of the Cross positioned along them.',
        options: [
          { id: 'o-005', question_id: 'q-002', option_text: 'Coja Petrus Uscan (Armenian merchant)', option_text_ta: 'கோஜா பெட்ரஸ் உஸ்கன் (அர்மேனிய வணிகர்)', is_correct: true },
          { id: 'o-006', question_id: 'q-002', option_text: 'Gaspar Coelho (Portuguese Vicar)', option_text_ta: 'கஸ்பர் கோயெல்யோ (போர்த்துகீசிய விகாரி)', is_correct: false },
          { id: 'o-007', question_id: 'q-002', option_text: 'Pope John Paul II', option_text_ta: 'திருத்தந்தை ஜான் பால் II', is_correct: false },
          { id: 'o-008', question_id: 'q-002', option_text: 'Diego Fernandes', option_text_ta: 'டியாகோ ஃபெர்னாண்டஸ்', is_correct: false },
        ],
      },
      {
        id: 'q-003', quiz_id: 'quiz-001', question_type: 'multiple_choice', sort_order: 3,
        question: 'What important scientific survey was launched from St. Thomas Mount in 1802?',
        question_ta: '1802 இல் புனித தோமையார் மலையிலிருந்து எந்த முக்கியமான விஞ்ஞான அளவெடுப்பு தொடங்கப்பட்டது?',
        explanation: 'William Lambton began the Great Trigonometrical Survey of India from St. Thomas Mount in 1802 — a survey that would eventually lead to the precise measurement of the world\'s highest mountains.',
        options: [
          { id: 'o-009', question_id: 'q-003', option_text: 'Great Trigonometrical Survey of India', option_text_ta: 'இந்தியாவின் பெரும் திரிகோணமிதி அளவெடுப்பு', is_correct: true },
          { id: 'o-010', question_id: 'q-003', option_text: 'First Census of India', option_text_ta: 'இந்தியாவின் முதல் மக்கள் தொகை கணக்கெடுப்பு', is_correct: false },
          { id: 'o-011', question_id: 'q-003', option_text: 'Geological Survey of the Deccan', option_text_ta: 'தக்காணத்தின் புவியியல் கணக்கெடுப்பு', is_correct: false },
          { id: 'o-012', question_id: 'q-003', option_text: 'Magnetic Survey of the Bay of Bengal', option_text_ta: 'வங்காள விரிகுடாவின் காந்த கணக்கெடுப்பு', is_correct: false },
        ],
      },
      {
        id: 'q-004', quiz_id: 'quiz-001', question_type: 'true_false', sort_order: 4,
        question: 'St. Thomas Mount was formally designated a National Shrine by the Catholic Bishops Conference of India in 2011.',
        question_ta: 'புனித தோமையார் மலை 2011 இல் இந்திய கத்தோலிக்க ஆயர்கள் மாநாட்டால் தேசிய ஆலயமாக அறிவிக்கப்பட்டது.',
        explanation: 'TRUE. The Catholic Bishops Conference of India formally granted it National Shrine status in 2011. In 2025, it was further elevated to a Minor Basilica.',
        options: [
          { id: 'o-013', question_id: 'q-004', option_text: 'True', option_text_ta: 'உண்மை', is_correct: true },
          { id: 'o-014', question_id: 'q-004', option_text: 'False', option_text_ta: 'பொய்', is_correct: false },
        ],
      },
    ],
  },
  {
    id: 'quiz-002', heritage_site_id: 'site-002',
    title: 'Mahabalipuram — Heritage Quiz',
    description: 'Discover the Pallava legacy and UNESCO heritage of Mahabalipuram',
    questions: [
      {
        id: 'q-005', quiz_id: 'quiz-002', question_type: 'multiple_choice', sort_order: 1,
        question: 'The Shore Temple at Mahabalipuram was built by which Pallava king?',
        question_ta: 'மாமல்லபுரத்தில் கடற்கரை கோயிலை எந்த பல்லவ அரசன் கட்டினான்?',
        explanation: 'The Shore Temple was built around 700–728 CE by Narasimhavarman II (also known as Rajasimha) of the Pallava dynasty.',
        options: [
          { id: 'o-015', question_id: 'q-005', option_text: 'Narasimhavarman II (Rajasimha)', option_text_ta: 'நரசிம்மவர்மன் II (ராஜசிம்மன்)', is_correct: true },
          { id: 'o-016', question_id: 'q-005', option_text: 'Narasimhavarman I (Mamalla)', option_text_ta: 'நரசிம்மவர்மன் I (மாமல்லன்)', is_correct: false },
          { id: 'o-017', question_id: 'q-005', option_text: 'Raja Raja Chola I', option_text_ta: 'ராஜராஜ சோழன் I', is_correct: false },
          { id: 'o-018', question_id: 'q-005', option_text: 'Mahendravarman I', option_text_ta: 'மகேந்திரவர்மன் I', is_correct: false },
        ],
      },
      {
        id: 'q-006', quiz_id: 'quiz-002', question_type: 'multiple_choice', sort_order: 2,
        question: 'In what year was Mahabalipuram declared a UNESCO World Heritage Site?',
        question_ta: 'மாமல்லபுரம் எந்த ஆண்டில் யுனெஸ்கோ உலக பாரம்பரிய தளமாக அறிவிக்கப்பட்டது?',
        explanation: 'The Group of Monuments at Mahabalipuram was declared a UNESCO World Heritage Site in 1984.',
        options: [
          { id: 'o-019', question_id: 'q-006', option_text: '1984', option_text_ta: '1984', is_correct: true },
          { id: 'o-020', question_id: 'q-006', option_text: '1987', option_text_ta: '1987', is_correct: false },
          { id: 'o-021', question_id: 'q-006', option_text: '1972', option_text_ta: '1972', is_correct: false },
          { id: 'o-022', question_id: 'q-006', option_text: '2000', option_text_ta: '2000', is_correct: false },
        ],
      },
      {
        id: 'q-007', quiz_id: 'quiz-002', question_type: 'true_false', sort_order: 3,
        question: 'The 2004 Indian Ocean Tsunami temporarily exposed ancient submerged ruins near the Shore Temple.',
        question_ta: '2004 இந்திய மகா சமுத்திர சுனாமி கடற்கரை கோயிலுக்கு அருகில் மூழ்கிய பழங்கால சிதைவுகளை தற்காலிகமாக வெளிப்படுத்தியது.',
        explanation: 'TRUE. The tsunami caused the sea to recede dramatically, revealing stone walls and structural foundations on the seabed, supporting the "Seven Pagodas" legend.',
        options: [
          { id: 'o-023', question_id: 'q-007', option_text: 'True', option_text_ta: 'உண்மை', is_correct: true },
          { id: 'o-024', question_id: 'q-007', option_text: 'False', option_text_ta: 'பொய்', is_correct: false },
        ],
      },
    ],
  },
  {
    id: 'quiz-003', heritage_site_id: 'site-003',
    title: 'Gingee Fort — Heritage Quiz',
    description: 'Test your knowledge of the "Troy of the East"',
    questions: [
      {
        id: 'q-008', quiz_id: 'quiz-003', question_type: 'multiple_choice', sort_order: 1,
        question: 'Which nickname is Gingee Fort famously known by?',
        question_ta: 'செஞ்சி கோட்டை எந்த பெயரால் பிரசித்தமாக அறியப்படுகிறது?',
        explanation: 'Gingee Fort is famously known as the "Troy of the East," a name used by the Marathas to describe its near-impregnability.',
        options: [
          { id: 'o-025', question_id: 'q-008', option_text: 'Troy of the East', option_text_ta: 'கிழக்கின் ட்ராய்', is_correct: true },
          { id: 'o-026', question_id: 'q-008', option_text: 'Gibraltar of the Deccan', option_text_ta: 'தக்காணத்தின் ஜிப்ரால்டர்', is_correct: false },
          { id: 'o-027', question_id: 'q-008', option_text: 'Fort of a Thousand Gates', option_text_ta: 'ஆயிரம் வாயில் கோட்டை', is_correct: false },
          { id: 'o-028', question_id: 'q-008', option_text: 'Pearl of the Coromandel', option_text_ta: 'கொரமண்டல் முத்து', is_correct: false },
        ],
      },
      {
        id: 'q-009', quiz_id: 'quiz-003', question_type: 'multiple_choice', sort_order: 2,
        question: 'For approximately how many years did the Maratha fort withstand the Mughal siege (1689–1698)?',
        question_ta: 'மராட்டிய கோட்டை முகலாய முற்றுகையை (1689–1698) சுமார் எத்தனை ஆண்டுகள் எதிர்த்து நின்றது?',
        explanation: 'Rajaram held Gingee Fort against Aurangzeb\'s forces for approximately 8 years (1689–1698) — one of the longest sieges in South Indian history.',
        options: [
          { id: 'o-029', question_id: 'q-009', option_text: '8 years', option_text_ta: '8 ஆண்டுகள்', is_correct: true },
          { id: 'o-030', question_id: 'q-009', option_text: '2 years', option_text_ta: '2 ஆண்டுகள்', is_correct: false },
          { id: 'o-031', question_id: 'q-009', option_text: '15 years', option_text_ta: '15 ஆண்டுகள்', is_correct: false },
          { id: 'o-032', question_id: 'q-009', option_text: '5 years', option_text_ta: '5 ஆண்டுகள்', is_correct: false },
        ],
      },
      {
        id: 'q-010', quiz_id: 'quiz-003', question_type: 'multiple_choice', sort_order: 3,
        question: 'Which European power used Gingee Fort as their South India headquarters (1750–1761)?',
        question_ta: 'எந்த ஐரோப்பிய சக்தி செஞ்சி கோட்டையை தென்னிந்தியா தலைமையிடமாக (1750–1761) பயன்படுத்தியது?',
        explanation: 'The French East India Company held Gingee Fort as their South India headquarters between approximately 1750 and 1761, before it was captured by British forces.',
        options: [
          { id: 'o-033', question_id: 'q-010', option_text: 'French East India Company', option_text_ta: 'பிரெஞ்சு கிழக்கிந்திய கம்பெனி', is_correct: true },
          { id: 'o-034', question_id: 'q-010', option_text: 'British East India Company', option_text_ta: 'ஆங்கிலேய கிழக்கிந்திய கம்பெனி', is_correct: false },
          { id: 'o-035', question_id: 'q-010', option_text: 'Dutch East India Company', option_text_ta: 'டச்சு கிழக்கிந்திய கம்பெனி', is_correct: false },
          { id: 'o-036', question_id: 'q-010', option_text: 'Portuguese Empire', option_text_ta: 'போர்த்துகீசிய சாம்ராஜ்யம்', is_correct: false },
        ],
      },
    ],
  },
  {
    id: 'quiz-004', heritage_site_id: 'site-004',
    title: 'Dr. APJ Abdul Kalam — Heritage Quiz',
    description: "Test your knowledge of India's beloved scientist and President",
    questions: [
      {
        id: 'q-011', quiz_id: 'quiz-004', question_type: 'multiple_choice', sort_order: 1,
        question: 'Which city was Dr. APJ Abdul Kalam born in?',
        question_ta: 'டாக்டர் ஏ.பி.ஜே. அப்துல் கலாம் எந்த நகரில் பிறந்தார்?',
        explanation: 'Dr. APJ Abdul Kalam was born on 15 October 1931 in Rameswaram, Tamil Nadu.',
        options: [
          { id: 'o-037', question_id: 'q-011', option_text: 'Rameswaram, Tamil Nadu', option_text_ta: 'ரமேஸ்வரம், தமிழ்நாடு', is_correct: true },
          { id: 'o-038', question_id: 'q-011', option_text: 'Madurai, Tamil Nadu', option_text_ta: 'மதுரை, தமிழ்நாடு', is_correct: false },
          { id: 'o-039', question_id: 'q-011', option_text: 'Thanjavur, Tamil Nadu', option_text_ta: 'தஞ்சாவூர், தமிழ்நாடு', is_correct: false },
          { id: 'o-040', question_id: 'q-011', option_text: 'Chennai, Tamil Nadu', option_text_ta: 'சென்னை, தமிழ்நாடு', is_correct: false },
        ],
      },
      {
        id: 'q-012', quiz_id: 'quiz-004', question_type: 'multiple_choice', sort_order: 2,
        question: 'Which organisation designed and built the APJ Abdul Kalam National Memorial?',
        question_ta: 'எந்த அமைப்பு அப்துல் கலாம் தேசிய நினைவிடத்தை வடிவமைத்து கட்டியது?',
        explanation: 'The Defence Research and Development Organisation (DRDO) designed and built the memorial as a tribute to Kalam, who had led many of their missile development programmes.',
        options: [
          { id: 'o-041', question_id: 'q-012', option_text: 'DRDO (Defence Research and Development Organisation)', option_text_ta: 'DRDO (பாதுகாப்பு ஆராய்ச்சி மற்றும் மேம்பாட்டு அமைப்பு)', is_correct: true },
          { id: 'o-042', question_id: 'q-012', option_text: 'ISRO (Indian Space Research Organisation)', option_text_ta: 'ISRO (இந்திய விண்வெளி ஆராய்ச்சி அமைப்பு)', is_correct: false },
          { id: 'o-043', question_id: 'q-012', option_text: 'Archaeological Survey of India', option_text_ta: 'இந்திய தொல்லியல் கணக்கெடுப்பு', is_correct: false },
          { id: 'o-044', question_id: 'q-012', option_text: 'Tamil Nadu Tourism Department', option_text_ta: 'தமிழ்நாடு சுற்றுலாத் துறை', is_correct: false },
        ],
      },
      {
        id: 'q-013', quiz_id: 'quiz-004', question_type: 'multiple_choice', sort_order: 3,
        question: 'Which prestigious honour did Dr. Kalam receive in 1997?',
        question_ta: '1997 இல் டாக்டர் கலாம் எந்த மதிப்புமிக்க விருதை பெற்றார்?',
        explanation: 'Dr. Kalam received the Bharat Ratna — India\'s highest civilian honour — in 1997 for his outstanding contributions to science, technology, and national service.',
        options: [
          { id: 'o-045', question_id: 'q-013', option_text: 'Bharat Ratna', option_text_ta: 'பாரத ரத்னா', is_correct: true },
          { id: 'o-046', question_id: 'q-013', option_text: 'Padma Vibhushan', option_text_ta: 'பத்ம விபூஷண்', is_correct: false },
          { id: 'o-047', question_id: 'q-013', option_text: 'Nobel Peace Prize', option_text_ta: 'நோபல் அமைதி பரிசு', is_correct: false },
          { id: 'o-048', question_id: 'q-013', option_text: 'Rajiv Gandhi Khel Ratna', option_text_ta: 'ராஜீவ் காந்தி கேல் ரத்னா', is_correct: false },
        ],
      },
      {
        id: 'q-014', quiz_id: 'quiz-004', question_type: 'multiple_choice', sort_order: 4,
        question: 'Dr. Kalam served as the _____ President of India.',
        question_ta: 'டாக்டர் கலாம் இந்தியாவின் _____ குடியரசுத் தலைவராக பணியாற்றினார்.',
        explanation: 'Dr. APJ Abdul Kalam served as the 11th President of India from 2002 to 2007.',
        options: [
          { id: 'o-049', question_id: 'q-014', option_text: '11th', option_text_ta: '11வது', is_correct: true },
          { id: 'o-050', question_id: 'q-014', option_text: '10th', option_text_ta: '10வது', is_correct: false },
          { id: 'o-051', question_id: 'q-014', option_text: '12th', option_text_ta: '12வது', is_correct: false },
          { id: 'o-052', question_id: 'q-014', option_text: '9th', option_text_ta: '9வது', is_correct: false },
        ],
      },
    ],
  },
  {
    id: 'quiz-005', heritage_site_id: 'site-005',
    title: 'Walajah Big Mosque — Heritage Quiz',
    description: 'Explore the history and architecture of Chennai\'s most historic mosque',
    questions: [
      {
        id: 'q-015', quiz_id: 'quiz-005', question_type: 'multiple_choice', sort_order: 1,
        question: 'When was the Walajah Big Mosque completed?',
        question_ta: 'வாலாஜா பெரிய மசூதி எப்போது நிறைவடைந்தது?',
        explanation: 'The Walajah Big Mosque was completed in 1795 by the family of Muhammad Ali Khan Wallajah, the Nawab of Arcot.',
        options: [
          { id: 'o-053', question_id: 'q-015', option_text: '1795 CE', option_text_ta: '1795 CE', is_correct: true },
          { id: 'o-054', question_id: 'q-015', option_text: '1650 CE', option_text_ta: '1650 CE', is_correct: false },
          { id: 'o-055', question_id: 'q-015', option_text: '1850 CE', option_text_ta: '1850 CE', is_correct: false },
          { id: 'o-056', question_id: 'q-015', option_text: '1920 CE', option_text_ta: '1920 CE', is_correct: false },
        ],
      },
      {
        id: 'q-016', quiz_id: 'quiz-005', question_type: 'true_false', sort_order: 2,
        question: 'The Walajah Big Mosque was built entirely of granite, without using iron or wood in its structure.',
        question_ta: 'வாலாஜா பெரிய மசூதி முழுவதும் கிரானைட்டால் கட்டப்பட்டது, அதன் கட்டமைப்பில் இரும்பு அல்லது மரம் பயன்படுத்தப்படவில்லை.',
        explanation: 'TRUE. The entire structure is constructed of granite without iron or wooden structural elements — a remarkable technical achievement for the period.',
        options: [
          { id: 'o-057', question_id: 'q-016', option_text: 'True', option_text_ta: 'உண்மை', is_correct: true },
          { id: 'o-058', question_id: 'q-016', option_text: 'False', option_text_ta: 'பொய்', is_correct: false },
        ],
      },
      {
        id: 'q-017', quiz_id: 'quiz-005', question_type: 'multiple_choice', sort_order: 3,
        question: 'The Persian inscription at the entrance of the prayer hall was written by whom?',
        question_ta: 'தொழுகை அரங்கின் நுழைவாயிலில் உள்ள பாரசீக கல்வெட்டை யார் எழுதினார்?',
        explanation: 'The Persian chronogram was written by Raja Makhhan Lal Bahdur Khirat, the Hindu Munshi (private secretary) of the Nawab — reflecting the tradition of religious coexistence in the Nawab\'s court.',
        options: [
          { id: 'o-059', question_id: 'q-017', option_text: 'Raja Makhhan Lal (Hindu Munshi of the Nawab)', option_text_ta: 'ராஜா மக்கான் லால் (நவாப்பின் இந்து முன்சி)', is_correct: true },
          { id: 'o-060', question_id: 'q-017', option_text: 'Muhammad Ali Khan Wallajah himself', option_text_ta: 'முகம்மது அலி கான் வாலாஜா', is_correct: false },
          { id: 'o-061', question_id: 'q-017', option_text: 'A Persian scholar from Lucknow', option_text_ta: 'லக்னோவிலிருந்து வந்த ஒரு பாரசீக அறிஞர்', is_correct: false },
          { id: 'o-062', question_id: 'q-017', option_text: 'Azam Jah', option_text_ta: 'அசம் ஜா', is_correct: false },
        ],
      },
    ],
  },
];

export const DEMO_NEARBY: NearbyPlace[] = [
  // St. Thomas Mount
  { id: 'np-001', heritage_site_id: 'site-001', name: 'Little Mount (Chinna Malai)', category: 'monument', latitude: 13.0147, longitude: 80.2074, distance: 2.5, description: 'Another hill closely associated with St. Thomas tradition, featuring a cave where he is believed to have taken refuge. A popular pilgrimage site nearby.', opening_info: 'Open daily. Free entry.' },
  { id: 'np-002', heritage_site_id: 'site-001', name: 'San Thome Basilica', category: 'monument', latitude: 13.0350, longitude: 80.2769, distance: 8.5, description: 'A 16th-century Portuguese church — and now a basilica — built over what is believed to be the tomb of St. Thomas. One of only three churches in the world built over an apostle\'s tomb.', opening_info: 'Open daily. Free entry.' },
  { id: 'np-003', heritage_site_id: 'site-001', name: 'Chennai International Airport', category: 'landmark', latitude: 12.9941, longitude: 80.1709, distance: 1.0, description: 'St. Thomas Mount is located directly adjacent to Chennai Airport — panoramic views from the summit include the airport runways and aircraft landing approaches.' },
  // Mahabalipuram
  { id: 'np-004', heritage_site_id: 'site-002', name: "Krishna's Butter Ball", category: 'monument', latitude: 12.6186, longitude: 80.1981, distance: 0.4, description: 'A giant granite boulder (5 metres high, 6 metres wide) naturally balanced on a small slope, defying gravity for over 1,200 years. A beloved attraction at Mahabalipuram.', image_url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/Pancha_Rathas_Mahabalipuram_2007.jpg/400px-Pancha_Rathas_Mahabalipuram_2007.jpg' },
  { id: 'np-005', heritage_site_id: 'site-002', name: 'Mahabalipuram Beach', category: 'landmark', latitude: 12.6170, longitude: 80.2000, distance: 0.2, description: 'A scenic beach adjacent to the Shore Temple. Known for its golden sand and views of the historic temple complex at sunset.' },
  { id: 'np-006', heritage_site_id: 'site-002', name: 'Tiger Cave', category: 'monument', latitude: 12.6700, longitude: 80.1973, distance: 5.0, description: 'An 8th-century Pallava rock-cut shrine with carved tiger heads forming a decorative arch. A lesser-visited but remarkable example of Pallava sculpture.' },
  // Gingee Fort
  { id: 'np-007', heritage_site_id: 'site-003', name: 'Krishnagiri Hill', category: 'monument', latitude: 12.2540, longitude: 79.4130, distance: 1.0, description: 'The second of Gingee\'s three fortified hills, connected to the main fort complex by defensive walls. Features its own watchtowers and fortifications.', image_url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/Gingee_Fort_Krishnagiri.jpg/400px-Gingee_Fort_Krishnagiri.jpg' },
  { id: 'np-008', heritage_site_id: 'site-003', name: 'Gingee Town', category: 'landmark', latitude: 12.2530, longitude: 79.4200, distance: 1.5, description: 'The small town at the base of the fort offers basic amenities for visitors. Local transport to Villupuram and Pondicherry is available.' },
  // APJ Kalam Memorial
  { id: 'np-009', heritage_site_id: 'site-004', name: 'Ramanathaswamy Temple, Rameswaram', category: 'monument', latitude: 9.2882, longitude: 79.3179, distance: 3.5, description: 'One of the most sacred Hindu pilgrimage sites in India, associated with the Ramayana. Features the longest temple corridor in India (1,212 metres). A major pilgrimage alongside the Kalam Memorial.', opening_info: 'Open daily. Entry free (nominal fees for some rituals).' },
  { id: 'np-010', heritage_site_id: 'site-004', name: "Kalam's Ancestral Home", category: 'monument', latitude: 9.2880, longitude: 79.3196, distance: 0.3, description: 'The modest house near the memorial where Dr. Kalam grew up — accessible as part of the memorial complex visit. Preserved as a tribute to his humble origins.' },
  // Walajah Mosque
  { id: 'np-011', heritage_site_id: 'site-005', name: 'Parthasarathy Temple, Triplicane', category: 'monument', latitude: 13.0581, longitude: 80.2706, distance: 0.5, description: 'An 8th-century Vaishnava temple in the heart of Triplicane, one of the oldest temples in Chennai. Its proximity to the Walajah Mosque exemplifies the multi-religious character of the neighbourhood.' },
  { id: 'np-012', heritage_site_id: 'site-005', name: 'San Thome Basilica', category: 'monument', latitude: 13.0350, longitude: 80.2769, distance: 1.8, description: 'The famous 16th-century Portuguese church and basilica built over the tomb of St. Thomas, located in the neighbouring area of Mylapore.' },
  { id: 'np-013', heritage_site_id: 'site-005', name: 'Marina Beach', category: 'landmark', latitude: 13.0500, longitude: 80.2824, distance: 1.2, description: 'The world\'s second-longest natural urban beach (13 km). A short distance from Triplicane, offering a memorable coastal experience and views of the Chennai seafront.' },
];

export const DEMO_SOURCES: HeritageSource[] = [
  // St. Thomas Mount
  { id: 'src-001', heritage_site_id: 'site-001', title: 'St. Thomas Mount Shrine — Official Records', source_type: 'government', citation: 'Archdiocese of Madras-Mylapore. "St. Thomas Mount National Shrine."', publisher: 'Catholic Bishops Conference of India', year: '2011', url: 'https://en.wikipedia.org/wiki/St._Thomas_Mount' },
  { id: 'src-002', heritage_site_id: 'site-001', title: 'Great Trigonometrical Survey of India', source_type: 'scholarly', citation: 'Keay, John. The Great Arc. HarperCollins, 2000.', publisher: 'HarperCollins', year: '2000' },
  // Mahabalipuram
  { id: 'src-003', heritage_site_id: 'site-002', title: 'Group of Monuments at Mahabalipuram — UNESCO', source_type: 'scholarly', url: 'https://whc.unesco.org/en/list/249', citation: 'UNESCO WHC. "Group of Monuments at Mahabalipuram." 1984.', publisher: 'UNESCO', year: '1984' },
  { id: 'src-004', heritage_site_id: 'site-002', title: 'Post-Tsunami Underwater Survey — ASI', source_type: 'government', citation: 'Archaeological Survey of India. Underwater Excavation Report, Mahabalipuram, 2005.', publisher: 'ASI', year: '2005' },
  // Gingee Fort
  { id: 'src-005', heritage_site_id: 'site-003', title: 'Gingee Fort — ASI Protected Monument', source_type: 'government', citation: 'Archaeological Survey of India. "Gingee Fort." ASI Monument Records.', publisher: 'ASI' },
  { id: 'src-006', heritage_site_id: 'site-003', title: 'History of the Marathas — Grant Duff', source_type: 'scholarly', citation: 'Grant Duff, James. A History of the Mahrattas. 1826.', publisher: 'Longman, Rees, Orme, Brown, and Green', year: '1826' },
  // APJ Kalam Memorial
  { id: 'src-007', heritage_site_id: 'site-004', title: 'Dr. APJ Abdul Kalam National Memorial — PIB', source_type: 'government', url: 'https://pib.gov.in', citation: 'Press Information Bureau, Government of India. "APJ Abdul Kalam Memorial Inaugurated." July 2017.', publisher: 'Government of India', year: '2017' },
  { id: 'src-008', heritage_site_id: 'site-004', title: 'Wings of Fire — Autobiography', source_type: 'scholarly', citation: 'Kalam, A.P.J. Abdul. Wings of Fire: An Autobiography. Universities Press, 1999.', publisher: 'Universities Press', year: '1999' },
  // Walajah Mosque
  { id: 'src-009', heritage_site_id: 'site-005', title: 'Madras, Chennai: A 400-year Record', source_type: 'scholarly', citation: 'Muthiah, S. Madras, Chennai: A 400-year Record of the First City of Modern India. Palaniappa Brothers, 2008.', publisher: 'Palaniappa Brothers', year: '2008' },
  { id: 'src-010', heritage_site_id: 'site-005', title: 'Triplicane Big Mosque — Wikipedia', source_type: 'reference', url: 'https://en.wikipedia.org/wiki/Triplicane_Big_Mosque', citation: 'Wikipedia contributors. "Triplicane Big Mosque."', publisher: 'Wikipedia' },
];

export const DEMO_RECONSTRUCTIONS: Reconstruction[] = [
  {
    id: 'rec-001', heritage_site_id: 'site-002',
    title: 'Shore Temple — Estimated Original c. 700–728 CE',
    thumbnail_url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Shore_Temple_2.jpg/800px-Shore_Temple_2.jpg',
    period: '700–728 CE', confidence_level: 'medium',
    evidence_summary: 'Interpretive reconstruction based on surviving structure, Pallava rock-cut temple comparisons, and scholarly documentation. Significant sea erosion means some original details are uncertain.',
    method: 'Comparative architectural analysis + surviving structural evidence + ASI conservation records',
    verification_status: 'partial', created_at: '2024-01-01T00:00:00Z',
  },
  {
    id: 'rec-002', heritage_site_id: 'site-003',
    title: 'Gingee Fort — Peak Period c. 17th Century CE',
    thumbnail_url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/Rajagiri_citadel_of_Gingee_Fort.jpg/800px-Rajagiri_citadel_of_Gingee_Fort.jpg',
    period: '17th Century CE (Maratha occupation)', confidence_level: 'medium',
    evidence_summary: 'Based on surviving walls, Vijayanagara and Maratha architectural records, Mughal siege accounts, and ASI documentation. Some structures are partially ruined.',
    method: 'Historical account analysis + structural survey + comparative fortification study',
    verification_status: 'partial', created_at: '2024-01-01T00:00:00Z',
  },
];

export const getSiteBySlug = (slug: string) => DEMO_SITES.find((s) => s.slug === slug);
export const getTimelinesForSite = (id: string) => DEMO_TIMELINES.filter((t) => t.heritage_site_id === id);
export const getArtifactsForSite = (id: string) => DEMO_ARTIFACTS.filter((a) => a.heritage_site_id === id);
export const getStoriesForSite = (id: string) => DEMO_STORIES.filter((s) => s.heritage_site_id === id);
export const getQuizzesForSite = (id: string) => DEMO_QUIZZES.filter((q) => q.heritage_site_id === id);
export const getNearbyForSite = (id: string) => DEMO_NEARBY.filter((n) => n.heritage_site_id === id);
export const getSourcesForSite = (id: string) => DEMO_SOURCES.filter((s) => s.heritage_site_id === id);
export const getReconstructionsForSite = (id: string) => DEMO_RECONSTRUCTIONS.filter((r) => r.heritage_site_id === id);

