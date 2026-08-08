import { TownData, TownCluster, SameRoomDifferentLeaseItem, DocumentChecklistItem, RoadmapStep } from '../types';

export const HDB_CLUSTERS: TownCluster[] = [
  {
    id: 'cluster-1',
    title: 'Cluster 1: Central & Prime Mature Estates',
    badge: 'Premium & High Capital Gains',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950 dark:text-amber-300 dark:border-amber-800',
    description: 'Centralized location, top-tier connectivity, vibrant culture, but higher entry prices and shorter remaining lease on older resale blocks.',
    keyTraits: [
      'Median Resale 3-Room: S$460,000 - S$680,000',
      'High price/sqft (S$650 - S$1,100/psf)',
      'Substantial Plus / Prime Classification under new 2024+ framework',
      'Excellent MRT connectivity (3+ lines within 10 mins walk)'
    ],
    recommendedFor: 'Singles with higher monthly income (>S$6,000) or strong CPF OA balances prioritizing location and city proximity.',
    towns: ['Bishan', 'Bukit Merah', 'Central Area', 'Clementi', 'Kallang/Whampoa', 'Marine Parade', 'Queenstown', 'Toa Payoh']
  },
  {
    id: 'cluster-2',
    title: 'Cluster 2: Established Suburban Mature Towns',
    badge: 'Balanced & High Amenity',
    badgeColor: 'bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-950 dark:text-blue-300 dark:border-blue-800',
    description: 'Well-established residential hubs with balanced amenities, regional town centres, healthcare facilities, and wide mix of lease ages.',
    keyTraits: [
      'Median Resale 3-Room: S$390,000 - S$480,000',
      'Moderate price/sqft (S$520 - S$680/psf)',
      'Rich food centres, polyclinics, malls, and established bus networks',
      'Good mix of 50-year and 85-year remaining leases'
    ],
    recommendedFor: 'Singles seeking established neighborhoods with rich amenities and moderate resale pricing.',
    towns: ['Ang Mo Kio', 'Bedok', 'Geylang', 'Hougang', 'Serangoon', 'Tampines']
  },
  {
    id: 'cluster-3',
    title: 'Cluster 3: Emerging High-Growth Waterfront Towns',
    badge: 'Fresh Leases & Future Upside',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-950 dark:text-emerald-300 dark:border-emerald-800',
    description: 'Modern, high-density waterfront developments with young lease profiles (>80-90 years), smart eco-town features, and strong BTO 2-room Flexi supply.',
    keyTraits: [
      'Median Resale 3-Room: S$380,000 - S$440,000',
      'Fresh remaining leases (80 to 95+ years)',
      'High concentration of BTO 2-room Flexi applications for Singles 35+',
      'Digital infrastructure and waterfront recreational hubs'
    ],
    recommendedFor: 'Singles prioritizing long remaining lease duration (full CPF OA usage to age 95) and modern estate layouts.',
    towns: ['Punggol', 'Sengkang', 'Sembawang', 'Woodlands']
  },
  {
    id: 'cluster-4',
    title: 'Cluster 4: Value & Budget-Friendly Non-Mature Towns',
    badge: 'Max Grant Utility & Low Entry Price',
    badgeColor: 'bg-purple-100 text-purple-800 border-purple-300 dark:bg-purple-950 dark:text-purple-300 dark:border-purple-800',
    description: 'Accessible non-mature towns offering the lowest price barrier, maximizing the coverage of CPF Housing Grants for Singles.',
    keyTraits: [
      'Median Resale 3-Room: S$320,000 - S$380,000',
      'Low price/sqft (S$420 - S$520/psf)',
      'Maximizes impact of S$40,000 EHG + S$40,000 Single Grant',
      'Spacious layouts with accessible MRT/LRT feeders'
    ],
    recommendedFor: 'First-time Single buyers with monthly income under S$5,000 aiming for minimal out-of-pocket cash outlay.',
    towns: ['Bukit Batok', 'Bukit Panjang', 'Choa Chu Kang', 'Jurong East', 'Jurong West', 'Yishun']
  }
];

export const HDB_TOWNS: TownData[] = [
  {
    id: 'ang-mo-kio',
    name: 'Ang Mo Kio',
    region: 'Central',
    estateCategory: 'Mature',
    classification2024: 'Standard',
    clusterId: 'cluster-2',
    medianPrices: { '2-room': 295000, '3-room': 390000, '4-room': 560000, '5-room': 710000 },
    pricePerSqft: 580,
    avgRemainingLease: 58,
    connectivityScore: 8.5,
    amenityScore: 9.0,
    mrtLines: ['NSL (Red)', 'CRL (Cross Island)'],
    description: 'Iconic mature town in Central Region featuring Hub, AMK Hub, regional parks, and established food centers.',
    popularForSingles: true
  },
  {
    id: 'bedok',
    name: 'Bedok',
    region: 'East',
    estateCategory: 'Mature',
    classification2024: 'Standard',
    clusterId: 'cluster-2',
    medianPrices: { '2-room': 305000, '3-room': 385000, '4-room': 520000, '5-room': 680000 },
    pricePerSqft: 560,
    avgRemainingLease: 56,
    connectivityScore: 8.2,
    amenityScore: 8.8,
    mrtLines: ['EWL (Green)', 'DTL (Blue)', 'TEL (Brown)'],
    description: 'Largest residential town in the East with Heartbeat@Bedok, hawker havens, and coastal proximity.',
    popularForSingles: true
  },
  {
    id: 'bishan',
    name: 'Bishan',
    region: 'Central',
    estateCategory: 'Mature',
    classification2024: 'Plus',
    clusterId: 'cluster-1',
    medianPrices: { '2-room': 360000, '3-room': 490000, '4-room': 690000, '5-room': 890000 },
    pricePerSqft: 720,
    avgRemainingLease: 66,
    connectivityScore: 9.2,
    amenityScore: 9.1,
    mrtLines: ['NSL (Red)', 'CCL (Yellow)'],
    description: 'Prime central location with Junction 8, Bishan-Ang Mo Kio Park, and reputable schools.',
    popularForSingles: true
  },
  {
    id: 'bukit-batok',
    name: 'Bukit Batok',
    region: 'West',
    estateCategory: 'Non-Mature',
    classification2024: 'Standard',
    clusterId: 'cluster-4',
    medianPrices: { '2-room': 265000, '3-room': 350000, '4-room': 490000, '5-room': 640000 },
    pricePerSqft: 490,
    avgRemainingLease: 68,
    connectivityScore: 7.8,
    amenityScore: 8.0,
    mrtLines: ['NSL (Red)', 'JRL (Jurong Region)'],
    description: 'Tranquil Western town adjacent to Little Guilin and West Mall, offering high value per square foot.',
    popularForSingles: true
  },
  {
    id: 'bukit-merah',
    name: 'Bukit Merah',
    region: 'Central',
    estateCategory: 'Mature',
    classification2024: 'Prime',
    clusterId: 'cluster-1',
    medianPrices: { '2-room': 380000, '3-room': 510000, '4-room': 780000, '5-room': 920000 },
    pricePerSqft: 790,
    avgRemainingLease: 62,
    connectivityScore: 9.5,
    amenityScore: 9.3,
    mrtLines: ['EWL (Green)', 'TEL (Brown)', 'CCL (Yellow)'],
    description: 'City-fringe powerhouse encompassing Tiong Bahru, Telok Blangah, and Alexandra.',
    popularForSingles: true
  },
  {
    id: 'bukit-panjang',
    name: 'Bukit Panjang',
    region: 'West',
    estateCategory: 'Non-Mature',
    classification2024: 'Standard',
    clusterId: 'cluster-4',
    medianPrices: { '2-room': 270000, '3-room': 360000, '4-room': 495000, '5-room': 620000 },
    pricePerSqft: 480,
    avgRemainingLease: 72,
    connectivityScore: 7.9,
    amenityScore: 7.9,
    mrtLines: ['DTL (Blue)', 'BPLRT'],
    description: 'Direct Downtown Line connectivity to the city, Hillion Mall, and Bukit Timah Nature Reserve access.',
    popularForSingles: false
  },
  {
    id: 'central-area',
    name: 'Central Area',
    region: 'Central',
    estateCategory: 'Mature',
    classification2024: 'Prime',
    clusterId: 'cluster-1',
    medianPrices: { '2-room': 420000, '3-room': 620000, '4-room': 890000, '5-room': 1050000 },
    pricePerSqft: 980,
    avgRemainingLease: 68,
    connectivityScore: 9.9,
    amenityScore: 9.8,
    mrtLines: ['NSL', 'EWL', 'DTL', 'NEL', 'TEL'],
    description: 'Downtown core housing including Pinnacle@Duxton and Rochor Prime flats.',
    popularForSingles: false
  },
  {
    id: 'choa-chu-kang',
    name: 'Choa Chu Kang',
    region: 'West',
    estateCategory: 'Non-Mature',
    classification2024: 'Standard',
    clusterId: 'cluster-4',
    medianPrices: { '2-room': 260000, '3-room': 345000, '4-room': 480000, '5-room': 590000 },
    pricePerSqft: 460,
    avgRemainingLease: 71,
    connectivityScore: 7.5,
    amenityScore: 7.8,
    mrtLines: ['NSL (Red)', 'JRL (Jurong Region)'],
    description: 'Affordable Western neighborhood with Lot One Shoppers’ Mall and nature parks.',
    popularForSingles: false
  },
  {
    id: 'clementi',
    name: 'Clementi',
    region: 'West',
    estateCategory: 'Mature',
    classification2024: 'Plus',
    clusterId: 'cluster-1',
    medianPrices: { '2-room': 340000, '3-room': 475000, '4-room': 680000, '5-room': 830000 },
    pricePerSqft: 710,
    avgRemainingLease: 63,
    connectivityScore: 8.8,
    amenityScore: 9.0,
    mrtLines: ['EWL (Green)', 'CRL (Cross Island)'],
    description: 'Educational hub near NUS, SIM, and One-North R&D precinct.',
    popularForSingles: true
  },
  {
    id: 'geylang',
    name: 'Geylang',
    region: 'Central',
    estateCategory: 'Mature',
    classification2024: 'Plus',
    clusterId: 'cluster-2',
    medianPrices: { '2-room': 320000, '3-room': 410000, '4-room': 620000, '5-room': 760000 },
    pricePerSqft: 640,
    avgRemainingLease: 55,
    connectivityScore: 8.9,
    amenityScore: 8.7,
    mrtLines: ['EWL (Green)', 'CCL (Yellow)', 'DTL (Blue)'],
    description: 'Vibrant east-central town encompassing Paya Lebar Quarter (PLQ) commercial precinct.',
    popularForSingles: true
  },
  {
    id: 'hougang',
    name: 'Hougang',
    region: 'North-East',
    estateCategory: 'Non-Mature',
    classification2024: 'Standard',
    clusterId: 'cluster-2',
    medianPrices: { '2-room': 285000, '3-room': 375000, '4-room': 510000, '5-room': 650000 },
    pricePerSqft: 520,
    avgRemainingLease: 67,
    connectivityScore: 8.0,
    amenityScore: 8.4,
    mrtLines: ['NEL (Purple)', 'CRL (Cross Island)'],
    description: 'Heartland community with Hougang Mall, Central Park, and upcoming Cross Island Line exchange.',
    popularForSingles: true
  },
  {
    id: 'jurong-east',
    name: 'Jurong East',
    region: 'West',
    estateCategory: 'Mature',
    classification2024: 'Plus',
    clusterId: 'cluster-4',
    medianPrices: { '2-room': 290000, '3-room': 380000, '4-room': 525000, '5-room': 680000 },
    pricePerSqft: 550,
    avgRemainingLease: 59,
    connectivityScore: 9.0,
    amenityScore: 9.4,
    mrtLines: ['EWL (Green)', 'NSL (Red)', 'JRL (Jurong Region)'],
    description: 'Singapore’s 2nd Central Business District (Jurong Lake District) with Westgate, JEM, and IMM.',
    popularForSingles: true
  },
  {
    id: 'jurong-west',
    name: 'Jurong West',
    region: 'West',
    estateCategory: 'Non-Mature',
    classification2024: 'Standard',
    clusterId: 'cluster-4',
    medianPrices: { '2-room': 255000, '3-room': 340000, '4-room': 470000, '5-room': 580000 },
    pricePerSqft: 450,
    avgRemainingLease: 70,
    connectivityScore: 7.6,
    amenityScore: 8.0,
    mrtLines: ['EWL (Green)', 'JRL (Jurong Region)'],
    description: 'Budget-friendly town host to Jurong Point Mall and NTU.',
    popularForSingles: true
  },
  {
    id: 'kallang-whampoa',
    name: 'Kallang/Whampoa',
    region: 'Central',
    estateCategory: 'Mature',
    classification2024: 'Prime',
    clusterId: 'cluster-1',
    medianPrices: { '2-room': 370000, '3-room': 485000, '4-room': 730000, '5-room': 870000 },
    pricePerSqft: 760,
    avgRemainingLease: 60,
    connectivityScore: 9.3,
    amenityScore: 9.2,
    mrtLines: ['NEL (Purple)', 'EWL (Green)', 'DTL (Blue)'],
    description: 'Near Sports Hub and Kallang River, offering high city proximity.',
    popularForSingles: true
  },
  {
    id: 'pasir-ris',
    name: 'Pasir Ris',
    region: 'East',
    estateCategory: 'Non-Mature',
    classification2024: 'Standard',
    clusterId: 'cluster-2',
    medianPrices: { '2-room': 290000, '3-room': 385000, '4-room': 530000, '5-room': 660000 },
    pricePerSqft: 510,
    avgRemainingLease: 68,
    connectivityScore: 7.8,
    amenityScore: 8.2,
    mrtLines: ['EWL (Green)', 'CRL (Cross Island)'],
    description: 'Coastal resort town with Pasir Ris Beach Park, Downtown East, and new integrated transport hub.',
    popularForSingles: false
  },
  {
    id: 'punggol',
    name: 'Punggol',
    region: 'North-East',
    estateCategory: 'Non-Mature',
    classification2024: 'Standard',
    clusterId: 'cluster-3',
    medianPrices: { '2-room': 310000, '3-room': 420000, '4-room': 570000, '5-room': 690000 },
    pricePerSqft: 610,
    avgRemainingLease: 88,
    connectivityScore: 8.2,
    amenityScore: 8.6,
    mrtLines: ['NEL (Purple)', 'Punggol LRT', 'CRL'],
    description: 'Singapore’s premier Digital District & eco-town with Waterway Point and Coney Island.',
    popularForSingles: true
  },
  {
    id: 'queenstown',
    name: 'Queenstown',
    region: 'Central',
    estateCategory: 'Mature',
    classification2024: 'Prime',
    clusterId: 'cluster-1',
    medianPrices: { '2-room': 390000, '3-room': 530000, '4-room': 820000, '5-room': 980000 },
    pricePerSqft: 820,
    avgRemainingLease: 65,
    connectivityScore: 9.6,
    amenityScore: 9.4,
    mrtLines: ['EWL (Green)', 'TEL (Brown)'],
    description: 'Singapore’s oldest satellite town, famous for Dawson SkyVille and Alexandra Canal park connectors.',
    popularForSingles: true
  },
  {
    id: 'sembalwang',
    name: 'Sembawang',
    region: 'North',
    estateCategory: 'Non-Mature',
    classification2024: 'Standard',
    clusterId: 'cluster-3',
    medianPrices: { '2-room': 250000, '3-room': 335000, '4-room': 460000, '5-room': 560000 },
    pricePerSqft: 450,
    avgRemainingLease: 82,
    connectivityScore: 7.2,
    amenityScore: 7.6,
    mrtLines: ['NSL (Red)'],
    description: 'Northern coastal town featuring Sun Plaza, Canberra Plaza, and Sembawang Hot Spring Park.',
    popularForSingles: true
  },
  {
    id: 'sengkang',
    name: 'Sengkang',
    region: 'North-East',
    estateCategory: 'Non-Mature',
    classification2024: 'Standard',
    clusterId: 'cluster-3',
    medianPrices: { '2-room': 300000, '3-room': 410000, '4-room': 550000, '5-room': 660000 },
    pricePerSqft: 590,
    avgRemainingLease: 86,
    connectivityScore: 8.3,
    amenityScore: 8.5,
    mrtLines: ['NEL (Purple)', 'Sengkang LRT'],
    description: 'Highly popular family and singles precinct with Compass One, Sengkang Grand Mall, and Hospital.',
    popularForSingles: true
  },
  {
    id: 'serangoon',
    name: 'Serangoon',
    region: 'North-East',
    estateCategory: 'Mature',
    classification2024: 'Plus',
    clusterId: 'cluster-2',
    medianPrices: { '2-room': 330000, '3-room': 430000, '4-room': 610000, '5-room': 760000 },
    pricePerSqft: 630,
    avgRemainingLease: 58,
    connectivityScore: 8.8,
    amenityScore: 8.9,
    mrtLines: ['NEL (Purple)', 'CCL (Yellow)'],
    description: 'NEX Shopping Mall interchange hub connecting North-East and Circle lines.',
    popularForSingles: true
  },
  {
    id: 'tampines',
    name: 'Tampines',
    region: 'East',
    estateCategory: 'Mature',
    classification2024: 'Standard',
    clusterId: 'cluster-2',
    medianPrices: { '2-room': 310000, '3-room': 395000, '4-room': 550000, '5-room': 690000 },
    pricePerSqft: 570,
    avgRemainingLease: 64,
    connectivityScore: 8.7,
    amenityScore: 9.3,
    mrtLines: ['EWL (Green)', 'DTL (Blue)'],
    description: 'East regional center with Our Tampines Hub, 3 major shopping malls, and Changi Business Park access.',
    popularForSingles: true
  },
  {
    id: 'toa-payoh',
    name: 'Toa Payoh',
    region: 'Central',
    estateCategory: 'Mature',
    classification2024: 'Prime',
    clusterId: 'cluster-1',
    medianPrices: { '2-room': 340000, '3-room': 440000, '4-room': 680000, '5-room': 850000 },
    pricePerSqft: 710,
    avgRemainingLease: 57,
    connectivityScore: 9.1,
    amenityScore: 9.2,
    mrtLines: ['NSL (Red)', 'TEL (Brown)'],
    description: 'Highly accessible central mature town with HDB Hub headquarters and classic hawkers.',
    popularForSingles: true
  },
  {
    id: 'woodlands',
    name: 'Woodlands',
    region: 'North',
    estateCategory: 'Non-Mature',
    classification2024: 'Standard',
    clusterId: 'cluster-3',
    medianPrices: { '2-room': 255000, '3-room': 340000, '4-room': 465000, '5-room': 565000 },
    pricePerSqft: 460,
    avgRemainingLease: 74,
    connectivityScore: 8.1,
    amenityScore: 8.3,
    mrtLines: ['NSL (Red)', 'TEL (Brown)', 'RTS Link'],
    description: 'Northern Regional Hub featuring Causeway Point, TEL connection to CBD, and upcoming Johor RTS Link.',
    popularForSingles: true
  },
  {
    id: 'yishun',
    name: 'Yishun',
    region: 'North',
    estateCategory: 'Non-Mature',
    classification2024: 'Standard',
    clusterId: 'cluster-4',
    medianPrices: { '2-room': 260000, '3-room': 350000, '4-room': 475000, '5-room': 585000 },
    pricePerSqft: 470,
    avgRemainingLease: 67,
    connectivityScore: 7.9,
    amenityScore: 8.5,
    mrtLines: ['NSL (Red)'],
    description: 'Vibrant Northern town with Northpoint City, Khoo Teck Puat Hospital, and Yishun Park.',
    popularForSingles: true
  }
];

// Sample comparison dataset: Same room types across towns with DIFFERENT remaining leases
export const SAME_ROOM_DIFFERENT_LEASE_SAMPLES: SameRoomDifferentLeaseItem[] = [
  {
    id: '3r-amk-old',
    town: 'Ang Mo Kio',
    flatType: '3-Room Resale',
    remainingLease: 52,
    builtYear: 1979,
    estimatedPrice: 350000,
    pricePerSqft: 485,
    estimatedSizeSqft: 721,
    ageAtExpiry: 87, // For buyer age 35
    cpfUsageLimit: 'Prorated (~72% max CPF OA & Grant usage due to lease < 60 yrs)',
    resaleLiquidity: 'Moderate',
    monthlyInstallment: 1210
  },
  {
    id: '3r-bedok-mid',
    town: 'Bedok',
    flatType: '3-Room Resale',
    remainingLease: 68,
    builtYear: 1995,
    estimatedPrice: 410000,
    pricePerSqft: 569,
    estimatedSizeSqft: 721,
    ageAtExpiry: 103, // Covers buyer to 95!
    cpfUsageLimit: '100% Full CPF OA & Grants usable',
    resaleLiquidity: 'High',
    monthlyInstallment: 1418
  },
  {
    id: '3r-sengkang-new',
    town: 'Sengkang',
    flatType: '3-Room Resale',
    remainingLease: 88,
    builtYear: 2015,
    estimatedPrice: 440000,
    pricePerSqft: 611,
    estimatedSizeSqft: 720,
    ageAtExpiry: 123,
    cpfUsageLimit: '100% Full CPF OA & Grants usable',
    resaleLiquidity: 'High',
    monthlyInstallment: 1522
  },
  {
    id: '4r-toapayoh-old',
    town: 'Toa Payoh',
    flatType: '4-Room Resale',
    remainingLease: 55,
    builtYear: 1982,
    estimatedPrice: 580000,
    pricePerSqft: 580,
    estimatedSizeSqft: 1000,
    ageAtExpiry: 90,
    cpfUsageLimit: 'Prorated (~80% max CPF OA usage)',
    resaleLiquidity: 'Moderate',
    monthlyInstallment: 2008
  },
  {
    id: '4r-woodlands-mid',
    town: 'Woodlands',
    flatType: '4-Room Resale',
    remainingLease: 73,
    builtYear: 2000,
    estimatedPrice: 470000,
    pricePerSqft: 470,
    estimatedSizeSqft: 1000,
    ageAtExpiry: 108,
    cpfUsageLimit: '100% Full CPF OA & Grants usable',
    resaleLiquidity: 'High',
    monthlyInstallment: 1626
  },
  {
    id: '4r-punggol-new',
    town: 'Punggol',
    flatType: '4-Room Resale',
    remainingLease: 92,
    builtYear: 2019,
    estimatedPrice: 590000,
    pricePerSqft: 590,
    estimatedSizeSqft: 1000,
    ageAtExpiry: 127,
    cpfUsageLimit: '100% Full CPF OA & Grants usable',
    resaleLiquidity: 'High',
    monthlyInstallment: 2042
  }
];

export const DOCUMENT_CHECKLIST_DATA: DocumentChecklistItem[] = [
  {
    id: 'doc-1',
    name: 'Singpass / MyInfo Credentials',
    category: 'Identity',
    description: 'Needed to submit HDB Flat Eligibility (HFE) letter application on HDB Flat Portal.',
    requiredFor: 'HFE Application & Grant Portal Logins',
    isReady: true
  },
  {
    id: 'doc-2',
    name: 'NRIC / Passport',
    category: 'Identity',
    description: 'Front and back copy proving Singapore Citizenship and age 35+ status.',
    requiredFor: 'HFE Letter & Option to Purchase',
    isReady: true
  },
  {
    id: 'doc-3',
    name: 'Latest 12-Month CPF Contribution History',
    category: 'CPF',
    description: 'PDF download from CPF Portal verifying continuous employment for Enhanced CPF Housing Grant (EHG).',
    requiredFor: 'EHG Grant Verification',
    isReady: false
  },
  {
    id: 'doc-4',
    name: 'Latest 3 to 6 Months Payslips',
    category: 'Income',
    description: 'Computerised payslips with employer company stamp/letterhead.',
    requiredFor: 'HFE Monthly Income Assessment',
    isReady: false
  },
  {
    id: 'doc-5',
    name: 'Latest IRAS Notice of Assessment (Tax NOA)',
    category: 'Income',
    description: 'Available on myTax Portal to verify gross annual income.',
    requiredFor: 'HDB Loan Eligibility & Income Ceiling Check',
    isReady: false
  },
  {
    id: 'doc-6',
    name: 'Credit Bureau Singapore (CBS) Report',
    category: 'Other',
    description: 'Required if opting for a Bank Housing Loan to assess credit score and TDSR.',
    requiredFor: 'Bank Loan Approval in Principle (AIP)',
    isReady: false
  }
];

export const ROADMAP_STEPS: RoadmapStep[] = [
  {
    stepNumber: 1,
    title: 'Check Eligibility & Apply for HFE Letter',
    subtitle: 'HDB Flat Portal (15-20 mins via Singpass)',
    timeframe: 'Month 1 (Takes 14-21 days for approval)',
    keyActions: [
      'Log into HDB Flat Portal via Singpass',
      'Select Single Singapore Citizen Scheme (SSCS) or Joint Singles Scheme (JSS)',
      'Upload 12 months CPF contribution history and payslips',
      'Receive HFE Letter declaring your maximum HDB Loan amount and Grant Eligibility'
    ],
    tips: 'Ensure your HFE letter is valid (valid for 9 months) before placing any option fee on a property.'
  },
  {
    stepNumber: 2,
    title: 'Financial Planning & Estate Selection',
    subtitle: 'Run HDB Decision Engine Calculator',
    timeframe: 'Month 1 - Month 2',
    keyActions: [
      'Define target town & flat type (2-Room BTO vs 2/3/4-Room Resale)',
      'Verify remaining lease covers you to age 95 for 100% CPF OA & Grant usage',
      'Compute Buyer’s Stamp Duty (BSD) and cash/CPF downpayment breakdown'
    ],
    tips: 'Buying a flat with lease < 60 years will prorate your CPF usage limit.'
  },
  {
    stepNumber: 3,
    title: 'Property Viewing & Option to Purchase (OTP)',
    subtitle: 'BTO Application or Resale Property Hunting',
    timeframe: 'Month 2 - Month 3',
    keyActions: [
      'For Resale: Negotiate valuation and request Option to Purchase (OTP)',
      'Pay OTP Fee (Max S$1,000 cash for OTP issuance)',
      'Submit Valuation Request on HDB Flat Portal within 1 working day'
    ],
    tips: 'Never pay more than S$1,000 for the Option Fee at this stage under HDB resale rules.'
  },
  {
    stepNumber: 4,
    title: 'Exercise Option & Submit Resale Application',
    subtitle: 'HDB Resale Portal Submission',
    timeframe: 'Month 3 (21 days from OTP)',
    keyActions: [
      'Pay remaining Option Exercise Fee (Max S$4,000 cash + OTP fee = S$5,000 total)',
      'Submit joint Resale Application on HDB Flat Portal with seller',
      'Select legal representative (HDB Legal Service vs Private Conveyancing Lawyer)'
    ],
    tips: 'Confirm your CPF Housing Grants (EHG/Single Grant/PHG) are linked in the portal application.'
  },
  {
    stepNumber: 5,
    title: 'HDB Approval & Endorsement',
    subtitle: 'Document Acceptance & Payment Schedule',
    timeframe: 'Month 4 (4-8 weeks processing)',
    keyActions: [
      'Accept HDB Resale Approval Letter online',
      'Endorse mortgage and CPF deduction authorizations',
      'Pay Buyer’s Stamp Duty (BSD) via CPF OA or cash'
    ],
    tips: 'Review the financial plan on HDB Flat Portal to check remaining CPF balance.'
  },
  {
    stepNumber: 6,
    title: 'Completion & Key Collection',
    subtitle: 'HDB Hub Toa Payoh Appointment',
    timeframe: 'Month 5 (10-12 weeks from application)',
    keyActions: [
      'Inspect flat condition during final walkthrough with seller/agent',
      'Attend HDB Completion Appointment or complete via Singpass digital completion',
      'Collect your keys and activate SP Services utilities!'
    ],
    tips: 'Congratulations! As a Single Citizen 35+, you are now officially a homeowner in Singapore.'
  }
];

export const HISTORICAL_PRICE_INDEX = [
  { year: '2018', index2Room: 100, index3Room: 100, index4Room: 100 },
  { year: '2019', index2Room: 102, index3Room: 101, index4Room: 102 },
  { year: '2020', index2Room: 106, index3Room: 105, index4Room: 106 },
  { year: '2021', index2Room: 118, index3Room: 116, index4Room: 119 },
  { year: '2022', index2Room: 130, index3Room: 128, index4Room: 131 },
  { year: '2023', index2Room: 136, index3Room: 134, index4Room: 137 },
  { year: '2024', index2Room: 142, index3Room: 140, index4Room: 143 },
  { year: '2025', index2Room: 147, index3Room: 145, index4Room: 148 },
  { year: '2026 (Est)', index2Room: 151, index3Room: 149, index4Room: 152 },
];
