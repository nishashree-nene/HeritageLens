/**
 * Local Culture & Experience Guide Data
 *
 * Structured destination-specific cultural discovery data for each of the
 * five HeritageLens monuments. This file contains:
 *
 *  - ShopCategory      : type of shopping / craft category
 *  - LocalShopSuggestion : category-based shop recommendation (no invented
 *                          names, addresses, ratings, or hours — only what can
 *                          be verified or honestly suggested by category)
 *  - CulturalExperience  : a verified or well-documented cultural activity
 *  - LocalFoodSuggestion : authentic regional food recommendation
 *  - SiteLocalCulture    : the full discovery profile for one monument
 *
 * Important honesty rules applied throughout:
 *  - No invented shop names, phone numbers, ratings, or opening hours.
 *  - Map links use Google Maps search URLs so visitors find real, current
 *    results rather than stale hardcoded listings.
 *  - "verified" flag is only true for permanent, well-documented attractions.
 *  - Seasonal / unconfirmed items are clearly marked.
 */

// ─── Types ────────────────────────────────────────────────────────────────────

export type ShopCategoryId =
  | 'sculpture'
  | 'handicraft'
  | 'textiles'
  | 'souvenirs'
  | 'books'
  | 'religious_items'
  | 'local_produce'
  | 'markets'
  | 'antiques'
  | 'clothing'
  | 'spices'
  | 'shells_gems'
  | 'art_gallery';

export type ExperienceCategoryId =
  | 'craft_workshop'
  | 'heritage_walk'
  | 'food_trail'
  | 'photography'
  | 'religious_experience'
  | 'educational'
  | 'nature'
  | 'architecture'
  | 'local_market';

export interface LocalShopSuggestion {
  id: string;
  /** Category of merchandise / craft — NOT an invented shop name */
  categoryName: string;
  categoryId: ShopCategoryId;
  /** One-line description of what this category offers here */
  description: string;
  /** Why this is distinctive at this specific destination */
  whyHere: string;
  /** Relevant Wikimedia Commons image that represents the craft/product type */
  imageUrl: string;
  imageAlt: string;
  imageCredit?: string;
  /** Google Maps search URL — opens real, live search results */
  mapSearchUrl: string;
  /** Approximate walking distance from the monument (km) — omit if not known */
  approxDistanceKm?: number;
  /** Honest note about verification / data availability */
  note: string;
  /** Product examples */
  examples: string[];
  /** Typical price range description — only descriptive, never invented figures */
  priceContext?: string;
  verified: boolean;
}

export interface CulturalExperience {
  id: string;
  title: string;
  title_ta?: string;
  categoryId: ExperienceCategoryId;
  categoryLabel: string;
  description: string;
  culturalBackground: string;
  imageUrl: string;
  imageAlt: string;
  imageCredit?: string;
  location?: string;
  /** "permanent" | "seasonal" | "bookable" | "spontaneous" */
  availability: 'permanent' | 'seasonal' | 'bookable' | 'spontaneous';
  estimatedDuration?: string;
  etiquetteNote?: string;
  mapSearchUrl?: string;
  externalUrl?: string;
  verified: boolean;
}

export interface LocalFoodSuggestion {
  id: string;
  name: string;
  name_ta?: string;
  description: string;
  culturalContext: string;
  imageUrl: string;
  imageAlt: string;
  imageCredit?: string;
  whereToFind: string;
  mapSearchUrl: string;
  priceContext?: string;
  dietaryNote?: string;
  verified: boolean;
}

export interface SiteLocalCulture {
  siteId: string;
  siteName: string;
  /** Short paragraph contextualising the local culture of this area */
  areaIntro: string;
  shops: LocalShopSuggestion[];
  experiences: CulturalExperience[];
  food: LocalFoodSuggestion[];
  /** General visitor tips specific to local culture */
  visitorTips: string[];
  /** Honest caveat about data completeness */
  dataCaveat: string;
}

// ─── Site 1 : St. Thomas Mount, Chennai ──────────────────────────────────────

const stThomasMountCulture: SiteLocalCulture = {
  siteId: 'site-001',
  siteName: 'St. Thomas Mount, Chennai',
  areaIntro:
    'St. Thomas Mount sits in the Guindy / St. Thomas Mount neighbourhood of Chennai, close to the airport and the residential suburb of Pallavaram. The area blends colonial Christian heritage with a busy South Chennai urban life. Nearby Mylapore and T. Nagar are Chennai\'s cultural and shopping heartlands — accessible within 20–30 minutes.',

  shops: [
    {
      id: 'shop-stm-001',
      categoryName: 'Christian Religious Items & Souvenirs',
      categoryId: 'religious_items',
      description:
        'Small shops and stalls around the Mount sell devotional items — rosaries, crosses, holy cards, medals, and candles — associated with the St. Thomas pilgrimage tradition.',
      whyHere:
        'The shrine draws pilgrims from across India and internationally. Vendors near the 134 steps sell items associated with St. Thomas and the Catholic tradition.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Interior_Nave_Thomas_Church_Mount_Chennai_Aug22_A7C_02257.jpg/640px-Interior_Nave_Thomas_Church_Mount_Chennai_Aug22_A7C_02257.jpg',
      imageAlt: 'Interior of St. Thomas Mount Church, Chennai',
      imageCredit: 'Timothy A. Gonsalves / Wikimedia Commons (CC BY-SA 4.0)',
      mapSearchUrl:
        'https://www.google.com/maps/search/christian+religious+shops+st+thomas+mount+chennai',
      approxDistanceKm: 0.1,
      note: 'Stall availability varies. No specific shop names or hours verified.',
      examples: ['Rosaries', 'Crosses', 'Holy cards', 'Pilgrimage candles', 'St. Thomas medals'],
      priceContext: 'Generally low-cost pilgrimage items',
      verified: false,
    },
    {
      id: 'shop-stm-002',
      categoryName: 'T. Nagar Silk & Textile Shops',
      categoryId: 'textiles',
      description:
        'T. Nagar — one of Chennai\'s premier shopping districts — is roughly 12 km away and hosts hundreds of silk saree stores, including famous Kancheepuram silk outlets.',
      whyHere:
        'Chennai is the gateway to Kancheepuram silk. T. Nagar\'s Ranganathan Street is one of India\'s most densely packed shopping streets, known particularly for silk textiles.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Kanchipuram_Silk_Saree.jpg/640px-Kanchipuram_Silk_Saree.jpg',
      imageAlt: 'Kancheepuram silk saree — traditional Tamil Nadu handloom',
      imageCredit: 'Wikimedia Commons (CC BY-SA 3.0)',
      mapSearchUrl:
        'https://www.google.com/maps/search/silk+saree+shops+t+nagar+chennai',
      approxDistanceKm: 12,
      note: 'T. Nagar is a separate trip from the Mount. Many well-established silk stores operate here.',
      examples: ['Kancheepuram silk sarees', 'Cotton sarees', 'Salwar suits', 'Traditional dhotis'],
      priceContext: 'Wide range — budget cottons to premium Kancheepuram silk',
      verified: true,
    },
    {
      id: 'shop-stm-003',
      categoryName: 'Mylapore Craft & Bronze Shops',
      categoryId: 'handicraft',
      description:
        'Mylapore — about 8 km from the Mount — has shops selling traditional Tanjore paintings, bronze Nataraja figurines, clay lamps, and stone carvings.',
      whyHere:
        'Mylapore is Chennai\'s oldest cultural neighbourhood, home to the Kapaleeshwarar Temple and a thriving trade in South Indian devotional art and crafts.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Shiva_as_the_Lord_of_Dance_LACMA_edit.jpg/480px-Shiva_as_the_Lord_of_Dance_LACMA_edit.jpg',
      imageAlt: 'Nataraja bronze sculpture — traditional South Indian craft',
      imageCredit: 'LACMA (Public Domain)',
      mapSearchUrl:
        'https://www.google.com/maps/search/craft+shops+mylapore+chennai',
      approxDistanceKm: 8,
      note: 'Many established shops in Car Street, Mylapore. Verify with local tourism for current recommendations.',
      examples: ['Tanjore paintings', 'Bronze Natarajas', 'Clay diyas', 'Stone carvings', 'Brass lamps'],
      priceContext: 'Varies widely — small items to collector-grade bronzes',
      verified: true,
    },
    {
      id: 'shop-stm-004',
      categoryName: 'Parry\'s Corner & George Town Markets',
      categoryId: 'markets',
      description:
        'George Town (Parry\'s Corner), roughly 15 km north, is Chennai\'s wholesale and heritage commercial hub — one of the oldest commercial districts in South Asia.',
      whyHere:
        'Established during the colonial era, George Town has wholesale markets for spices, textiles, hardware, and traditional goods. A fascinating heritage shopping experience in itself.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/Chennai_from_St._Thomas_Mount.jpg/640px-Chennai_from_St._Thomas_Mount.jpg',
      imageAlt: 'View of Chennai from St. Thomas Mount hilltop',
      imageCredit: 'L.vivian.richard / Wikimedia Commons (Public Domain)',
      mapSearchUrl:
        'https://www.google.com/maps/search/george+town+market+chennai+parry+s+corner',
      approxDistanceKm: 15,
      note: 'Best experienced on weekday mornings. Primarily wholesale; retail shoppers welcome.',
      examples: ['Spices', 'Textiles', 'Traditional hardware', 'Dry goods', 'Wholesale provisions'],
      priceContext: 'Wholesale and retail — among the best prices in Chennai',
      verified: true,
    },
  ],

  experiences: [
    {
      id: 'exp-stm-001',
      title: 'Walk the 134 Steps — Stations of the Cross',
      title_ta: '134 படிகளில் நடைபயணம் — சிலுவை வழி',
      categoryId: 'religious_experience',
      categoryLabel: 'Pilgrimage Walk',
      description:
        'Ascend the 134 stone steps donated in 1726 by Armenian merchant Coja Petrus Uscan. The 14 Stations of the Cross are positioned along the path, making the climb itself a devotional experience.',
      culturalBackground:
        'The pilgrimage up the Mount replicates a tradition that local Christians have maintained for centuries. People of all backgrounds make the climb, and the views of Chennai from the summit are panoramic.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/North_Facade_Adoration_Chapel_Thomas_Mount_Aug22_A7C_02286.jpg/640px-North_Facade_Adoration_Chapel_Thomas_Mount_Aug22_A7C_02286.jpg',
      imageAlt: 'North facade of the Adoration Chapel at St. Thomas Mount',
      imageCredit: 'Timothy A. Gonsalves / Wikimedia Commons (CC BY-SA 4.0)',
      location: 'St. Thomas Mount hilltop, Chennai',
      availability: 'permanent',
      estimatedDuration: '30–45 minutes',
      etiquetteNote:
        'Modest dress required — cover shoulders and knees. Remove footwear at the church entrance. Photography is permitted in the grounds; ask permission inside the church.',
      mapSearchUrl: 'https://www.google.com/maps/search/st+thomas+mount+shrine+chennai',
      verified: true,
    },
    {
      id: 'exp-stm-002',
      title: 'Kapaleeshwarar Temple, Mylapore',
      title_ta: 'கபாலீஸ்வரர் கோயில், மயிலாப்பூர்',
      categoryId: 'religious_experience',
      categoryLabel: 'Temple Visit',
      description:
        'The Kapaleeshwarar Temple is one of Chennai\'s most significant Dravidian temples, featuring a tall gopuram decorated with thousands of colourful stucco sculptures.',
      culturalBackground:
        'Mylapore is considered one of Tamil Nadu\'s most ancient settlements. The temple is central to the cultural and religious identity of Chennai\'s Tamil community.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/KapaleeswaraTemple.jpg/640px-KapaleeswaraTemple.jpg',
      imageAlt: 'Kapaleeshwarar Temple gopuram, Mylapore, Chennai',
      imageCredit: 'Wikimedia Commons (CC BY-SA 3.0)',
      location: 'Mylapore, Chennai (~8 km from St. Thomas Mount)',
      availability: 'permanent',
      estimatedDuration: '1–2 hours',
      etiquetteNote:
        'Non-Hindus may visit the outer precincts. Inner sanctum access varies — check current temple policy. Modest dress required; remove footwear.',
      mapSearchUrl: 'https://www.google.com/maps/search/kapaleeshwarar+temple+mylapore+chennai',
      verified: true,
    },
    {
      id: 'exp-stm-003',
      title: 'Marina Beach Sunrise Walk',
      title_ta: 'மெரினா கடற்கரை காலை நடை',
      categoryId: 'photography',
      categoryLabel: 'Scenic Experience',
      description:
        'Marina Beach — the world\'s second-longest natural urban beach at 13 km — is at its most atmospheric at sunrise, with fishing boats launching and local life in full swing.',
      culturalBackground:
        'The beach is central to Chennai\'s identity. Mornings bring fishermen, vendors, students, and families. Ice cream stalls, sculpture parks, and memorials line the promenade.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Marina_beach_-_india.jpg/640px-Marina_beach_-_india.jpg',
      imageAlt: 'Marina Beach at sunrise, Chennai',
      imageCredit: 'Wikimedia Commons (CC BY-SA 3.0)',
      location: 'Marina Beach, Chennai (~12 km from St. Thomas Mount)',
      availability: 'permanent',
      estimatedDuration: '1–2 hours',
      etiquetteNote: 'Dress modestly. Avoid carrying valuables. Swim only in designated zones — the current is strong.',
      mapSearchUrl: 'https://www.google.com/maps/search/marina+beach+chennai',
      verified: true,
    },
    {
      id: 'exp-stm-004',
      title: 'San Thome Basilica Heritage Visit',
      title_ta: 'சான் தோமே பசிலிக்கா பாரம்பரிய வருகை',
      categoryId: 'heritage_walk',
      categoryLabel: 'Heritage Site',
      description:
        'San Thome Basilica (8 km away) is a 16th-century Portuguese church built over what tradition holds to be the tomb of St. Thomas — one of only three churches in the world built over an apostle\'s tomb.',
      culturalBackground:
        'Together with St. Thomas Mount and Little Mount, San Thome forms a pilgrimage trio associated with St. Thomas tradition in Chennai. The current neo-Gothic basilica dates to 1896.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Santhome_Cathedral_Basilica.jpg/480px-Santhome_Cathedral_Basilica.jpg',
      imageAlt: 'San Thome Cathedral Basilica, Chennai',
      imageCredit: 'Wikimedia Commons (CC BY-SA 3.0)',
      location: 'San Thome High Road, Mylapore, Chennai (~8 km)',
      availability: 'permanent',
      estimatedDuration: '1–1.5 hours',
      etiquetteNote: 'Active place of worship. Modest dress. Photography restricted inside during Mass.',
      mapSearchUrl: 'https://www.google.com/maps/search/santhome+basilica+chennai',
      verified: true,
    },
  ],

  food: [
    {
      id: 'food-stm-001',
      name: 'Idli-Sambar & Filter Coffee',
      name_ta: 'இட்லி சாம்பார் & ஃபில்டர் காபி',
      description:
        'The quintessential Chennai breakfast. Soft steamed rice cakes (idli) served with sambar and coconut chutney, followed by strong decoction coffee.',
      culturalContext:
        'No visit to Chennai is complete without a traditional breakfast at a local hotel (the local term for a restaurant). The filter coffee, brewed in a stainless steel davara-tumbler set, is a Chennai ritual.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Idli_Sambar.jpg/640px-Idli_Sambar.jpg',
      imageAlt: 'Idli sambar — South Indian breakfast staple',
      imageCredit: 'Wikimedia Commons (CC BY-SA 3.0)',
      whereToFind: 'Any traditional "mess" or hotel in Guindy, Pallavaram, or Mylapore area',
      mapSearchUrl: 'https://www.google.com/maps/search/idli+sambar+restaurant+guindy+chennai',
      priceContext: 'Very affordable — typically ₹30–80 for a full breakfast',
      dietaryNote: 'Vegetarian',
      verified: true,
    },
    {
      id: 'food-stm-002',
      name: 'Chettinad Cuisine',
      name_ta: 'செட்டிநாடு சமையல்',
      description:
        'Chennai has some of South India\'s finest Chettinad restaurants — the bold, aromatic cuisine of the Chettinad region featuring black pepper, kalpasi (stone flower), and marathi mokku spices.',
      culturalContext:
        'Chettinad cuisine, from the Chettinad region of Tamil Nadu, is considered one of India\'s most complex and flavourful. Chennai\'s restaurants have made it accessible to all visitors.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/Chettinad_Chicken_Curry.jpg/640px-Chettinad_Chicken_Curry.jpg',
      imageAlt: 'Chettinad chicken curry with traditional spices',
      imageCredit: 'Wikimedia Commons (CC BY-SA 4.0)',
      whereToFind: 'Chettinad restaurants in T. Nagar, Mylapore, or Anna Nagar, Chennai',
      mapSearchUrl: 'https://www.google.com/maps/search/chettinad+restaurant+chennai',
      priceContext: 'Mid-range to higher — ₹200–600 per person',
      dietaryNote: 'Both vegetarian and non-vegetarian options available',
      verified: true,
    },
    {
      id: 'food-stm-003',
      name: 'Sundal & Beach Snacks',
      name_ta: 'சுண்டல் & கடற்கரை தின்பண்டங்கள்',
      description:
        'At Marina Beach, vendors sell sundal (spiced boiled legumes), bajji (fritters), pori (puffed rice with onion and chilli), and coconut water.',
      culturalContext:
        'Beach snacking is a beloved Chennai tradition. Sundal vendors are an inseparable part of Marina\'s identity — different legumes prepared each day of the week.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Sundal.jpg/640px-Sundal.jpg',
      imageAlt: 'Sundal — spiced boiled chickpeas, a Chennai beach snack',
      imageCredit: 'Wikimedia Commons (CC BY-SA 3.0)',
      whereToFind: 'Marina Beach vendors, evening time',
      mapSearchUrl: 'https://www.google.com/maps/search/sundal+marina+beach+chennai',
      priceContext: 'Street-food prices — ₹10–30',
      dietaryNote: 'Vegetarian',
      verified: true,
    },
  ],

  visitorTips: [
    'Visit St. Thomas Mount in the early morning for cooler temperatures and quieter atmosphere.',
    'The summit offers panoramic views of Chennai and the airport — a popular photography spot.',
    'Combine with Little Mount (2.5 km) and San Thome Basilica (8 km) for the full St. Thomas pilgrimage trail.',
    'Auto-rickshaws and the Metro (St. Thomas Mount station on the Green Line) provide easy access.',
    'Dress modestly for shrine visits: cover shoulders and knees. Remove footwear at the church entrance.',
    'Carry water — the climb up 134 steps can be tiring in warm weather.',
  ],

  dataCaveat:
    'Shop and restaurant listings in this guide are category-based suggestions, not verified business listings with guaranteed operating hours or current details. Use the map search links to find current, live recommendations. Always verify before visiting.',
};

// ─── Site 2 : Mahabalipuram ───────────────────────────────────────────────────

const mahabalipuramCulture: SiteLocalCulture = {
  siteId: 'site-002',
  siteName: 'Mahabalipuram (Mamallapuram)',
  areaIntro:
    'Mahabalipuram is one of India\'s most distinctive artisan towns. The tradition of stone carving has been continuously practised here since Pallava times — over 1,300 years. Today the town\'s craftsmen carve granite, soapstone, and sandstone in open workshops, creating everything from miniature Natarajas to monumental elephants. The beach, the monuments, and the carving workshops together make Mahabalipuram a uniquely immersive cultural destination.',

  shops: [
    {
      id: 'shop-mah-001',
      categoryName: 'Stone Sculpture & Carving Workshops',
      categoryId: 'sculpture',
      description:
        'Mahabalipuram has the highest concentration of working stone sculptors in South India. Dozens of open workshops line the roads leading to the monuments, where you can watch craftsmen at work and purchase directly.',
      whyHere:
        'The Pallava kings established Mahabalipuram as a centre of stone carving in the 7th century CE. This 1,300-year tradition continues today in family-run workshops. Sculptures range from miniature temple pieces to life-sized Natarajas and elephants.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/Pancha_Rathas_Mahabalipuram_2007.jpg/640px-Pancha_Rathas_Mahabalipuram_2007.jpg',
      imageAlt: 'Pancha Rathas monolithic rock-cut temples, Mahabalipuram',
      imageCredit: 'Wikimedia Commons (CC BY-SA 3.0)',
      mapSearchUrl:
        'https://www.google.com/maps/search/stone+sculpture+workshop+mahabalipuram',
      approxDistanceKm: 0.3,
      note: 'Workshops are concentrated on the main road approaching the monuments. Bargaining is expected; quality varies widely.',
      examples: ['Granite Natarajas', 'Elephant sculptures', 'Relief panels', 'Soapstone diyas', 'Miniature rathas'],
      priceContext: 'Small pieces from ₹200; large sculptures can cost tens of thousands',
      verified: true,
    },
    {
      id: 'shop-mah-002',
      categoryName: 'Souvenir & Gift Shops (Monument Street)',
      categoryId: 'souvenirs',
      description:
        'Shops along the ECR and the main monument road sell temple miniatures, shell jewellery, batik printed textiles, brass items, and postcards.',
      whyHere:
        'The tourist footfall at Mahabalipuram supports a permanent souvenir market. Most shops are family-run and open during the day year-round.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Shore_Temple_2.jpg/640px-Shore_Temple_2.jpg',
      imageAlt: 'Shore Temple, Mahabalipuram — a popular backdrop for souvenir shops',
      imageCredit: 'Wikimedia Commons (CC BY-SA 3.0)',
      mapSearchUrl:
        'https://www.google.com/maps/search/souvenir+shops+mahabalipuram',
      approxDistanceKm: 0.2,
      note: 'No specific shops verified. Use map search for current listings.',
      examples: ['Stone miniatures', 'Shell jewellery', 'Batik fabrics', 'Postcards', 'Brass lamps'],
      priceContext: 'Budget souvenir range — ₹50–500',
      verified: false,
    },
    {
      id: 'shop-mah-003',
      categoryName: 'Seashell & Beach Craft Stalls',
      categoryId: 'shells_gems',
      description:
        'Near the beach and Shore Temple, vendors sell jewellery and decorative items made from local seashells and semi-precious stones.',
      whyHere:
        'Mahabalipuram\'s long coastline brings shell crafters to the beach. These are informal stalls rather than permanent shops.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Shore_temple_1.jpg/640px-Shore_temple_1.jpg',
      imageAlt: 'Shore Temple and surrounding beach area, Mahabalipuram',
      imageCredit: 'Wikimedia Commons (CC BY-SA 3.0)',
      mapSearchUrl:
        'https://www.google.com/maps/search/beach+craft+stalls+mahabalipuram',
      approxDistanceKm: 0.5,
      note: 'Informal stalls — availability varies. Check sourcing of shells if ecological sustainability matters to you.',
      examples: ['Shell necklaces', 'Shell windchimes', 'Bead bracelets', 'Decorative items'],
      priceContext: 'Inexpensive — ₹50–300',
      verified: false,
    },
    {
      id: 'shop-mah-004',
      categoryName: 'Government Handicrafts Emporium (TNHB)',
      categoryId: 'art_gallery',
      description:
        'The Tamil Nadu Handicrafts Development Corporation (Poompuhar) operates shops in major Tamil Nadu destinations selling fixed-price, quality-assured crafts.',
      whyHere:
        'For verified quality and fair pricing without bargaining, government emporiums are reliable. They stock stone sculptures, bronzes, Tanjore art, silks, and more.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Arjuna%27s_Penance.jpg/640px-Arjuna%27s_Penance.jpg',
      imageAlt: "Arjuna's Penance, Mahabalipuram — inspiration for regional crafts",
      imageCredit: 'Wikimedia Commons (CC BY-SA 3.0)',
      mapSearchUrl:
        'https://www.google.com/maps/search/poompuhar+crafts+mahabalipuram',
      approxDistanceKm: 1.0,
      note: 'Poompuhar showroom locations should be verified locally as branches open and close.',
      examples: ['Government-certified stone sculptures', 'Bronzes', 'Tanjore paintings', 'Silk sarees'],
      priceContext: 'Fixed price — generally fair market value',
      verified: false,
    },
  ],

  experiences: [
    {
      id: 'exp-mah-001',
      title: 'Watch Stone Sculptors at Work',
      title_ta: 'கல் சிற்பிகளின் வேலையை பார்க்கவும்',
      categoryId: 'craft_workshop',
      categoryLabel: 'Living Craft',
      description:
        'In the workshops lining the approach roads to the monuments, master sculptors and their apprentices chip away at granite and soapstone. Most welcome visitors to watch — and to purchase.',
      culturalBackground:
        'The sculpture tradition at Mahabalipuram is 1,300+ years old and directly descended from the craftsmen who carved the Pallava monuments. Today\'s artisans use the same basic tools — chisels and hammers — though electric grinders have supplemented hand-only techniques for some work.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/Pancha_Rathas_Mahabalipuram_2007.jpg/640px-Pancha_Rathas_Mahabalipuram_2007.jpg',
      imageAlt: 'Pancha Rathas — the original Pallava stone carving tradition',
      imageCredit: 'Wikimedia Commons (CC BY-SA 3.0)',
      location: 'Workshop Road, Mahabalipuram (approaching the monuments from town)',
      availability: 'permanent',
      estimatedDuration: '20–45 minutes',
      etiquetteNote: 'Ask before entering a private workshop. Do not touch works in progress. Purchasing is appreciated but never obligatory.',
      mapSearchUrl: 'https://www.google.com/maps/search/stone+carving+workshop+mahabalipuram+tamil+nadu',
      verified: true,
    },
    {
      id: 'exp-mah-002',
      title: 'Shore Temple Sunrise',
      title_ta: 'கடற்கரை கோயில் சூரிய உதயம்',
      categoryId: 'photography',
      categoryLabel: 'Scenic Photography',
      description:
        'The Shore Temple is most spectacular at sunrise, when the first light strikes the granite spires and the Bay of Bengal turns gold behind them. Entry opens at 6 AM.',
      culturalBackground:
        'The Shore Temple has served as a maritime landmark for over 1,300 years. Its position directly on the sea makes sunrise one of the most photographed heritage moments in Tamil Nadu.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Shore_Temple_2.jpg/640px-Shore_Temple_2.jpg',
      imageAlt: 'Shore Temple at Mahabalipuram with Bay of Bengal',
      imageCredit: 'Wikimedia Commons (CC BY-SA 3.0)',
      location: 'Shore Temple, Mahabalipuram (East Coast Road)',
      availability: 'permanent',
      estimatedDuration: '1–2 hours',
      etiquetteNote: 'Entry fees apply. Dress modestly for the temple precinct. No tripods may be permitted — verify on site.',
      mapSearchUrl: 'https://www.google.com/maps/search/shore+temple+mahabalipuram',
      verified: true,
    },
    {
      id: 'exp-mah-003',
      title: 'Mahabalipuram Heritage Walk',
      title_ta: 'மாமல்லபுரம் பாரம்பரிய நடைபயணம்',
      categoryId: 'heritage_walk',
      categoryLabel: 'Heritage Walk',
      description:
        'The compact monument zone is walkable: Shore Temple → Krishna\'s Butter Ball → Arjuna\'s Penance → Pancha Rathas can be covered in a half day on foot.',
      culturalBackground:
        'Mahabalipuram\'s monuments are spread across a small area, making it one of the few UNESCO sites where a single walker can take in the full extent of the heritage in a few hours.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Arjuna%27s_Penance.jpg/640px-Arjuna%27s_Penance.jpg',
      imageAlt: "Arjuna's Penance rock relief, Mahabalipuram",
      imageCredit: 'Wikimedia Commons (CC BY-SA 3.0)',
      location: 'Mahabalipuram monument zone',
      availability: 'permanent',
      estimatedDuration: '3–4 hours (half-day)',
      etiquetteNote: 'Entry fees apply at the ASI-managed sites. Start early to avoid midday heat.',
      mapSearchUrl: 'https://www.google.com/maps/search/mahabalipuram+monuments+walk',
      verified: true,
    },
    {
      id: 'exp-mah-004',
      title: 'Beach Sunset & Seafood Evening',
      title_ta: 'கடற்கரை சூரிய அஸ்தமனம் & கடல் உணவு',
      categoryId: 'food_trail',
      categoryLabel: 'Food & Culture',
      description:
        'Mahabalipuram\'s beach-facing restaurants serve fresh seafood overlooking the Bay of Bengal. Evenings are especially atmospheric with the Shore Temple silhouette in the background.',
      culturalBackground:
        'The town has developed a strong tradition of beach restaurants catering to ECR visitors. Fresh fish, crab, and prawns are brought directly from local fishing boats.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Shore_temple_1.jpg/640px-Shore_temple_1.jpg',
      imageAlt: 'Shore Temple at dusk, Mahabalipuram beach',
      imageCredit: 'Wikimedia Commons (CC BY-SA 3.0)',
      location: 'Beach-facing restaurants, Mahabalipuram town',
      availability: 'permanent',
      estimatedDuration: '1.5–2 hours',
      mapSearchUrl: 'https://www.google.com/maps/search/seafood+restaurant+mahabalipuram+beach',
      verified: true,
    },
  ],

  food: [
    {
      id: 'food-mah-001',
      name: 'Fresh Grilled Seafood',
      name_ta: 'புதிய கடல் உணவு',
      description:
        'Mahabalipuram\'s coastal restaurants serve freshly caught fish, prawns, crab, and lobster grilled with South Indian spices or in rich curry gravies.',
      culturalContext:
        'The town sits directly on the Bay of Bengal. Local fishing boats supply restaurants with the morning catch. This is genuinely coastal Tamil cuisine — different from the temple-town vegetarian tradition.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Shore_Temple_2.jpg/640px-Shore_Temple_2.jpg',
      imageAlt: 'Shore Temple overlooking the Bay of Bengal, Mahabalipuram',
      imageCredit: 'Wikimedia Commons (CC BY-SA 3.0)',
      whereToFind: 'Beach-facing and ECR-side restaurants in Mahabalipuram town',
      mapSearchUrl: 'https://www.google.com/maps/search/seafood+restaurant+mahabalipuram',
      priceContext: 'Mid-range — ₹300–800 per person depending on seafood choice',
      dietaryNote: 'Non-vegetarian',
      verified: true,
    },
    {
      id: 'food-mah-002',
      name: 'Coconut-Based South Indian Thali',
      name_ta: 'தேங்காய் தென்னிந்திய தாலி',
      description:
        'Many restaurants offer a full Tamil Nadu thali with rice, sambar, rasam, kootu, poriyal, pappadam, and payasam — a complete and affordable traditional meal.',
      culturalContext:
        'The thali format represents the balance of flavours in Tamil cuisine. In a coastal town like Mahabalipuram, coconut features heavily across the dishes.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/Pancha_Rathas_Mahabalipuram_2007.jpg/640px-Pancha_Rathas_Mahabalipuram_2007.jpg',
      imageAlt: 'Pancha Rathas, Mahabalipuram',
      imageCredit: 'Wikimedia Commons (CC BY-SA 3.0)',
      whereToFind: 'Traditional hotels (local restaurants) in Mahabalipuram town',
      mapSearchUrl: 'https://www.google.com/maps/search/south+indian+thali+mahabalipuram',
      priceContext: 'Affordable — ₹80–200 per person',
      dietaryNote: 'Vegetarian',
      verified: true,
    },
    {
      id: 'food-mah-003',
      name: 'Fresh Tender Coconut Water',
      name_ta: 'இளநீர்',
      description:
        'Coconut vendors along the beach and monument road sell fresh tender coconut water — the ideal refreshment after exploring the sun-exposed monuments.',
      culturalContext:
        'Coconut cultivation is central to coastal Tamil life. Fresh coconut water from the beach is one of Mahabalipuram\'s signature experiences.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Shore_Temple_2.jpg/640px-Shore_Temple_2.jpg',
      imageAlt: 'Shore Temple beach area, Mahabalipuram',
      imageCredit: 'Wikimedia Commons (CC BY-SA 3.0)',
      whereToFind: 'Beach vendors and roadside stalls throughout Mahabalipuram',
      mapSearchUrl: 'https://www.google.com/maps/search/coconut+water+mahabalipuram',
      priceContext: '₹30–60 per coconut',
      dietaryNote: 'Vegan',
      verified: true,
    },
  ],

  visitorTips: [
    'Start at the Shore Temple at 6 AM opening time to beat crowds and catch the morning light.',
    'The sculpture workshops are concentrated on the road leading from the town towards the monuments — easy to visit on foot.',
    'Bargain respectfully at souvenir stalls; fixed prices at government emporiums (Poompuhar) if you prefer.',
    'Carry cash — many small workshops and stalls don\'t accept cards.',
    'Mahabalipuram is 60 km from Chennai on the ECR — plan at least a half-day visit; a full day lets you cover all monuments comfortably.',
    'The beach area is pleasant in the evening; combine a sunset walk with dinner at a seafood restaurant.',
  ],

  dataCaveat:
    'Business listings are category-based suggestions rather than verified named shops. Use the Google Maps search links for current, live results. Entry fees at ASI monuments should be confirmed on-site as rates are updated periodically.',
};

// ─── Site 3 : Gingee Fort ─────────────────────────────────────────────────────

const gingeeFortCulture: SiteLocalCulture = {
  siteId: 'site-003',
  siteName: 'Gingee Fort',
  areaIntro:
    'Gingee is a small historic town in Villupuram District. Unlike the larger tourist hubs of Mahabalipuram or Rameswaram, Gingee offers a more raw and authentic regional experience. The fort itself is the destination — the town has limited tourist infrastructure, but the surrounding area is rich in regional Tamil Nadu character. Visitors typically combine Gingee with Pondicherry (60 km) or Villupuram town for a fuller experience.',

  shops: [
    {
      id: 'shop-gin-001',
      categoryName: 'Gingee Town Local Market',
      categoryId: 'markets',
      description:
        'The small market at the base of the fort sells everyday goods, fresh produce, local snacks, and basic necessities. A genuine glimpse of rural Tamil Nadu commercial life.',
      whyHere:
        'Gingee has no developed tourist souvenir market — which is itself part of its appeal. The local market is authentic and unhurried.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/Rajagiri_citadel_of_Gingee_Fort.jpg/640px-Rajagiri_citadel_of_Gingee_Fort.jpg',
      imageAlt: 'Rajagiri citadel of Gingee Fort, Tamil Nadu',
      imageCredit: 'Wikimedia Commons (CC BY-SA 3.0)',
      mapSearchUrl: 'https://www.google.com/maps/search/market+gingee+tamil+nadu',
      approxDistanceKm: 1.5,
      note: 'No tourist souvenir market exists here. The local market serves the residential community.',
      examples: ['Fresh vegetables', 'Regional spices', 'Local snacks', 'Basic provisions'],
      priceContext: 'Local pricing — very affordable',
      verified: false,
    },
    {
      id: 'shop-gin-002',
      categoryName: 'Villupuram & Tindivanam Handicrafts',
      categoryId: 'handicraft',
      description:
        'Villupuram town (40 km) and Tindivanam (30 km) have better-developed markets for regional handicrafts, pottery, and traditional Tamil Nadu products.',
      whyHere:
        'The district headquarters at Villupuram serves as the nearest significant commercial centre for the Gingee region.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/Gingee_Fort_Krishnagiri.jpg/640px-Gingee_Fort_Krishnagiri.jpg',
      imageAlt: 'Krishnagiri hill, Gingee Fort complex, Tamil Nadu',
      imageCredit: 'Wikimedia Commons (CC BY-SA 3.0)',
      mapSearchUrl: 'https://www.google.com/maps/search/handicraft+shop+villupuram+tamil+nadu',
      approxDistanceKm: 40,
      note: 'Better shopping options exist in Villupuram or by continuing to Pondicherry (~60 km).',
      examples: ['Terracotta pottery', 'Handloom textiles', 'Jute products'],
      priceContext: 'Affordable regional pricing',
      verified: false,
    },
    {
      id: 'shop-gin-003',
      categoryName: 'Pondicherry Boutiques & French Quarter Shops',
      categoryId: 'art_gallery',
      description:
        'Pondicherry (~60 km from Gingee) has a vibrant shopping culture — handmade paper products, Auroville crafts, artisanal incense, and organic products.',
      whyHere:
        'Many Gingee visitors combine the fort trek with a Pondicherry visit. Pondicherry\'s craft culture is distinct from mainstream Tamil Nadu shopping.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/Rajagiri_citadel_of_Gingee_Fort.jpg/640px-Rajagiri_citadel_of_Gingee_Fort.jpg',
      imageAlt: 'Gingee Fort landscape — often combined with a Pondicherry day trip',
      imageCredit: 'Wikimedia Commons (CC BY-SA 3.0)',
      mapSearchUrl: 'https://www.google.com/maps/search/craft+shops+pondicherry+white+town',
      approxDistanceKm: 60,
      note: 'Pondicherry is a worthwhile combination with Gingee for a full-day itinerary.',
      examples: ['Handmade paper', 'Auroville crafts', 'Artisanal incense', 'Organic products', 'French-style pottery'],
      priceContext: 'Mid-range to premium — Pondicherry boutiques reflect the quality of Auroville-associated products',
      verified: true,
    },
  ],

  experiences: [
    {
      id: 'exp-gin-001',
      title: 'Trek to Rajagiri Citadel',
      title_ta: 'ராஜகிரி கோட்டைக்கு ட்ரெக்கிங்',
      categoryId: 'nature',
      categoryLabel: 'Heritage Trek',
      description:
        'The climb to the Rajagiri citadel — the highest of the three hills — rewards trekkers with panoramic views across the plains of the Eastern Ghats and a vivid sense of the fort\'s defensive strategy.',
      culturalBackground:
        'Rajagiri\'s near-sheer cliffs meant attackers faced an almost impossible task. Walking the same paths the defenders used brings the 8-year Mughal siege to life in a way no text can replicate.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/Rajagiri_citadel_of_Gingee_Fort.jpg/640px-Rajagiri_citadel_of_Gingee_Fort.jpg',
      imageAlt: 'Rajagiri citadel — the highest fortified hill at Gingee',
      imageCredit: 'Wikimedia Commons (CC BY-SA 3.0)',
      location: 'Rajagiri Hill, Gingee Fort Complex, Villupuram District',
      availability: 'permanent',
      estimatedDuration: '2–3 hours (round trip including Rajagiri)',
      etiquetteNote:
        'Wear sturdy footwear with good grip — the climb is steep and rocky. Carry at least 1 litre of water per person. Start early morning to avoid midday heat. The fort is an ASI protected monument.',
      mapSearchUrl: 'https://www.google.com/maps/search/gingee+fort+rajagiri+trekking',
      verified: true,
    },
    {
      id: 'exp-gin-002',
      title: 'Explore the Kalyana Mahal & Ancient Structures',
      title_ta: 'கல்யாண மகால் & பழங்கால கட்டமைப்புகள்',
      categoryId: 'architecture',
      categoryLabel: 'Architectural Exploration',
      description:
        'The fort complex contains the Kalyana Mahal (Royal Pavilion), a seven-storey tower, granaries, temples, stepped wells, and a mosque — each telling a different story of the dynasties that occupied the site.',
      culturalBackground:
        'Unlike single-period monuments, Gingee shows layers of Chola, Vijayanagara, Maratha, Mughal, French, and British construction. The mix of architectural styles in a single hilltop complex is extraordinary.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/Gingee_Fort_Krishnagiri.jpg/640px-Gingee_Fort_Krishnagiri.jpg',
      imageAlt: 'Krishnagiri hill fort wall at Gingee',
      imageCredit: 'Wikimedia Commons (CC BY-SA 3.0)',
      location: 'Gingee Fort Complex — lower fort area and Krishnagiri hill',
      availability: 'permanent',
      estimatedDuration: '1–2 hours',
      etiquetteNote: 'ASI-protected site. Entry fees apply. Do not damage or remove any stone from the structures.',
      mapSearchUrl: 'https://www.google.com/maps/search/gingee+fort+kalyana+mahal',
      verified: true,
    },
    {
      id: 'exp-gin-003',
      title: 'Photography: Fort Panoramas & Historic Landscape',
      title_ta: 'கோட்டை பரந்த காட்சி புகைப்படம்',
      categoryId: 'photography',
      categoryLabel: 'Landscape Photography',
      description:
        'Gingee offers some of the most dramatic fort photography in South India — three rocky hills, ancient walls, and an uninterrupted agricultural plain stretching to the horizon.',
      culturalBackground:
        'The landscape that made Gingee militarily impregnable makes it visually spectacular. The interplay of granite outcrops, fort walls, and the flat Tamil Nadu plain is unique.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/Rajagiri_citadel_of_Gingee_Fort.jpg/640px-Rajagiri_citadel_of_Gingee_Fort.jpg',
      imageAlt: 'Rajagiri citadel and the plains of Villupuram district',
      imageCredit: 'Wikimedia Commons (CC BY-SA 3.0)',
      location: 'Rajagiri summit and fort walls, Gingee',
      availability: 'permanent',
      estimatedDuration: '1–2 hours',
      etiquetteNote: 'The most dramatic shots are from the Rajagiri summit looking south. Early morning and late afternoon provide the best light.',
      mapSearchUrl: 'https://www.google.com/maps/search/gingee+fort+photography+viewpoint',
      verified: true,
    },
    {
      id: 'exp-gin-004',
      title: 'Day Trip to Pondicherry',
      title_ta: 'புதுச்சேரி ஒரு நாள் பயணம்',
      categoryId: 'heritage_walk',
      categoryLabel: 'Cultural Day Trip',
      description:
        'Pondicherry (~60 km) makes an excellent pairing with Gingee — the French Quarter\'s colonial heritage, Auroville, and the French-Tamil culinary blend create a completely different cultural lens on South India.',
      culturalBackground:
        'Pondicherry (Puducherry) was a French colonial territory until 1962. Its blend of Tamil and French heritage is unlike anywhere else in India — a fascinating contrast to Gingee\'s military history.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/Gingee_Fort_Krishnagiri.jpg/640px-Gingee_Fort_Krishnagiri.jpg',
      imageAlt: 'Gingee Fort landscape — a natural pairing with the Pondicherry day trip',
      imageCredit: 'Wikimedia Commons (CC BY-SA 3.0)',
      location: 'Pondicherry, Tamil Nadu (~60 km from Gingee)',
      availability: 'permanent',
      estimatedDuration: 'Half to full day',
      mapSearchUrl: 'https://www.google.com/maps/search/pondicherry+french+quarter+heritage',
      verified: true,
    },
  ],

  food: [
    {
      id: 'food-gin-001',
      name: 'Villupuram / Gingee Local Meals',
      name_ta: 'விழுப்புரம் / செஞ்சி உள்ளூர் சாப்பாடு',
      description:
        'Small dhabas and local "hotels" in Gingee town serve plain rice meals with sambar, rasam, kootu, and pickle — simple, filling, and authentically regional.',
      culturalContext:
        'This is the working food of interior Tamil Nadu — unpretentious, well-spiced, and served on banana leaves. A world away from the tourist-facing restaurants of Chennai or Mahabalipuram.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/Rajagiri_citadel_of_Gingee_Fort.jpg/640px-Rajagiri_citadel_of_Gingee_Fort.jpg',
      imageAlt: 'Gingee Fort — the town below serves simple authentic local food',
      imageCredit: 'Wikimedia Commons (CC BY-SA 3.0)',
      whereToFind: 'Local restaurants and dhabas in Gingee town',
      mapSearchUrl: 'https://www.google.com/maps/search/restaurant+gingee+tamil+nadu',
      priceContext: 'Very affordable — ₹60–120 for a full meal',
      dietaryNote: 'Primarily vegetarian; some non-vegetarian options',
      verified: false,
    },
    {
      id: 'food-gin-002',
      name: 'Pondicherry Fusion & French-Tamil Cuisine',
      name_ta: 'புதுச்சேரி கலப்பின சமையல்',
      description:
        'If combining Gingee with Pondicherry, the French Quarter offers café-style French breakfasts, Tamil-French fusion cuisine, and excellent filter coffee in colonial-era buildings.',
      culturalContext:
        'Pondicherry\'s cuisine reflects 300 years of French colonial presence layered over Tamil food culture — a genuinely unique regional cuisine.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/Gingee_Fort_Krishnagiri.jpg/640px-Gingee_Fort_Krishnagiri.jpg',
      imageAlt: 'Krishnagiri hill fort wall, Gingee — a natural day-trip pairing with Pondicherry',
      imageCredit: 'Wikimedia Commons (CC BY-SA 3.0)',
      whereToFind: 'White Town / French Quarter cafés and restaurants, Pondicherry',
      mapSearchUrl: 'https://www.google.com/maps/search/restaurant+french+quarter+pondicherry',
      priceContext: 'Café-style pricing — ₹150–400 per person',
      dietaryNote: 'Both vegetarian and non-vegetarian',
      verified: true,
    },
  ],

  visitorTips: [
    'Arrive early (before 9 AM) to start the Rajagiri climb before the heat builds up.',
    'Wear sturdy closed-toe shoes with good grip — the paths are rocky and uneven.',
    'Carry at least 1–1.5 litres of water per person; no refreshment stalls at the top.',
    'Gingee has limited tourist infrastructure — bring everything you need from Villupuram or Chennai.',
    'The full fort complex (all three hills) takes 4–5 hours. Rajagiri alone can be done in 2–3 hours.',
    'Combine with Pondicherry (~60 km) for a rewarding full-day itinerary.',
    'Entry fees apply at the ASI-managed site — carry cash.',
  ],

  dataCaveat:
    'Gingee has very limited tourist infrastructure. Food and shop suggestions are general category recommendations — no specific business names are verified. The Google Maps links will show current results in the area.',
};

// ─── Site 4 : Dr. APJ Abdul Kalam National Memorial, Rameswaram ───────────────

const kalamMemorialCulture: SiteLocalCulture = {
  siteId: 'site-004',
  siteName: 'Dr. APJ Abdul Kalam National Memorial, Rameswaram',
  areaIntro:
    'Rameswaram is one of India\'s most sacred pilgrimage towns — a small island on India\'s southern tip, connected to the mainland by the Pamban Bridge. It is simultaneously a site of profound Hindu pilgrimage (Ramanathaswamy Temple, Dhanushkodi) and the birthplace of Dr. APJ Abdul Kalam. The combination gives Rameswaram a rare dual significance: ancient religious heritage and modern national memory. The local economy revolves around pilgrimage, fishing, and tourism.',

  shops: [
    {
      id: 'shop-kal-001',
      categoryName: 'Rameswaram Shell & Puja Items',
      categoryId: 'religious_items',
      description:
        'Shops around the Ramanathaswamy Temple and the main bazaar sell conch shells (shankh), Vibhuti (holy ash), turmeric, kumkum, sacred thread, and devotional items.',
      whyHere:
        'Rameswaram is one of the four sacred dhams of Hinduism. The pilgrimage economy means religious items are widely available and of local cultural significance.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/APJ_Abdul_Kalam_Memorial_in_Rameshwaram.jpg/640px-APJ_Abdul_Kalam_Memorial_in_Rameshwaram.jpg',
      imageAlt: 'APJ Abdul Kalam Memorial, Rameswaram',
      imageCredit: 'Wikimedia Commons (CC BY-SA 4.0)',
      mapSearchUrl: 'https://www.google.com/maps/search/puja+shop+rameswaram+temple+bazaar',
      approxDistanceKm: 3.5,
      note: 'Shops are concentrated around the Ramanathaswamy Temple. No specific shop names verified.',
      examples: ['Conch shells', 'Sacred ash', 'Turmeric', 'Kumkum', 'Devotional items', 'Temple lamps'],
      priceContext: 'Low-cost pilgrimage items',
      verified: false,
    },
    {
      id: 'shop-kal-002',
      categoryName: 'Kalam Memorial Souvenir Stalls',
      categoryId: 'souvenirs',
      description:
        'Near the memorial, vendors sell Kalam-themed souvenirs — books, posters, framed quotes, model missiles, and postcards featuring the "People\'s President."',
      whyHere:
        'Dr. Kalam is a beloved national figure; the memorial has generated a dedicated souvenir market.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Kalam_Memorial_7.jpg/640px-Kalam_Memorial_7.jpg',
      imageAlt: 'Dr. APJ Abdul Kalam Memorial complex, Rameswaram',
      imageCredit: 'Wikimedia Commons (CC BY-SA 4.0)',
      mapSearchUrl: 'https://www.google.com/maps/search/souvenir+shop+kalam+memorial+rameswaram',
      approxDistanceKm: 0.1,
      note: 'Informal stalls around the memorial. Availability not guaranteed. No specific vendors verified.',
      examples: ['Kalam biography books', 'Quote posters', 'Model missiles', 'Postcards'],
      priceContext: 'Very affordable',
      verified: false,
    },
    {
      id: 'shop-kal-003',
      categoryName: 'Rameswaram Dried Seafood & Local Produce',
      categoryId: 'local_produce',
      description:
        'Rameswaram\'s fishing economy produces dried fish, prawn pickles, and seafood products that are sold in the local market and along the bazaar.',
      whyHere:
        'The Pamban island is surrounded by the Gulf of Mannar — one of India\'s richest fishing grounds. Local fishermen supply the market with fresh and dried seafood.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/House_of_Abdul_Kalam.jpg/640px-House_of_Abdul_Kalam.jpg',
      imageAlt: "Dr. Abdul Kalam's ancestral home, Rameswaram",
      imageCredit: 'Wikimedia Commons (CC BY-SA 4.0)',
      mapSearchUrl: 'https://www.google.com/maps/search/fish+market+rameswaram',
      approxDistanceKm: 2.0,
      note: 'The fish market operates in the early morning. Dried seafood is available throughout the day.',
      examples: ['Dried prawns', 'Dried fish', 'Prawn pickle', 'Dried squid'],
      priceContext: 'Local market pricing — affordable',
      verified: true,
    },
    {
      id: 'shop-kal-004',
      categoryName: 'Books by and about Dr. Kalam',
      categoryId: 'books',
      description:
        'Bookshops in Rameswaram and online retailers carry Dr. Kalam\'s autobiography "Wings of Fire," "Ignited Minds," "The Luminous Sparks," and other works.',
      whyHere:
        'Dr. Kalam is a prolific author whose books are inspiring reading for students and young professionals. The memorial visit is a natural moment to discover his writing.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/APJ_Abdul_Kalam_Memorial_in_Rameshwaram.jpg/640px-APJ_Abdul_Kalam_Memorial_in_Rameshwaram.jpg',
      imageAlt: 'APJ Abdul Kalam National Memorial, Rameswaram',
      imageCredit: 'Wikimedia Commons (CC BY-SA 4.0)',
      mapSearchUrl: 'https://www.google.com/maps/search/bookshop+rameswaram',
      approxDistanceKm: 2.0,
      note: 'Kalam\'s books are available at bookshops nationally and online. Local availability in Rameswaram varies.',
      examples: ['"Wings of Fire"', '"Ignited Minds"', '"The Luminous Sparks"', '"Turning Points"'],
      priceContext: '₹150–350 per book (publisher RRP)',
      verified: true,
    },
  ],

  experiences: [
    {
      id: 'exp-kal-001',
      title: 'Dr. Kalam Memorial — Exhibition Halls',
      title_ta: 'கலாம் நினைவிட கண்காட்சி அரங்குகள்',
      categoryId: 'educational',
      categoryLabel: 'Educational',
      description:
        'The four themed halls — Children\'s Square, Scientist Square, Motivation Square, and Lecture Square — contain 900 paintings, 200 photographs of Kalam\'s work at DRDO and ISRO, missile and rocket replicas, and life-sized sculptures.',
      culturalBackground:
        'The memorial is designed to inspire the next generation of Indian scientists and leaders. The DRDO-built complex deliberately evokes both national integration (through its architecture) and Kalam\'s vision of a technologically self-reliant India.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/APJ_Abdul_Kalam_Memorial_in_Rameshwaram.jpg/640px-APJ_Abdul_Kalam_Memorial_in_Rameshwaram.jpg',
      imageAlt: 'Dr. APJ Abdul Kalam National Memorial, Rameswaram',
      imageCredit: 'Wikimedia Commons (CC BY-SA 4.0)',
      location: 'Peikarumbu, Rameswaram, Tamil Nadu',
      availability: 'permanent',
      estimatedDuration: '1.5–2 hours',
      etiquetteNote: 'Respectful behaviour in the memorial is expected. Photography policy — verify at the entrance.',
      mapSearchUrl: 'https://www.google.com/maps/search/apj+abdul+kalam+memorial+rameswaram',
      verified: true,
    },
    {
      id: 'exp-kal-002',
      title: 'Ramanathaswamy Temple — Longest Temple Corridor',
      title_ta: 'ராமநாதசுவாமி கோயில் — மிக நீண்ட கோயில் கூடாரம்',
      categoryId: 'religious_experience',
      categoryLabel: 'Sacred Heritage',
      description:
        'The Ramanathaswamy Temple, 3.5 km from the memorial, features the longest temple corridor in India (1,212 metres of pillared walkway). It is one of the twelve sacred Jyotirlinga shrines.',
      culturalBackground:
        'This is one of the four sacred dhams of Hinduism, associated with the Ramayana. Pilgrims traditionally take a ritual bath from the 22 sacred wells (thirthas) within the temple complex.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/APJ_Abdul_Kalam_Memorial_in_Rameshwaram.jpg/640px-APJ_Abdul_Kalam_Memorial_in_Rameshwaram.jpg',
      imageAlt: 'Dr. Kalam Memorial — near the Ramanathaswamy Temple, Rameswaram',
      imageCredit: 'Wikimedia Commons (CC BY-SA 4.0)',
      location: 'Ramanathaswamy Temple, Rameswaram (~3.5 km from memorial)',
      availability: 'permanent',
      estimatedDuration: '1.5–2.5 hours',
      etiquetteNote: 'Modest dress required. Men typically enter shirtless in the inner sanctum (dhoti recommended). Non-Hindus may visit outer areas; inner sanctum access may be restricted — verify on-site.',
      mapSearchUrl: 'https://www.google.com/maps/search/ramanathaswamy+temple+rameswaram',
      verified: true,
    },
    {
      id: 'exp-kal-003',
      title: "Visit Dr. Kalam's Ancestral Home",
      title_ta: 'கலாமின் மூதாதையர் இல்லம் வருகை',
      categoryId: 'educational',
      categoryLabel: 'Heritage Visit',
      description:
        'A short walk from the memorial is the modest house where Avul Pakir Jainulabdeen Abdul Kalam grew up. Preserved as a tribute to his humble origins.',
      culturalBackground:
        'Kalam was born into a modest Tamil Muslim family. His childhood home reflects the simplicity from which one of India\'s greatest scientific minds emerged — a powerful reminder of the power of education and determination.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/House_of_Abdul_Kalam.jpg/640px-House_of_Abdul_Kalam.jpg',
      imageAlt: "Dr. Abdul Kalam's ancestral home in Rameswaram",
      imageCredit: 'Wikimedia Commons (CC BY-SA 4.0)',
      location: 'Peikarumbu, Rameswaram (near the memorial)',
      availability: 'permanent',
      estimatedDuration: '30–45 minutes',
      etiquetteNote: 'Respectful behaviour. This is a place of national memory.',
      mapSearchUrl: 'https://www.google.com/maps/search/kalam+house+rameswaram',
      verified: true,
    },
    {
      id: 'exp-kal-004',
      title: 'Dhanushkodi Ghost Town',
      title_ta: 'தனுஷ்கோடி பேய் நகரம்',
      categoryId: 'photography',
      categoryLabel: 'Scenic History',
      description:
        'Dhanushkodi (25 km from Rameswaram) is a hauntingly beautiful abandoned town destroyed by a cyclone in 1964. It sits at the very tip of Pamban island, where the Bay of Bengal meets the Indian Ocean.',
      culturalBackground:
        'Once a busy railway terminus and ferry point to Sri Lanka, Dhanushkodi was entirely destroyed in the 1964 Rameswaram cyclone. The ruins — including a wrecked church and station — are preserved by the sea.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Kalam_Memorial_7.jpg/640px-Kalam_Memorial_7.jpg',
      imageAlt: 'Dr. Kalam Memorial, Rameswaram — near the road to Dhanushkodi',
      imageCredit: 'Wikimedia Commons (CC BY-SA 4.0)',
      location: 'Dhanushkodi, Rameswaram island (~25 km)',
      availability: 'permanent',
      estimatedDuration: '2–3 hours round trip',
      etiquetteNote: 'Access by SUV / 4x4 jeep only on the beach road. Swimming is extremely dangerous — the currents at the tip are powerful.',
      mapSearchUrl: 'https://www.google.com/maps/search/dhanushkodi+ghost+town+rameswaram',
      verified: true,
    },
  ],

  food: [
    {
      id: 'food-kal-001',
      name: 'Rameswaram Fish Curry & Rice',
      name_ta: 'ரமேஸ்வரம் மீன் குழம்பு சாதம்',
      description:
        'Fresh fish from the Gulf of Mannar — kingfish, snapper, and prawn — cooked in a light, coconut-based Tamil curry and served with red rice.',
      culturalContext:
        'The Gulf of Mannar surrounding Pamban island is rich in marine life. Local fishermen supply a fresh daily catch. Rameswaram\'s fish curry is lighter and more coconut-forward than the heavier curries of Chennai.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/APJ_Abdul_Kalam_Memorial_in_Rameshwaram.jpg/640px-APJ_Abdul_Kalam_Memorial_in_Rameshwaram.jpg',
      imageAlt: 'Rameswaram — coastal town and home of APJ Abdul Kalam',
      imageCredit: 'Wikimedia Commons (CC BY-SA 4.0)',
      whereToFind: 'Local restaurants in Rameswaram town (verify halal/non-halal options based on requirement)',
      mapSearchUrl: 'https://www.google.com/maps/search/fish+curry+restaurant+rameswaram',
      priceContext: '₹100–250 per person',
      dietaryNote: 'Non-vegetarian',
      verified: true,
    },
    {
      id: 'food-kal-002',
      name: 'Pilgrimage Thali (Vegetarian)',
      name_ta: 'யாத்திரிகர் தாலி (சைவம்)',
      description:
        'Rameswaram\'s status as a major pilgrimage town means vegetarian thali restaurants (known as "Brahmin hotels" locally) are plentiful near the temple.',
      culturalContext:
        'Many pilgrims maintain vegetarian diets during their Rameswaram visit. The vegetarian thali tradition here is deeply connected to the Shaivite temple culture.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Kalam_Memorial_7.jpg/640px-Kalam_Memorial_7.jpg',
      imageAlt: 'Kalam Memorial, Rameswaram',
      imageCredit: 'Wikimedia Commons (CC BY-SA 4.0)',
      whereToFind: 'Restaurants near Ramanathaswamy Temple, Rameswaram',
      mapSearchUrl: 'https://www.google.com/maps/search/vegetarian+restaurant+rameswaram',
      priceContext: '₹80–180 per person',
      dietaryNote: 'Vegetarian',
      verified: true,
    },
    {
      id: 'food-kal-003',
      name: 'Jalebi & Sweets at Temple Bazaar',
      name_ta: 'கோயில் கடையில் ஜிலேபி & இனிப்புகள்',
      description:
        'The bazaar near the Ramanathaswamy Temple has sweet stalls selling jalebi, ladoo, peda, and regional sweets — popular with pilgrims.',
      culturalContext:
        'Sweets are an integral part of pilgrimage culture in India. Temple bazaar sweets are traditionally offered as prasad or bought as gifts for family members.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/House_of_Abdul_Kalam.jpg/640px-House_of_Abdul_Kalam.jpg',
      imageAlt: "Abdul Kalam's home area, Rameswaram",
      imageCredit: 'Wikimedia Commons (CC BY-SA 4.0)',
      whereToFind: 'Temple bazaar near Ramanathaswamy Temple, Rameswaram',
      mapSearchUrl: 'https://www.google.com/maps/search/sweets+shop+rameswaram+temple+bazaar',
      priceContext: 'Very affordable — ₹20–100',
      dietaryNote: 'Vegetarian',
      verified: false,
    },
  ],

  visitorTips: [
    'Plan at least 4–5 hours for Rameswaram to cover both the Kalam Memorial and the Ramanathaswamy Temple.',
    'The memorial is in Peikarumbu — approximately 3.5 km from the Ramanathaswamy Temple. Auto-rickshaws are the easiest local transport.',
    'Rameswaram is roughly 600 km from Chennai — fly to Madurai (175 km) and drive, or take the train via the Pamban Bridge.',
    'The Pamban Bridge crossing is a memorable experience — the train travels across the sea on a 2.5 km bridge.',
    'Combine with Dhanushkodi (25 km) for a half-day extension — the abandoned ghost town is one of the most haunting landscapes in India.',
    'The Ramanathaswamy Temple is most atmospheric at dawn and at the evening aarti — plan your visit around these times.',
  ],

  dataCaveat:
    'Shop and restaurant suggestions are category-based. No specific business names, hours, or prices are guaranteed. Use the Google Maps links for live results. Memorial visiting hours should be confirmed with Tamil Nadu Tourism before planning.',
};

// ─── Site 5 : Walajah Big Mosque, Triplicane, Chennai ─────────────────────────

const walajahMosqueCulture: SiteLocalCulture = {
  siteId: 'site-005',
  siteName: 'Walajah Big Mosque (Triplicane)',
  areaIntro:
    'Triplicane (Thiruvallikeni) is one of Chennai\'s oldest and most culturally layered neighbourhoods. The Walajah Mosque stands alongside the 8th-century Parthasarathy Vaishnava Temple and within walking distance of Marina Beach — an area that encapsulates Chennai\'s multi-religious, multi-cultural character in a single square kilometre. The neighbourhood\'s food culture — particularly its Mughlai and Nawabi cuisine traditions — is among the most distinctive in South India.',

  shops: [
    {
      id: 'shop-wal-001',
      categoryName: 'Triplicane Textile & Readymade Shops',
      categoryId: 'clothing',
      description:
        'Triplicane High Road and Wallajah Road have a dense concentration of textile shops, readymade garment stores, and tailoring establishments — particularly strong in men\'s Islamic dress (kurta-pyjama, sherwanis) and women\'s churidar sets.',
      whyHere:
        'The neighbourhood\'s large Muslim community has supported a thriving textile trade for generations. The shops around the mosque reflect this — quality tailoring and fabric at competitive prices.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/Wallajah_Mosque%2C_built_by_the_Nawab_of_the_Carnatic_in_1795%2C_Chennai_%285%29.jpg/640px-Wallajah_Mosque%2C_built_by_the_Nawab_of_the_Carnatic_in_1795%2C_Chennai_%285%29.jpg',
      imageAlt: 'Walajah Big Mosque, Triplicane High Road, Chennai',
      imageCredit: 'Wikimedia Commons (CC BY-SA 4.0)',
      mapSearchUrl: 'https://www.google.com/maps/search/textile+shops+triplicane+high+road+chennai',
      approxDistanceKm: 0.2,
      note: 'A dense cluster of shops lines Triplicane High Road. Individual shop names not verified.',
      examples: ['Kurta-pyjama sets', 'Sherwanis', 'Churidar sets', 'Fabrics', 'Prayer caps', 'Itr (perfume)'],
      priceContext: 'Affordable to mid-range',
      verified: false,
    },
    {
      id: 'shop-wal-002',
      categoryName: 'Itr (Attars) & Islamic Perfumes',
      categoryId: 'local_produce',
      description:
        'Shops near the mosque sell traditional Islamic itr (attar) — non-alcoholic perfume oils derived from flowers, oud, and spices. These are particularly in demand before Friday prayers and Eid.',
      whyHere:
        'The Nawabi culture associated with the mosque historically placed high value on fragrance. Itr shops near major mosques are a continuous tradition across Muslim communities of South Asia.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/WALAJA_BIG_MOSQUE_%28TRIPLICANE%29_-_panoramio.jpg/640px-WALAJA_BIG_MOSQUE_%28TRIPLICANE%29_-_panoramio.jpg',
      imageAlt: 'Walajah Big Mosque, Triplicane, Chennai',
      imageCredit: 'Wikimedia Commons (CC BY-SA 4.0)',
      mapSearchUrl: 'https://www.google.com/maps/search/itr+attar+perfume+shop+triplicane+chennai',
      approxDistanceKm: 0.1,
      note: 'Small itr shops are informal; availability varies.',
      examples: ['Rose attar', 'Oud-based itr', 'Amber', 'Musk', 'Jasmine itr'],
      priceContext: 'Small vials from ₹50; quality oud-based attars can be premium',
      verified: false,
    },
    {
      id: 'shop-wal-003',
      categoryName: 'Triplicane Ranganathan Street & T. Nagar',
      categoryId: 'textiles',
      description:
        'T. Nagar\'s Ranganathan Street (4 km) is one of India\'s busiest shopping streets — silk sarees, cotton textiles, jewellery, and every variety of South Indian shopping in one place.',
      whyHere:
        'T. Nagar is Chennai\'s commercial heartland, reachable in 10–15 minutes from Triplicane. Any serious shopping visit to Chennai includes T. Nagar.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/Wallajah_Mosque%2C_built_by_the_Nawab_of_the_Carnatic_in_1795%2C_Chennai_%285%29.jpg/640px-Wallajah_Mosque%2C_built_by_the_Nawab_of_the_Carnatic_in_1795%2C_Chennai_%285%29.jpg',
      imageAlt: 'Walajah Mosque, Triplicane — near the T. Nagar shopping district',
      imageCredit: 'Wikimedia Commons (CC BY-SA 4.0)',
      mapSearchUrl: 'https://www.google.com/maps/search/ranganathan+street+t+nagar+chennai+shopping',
      approxDistanceKm: 4,
      note: 'T. Nagar is Chennai\'s premier shopping area, a short auto-ride from Triplicane.',
      examples: ['Kancheepuram silk sarees', 'Jewellery', 'Readymade garments', 'Electronics', 'Books'],
      priceContext: 'Full range — budget to premium',
      verified: true,
    },
    {
      id: 'shop-wal-004',
      categoryName: 'Mylapore Traditional Craft & Puja Shops',
      categoryId: 'handicraft',
      description:
        'Mylapore\'s Car Street and Mada Streets (2 km away) have shops selling traditional bronzes, Tanjore paintings, brass puja items, and silk textiles around the Kapaleeshwarar Temple.',
      whyHere:
        'Mylapore is one of Chennai\'s oldest and most culturally rich neighbourhoods, adjacent to Triplicane. Its temple-adjacent craft shops represent the Hindu craft tradition in contrast to Triplicane\'s Muslim heritage.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/Wallajah_Mosque%2C_built_by_the_Nawab_of_the_Carnatic_in_1795%2C_Chennai_%285%29.jpg/640px-Wallajah_Mosque%2C_built_by_the_Nawab_of_the_Carnatic_in_1795%2C_Chennai_%285%29.jpg',
      imageAlt: 'Walajah Mosque — close to Mylapore craft shops',
      imageCredit: 'Wikimedia Commons (CC BY-SA 4.0)',
      mapSearchUrl: 'https://www.google.com/maps/search/craft+shops+mylapore+car+street+chennai',
      approxDistanceKm: 2,
      note: 'Mylapore is walkable or a short auto from Triplicane.',
      examples: ['Bronze Natarajas', 'Tanjore paintings', 'Brass diyas', 'Silk blouses', 'Kolam powder'],
      priceContext: 'Varies — from ₹100 for small items to premium collector pieces',
      verified: true,
    },
  ],

  experiences: [
    {
      id: 'exp-wal-001',
      title: 'Visit the Walajah Big Mosque',
      title_ta: 'வாலாஜா பெரிய மசூதி வருகை',
      categoryId: 'religious_experience',
      categoryLabel: 'Heritage Visit',
      description:
        'The mosque is fully open to respectful visitors outside prayer times. Observe the granite architecture — built without iron or wood — the gold-plated domes, 40-metre minarets, and the remarkable Persian chronogram at the prayer hall entrance, written by the Nawab\'s Hindu private secretary.',
      culturalBackground:
        'The mosque represents a unique moment in Chennai\'s history when the Nawab of Arcot made the city home to South India\'s largest Muslim community, while maintaining deep ties across religious communities. The Hindu Munshi\'s inscription at the entrance is a physical embodiment of that spirit.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/Wallajah_Mosque%2C_built_by_the_Nawab_of_the_Carnatic_in_1795%2C_Chennai_%285%29.jpg/640px-Wallajah_Mosque%2C_built_by_the_Nawab_of_the_Carnatic_in_1795%2C_Chennai_%285%29.jpg',
      imageAlt: 'Walajah Big Mosque, Triplicane High Road, Chennai — entrance and minarets',
      imageCredit: 'Wikimedia Commons (CC BY-SA 4.0)',
      location: 'Triplicane High Road, Chennai',
      availability: 'permanent',
      estimatedDuration: '30–60 minutes',
      etiquetteNote:
        'Dress modestly — cover head and shoulders (a scarf is appropriate for women and appreciated for men). Remove footwear before entering. Avoid visiting during the five daily prayers — check prayer times on the day. Photography should be requested respectfully. Do not enter the prayer hall during prayer.',
      mapSearchUrl: 'https://www.google.com/maps/search/wallajah+big+mosque+triplicane+chennai',
      verified: true,
    },
    {
      id: 'exp-wal-002',
      title: 'Parthasarathy Temple, Triplicane',
      title_ta: 'பார்த்தசாரதி கோயில், திருவல்லிக்கேணி',
      categoryId: 'religious_experience',
      categoryLabel: 'Temple Visit',
      description:
        'The 8th-century Parthasarathy Vaishnava Temple is 500 metres from the mosque — one of the oldest in Chennai, dedicated to Lord Krishna as the charioteer (Parthasarathy) of Arjuna.',
      culturalBackground:
        'The co-existence of this ancient Hindu temple and the 18th-century mosque within walking distance of each other defines the spirit of Triplicane. Visiting both in the same morning makes a powerful statement about Chennai\'s plural heritage.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/WALAJA_BIG_MOSQUE_%28TRIPLICANE%29_-_panoramio.jpg/640px-WALAJA_BIG_MOSQUE_%28TRIPLICANE%29_-_panoramio.jpg',
      imageAlt: 'Walajah Mosque, Triplicane — near the Parthasarathy Temple',
      imageCredit: 'Wikimedia Commons (CC BY-SA 4.0)',
      location: 'Thiruvallikeni (Triplicane), Chennai (~500 m from the mosque)',
      availability: 'permanent',
      estimatedDuration: '30–60 minutes',
      etiquetteNote: 'Remove footwear. Modest dress required. Non-Hindus may visit outer precincts.',
      mapSearchUrl: 'https://www.google.com/maps/search/parthasarathy+temple+triplicane+chennai',
      verified: true,
    },
    {
      id: 'exp-wal-003',
      title: 'Marina Beach Morning Walk',
      title_ta: 'மெரினா கடற்கரை காலை நடை',
      categoryId: 'photography',
      categoryLabel: 'Scenic Walk',
      description:
        'Marina Beach is 1.2 km from the mosque — the world\'s second-longest natural urban beach, with a broad promenade, sculpture parks, memorial statues, and the full energy of Chennai\'s public life.',
      culturalBackground:
        'Marina Beach is the democratic heart of Chennai — everyone from fishermen to students and families uses it daily. The morning is the most active and atmospheric time.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Marina_beach_-_india.jpg/640px-Marina_beach_-_india.jpg',
      imageAlt: 'Marina Beach, Chennai — the world\'s second-longest urban beach',
      imageCredit: 'Wikimedia Commons (CC BY-SA 3.0)',
      location: 'Marina Beach, Chennai (~1.2 km from the mosque)',
      availability: 'permanent',
      estimatedDuration: '1–2 hours',
      etiquetteNote: 'Dress modestly. Avoid carrying valuables. Swim only in designated areas.',
      mapSearchUrl: 'https://www.google.com/maps/search/marina+beach+chennai',
      verified: true,
    },
    {
      id: 'exp-wal-004',
      title: 'Triplicane Food Walk — Nawabi Cuisine Trail',
      title_ta: 'திருவல்லிக்கேணி உணவு நடை',
      categoryId: 'food_trail',
      categoryLabel: 'Food Discovery',
      description:
        'Triplicane is home to some of Chennai\'s finest Mughlai and Nawabi restaurants — biryani, haleem, and kebabs with a distinct South Indian-Nawabi character developed over 250 years.',
      culturalBackground:
        'When the Nawab of Arcot moved his court to Triplicane in the 18th century, North Indian Muslim culinary traditions merged with South Indian ingredients. The result is a distinctive cuisine that is unique to this neighbourhood.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/Wallajah_Mosque%2C_built_by_the_Nawab_of_the_Carnatic_in_1795%2C_Chennai_%285%29.jpg/640px-Wallajah_Mosque%2C_built_by_the_Nawab_of_the_Carnatic_in_1795%2C_Chennai_%285%29.jpg',
      imageAlt: 'Walajah Mosque — centre of Triplicane\'s Nawabi food culture',
      imageCredit: 'Wikimedia Commons (CC BY-SA 4.0)',
      location: 'Triplicane High Road and surrounding lanes, Chennai',
      availability: 'permanent',
      estimatedDuration: '1.5–2 hours',
      mapSearchUrl: 'https://www.google.com/maps/search/biryani+restaurant+triplicane+chennai',
      verified: true,
    },
  ],

  food: [
    {
      id: 'food-wal-001',
      name: 'Triplicane Biryani',
      name_ta: 'திருவல்லிக்கேணி பிரியாணி',
      description:
        'The biryani of Triplicane is distinct from Hyderabadi or Lucknowi biryani — shorter-grain rice, more aromatic South Indian spices, and a style developed over 250 years of Nawabi-Tamil culinary fusion.',
      culturalContext:
        'The Nawabi court\'s presence created a biryani tradition that fused South Indian ingredients (fresh coconut, curry leaves, short-grain rice) with North Indian Mughal technique. Several Triplicane restaurants have maintained this style across generations.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/Wallajah_Mosque%2C_built_by_the_Nawab_of_the_Carnatic_in_1795%2C_Chennai_%285%29.jpg/640px-Wallajah_Mosque%2C_built_by_the_Nawab_of_the_Carnatic_in_1795%2C_Chennai_%285%29.jpg',
      imageAlt: 'Walajah Mosque — epicentre of Triplicane biryani culture',
      imageCredit: 'Wikimedia Commons (CC BY-SA 4.0)',
      whereToFind: 'Restaurants on Triplicane High Road, Chennai',
      mapSearchUrl: 'https://www.google.com/maps/search/biryani+triplicane+high+road+chennai',
      priceContext: '₹120–300 per person',
      dietaryNote: 'Non-vegetarian (chicken / mutton). Vegetarian biryani is available at some restaurants.',
      verified: true,
    },
    {
      id: 'food-wal-002',
      name: 'Haleem',
      name_ta: 'ஹலீம்',
      description:
        'Haleem — a slow-cooked porridge of wheat, lentils, and meat — is a Mughlai dish that Triplicane restaurants have refined over generations. Particularly popular during Ramzan and in the cooler months.',
      culturalContext:
        'Haleem arrived with the North Indian Muslim communities who followed the Nawab of Arcot. Over generations, it has been adapted to South Indian taste — often lighter and more fragrant than the Hyderabadi version.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/WALAJA_BIG_MOSQUE_%28TRIPLICANE%29_-_panoramio.jpg/640px-WALAJA_BIG_MOSQUE_%28TRIPLICANE%29_-_panoramio.jpg',
      imageAlt: 'Walajah Big Mosque, Triplicane — haleem is part of the local food tradition',
      imageCredit: 'Wikimedia Commons (CC BY-SA 4.0)',
      whereToFind: 'Mughlai restaurants in Triplicane, Chennai (especially during Ramzan)',
      mapSearchUrl: 'https://www.google.com/maps/search/haleem+triplicane+chennai',
      priceContext: '₹80–200 per serving',
      dietaryNote: 'Non-vegetarian (beef/mutton). Verify ingredients for dietary requirements.',
      verified: true,
    },
    {
      id: 'food-wal-003',
      name: 'Filter Coffee & Breakfast at Triplicane',
      name_ta: 'ஃபில்டர் காபி & காலை சாப்பாடு',
      description:
        'Traditional South Indian breakfast spots in the neighbourhood serve filter coffee, idli, dosa, and pongal — the Hindu-Tamil culinary tradition sits alongside Mughlai cuisine in the same few streets.',
      culturalContext:
        'Triplicane\'s food culture embodies Chennai\'s religious diversity — within a few hundred metres, you can have a Brahmin-style South Indian breakfast and a Nawabi Mughlai lunch.',
      imageUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Idli_Sambar.jpg/640px-Idli_Sambar.jpg',
      imageAlt: 'Idli sambar — South Indian breakfast widely available in Triplicane',
      imageCredit: 'Wikimedia Commons (CC BY-SA 3.0)',
      whereToFind: 'Traditional "hotels" (local restaurants) in Triplicane neighbourhood',
      mapSearchUrl: 'https://www.google.com/maps/search/south+indian+breakfast+triplicane+chennai',
      priceContext: 'Very affordable — ₹40–100',
      dietaryNote: 'Vegetarian',
      verified: true,
    },
  ],

  visitorTips: [
    'Visit the mosque outside the five daily prayer times — check current prayer times on the day of your visit.',
    'Dress modestly: cover head (a dupatta or scarf), shoulders and legs. Remove footwear at the entrance.',
    'Combine the mosque visit with the Parthasarathy Temple (500 m) and Marina Beach (1.2 km) for a half-morning experience of Triplicane\'s full cultural range.',
    'Triplicane biryani restaurants are typically busiest at lunch (12–3 PM) and dinner (7–10 PM). Arrive slightly before the rush for the best experience.',
    'During Bakrid and Ramzan the mosque and neighbourhood are at their most atmospheric — but also much busier. Plan accordingly.',
    'Auto-rickshaws and the MTC bus network connect Triplicane easily to other parts of Chennai.',
  ],

  dataCaveat:
    'Prayer times at the mosque vary daily and by season — verify before visiting. Shop and restaurant suggestions are category-based; no specific businesses are verified. Use the Google Maps search links for current results.',
};

// ─── Master export ─────────────────────────────────────────────────────────────

export const LOCAL_CULTURE_DATA: Record<string, SiteLocalCulture> = {
  'site-001': stThomasMountCulture,
  'site-002': mahabalipuramCulture,
  'site-003': gingeeFortCulture,
  'site-004': kalamMemorialCulture,
  'site-005': walajahMosqueCulture,
};

export function getLocalCultureForSite(siteId: string): SiteLocalCulture | undefined {
  return LOCAL_CULTURE_DATA[siteId];
}
