// Authentic Vijayapura (Karnataka) Real Estate Colonies, Layout Copies, 2026 Importance,
// Nearby Essentials, Area Ratings, Colony Resident Profiles, and House Preview Templates.

export const HOUSE_STYLES = {
  duplex: {
    id: 'duplex',
    name: 'Modern 2-Floor Duplex (3BHK)',
    tagline: 'Best for 30×40 & 30×50 family plots',
    image: 'assets/houses/house-duplex-30x40.jpg',
    costPerSqFt: 2050,
    builtUpRatio: 1.45,
    floors: 'G + 1 Floor',
    rooms: '3 Bedrooms • Living Hall • Modular Kitchen • Covered Car Porch • Upper Balcony',
    vastuTip: 'Ideal kitchen placement in South-East (Agni) corner with master suite in South-West.',
  },
  villa: {
    id: 'villa',
    name: 'Contemporary Courtyard Villa (4BHK)',
    tagline: 'Spacious bungalow with lawn & pergola',
    image: 'assets/houses/house-villa-40x60.jpg',
    costPerSqFt: 2250,
    builtUpRatio: 1.35,
    floors: 'G + 1 Villa',
    rooms: '4 Bedrooms • Double-Height Living • Sit-Out Veranda • Double Car Porch • Lawn',
    vastuTip: 'Open North-East sit-out lawn captures cool morning light and enhances ventilation.',
  },
  compact: {
    id: 'compact',
    name: 'Practical Ground-Floor Home (2BHK)',
    tagline: 'Budget-friendly & expandable for future',
    image: 'assets/houses/house-compact-home.jpg',
    costPerSqFt: 1850,
    builtUpRatio: 0.78,
    floors: 'Ground Floor (G+1 Ready Foundation)',
    rooms: '2 Bedrooms • Front Veranda • Hall + Dining • Utility Wash Area • Bike/Car Gate',
    vastuTip: 'Elevated plinth with North/East entry porch and future staircase provision outside.',
  },
  mixed: {
    id: 'mixed',
    name: 'Corner Shop + Residence (G+2)',
    tagline: 'Rental income below + family home above',
    image: 'assets/houses/house-corner-mixed.jpg',
    costPerSqFt: 2150,
    builtUpRatio: 1.85,
    floors: 'G + 2 Floors',
    rooms: 'Ground Mart/Clinic Space + Two 2BHK/3BHK Upper Residences • Dual-Road Entry',
    vastuTip: 'Corner road frontage maximizes retail visibility while keeping family entry private on side street.',
  },
};

export const COLONIES = [
  {
    id: 'adarsh-nagar',
    name: 'Adarsh Nagar — Green Enclave',
    locality: 'Adarsh Nagar / Bagalkot Road',
    zone: 'South-East Vijayapura',
    approvalBadge: 'VUDA Approved • NA • E-Khata',
    bestFor: 'house',
    bestForLabel: 'Best for House Now',
    pricePerSqFt: 2450,
    growth2030: '+42% by 2030',
    livabilityScore: 9.4,
    investmentScore: 8.5,
    totalAreaAcres: '8.5 Acres',
    roadSpecs: '40 ft Main • 30 ft Internal Blacktop',
    summary:
      'Established, peaceful family residential layout near Bagalkot Road with ready underground drainage, mature avenue trees, and walking-distance CBSE schools.',
    importance2026: {
      headline: 'Why Adarsh Nagar Matters in 2026',
      points: [
        'Direct 4-minute access to the upgraded Ring Road & NH-50 Bypass corridor, cutting cross-city commute time by 35%.',
        'Bagalkot Road educational & retail belt expansion in 2026 has pushed family housing demand to an all-time high.',
        'Ready civic utilities (24×7 municipal pipeline + borewell recharge + solar streetlighting) allow immediate house construction without waiting.',
      ],
      yearHighlights: [
        { label: '2026 Status', value: 'Ready-to-Build Residential Hub' },
        { label: 'Demand Driver', value: 'CBSE Schools & Ring Road Access' },
        { label: 'Avg. Rent Yield', value: '₹18,000–₹26,000 / mo (3BHK)' },
      ],
    },
    nearbyEssentials: {
      marts: [
        { name: 'Reliance Smart Point', distance: '450 m (2 min)', note: 'Groceries, dairy & household' },
        { name: 'Adarsh Kirana & Hardware Mart', distance: '200 m (1 min)', note: 'Daily essentials & construction supplies' },
        { name: 'More Supermarket Bagalkot Rd', distance: '1.1 km (4 min)', note: 'Full-range superstore' },
      ],
      markets: [
        { name: 'Bagalkot Road Daily Sabzi Market', distance: '700 m (3 min)', note: 'Fresh morning vegetables & fruits' },
        { name: 'Rambhapur Village Center', distance: '1.6 km (5 min)', note: 'Local dairy, flour mill & village haat' },
        { name: 'Vijayapura Central APMC Mandi', distance: '4.4 km (11 min)', note: 'Wholesale produce & grains' },
      ],
      hospitals: [
        { name: 'Sanjeevini Multi-Specialty & 24×7 Pharmacy', distance: '600 m (2 min)', note: 'Emergency OPD & diagnostics' },
        { name: 'BLDE Shri B.M. Patil Medical Hospital', distance: '4.2 km (10 min)', note: 'Tertiary multi-specialty & ICU' },
        { name: 'Ring Road Police Outpost & 108 Ambulance Point', distance: '900 m (3 min)', note: 'Rapid emergency dispatch' },
      ],
      schools: [
        { name: 'Gurudev English Medium School', distance: '550 m (2 min)', note: 'Nursery to Class 10' },
        { name: 'Chetana CBSE School', distance: '1.2 km (4 min)', note: 'CBSE curriculum' },
        { name: 'Delhi Public School (DPS) Vijayapura', distance: '2.4 km (6 min)', note: 'K-12 CBSE campus' },
      ],
    },
    areaRating: {
      overall: 4.7,
      breakdown: [
        { label: 'Safety & Street Lighting', score: 4.8 },
        { label: 'Water & Underground Drainage', score: 4.7 },
        { label: 'Roads & Ring Road Connectivity', score: 4.8 },
        { label: 'Marts & Vegetable Markets', score: 4.6 },
        { label: 'Schools & Emergency Care', score: 4.9 },
        { label: '2026–2030 Value Growth', score: 4.5 },
      ],
    },
    residentProfile: {
      occupancyBuiltPct: 78,
      vibeTags: ['Quiet & Family-Safe', 'Active Colony Association', 'Morning Walk Park', 'Zero Waterlogging'],
      summary:
        'A tightly knit, well-educated neighborhood dominated by permanent homeowner families. Clean streets, gated children’s park, and strong neighbor safety.',
      groups: [
        { role: 'School Faculty & Govt Officers', share: 42, color: '#0f766e' },
        { role: 'Business & Trader Families', share: 33, color: '#d97706' },
        { role: 'Doctors & Engineers', share: 15, color: '#2563eb' },
        { role: 'NRI / Long-term Investors', share: 10, color: '#64748b' },
      ],
    },
    layoutBlueprint: {
      layoutCode: 'VJP-VUDA-2026-AN04',
      orientationNote: 'North Top • 40 ft Bagalkot Link Road on South Edge',
      roadLabels: {
        top: '25 ft Green Buffer & Residential Lane',
        bottom: '40 ft Bagalkot Link Road (Blacktop)',
        middleHorizontal: '30 ft Internal Cross Road',
        middleVertical: '30 ft Avenue Road',
      },
      civicZoneLabel: 'CA Park & Water Sump',
      plots: [
        { id: 'AN-1', number: 'Plot 1', dims: '40 × 60 ft', sqft: 2400, facing: 'North-East Corner', roadWidth: '40 ft + 30 ft', status: 'available', suitability: 'house', houseStyle: 'villa', col: 1, row: 1, spanCol: 2, spanRow: 1, corner: true, highlights: 'Prime NE Corner facing Park • Ready Water Tap' },
        { id: 'AN-2', number: 'Plot 2', dims: '30 × 40 ft', sqft: 1200, facing: 'North', roadWidth: '30 ft', status: 'available', suitability: 'house', houseStyle: 'duplex', col: 3, row: 1, spanCol: 1, spanRow: 1, corner: false, highlights: 'Vastu North-facing • High-ground level' },
        { id: 'AN-3', number: 'Plot 3', dims: '30 × 40 ft', sqft: 1200, facing: 'North', roadWidth: '30 ft', status: 'sold', suitability: 'house', houseStyle: 'duplex', col: 4, row: 1, spanCol: 1, spanRow: 1, corner: false, highlights: '2BHK home construction underway' },
        { id: 'AN-4', number: 'Plot 4', dims: '30 × 40 ft', sqft: 1200, facing: 'North', roadWidth: '30 ft', status: 'available', suitability: 'both', houseStyle: 'compact', col: 5, row: 1, spanCol: 1, spanRow: 1, corner: false, highlights: 'Ideal budget entry into Adarsh Nagar' },
        { id: 'AN-5', number: 'Plot 5', dims: '30 × 50 ft', sqft: 1500, facing: 'East', roadWidth: '30 ft', status: 'reserved', suitability: 'house', houseStyle: 'duplex', col: 1, row: 2, spanCol: 1, spanRow: 1, corner: false, highlights: 'Extra 10 ft setback for garden/porch' },
        { id: 'AN-6', number: 'Plot 6', dims: '30 × 40 ft', sqft: 1200, facing: 'East', roadWidth: '30 ft', status: 'available', suitability: 'house', houseStyle: 'duplex', col: 2, row: 2, spanCol: 1, spanRow: 1, corner: false, highlights: 'Morning sun • Surrounded by occupied homes' },
        { id: 'AN-7', number: 'Plot 7', dims: '30 × 40 ft', sqft: 1200, facing: 'West', roadWidth: '30 ft', status: 'sold', suitability: 'house', houseStyle: 'compact', col: 3, row: 2, spanCol: 1, spanRow: 1, corner: false, highlights: 'Occupied family residence' },
        { id: 'AN-8', number: 'Plot 8', dims: '40 × 60 ft', sqft: 2400, facing: 'South-East Corner', roadWidth: '40 ft + 30 ft', status: 'available', suitability: 'both', houseStyle: 'mixed', col: 4, row: 2, spanCol: 2, spanRow: 1, corner: true, highlights: '40 ft Main Road touch • Boutique Clinic + Duplex fit' },
        { id: 'AN-9', number: 'Plot 9', dims: '30 × 40 ft', sqft: 1200, facing: 'South', roadWidth: '40 ft', status: 'available', suitability: 'investment', houseStyle: 'duplex', col: 1, row: 3, spanCol: 1, spanRow: 1, corner: false, highlights: 'Main road frontage • Strong rental potential' },
        { id: 'AN-10', number: 'Plot 10', dims: '30 × 40 ft', sqft: 1200, facing: 'South', roadWidth: '40 ft', status: 'available', suitability: 'house', houseStyle: 'compact', col: 2, row: 3, spanCol: 1, spanRow: 1, corner: false, highlights: 'Immediate electricity pole & water line' },
        { id: 'AN-11', number: 'Plot 11', dims: '30 × 50 ft', sqft: 1500, facing: 'East', roadWidth: '40 ft', status: 'sold', suitability: 'house', houseStyle: 'duplex', col: 3, row: 3, spanCol: 1, spanRow: 1, corner: false, highlights: 'Recently registered' },
        { id: 'AN-12', number: 'Plot 12', dims: '30 × 40 ft', sqft: 1200, facing: 'East', roadWidth: '40 ft', status: 'available', suitability: 'both', houseStyle: 'duplex', col: 4, row: 3, spanCol: 1, spanRow: 1, corner: false, highlights: 'Clean rectangular dimension • Quick bank loan' },
      ],
    },
  },
  {
    id: 'madabhavi-airport',
    name: 'Madabhavi — Airport Horizon Layout',
    locality: 'Madabhavi / Airport Road',
    zone: 'North-West Growth Corridor',
    approvalBadge: 'VUDA & DTCP Sanctioned • Clear Title',
    bestFor: 'investment',
    bestForLabel: 'Top 2026 Future Investment',
    pricePerSqFt: 1150,
    growth2030: '+85% by 2030',
    livabilityScore: 7.6,
    investmentScore: 9.7,
    totalAreaAcres: '18.0 Acres',
    roadSpecs: '50 ft Boulevard • 30 ft Cross Roads',
    summary:
      'High-appreciation plotted development along the Jagajyoti Shri Basaveshwar Airport corridor in Madabhavi. Built for smart 3–5 year land investors and future villa owners.',
    importance2026: {
      headline: 'Why Madabhavi Airport Road Matters in 2026',
      points: [
        'Jagajyoti Shri Basaveshwar Airport (Vijayapura Greenfield Airport) is completing night-landing ILS upgrades in 2026 ahead of scheduled commercial flight launch in early 2027.',
        '2026 marks the last pre-operational entry price window before commercial logistics, airport hotels, and airline staff housing push corridor land prices upward.',
        'Newly widened Airport Approach Road connects directly to Vijayapura Ring Road and NH-52.',
      ],
      yearHighlights: [
        { label: '2026 Catalyst', value: 'Airport Pre-Launch & ILS Upgrades' },
        { label: 'Ideal Horizon', value: '3–5 Year Wealth Multiplication' },
        { label: 'Entry Price', value: 'From ₹13.8 Lakhs (30×40)' },
      ],
    },
    nearbyEssentials: {
      marts: [
        { name: 'Madabhavi Grama Mart & Agro Store', distance: '650 m (2 min)', note: 'Groceries & household goods' },
        { name: 'Airport Highway Fuel & Convenience Plaza', distance: '1.1 km (3 min)', note: '24×7 ATM, fuel & snacks' },
        { name: 'Vijayapura City Supermart Hub', distance: '10.5 km (14 min)', note: 'Full city shopping' },
      ],
      markets: [
        { name: 'Madabhavi Village Center & Weekly Haat', distance: '750 m (3 min)', note: 'Fresh farm vegetables & village market' },
        { name: 'Toravi Farmers Sabzi & Grape Market', distance: '3.2 km (7 min)', note: 'Direct farmer produce' },
        { name: 'Central APMC Market Yard', distance: '11.8 km (16 min)', note: 'Major wholesale mandi' },
      ],
      hospitals: [
        { name: 'Madabhavi Primary Health & Emergency Unit', distance: '900 m (3 min)', note: 'First-aid, maternity & pharmacy' },
        { name: 'Highway Trauma & 108 Ambulance Post', distance: '1.4 km (4 min)', note: '24×7 highway emergency response' },
        { name: 'BLDE Shri B.M. Patil Hospital', distance: '12.0 km (16 min)', note: 'Full multi-specialty hospital' },
      ],
      schools: [
        { name: 'KPS Madabhavi High School', distance: '850 m (3 min)', note: 'State board school' },
        { name: 'Morarji Desai Residential Campus', distance: '1.8 km (5 min)', note: 'Residential campus' },
        { name: 'Sainik School Vijayapura Corridor', distance: '8.2 km (12 min)', note: 'Prestigious residential school' },
      ],
    },
    areaRating: {
      overall: 4.3,
      breakdown: [
        { label: 'Safety & Boundary Security', score: 4.2 },
        { label: 'Water & Borewell Table', score: 4.1 },
        { label: 'Airport & Highway Roads', score: 4.7 },
        { label: 'Village Marts & Mandi', score: 3.8 },
        { label: 'Schools & Medical Access', score: 3.9 },
        { label: '2026–2030 Investment ROI', score: 5.0 },
      ],
    },
    residentProfile: {
      occupancyBuiltPct: 24,
      vibeTags: ['High Appreciation Zone', 'Gated Compound', 'Clean Breeze & Open Views', 'Investor Community'],
      summary:
        'Rapidly appreciating investment belt where early buyers hold corner plots for 2027–2030 airport growth, alongside a growing pocket of modern weekend & retirement villas.',
      groups: [
        { role: 'Long-term Land Investors', share: 48, color: '#d97706' },
        { role: 'Aviation & Logistics Buyers', share: 24, color: '#0f766e' },
        { role: 'Bengaluru / Pune Tech Natives', share: 18, color: '#2563eb' },
        { role: 'Early Villa Homeowners', share: 10, color: '#059669' },
      ],
    },
    layoutBlueprint: {
      layoutCode: 'VJP-VUDA-2026-MB09',
      orientationNote: 'North Top • 50 ft Airport Approach Boulevard on South',
      roadLabels: {
        top: '30 ft North Plantation Belt Road',
        bottom: '50 ft Vijayapura Airport Highway Link',
        middleHorizontal: '30 ft Horizon Cross Road',
        middleVertical: '30 ft Central Avenue',
      },
      civicZoneLabel: 'Clubhouse & Civic Park',
      plots: [
        { id: 'MB-1', number: 'Plot 1', dims: '40 × 60 ft', sqft: 2400, facing: 'North-East Corner', roadWidth: '30 ft + 30 ft', status: 'available', suitability: 'investment', houseStyle: 'villa', col: 1, row: 1, spanCol: 2, spanRow: 1, corner: true, highlights: 'Highest appreciation corner plot near Clubhouse' },
        { id: 'MB-2', number: 'Plot 2', dims: '30 × 40 ft', sqft: 1200, facing: 'North', roadWidth: '30 ft', status: 'available', suitability: 'investment', houseStyle: 'compact', col: 3, row: 1, spanCol: 1, spanRow: 1, corner: false, highlights: 'Best low-ticket 2026 investment entry' },
        { id: 'MB-3', number: 'Plot 3', dims: '30 × 40 ft', sqft: 1200, facing: 'North', roadWidth: '30 ft', status: 'available', suitability: 'investment', houseStyle: 'duplex', col: 4, row: 1, spanCol: 1, spanRow: 1, corner: false, highlights: 'Adjacent to Plot 2 — can be combined to 60×40' },
        { id: 'MB-4', number: 'Plot 4', dims: '30 × 50 ft', sqft: 1500, facing: 'North-West', roadWidth: '30 ft', status: 'reserved', suitability: 'both', houseStyle: 'duplex', col: 5, row: 1, spanCol: 1, spanRow: 1, corner: false, highlights: 'Ideal for future 3BHK + garden' },
        { id: 'MB-5', number: 'Plot 5', dims: '30 × 40 ft', sqft: 1200, facing: 'East', roadWidth: '30 ft', status: 'sold', suitability: 'house', houseStyle: 'compact', col: 1, row: 2, spanCol: 1, spanRow: 1, corner: false, highlights: 'Model villa compound wall built' },
        { id: 'MB-6', number: 'Plot 6', dims: '30 × 40 ft', sqft: 1200, facing: 'East', roadWidth: '30 ft', status: 'available', suitability: 'investment', houseStyle: 'duplex', col: 2, row: 2, spanCol: 1, spanRow: 1, corner: false, highlights: 'East-facing • Zero encroachment' },
        { id: 'MB-7', number: 'Plot 7', dims: '30 × 50 ft', sqft: 1500, facing: 'West', roadWidth: '30 ft', status: 'available', suitability: 'both', houseStyle: 'duplex', col: 3, row: 2, spanCol: 1, spanRow: 1, corner: false, highlights: 'Park-view alignment' },
        { id: 'MB-8', number: 'Plot 8', dims: '50 × 60 ft', sqft: 3000, facing: 'South-East Corner', roadWidth: '50 ft + 30 ft', status: 'available', suitability: 'investment', houseStyle: 'mixed', col: 4, row: 2, spanCol: 2, spanRow: 1, corner: true, highlights: 'Airport Boulevard Commercial-Cum-Villa Flagship' },
        { id: 'MB-9', number: 'Plot 9', dims: '30 × 40 ft', sqft: 1200, facing: 'South', roadWidth: '50 ft', status: 'available', suitability: 'investment', houseStyle: 'mixed', col: 1, row: 3, spanCol: 1, spanRow: 1, corner: false, highlights: '50 ft Boulevard frontage • Future showroom potential' },
        { id: 'MB-10', number: 'Plot 10', dims: '30 × 40 ft', sqft: 1200, facing: 'South', roadWidth: '50 ft', status: 'sold', suitability: 'investment', houseStyle: 'duplex', col: 2, row: 3, spanCol: 1, spanRow: 1, corner: false, highlights: 'Booked by Bengaluru investor' },
        { id: 'MB-11', number: 'Plot 11', dims: '30 × 40 ft', sqft: 1200, facing: 'South', roadWidth: '50 ft', status: 'available', suitability: 'investment', houseStyle: 'compact', col: 3, row: 3, spanCol: 1, spanRow: 1, corner: false, highlights: 'Immediate registration & mutation' },
        { id: 'MB-12', number: 'Plot 12', dims: '30 × 50 ft', sqft: 1500, facing: 'East', roadWidth: '50 ft', status: 'available', suitability: 'both', houseStyle: 'duplex', col: 4, row: 3, spanCol: 1, spanRow: 1, corner: false, highlights: 'High-visibility Airport Road corner block' },
      ],
    },
  },
  {
    id: 'sadashiva-nagar',
    name: 'Sadashiva Nagar — BLDE Central Avenue',
    locality: 'Sadashiva Nagar / Shastri Nagar',
    zone: 'Central Vijayapura',
    approvalBadge: 'City Municipal A-Khata • UGD Ready',
    bestFor: 'house',
    bestForLabel: 'Premier Family Living',
    pricePerSqFt: 3250,
    growth2030: '+38% by 2030',
    livabilityScore: 9.7,
    investmentScore: 8.9,
    totalAreaAcres: '4.2 Acres (Infill Layout)',
    roadSpecs: '40 ft Avenue • 30 ft Paved Concrete Lanes',
    summary:
      'Rare, fully developed central Vijayapura residential enclave minutes from BLDE Medical College Hospital, Bangaramma Sajjan Campus, and daily markets.',
    importance2026: {
      headline: 'Why Sadashiva Nagar Matters in 2026',
      points: [
        'Zero-wait urban living: in 2026, central A-Khata plots near BLDE Hospital and Shastri Nagar have become scarce, protecting downside value.',
        'Ganesh Nagar Cross flyover and junction upgrades ease central-to-highway bottlenecks, making Sadashiva Nagar effortless to commute from.',
        'High rental demand from BLDE medical students, doctors, and visiting faculty ensures dual income if you build G+1 or G+2.',
      ],
      yearHighlights: [
        { label: '2026 Status', value: 'Prime Central Scarcity Zone' },
        { label: 'Healthcare Walk', value: '3 Mins to BLDE Hospital' },
        { label: 'Rental Demand', value: '95%+ Year-Round Occupancy' },
      ],
    },
    nearbyEssentials: {
      marts: [
        { name: 'More Supermarket & Apollo Pharmacy', distance: '300 m (1 min)', note: 'Walking-distance daily mart & meds' },
        { name: 'Station Road Shopping & Hardware Hub', distance: '1.5 km (5 min)', note: 'Appliances, banks & retail' },
        { name: 'Shastri Nagar Bakery & Dairy Booth', distance: '220 m (1 min)', note: 'Morning milk & fresh essentials' },
      ],
      markets: [
        { name: 'Shastri Nagar Morning Vegetable Market', distance: '400 m (2 min)', note: 'Fresh daily sabzi & greens' },
        { name: 'Vijayapura Central APMC Mandi', distance: '2.4 km (7 min)', note: 'Bulk vegetables & grains' },
        { name: 'Gol Gumbaz Old City Bazaar', distance: '2.8 km (8 min)', note: 'Traditional bazaar & dry fruits' },
      ],
      hospitals: [
        { name: 'BLDE Shri B.M. Patil Medical Hospital', distance: '750 m (3 min)', note: '24×7 emergency, ICU & super-specialty' },
        { name: 'District Civil Hospital & Blood Bank', distance: '1.9 km (6 min)', note: 'Govt emergency & trauma center' },
        { name: 'Central Fire & Police Control Room', distance: '1.4 km (5 min)', note: 'Fastest emergency coverage in city' },
      ],
      schools: [
        { name: 'Bangaramma Sajjan Campus', distance: '600 m (2 min)', note: 'Schools & degree colleges' },
        { name: 'St. Paul’s English Medium School', distance: '1.1 km (4 min)', note: 'Established ICSE/State institution' },
        { name: 'PDJ PU & Degree College', distance: '950 m (3 min)', note: 'Pre-university science & commerce' },
      ],
    },
    areaRating: {
      overall: 4.8,
      breakdown: [
        { label: 'Safety & 24×7 Neighborhood Watch', score: 4.9 },
        { label: 'Municipal Water & UGD Sewer', score: 4.8 },
        { label: 'Central City Connectivity', score: 4.8 },
        { label: 'Walking-Distance Marts & Sabzi', score: 4.9 },
        { label: 'Hospitals, Emergency & Schools', score: 5.0 },
        { label: '2026–2030 Value Stability', score: 4.6 },
      ],
    },
    residentProfile: {
      occupancyBuiltPct: 88,
      vibeTags: ['Doctors & Professors', 'Walkable Essentials', 'Prestigious Address', 'High Rental Liquidity'],
      summary:
        'Vijayapura’s most sought-after intellectual and medical neighborhood. Well-lit concrete lanes, mature neem/coconut trees, and respectful multi-generational families.',
      groups: [
        { role: 'Doctors & BLDE Faculty', share: 46, color: '#0f766e' },
        { role: 'Established Business Families', share: 28, color: '#d97706' },
        { role: 'Advocates & Senior Officials', share: 16, color: '#2563eb' },
        { role: 'Rental / PG Investors', share: 10, color: '#64748b' },
      ],
    },
    layoutBlueprint: {
      layoutCode: 'VJP-CMC-2026-SN02',
      orientationNote: 'North Top • 40 ft BLDE Avenue on South',
      roadLabels: {
        top: '25 ft Shastri Nagar Link Lane',
        bottom: '40 ft BLDE Central Avenue',
        middleHorizontal: '30 ft Concrete Cross Road',
        middleVertical: '30 ft Temple Lane',
      },
      civicZoneLabel: 'Temple & Elder Park',
      plots: [
        { id: 'SN-1', number: 'Plot 1', dims: '40 × 60 ft', sqft: 2400, facing: 'North-East Corner', roadWidth: '30 ft + 30 ft', status: 'available', suitability: 'house', houseStyle: 'villa', col: 1, row: 1, spanCol: 2, spanRow: 1, corner: true, highlights: 'Ultra-rare central NE Corner Villa Plot' },
        { id: 'SN-2', number: 'Plot 2', dims: '30 × 40 ft', sqft: 1200, facing: 'North', roadWidth: '30 ft', status: 'sold', suitability: 'house', houseStyle: 'duplex', col: 3, row: 1, spanCol: 1, spanRow: 1, corner: false, highlights: 'Doctor residence completed' },
        { id: 'SN-3', number: 'Plot 3', dims: '30 × 40 ft', sqft: 1200, facing: 'North', roadWidth: '30 ft', status: 'available', suitability: 'house', houseStyle: 'duplex', col: 4, row: 1, spanCol: 1, spanRow: 1, corner: false, highlights: 'Ready UGD & Municipal tap at gate' },
        { id: 'SN-4', number: 'Plot 4', dims: '30 × 40 ft', sqft: 1200, facing: 'North', roadWidth: '30 ft', status: 'sold', suitability: 'house', houseStyle: 'duplex', col: 5, row: 1, spanCol: 1, spanRow: 1, corner: false, highlights: 'Occupied family home' },
        { id: 'SN-5', number: 'Plot 5', dims: '30 × 50 ft', sqft: 1500, facing: 'East', roadWidth: '30 ft', status: 'available', suitability: 'house', houseStyle: 'duplex', col: 1, row: 2, spanCol: 1, spanRow: 1, corner: false, highlights: 'Ideal for G+1 Duplex + Clinic/Study' },
        { id: 'SN-6', number: 'Plot 6', dims: '30 × 40 ft', sqft: 1200, facing: 'East', roadWidth: '30 ft', status: 'reserved', suitability: 'house', houseStyle: 'duplex', col: 2, row: 2, spanCol: 1, spanRow: 1, corner: false, highlights: 'Facing peaceful Elder Park' },
        { id: 'SN-7', number: 'Plot 7', dims: '30 × 40 ft', sqft: 1200, facing: 'West', roadWidth: '30 ft', status: 'sold', suitability: 'house', houseStyle: 'compact', col: 3, row: 2, spanCol: 1, spanRow: 1, corner: false, highlights: 'Built residential unit' },
        { id: 'SN-8', number: 'Plot 8', dims: '40 × 50 ft', sqft: 2000, facing: 'South-East Corner', roadWidth: '40 ft + 30 ft', status: 'available', suitability: 'both', houseStyle: 'mixed', col: 4, row: 2, spanCol: 2, spanRow: 1, corner: true, highlights: 'Prime corner for Pharmacy/Clinic + Residence' },
      ],
    },
  },
  {
    id: 'afzalpur-takke',
    name: 'Afzalpur Takke — Solapur Ring Enclave',
    locality: 'Afzalpur Takke / Solapur Road',
    zone: 'North-East Highway Belt',
    approvalBadge: 'VUDA Approved • NH-50 Touch • RERA',
    bestFor: 'both',
    bestForLabel: 'Balanced Home & Growth',
    pricePerSqFt: 1780,
    growth2030: '+58% by 2030',
    livabilityScore: 8.8,
    investmentScore: 9.1,
    totalAreaAcres: '11.5 Acres',
    roadSpecs: '40 ft Main • 30 ft Internal Roads',
    summary:
      'Fast-rising residential and investment colony near Solapur Road & NH-50 Bypass, combining affordable plot entry with schools, APMC market access, and strong 2026 appreciation.',
    importance2026: {
      headline: 'Why Afzalpur Takke Matters in 2026',
      points: [
        'NH-50 Solapur Highway & Ring Road bypass upgrades in 2026 make intercity commutes toward Solapur & Pune seamless.',
        'Surge in new supermarkets, coaching centers, and medical clinics along Takke Cross gives homeowners complete daily convenience.',
        'Priced 30% below central Sadashiva Nagar while delivering 55%+ projected 4-year appreciation.',
      ],
      yearHighlights: [
        { label: '2026 Status', value: 'Fastest Balanced Growth Belt' },
        { label: 'Highway Access', value: '2 Mins to NH-50 Bypass' },
        { label: 'Sweet Spot', value: 'Build Now or Hold 3 Years' },
      ],
    },
    nearbyEssentials: {
      marts: [
        { name: 'Takke Cross Daily Needs & Mart', distance: '350 m (2 min)', note: 'Groceries, bakery & stationery' },
        { name: 'Solapur Road Mega Supermart Corridor', distance: '1.2 km (4 min)', note: 'Wholesale & family shopping' },
        { name: 'Ring Road Hardware & Tiles Depot', distance: '800 m (3 min)', note: 'Building materials close by' },
      ],
      markets: [
        { name: 'Afzalpur Takke Village & Sabzi Market', distance: '450 m (2 min)', note: 'Daily fresh vegetables & village shops' },
        { name: 'APMC Wholesale Vegetable & Grain Yard', distance: '2.1 km (6 min)', note: 'Best wholesale rates in city' },
        { name: 'Indi Road Evening Bazaar', distance: '2.5 km (7 min)', note: 'Fruits, spices & household goods' },
      ],
      hospitals: [
        { name: 'Takke 24×7 Emergency Clinic & Lab', distance: '700 m (3 min)', note: 'Round-the-clock doctor & pharmacy' },
        { name: 'Al-Ameen Medical College & Hospital', distance: '2.8 km (7 min)', note: 'Large multi-specialty campus' },
        { name: 'NH-50 Highway Patrol & Ambulance Post', distance: '850 m (3 min)', note: 'Immediate emergency response' },
      ],
      schools: [
        { name: 'Takke CBSE & Public School Cluster', distance: '650 m (2 min)', note: 'Primary to High School' },
        { name: 'Secab English Medium Campus', distance: '1.4 km (4 min)', note: 'School & PU College' },
        { name: 'Sainik School Vijayapura', distance: '3.1 km (8 min)', note: 'Iconic residential school' },
      ],
    },
    areaRating: {
      overall: 4.6,
      breakdown: [
        { label: 'Safety & Street Lighting', score: 4.5 },
        { label: 'Water & Drainage', score: 4.4 },
        { label: 'NH-50 & Ring Road Transit', score: 4.9 },
        { label: 'Marts, Village & APMC Mandi', score: 4.7 },
        { label: 'Schools & Emergency Care', score: 4.6 },
        { label: '2026–2030 Appreciation', score: 4.8 },
      ],
    },
    residentProfile: {
      occupancyBuiltPct: 58,
      vibeTags: ['Young Growing Families', 'Wide 40ft Roads', 'Sainik School Proximity', 'Active Construction'],
      summary:
        'A lively, upward-moving neighborhood mixing young working families building modern duplexes with smart investors locking in highway-touch plots.',
      groups: [
        { role: 'Young Families & Defence Staff', share: 38, color: '#0f766e' },
        { role: 'Traders & Logistics Owners', share: 32, color: '#d97706' },
        { role: 'Future-Growth Investors', share: 20, color: '#2563eb' },
        { role: 'Rental Home Builders', share: 10, color: '#64748b' },
      ],
    },
    layoutBlueprint: {
      layoutCode: 'VJP-VUDA-2026-AT07',
      orientationNote: 'North Top • 40 ft Solapur Link Road on South',
      roadLabels: {
        top: '30 ft Takke North Avenue',
        bottom: '40 ft Solapur Ring Link Road',
        middleHorizontal: '30 ft Colony Cross Road',
        middleVertical: '30 ft Park View Road',
      },
      civicZoneLabel: 'Children’s Park & Overhead Tank',
      plots: [
        { id: 'AT-1', number: 'Plot 1', dims: '40 × 60 ft', sqft: 2400, facing: 'North-East Corner', roadWidth: '30 ft + 30 ft', status: 'available', suitability: 'both', houseStyle: 'villa', col: 1, row: 1, spanCol: 2, spanRow: 1, corner: true, highlights: 'Best dual-purpose Villa + Investment Corner' },
        { id: 'AT-2', number: 'Plot 2', dims: '30 × 40 ft', sqft: 1200, facing: 'North', roadWidth: '30 ft', status: 'available', suitability: 'house', houseStyle: 'duplex', col: 3, row: 1, spanCol: 1, spanRow: 1, corner: false, highlights: 'Ready for G+1 family duplex' },
        { id: 'AT-3', number: 'Plot 3', dims: '30 × 40 ft', sqft: 1200, facing: 'North', roadWidth: '30 ft', status: 'sold', suitability: 'house', houseStyle: 'compact', col: 4, row: 1, spanCol: 1, spanRow: 1, corner: false, highlights: 'New 2BHK home occupied' },
        { id: 'AT-4', number: 'Plot 4', dims: '30 × 40 ft', sqft: 1200, facing: 'North', roadWidth: '30 ft', status: 'available', suitability: 'investment', houseStyle: 'compact', col: 5, row: 1, spanCol: 1, spanRow: 1, corner: false, highlights: 'Clean title • High resale demand' },
        { id: 'AT-5', number: 'Plot 5', dims: '30 × 50 ft', sqft: 1500, facing: 'East', roadWidth: '30 ft', status: 'available', suitability: 'house', houseStyle: 'duplex', col: 1, row: 2, spanCol: 1, spanRow: 1, corner: false, highlights: 'Extra depth for courtyard/parking' },
        { id: 'AT-6', number: 'Plot 6', dims: '30 × 40 ft', sqft: 1200, facing: 'East', roadWidth: '30 ft', status: 'reserved', suitability: 'both', houseStyle: 'duplex', col: 2, row: 2, spanCol: 1, spanRow: 1, corner: false, highlights: 'Park-facing East plot' },
        { id: 'AT-7', number: 'Plot 7', dims: '30 × 40 ft', sqft: 1200, facing: 'West', roadWidth: '30 ft', status: 'available', suitability: 'investment', houseStyle: 'compact', col: 3, row: 2, spanCol: 1, spanRow: 1, corner: false, highlights: 'Budget-friendly investment unit' },
        { id: 'AT-8', number: 'Plot 8', dims: '40 × 60 ft', sqft: 2400, facing: 'South-East Corner', roadWidth: '40 ft + 30 ft', status: 'available', suitability: 'both', houseStyle: 'mixed', col: 4, row: 2, spanCol: 2, spanRow: 1, corner: true, highlights: 'Highway-facing commercial mart + residence opportunity' },
      ],
    },
  },
];

export function formatINR(amountInRupees) {
  if (amountInRupees >= 10000000) {
    return `₹${(amountInRupees / 10000000).toFixed(2)} Cr`;
  }
  return `₹${(amountInRupees / 100000).toFixed(2)} L`;
}
