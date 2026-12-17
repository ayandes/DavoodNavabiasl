export type ProjectCategory = 'all' | 'hospitality' | 'residential' | 'urban';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  year: string;
  location: string;
  countryCode: string;
  role: string;
  area: string;
  areaUnit: string;
  featured?: boolean;
  summary: string;
  spatialStrategy: string;
  deliverables: string[];
  artVariant: 'istanbul' | 'chabahar' | 'tyumen' | 'tis' | 'magmat' | 'luxury';
}

export interface ExpertiseItem {
  number: string;
  title: string;
  description: string;
  focusLabel: string;
  filterCategory: ProjectCategory;
  capabilities: string[];
}

export interface ExperienceItem {
  number: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  highlight: string;
}

export interface ResearchItem {
  id: string;
  year: string;
  title: string;
  venue: string;
  location: string;
  abstract: string;
  themes: string[];
  citation: string;
}

export interface RecognitionItem {
  year: string;
  title: string;
  issuer: string;
}

export const HERO_METRICS = [
  { value: '15', suffix: '+', label: 'Years of Practice' },
  { value: '40', suffix: '+', label: 'Architectural Projects' },
  { value: '700', suffix: 'K+', label: 'm² of Developed Space' },
  { value: '18', suffix: '', label: 'Published Papers' },
];

export const EXPERTISE_DISCIPLINES: ExpertiseItem[] = [
  {
    number: '01.',
    title: 'Hospitality & Destination Design',
    description:
      'Resorts, tourism developments, hotels, and experience-led spaces sculpted around terrain, climate, and guest choreography.',
    focusLabel: 'Experience-Led Design',
    filterCategory: 'hospitality',
    capabilities: [
      'Destination masterplanning & resort zoning',
      'Arrival sequence & spatial storytelling',
      'Climate-responsive hospitality envelopes',
    ],
  },
  {
    number: '02.',
    title: 'Luxury Residential & Mixed-Use',
    description:
      'High-quality living environments, residential complexes, and integrated communities balancing privacy, daylight, and civic life.',
    focusLabel: 'Human-Centered Spaces',
    filterCategory: 'residential',
    capabilities: [
      'High-density & boutique residential architecture',
      'Mixed-use podium & public realm integration',
      'Daylight, acoustic & facade performance',
    ],
  },
  {
    number: '03.',
    title: 'Urban Design & Masterplanning',
    description:
      'Scalable, context-aware frameworks for new districts, mobility corridors, coastal edges, and resilient future infrastructure.',
    focusLabel: 'Beyond the Building',
    filterCategory: 'urban',
    capabilities: [
      'District-scale spatial frameworks',
      'Ecological water & microclimate corridors',
      'Phased infrastructure & civic land use',
    ],
  },
  {
    number: '04.',
    title: 'Architecture & BIM Delivery',
    description:
      'Design management, multidisciplinary BIM coordination, and technically grounded project leadership from concept through execution.',
    focusLabel: 'Precision in Practice',
    filterCategory: 'all',
    capabilities: [
      'Multidisciplinary BIM coordination & clash resolution',
      'Design-to-construction technical governance',
      'International stakeholder & engineering leadership',
    ],
  },
];

export const SELECTED_PROJECTS: ProjectItem[] = [
  {
    id: 'resort-of-istanbul',
    index: '01',
    title: 'Resort of Istanbul',
    category: 'hospitality',
    categoryLabel: 'Hospitality',
    year: '2022',
    location: 'Istanbul, Türkiye',
    countryCode: 'TR',
    role: 'Senior Architect',
    area: '169,000',
    areaUnit: 'm² Project Area',
    featured: true,
    summary:
      'A large-scale luxury hospitality destination orchestrating stepped terraced pavilions, wellness courtyards, and uninterrupted Bosphorus-oriented sightlines across 169,000 m².',
    spatialStrategy:
      'Terraced massing minimizes visual bulk along the natural contour while separating private villa clusters from vibrant waterfront social promenades.',
    deliverables: [
      'Architectural Concept & Massing',
      'Hospitality Masterplan',
      'Multidisciplinary Engineering Coordination',
    ],
    artVariant: 'istanbul',
  },
  {
    id: 'new-city-of-chabahar',
    index: '02',
    title: 'New City of Chabahar',
    category: 'urban',
    categoryLabel: 'Urban Design',
    year: '2017',
    location: 'Chabahar, Iran',
    countryCode: 'IR',
    role: 'Concept Design',
    area: '6.24M',
    areaUnit: 'm² Project Area',
    summary:
      'An expansive 6.24 million m² coastal urban masterplan structuring climate-resilient neighborhoods, civic spines, and shaded public corridors along the Oman Sea.',
    spatialStrategy:
      'Oriented urban blocks capture prevailing maritime breezes while integrating green retention basins and pedestrian-first neighborhood clusters.',
    deliverables: [
      'Urban Concept Masterplan',
      'Mobility & Civic Spine Framework',
      'Microclimate & Environmental Strategy',
    ],
    artVariant: 'chabahar',
  },
  {
    id: 'resort-of-tyumen',
    index: '03',
    title: 'Resort of Tyumen',
    category: 'hospitality',
    categoryLabel: 'Hospitality',
    year: '2021',
    location: 'Tyumen, Russia',
    countryCode: 'RU',
    role: 'Senior Architect',
    area: '340,000',
    areaUnit: 'm² Project Area',
    summary:
      'A 340,000 m² four-season thermal and wellness resort designed to thrive across severe continental winters and luminous Siberian summers.',
    spatialStrategy:
      'Enclosed winter-garden atriums bridge timber-and-glass accommodation wings with indoor thermal lagoons and outdoor forest trails.',
    deliverables: [
      'Four-Season Resort Architecture',
      'Thermal Wellness Complex Layout',
      'Envelope & Cold-Climate Engineering',
    ],
    artVariant: 'tyumen',
  },
  {
    id: 'tis-residential-complex',
    index: '04',
    title: 'Tis Residential Complex',
    category: 'residential',
    categoryLabel: 'Residential',
    year: '2018',
    location: 'Chabahar, Iran',
    countryCode: 'IR',
    role: 'Senior Architect',
    area: '720,000',
    areaUnit: 'm² Project Area',
    summary:
      'A 720,000 m² integrated residential community uniting stepped courtyard housing, neighborhood retail, and shaded communal gardens.',
    spatialStrategy:
      'Modular cluster typologies create semi-private shaded micro-courtyards that reduce solar heat gain while fostering community interaction.',
    deliverables: [
      'Residential Masterplan',
      'Housing Typology Architecture',
      'Community Realm & Facade Systems',
    ],
    artVariant: 'tis',
  },
  {
    id: 'magmat-bogazi-tourism',
    index: '05',
    title: 'Mağmat Boğazı Tourism',
    category: 'hospitality',
    categoryLabel: 'Tourism',
    year: '2025',
    location: 'Trabzon, Türkiye',
    countryCode: 'TR',
    role: 'Senior Architect',
    area: '61,840',
    areaUnit: 'm² Project Area',
    summary:
      'A mountain-valley tourism development along the lush Mağmat Boğazı ridge, framing panoramic Black Sea highland vistas across 61,840 m².',
    spatialStrategy:
      'Cantilevered hospitality decks follow steep ridge topography with minimal earthwork, pairing stone plinths with slender glazed pavilions.',
    deliverables: [
      'Topographic Tourism Masterplan',
      'Boutique Hospitality Pavilions',
      'BIM Design Management',
    ],
    artVariant: 'magmat',
  },
  {
    id: 'luxury-point-apartments',
    index: '06',
    title: 'Luxury Point Apartments',
    category: 'residential',
    categoryLabel: 'Residential',
    year: '2024',
    location: 'Trabzon, Türkiye',
    countryCode: 'TR',
    role: 'Senior Architect',
    area: '18,200',
    areaUnit: 'm² Project Area',
    summary:
      'A refined 18,200 m² contemporary coastal residence crafted around expansive corner glazing, deep recessed terraces, and clean structural rhythm.',
    spatialStrategy:
      'Dual-aspect floorplates maximize natural cross-ventilation and coastal views while giving every residence generous outdoor living terraces.',
    deliverables: [
      'Full Architectural Design',
      'Facade Detailing & Materiality',
      'BIM Coordination & Delivery',
    ],
    artVariant: 'luxury',
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    number: '01',
    period: '2024 — Present',
    role: 'Founder, Architect & Project Manager',
    organization: 'Ayandes OÜ',
    location: 'Tallinn, Estonia',
    highlight:
      'Leading international architectural design, hospitality masterplanning, and BIM-driven project delivery across Europe and the Middle East.',
  },
  {
    number: '02',
    period: '2021 — 2025',
    role: 'Senior Architect & Head of Engineering',
    organization: 'Surur Group International',
    location: 'Istanbul, Türkiye',
    highlight:
      'Directed multidisciplinary architectural and engineering teams on landmark hospitality, tourism, and luxury residential developments.',
  },
  {
    number: '03',
    period: '2016 — 2021',
    role: 'Founder, Architect & Project Manager',
    organization: 'Mohitma International',
    location: 'Tehran, Iran',
    highlight:
      'Established and led an architectural practice delivering large-scale residential complexes and coastal urban masterplans.',
  },
  {
    number: '04',
    period: '2009 — 2016',
    role: 'Architect & Site Supervisor',
    organization: 'KSKD International',
    location: 'Zahedan, Iran',
    highlight:
      'Oversaw architectural detailing, technical documentation, and on-site construction supervision across institutional and housing builds.',
  },
  {
    number: '05',
    period: '2007 — 2009',
    role: 'Assistant Architect Engineer',
    organization: 'Rahshahr International Group',
    location: 'Zahedan, Iran',
    highlight:
      'Contributed to architectural drafting, structural coordination, and urban infrastructure studies.',
  },
];

export const RESEARCH_PAPERS: ResearchItem[] = [
  {
    id: 'istanbul-conceptual-2024',
    year: '2024',
    title: 'Conceptual Architectural Design That Makes a Difference in Istanbul',
    venue: 'Blind Spots in Architecture II',
    location: 'Riga, Latvia',
    abstract:
      'Examines how bold conceptual frameworks can reconcile dense historic urban fabric, seismic engineering realities, and contemporary hospitality identity in rapidly transforming Istanbul.',
    themes: ['Conceptual Design', 'Urban Identity', 'Istanbul Context'],
    citation:
      'Navabiasl, D. (2024). Conceptual Architectural Design That Makes a Difference in Istanbul. Blind Spots in Architecture II, Riga, Latvia.',
  },
  {
    id: 'water-recycling-2024',
    year: '2024',
    title: 'Water and Wastewater Management and Recycling in Educational Spaces',
    venue: 'CSRW24 International Conference',
    location: 'Varese, Italy',
    abstract:
      'Investigates closed-loop greywater recovery, rainwater harvesting integration, and spatial pedagogy in educational architecture to measurably reduce municipal water demand.',
    themes: ['Sustainable Systems', 'Water Recycling', 'Educational Architecture'],
    citation:
      'Navabiasl, D. (2024). Water and Wastewater Management and Recycling in Educational Spaces. CSRW24 International Conference, Varese, Italy.',
  },
  {
    id: 'ethics-construction-2022',
    year: '2022',
    title: 'Professional Ethics and Construction Projects in Iran',
    venue: 'Industry Solutions Conference',
    location: 'Istanbul, Türkiye',
    abstract:
      'Analyzes governance, specification integrity, and professional accountability across complex multi-stakeholder construction delivery workflows.',
    themes: ['Project Governance', 'Construction Ethics', 'Delivery Standards'],
    citation:
      'Navabiasl, D. (2022). Professional Ethics and Construction Projects in Iran. Industry Solutions Conference, Istanbul, Türkiye.',
  },
  {
    id: 'spirit-of-structure-2012',
    year: '2012',
    title: 'Inspiring the Spirit of Architecture on Structure',
    venue: 'ARCHHIST12',
    location: 'Istanbul, Türkiye',
    abstract:
      'Explores the expressive convergence of load-bearing tectonic logic and poetic spatial atmosphere across historical and contemporary architectural precedents.',
    themes: ['Tectonic Expression', 'Structural Poetics', 'Architectural Theory'],
    citation:
      'Navabiasl, D. (2012). Inspiring the Spirit of Architecture on Structure. ARCHHIST12, Istanbul, Türkiye.',
  },
];

export const RECOGNITIONS: RecognitionItem[] = [
  {
    year: '2021',
    title: 'Community Center, Pardis Design',
    issuer: 'Alefba Group, Seattle',
  },
  {
    year: '2010',
    title: 'MirMiran Conceptual Architecture Competition',
    issuer: 'Water & Architecture, Tehran',
  },
  {
    year: '2009',
    title: 'First Prize, Model / Maquette Competition',
    issuer: 'Islamic Azad University, Zahedan',
  },
];

export const PRACTICE_PROFILE = {
  principal: 'Davood Navabiasl',
  title: 'Senior Architect & Architectural Engineer',
  company: 'Ayandes OÜ',
  headquarters: 'Tallinn, Estonia',
  email: 'info@davood-navabiasl.com',
  established: '2007',
  regions: ['Estonia & Europe', 'Türkiye', 'Middle East', 'International Commissions'],
  languages: ['English', 'Persian', 'Turkish'],
  credentials: [
    'U.S. Green Building Council (USGBC) Member',
    '15+ Years Architectural & Engineering Leadership',
    'BIM Coordination & Multidisciplinary Delivery',
  ],
  externalLinks: [
    { label: 'Ayandes OÜ', url: 'https://ayandes.com/' },
    { label: 'USGBC Profile', url: 'https://www.usgbc.org/people/davood-navabiasl/0010816740' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/davood-navabiasl/' },
  ],
};
