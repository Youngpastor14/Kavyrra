import {
  JournalArticle,
  KavyrraArtist,
  KavyrraEvent,
  PartnershipTier,
  PrivateFormat,
} from '../types/kavyrra';

export const BRAND = {
  name: 'KAVYRRA',
  pronunciation: 'kuh-VEER-ah',
  descriptor: 'Culture. Music. Experiences.',
  tagline: 'Beyond the Ordinary. Into the Extraordinary.',
  positioning: 'Premium entertainment and experiential events across Nigeria and international destinations.',
  email: 'concierge@kavyrra.com',
  pressEmail: 'press@kavyrra.com',
  partnershipsEmail: 'partners@kavyrra.com',
  hubs: ['Lagos, Nigeria', 'Accra, Ghana', 'Dubai, UAE', 'London, UK'],
};

export const PRIVATE_PAVILION_IMAGE =
  '/src/assets/images/private_experience_pavilion_1796867770091.jpg';

export const EVENTS: KavyrraEvent[] = [
  {
    slug: 'afterglow',
    title: 'AFTERGLOW',
    subtitle: 'Waterfront Architectural Sound & Light Festival',
    location: 'Lagos, Nigeria',
    country: 'Nigeria',
    venue: 'Victoria Island Waterfront Pavilion (Conceptual Site)',
    category: 'Music Festival',
    concept: 'An immersive night of music, culture and extraordinary performances.',
    description:
      'AFTERGLOW reimagines the open-air festival format on the Lagos shoreline. Centered beneath a monumental suspended steel light-ring and custom spatial audio array, the gathering moves seamlessly from dusk acoustic performances into high-voltage electronic sets framed by Atlantic mist and precision architectural lighting.',
    dateFieldLabel: 'Calendar Slot',
    dateWindow: 'Dry Season Edition — Date Announcement Pending',
    durationFormat: 'Dusk to Dawn · Multi-Stage Waterfront Format',
    image: '/src/assets/images/event_afterglow_lagos_1796867768690.jpg',
    visualTheme: 'violet-ring',
    accentColor: '#7228F5',
    artistSlugs: ['kora-adebayo', 'zara-mensah', 'tunde-kazeem'],
    highlights: [
      {
        title: 'Suspended Halo Stage',
        detail:
          'A 28-meter brushed aluminum kinetic ring carrying motorized beams and synchronized spatial timecode.',
      },
      {
        title: 'Lagoon Horizon Acoustics',
        detail:
          'Directional line-array sound engineering tuned to maintain clarity across open waterfront air without acoustic wash.',
      },
      {
        title: 'Cultural Culinary Promenade',
        detail:
          'Curated contemporary Nigerian gastronomy pavilions integrated into shaded architectural walkways.',
      },
    ],
    ticketCategories: [
      {
        id: 'afterglow-main',
        name: 'General Floor Experience',
        accessLevel: 'Main Pavilion Deck',
        description: 'Full access to the main waterfront stage, kinetic art installations, and culinary promenade.',
        inclusions: [
          'Entry to all live stage programming',
          'Access to waterfront sound installations',
          'Dedicated digital wristband transit',
        ],
      },
      {
        id: 'afterglow-terrace',
        name: 'Elevated Horizon Terrace',
        accessLevel: 'Sightline Mezzanine',
        description: 'Raised architectural viewing terrace with unobstructed sightlines to the suspended halo rig.',
        inclusions: [
          'Priority fast-lane arrival',
          'Elevated acoustic lounge deck',
          'Curated hospitality bar access',
        ],
      },
      {
        id: 'afterglow-patron',
        name: 'KAVYRRA Patron Sanctuary',
        accessLevel: 'Private Backstage Lounge',
        description: 'Intimate architectural lounge adjacent to the stage deck with dedicated host concierge.',
        inclusions: [
          'Private chauffeur drop-off lane',
          'Dedicated hospitality table service',
          'Curated pre-show soundcheck preview',
        ],
      },
    ],
    defaultTicketUrl: 'https://tickets.kavyrra.example/afterglow-lagos',
    isFlagshipDemo: true,
  },
  {
    slug: 'nocturne',
    title: 'NOCTURNE',
    subtitle: 'Architectural Nightlife Sanctuary',
    location: 'Dubai, UAE',
    country: 'UAE',
    venue: 'DIFC Monolith Atrium (Conceptual Space)',
    category: 'Exclusive Nightlife',
    concept: 'An elevated nightlife experience designed around music, atmosphere and connection.',
    description:
      'NOCTURNE strips away the predictable excess of conventional clubbing in favor of tactile stone architecture, smoked glass acoustics, and sculptural light. Guests gather inside a subterranean-feeling atrium anchored by a suspended refractive prism that reacts subtly to sub-bass frequencies.',
    dateFieldLabel: 'Calendar Slot',
    dateWindow: 'Winter Season — Invitation & Release Window Pending',
    durationFormat: 'Late Evening · Intimate Sanctuary Format',
    image: '/src/assets/images/event_nocturne_dubai_1796867769395.jpg',
    visualTheme: 'prism-obsidian',
    accentColor: '#D6C8FF',
    artistSlugs: ['zara-mensah', 'tariq-al-mansoor', 'kora-adebayo'],
    highlights: [
      {
        title: 'Refractive Prism Centerpiece',
        detail:
          'Custom faceted optical acrylic chandelier refracting electric violet and warm tungsten light across dark marble floors.',
      },
      {
        title: '360-Degree Listening Booth',
        detail:
          'Central console positioned at floor level to dissolve the barrier between performer and room.',
      },
      {
        title: 'Acoustic Glass Mezzanine',
        detail:
          'Upper conversation galleries engineered for clear dialogue while overlooking the central dance floor.',
      },
    ],
    ticketCategories: [
      {
        id: 'nocturne-sanctuary',
        name: 'Sanctuary Floor Pass',
        accessLevel: 'Atrium Access',
        description: 'Admission to the main atrium floor and the late-night listening rooms.',
        inclusions: [
          'Full atrium musical programming',
          'Access to the ambient lounge gallery',
          'Signature arrival welcome ritual',
        ],
      },
      {
        id: 'nocturne-mezzanine',
        name: 'Mezzanine Salon Table',
        accessLevel: 'Elevated Private Alcove',
        description: 'Reserved architectural alcove overlooking the central prism chandelier and DJ console.',
        inclusions: [
          'Dedicated concierge escort from arrival',
          'Reserved stone mezzanine seating',
          'Curated bottle and non-alcoholic botanical pairing',
        ],
      },
    ],
    defaultTicketUrl: 'https://tickets.kavyrra.example/nocturne-dubai',
    isFlagshipDemo: true,
  },
  {
    slug: 'pulse',
    title: 'PULSE',
    subtitle: 'Contemporary Music, Art & Kinetic Culture',
    location: 'Accra, Ghana',
    country: 'Ghana',
    venue: 'Osu Brutalist Courtyard (Conceptual Venue)',
    category: 'Cultural Experience',
    concept: 'A celebration of contemporary music, art and creative culture.',
    description:
      'PULSE brings West African visual artists, modular synth builders, and contemporary performers into a raw concrete architectural complex in Accra. Across one uninterrupted evening, guests move freely between kinetic light sculptures, live hybrid percussion ensembles, and open-air conversation salons.',
    dateFieldLabel: 'Calendar Slot',
    dateWindow: 'Year-End Cultural Calendar — Date Announcement Pending',
    durationFormat: 'Twilight to Midnight · Multi-Discipline Exhibition',
    image: '/src/assets/images/event_pulse_accra_1796867784895.jpg',
    visualTheme: 'kinetic-concrete',
    accentColor: '#FF593D',
    artistSlugs: ['kora-adebayo', 'amara-osei', 'tunde-kazeem'],
    highlights: [
      {
        title: 'Kinetic Tension Sculpture',
        detail:
          'Suspended geometric light rods balanced on tensioned steel cables above the central courtyard.',
      },
      {
        title: 'Modular & Live Percussion Lab',
        detail:
          'Collaborative live performance pairing traditional talking-drum rhythms with analog modular synthesis.',
      },
      {
        title: 'Independent Design Market',
        detail:
          'Curated showcase of Ghanaian architectural fashion, sound prints, and tactile objects.',
      },
    ],
    ticketCategories: [
      {
        id: 'pulse-exhibition',
        name: 'Exhibition & Live Pass',
        accessLevel: 'Full Courtyard Access',
        description: 'Access to all kinetic installations, designer showcases, and live courtyard performances.',
        inclusions: [
          'Full evening gallery and stage entry',
          'Access to artist conversation salon',
          'Printed exhibition program folio',
        ],
      },
      {
        id: 'pulse-collector',
        name: 'Patron & Preview Pass',
        accessLevel: 'Early Studio Walkthrough',
        description: 'Private early walkthrough with the installation architects before public doors open.',
        inclusions: [
          'Guided architectural and sound preview',
          'Reserved balcony viewing access',
          'Limited-edition print monograph',
        ],
      },
    ],
    defaultTicketUrl: 'https://tickets.kavyrra.example/pulse-accra',
    isFlagshipDemo: true,
  },
  {
    slug: 'solstice-private',
    title: 'SOLSTICE SALON',
    subtitle: 'Architectural Dining & Spatial Sound Salon',
    location: 'Lagos & International',
    country: 'Multi-City',
    venue: 'Bespoke Private Residence or Gallery',
    category: 'Private Concept',
    concept: 'An intimate invitation-only convergence of fine gastronomy, sculptural light, and bespoke live composition.',
    description:
      'Designed for private patrons and cultural houses, SOLSTICE transforms raw private architectural spaces with a custom suspended wireframe canopy, bespoke quadraphonic chamber acoustics, and a multi-course sensory dinner.',
    dateFieldLabel: 'Scheduling',
    dateWindow: 'Commissioned Year-Round · Custom Dates',
    durationFormat: '4-Hour Curated Evening · Private Commissioning',
    image: PRIVATE_PAVILION_IMAGE,
    visualTheme: 'horizon-lattice',
    accentColor: '#7228F5',
    artistSlugs: ['amara-osei', 'tariq-al-mansoor'],
    highlights: [
      {
        title: 'Suspended Wireframe Canopy',
        detail:
          'Modular geometric light trellis tailored to the ceiling geometry of each host pavilion.',
      },
      {
        title: 'Bespoke Evening Score',
        detail:
          'Original ambient and electro-acoustic composition performed live in sync with course progression.',
      },
    ],
    ticketCategories: [
      {
        id: 'solstice-commission',
        name: 'Private Host Commission',
        accessLevel: 'Full Turnkey Production',
        description: 'Tailored production proposal scoped to your guest count, venue architecture, and city.',
        inclusions: [
          'Architectural spatial and lighting design',
          'Curated talent and live sound direction',
          'Dedicated hospitality production team',
        ],
      },
    ],
    defaultTicketUrl: '/private-events',
    isFlagshipDemo: false,
  },
  {
    slug: 'monolith-london',
    title: 'MONOLITH',
    subtitle: 'Diaspora Electronic & Visual Arts Showcase',
    location: 'London, UK',
    country: 'United Kingdom',
    venue: 'East London Turbine Hall (Conceptual Showcase)',
    category: 'Cultural Experience',
    concept: 'Bridging West African sonic innovation with brutalist European industrial architecture.',
    description:
      'MONOLITH brings KAVYRRA’s signature spatial language to London—pairing monumental vertical projection monoliths with Afro-electronic live sets inside an industrial concrete hall.',
    dateFieldLabel: 'Calendar Slot',
    dateWindow: 'Autumn Showcase — Concept Portfolio',
    durationFormat: 'Evening Showcase · Hybrid Audio-Visual Format',
    visualTheme: 'submerged-monolith',
    accentColor: '#FF593D',
    artistSlugs: ['zara-mensah', 'kora-adebayo'],
    highlights: [
      {
        title: 'Tri-Monolith Projection Array',
        detail:
          'Three 9-meter matte aluminum screens displaying real-time generative typography and light fields.',
      },
      {
        title: 'Cross-Continental Collaboration',
        detail:
          'Back-to-back live performances uniting Lagos, Accra, and London electronic producers.',
      },
    ],
    ticketCategories: [
      {
        id: 'monolith-pass',
        name: 'Showcase Admission',
        accessLevel: 'Main Turbine Floor',
        description: 'Full access to the audio-visual showcase and exhibition foyer.',
        inclusions: [
          'Full evening showcase entry',
          'Exhibition foyer access',
        ],
      },
    ],
    defaultTicketUrl: 'https://tickets.kavyrra.example/monolith-london',
    isFlagshipDemo: true,
  },
];

export const ARTISTS: KavyrraArtist[] = [
  {
    slug: 'kora-adebayo',
    name: 'Kora Adebayo',
    discipline: 'Modular Live Producer & Spatial Sound Architect',
    origin: 'Lagos, Nigeria',
    biography:
      'Working between analog modular rigs and traditional West African polyrhythms, Kora Adebayo composes expansive live sets engineered specifically for open-air architectural spaces and waterfront acoustics.',
    creativePractice:
      'Combines custom-patched Eurorack synthesis with sub-bass field recordings captured across Lagos Lagoon and concrete industrial spaces.',
    image: '/src/assets/images/artist_kora_adebayo_1796867772072.jpg',
    visualSignature: 'modular-pulse',
    associatedEventSlugs: ['afterglow', 'nocturne', 'pulse', 'monolith-london'],
    featuredSoundtrackNote: 'Portfolio Concept: 90-Minute Live Modular & Sub-Bass Architecture Set',
  },
  {
    slug: 'zara-mensah',
    name: 'Zara Mensah',
    discipline: 'Selector, Spatial DJ & Lighting Collaborator',
    origin: 'Accra / London',
    biography:
      'Known for high-tension, deeply textural club sets that blend percussive Afro-house, broken beat, and hypnotic deep techno, Zara Mensah treats every DJ booth as an extension of the room’s lighting console.',
    creativePractice:
      'Designs timecode-linked sound journeys that shift architectural light temperatures from deep violet darkness into stark strobe clarity.',
    image: '/src/assets/images/artist_zara_mensah_1796867770441.jpg',
    visualSignature: 'spatial-echo',
    associatedEventSlugs: ['afterglow', 'nocturne', 'monolith-london'],
    featuredSoundtrackNote: 'Portfolio Concept: 3-Hour Atrium Narrative & Timecode Light Set',
  },
  {
    slug: 'tunde-kazeem',
    name: 'Tunde Kazeem',
    discipline: 'Electro-Acoustic Percussionist & Ensemble Director',
    origin: 'Ibadan / Lagos, Nigeria',
    biography:
      'Tunde Kazeem leads hybrid ensembles where talking drums, amplified brass, and granular electronics lock into precise architectural grooves built for stadium-scale outdoor canopies.',
    creativePractice:
      'Integrates live rhythmic improvisation with real-time spatial delays distributed across 360-degree speaker arrays.',
    visualSignature: 'kinetic-brass',
    associatedEventSlugs: ['afterglow', 'pulse'],
    featuredSoundtrackNote: 'Portfolio Concept: Hybrid Talking Drum & Spatial Delay Ensemble',
  },
  {
    slug: 'tariq-al-mansoor',
    name: 'Tariq Al-Mansoor',
    discipline: 'Ambient Sound Designer & Late-Night Resident',
    origin: 'Dubai, UAE',
    biography:
      'Operating at the intersection of Middle Eastern harmonic scales and minimalist electronic texture, Tariq Al-Mansoor sculpts warm, low-end-rich atmospheres suited to glass-and-stone architectural sanctuaries.',
    creativePractice:
      'Specializes in multi-channel room tuning and subtle psychoacoustic transitions for private salons and late-night rooms.',
    visualSignature: 'prism-synth',
    associatedEventSlugs: ['nocturne', 'solstice-private'],
    featuredSoundtrackNote: 'Portfolio Concept: Quadraphonic Atrium Opening & Late Salon Score',
  },
  {
    slug: 'amara-osei',
    name: 'Amara Osei',
    discipline: 'Kinetic Light Sculptor & Sound Artist',
    origin: 'Accra, Ghana',
    biography:
      'Amara Osei builds suspended physical light instruments that translate vocal harmonies and percussive transients into delicate geometric motion inside brutalist cultural venues.',
    creativePractice:
      'Works with anodized aluminum, optical acrylic rods, and DMX-controlled warm tungsten filaments.',
    visualSignature: 'spatial-echo',
    associatedEventSlugs: ['pulse', 'solstice-private'],
    featuredSoundtrackNote: 'Portfolio Concept: Suspended Tension Light & Sound Installation',
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: 'architecture-of-gathering',
    title: 'The Architecture of Gathering: Why Stage Design Starts With Empty Space',
    category: 'Architecture',
    readTime: '5 min read',
    editionNote: 'KAVYRRA Editorial Essay',
    excerpt:
      'Before a single speaker or spotlight enters a venue, the proportions of darkness, air, and human circulation dictate how an audience feels.',
    image: '/src/assets/images/event_afterglow_lagos_1796867768690.jpg',
    visualPattern: 'monolith-grid',
    body: [
      'Most conventional events begin by filling a floor plan with branding walls, bars, and stage scaffolding until every square meter feels accounted for. At KAVYRRA, our spatial design process begins in reverse: we carve away visual noise until the architecture of the gathering itself becomes legible.',
      'Across waterfront venues in Lagos or stone atriums in Dubai, darkness is not the absence of design—it is the primary material. When darkness is calibrated properly, a single suspended brushed-steel ring or a controlled wash of electric violet acquires physical gravity.',
      'Acoustic sightlines and guest movement follow the same discipline. By elevating terraces only where needed and eliminating bottlenecks around hospitality touchpoints, crowds shift organically between collective euphoria at the stage and quiet connection at the perimeter.',
    ],
  },
  {
    slug: 'lagos-accra-sonic-corridor',
    title: 'Lagos to Accra: Designing for West Africa’s New Experiential Vanguard',
    category: 'Global Scenes',
    readTime: '6 min read',
    editionNote: 'Cultural Dispatch',
    excerpt:
      'How a generation of producers, spatial designers, and visual artists across West Africa is building world-class cultural formats on its own terms.',
    image: '/src/assets/images/event_pulse_accra_1796867784895.jpg',
    visualPattern: 'wave-field',
    body: [
      'West Africa’s contemporary sound culture has never lacked global influence, yet live production formats have often lagged behind the ambition of the music itself. A new creative generation in Lagos and Accra is closing that gap through meticulous spatial craft.',
      'Whether staging hybrid talking-drum and modular synth performances in a brutalist Accra courtyard or engineering directional waterfront arrays in Victoria Island, the standard is no longer spectacle for spectacle’s sake—it is intentionality.',
      'KAVYRRA operates inside this corridor to build recurring platforms where local visual artists, lighting programmers, and sound engineers collaborate alongside international technical directors.',
    ],
  },
  {
    slug: 'rethinking-nightlife-clarity',
    title: 'Beyond Excess: Restraint and Optical Clarity in Modern Nightlife',
    category: 'Nightlife Design',
    readTime: '4 min read',
    editionNote: 'Design Philosophy',
    excerpt:
      'Replacing sensory overload with sculptural light, tactile stone surfaces, and acoustic balance.',
    image: '/src/assets/images/event_nocturne_dubai_1796867769395.jpg',
    visualPattern: 'prism-beam',
    body: [
      'Traditional luxury nightlife has long relied on predictable formulas: blinding LED walls, competing color strobes, and VIP hierarchies that isolate guests from the sonic core of the room.',
      'NOCTURNE was conceived as a direct antidote. By centering the room around a single refractive prism sculpture and placing the sound console at floor level, the atmosphere rewards attention rather than overwhelming it.',
      'When lighting stays within a disciplined spectrum—void black shadow, deep electric violet ambient washes, and rare voltage orange highlights—textures of concrete, brushed metal, and human presence come sharply into focus.',
    ],
  },
  {
    slug: 'psychoacoustics-in-private-salons',
    title: 'Scoring the Room: Chamber Acoustics for Intimate Private Gatherings',
    category: 'Sound Culture',
    readTime: '5 min read',
    editionNote: 'Production Notes',
    excerpt:
      'How distributed quadraphonic sound and warm tungsten canopies turn private architectural dinners into living cultural moments.',
    image: PRIVATE_PAVILION_IMAGE,
    visualPattern: 'acoustic-orbit',
    body: [
      'Private events often suffer from an audio paradox: either background music is too faint to create atmosphere, or a conventional PA system forces guests to shout across the table.',
      'By deploying miniature point-source speakers hidden inside overhead geometric lighting canopies and tuning sub-frequencies softly to the stone floor, sound wraps around a private salon without fatiguing conversation.',
      'Paired with live electro-acoustic instrumentation tailored to the pacing of the evening, the space itself becomes an active instrument.',
    ],
  },
];

export const PARTNERSHIP_TIERS: PartnershipTier[] = [
  {
    id: 'presenting-patron',
    name: 'Presenting Cultural Patron',
    focus: 'Flagship Festival & Architectural Integration',
    description:
      'Co-create a signature physical environment, stage installation, or architectural pavilion integrated seamlessly into KAVYRRA’s flagship editions.',
    deliverables: [
      'Bespoke spatial pavilion or kinetic light collaboration',
      'Co-authored editorial and documentary film integration',
      'Private Patron Sanctuary hosting for executive guests',
      'Cross-market visibility across Lagos, Accra, and Dubai calendars',
    ],
  },
  {
    id: 'sonic-innovation',
    name: 'Sound & Technology Partner',
    focus: 'Acoustic Engineering, Lighting & Spatial Systems',
    description:
      'Showcase cutting-edge audio hardware, projection optics, or architectural lighting technology inside live, high-impact cultural environments.',
    deliverables: [
      'Real-world deployment in KAVYRRA stage and gallery rigs',
      'Technical case-study documentation and press access',
      'Curated artist workshop and demonstration sessions',
    ],
  },
  {
    id: 'hospitality-house',
    name: 'Hospitality & Lifestyle House',
    focus: 'Sensory Rituals, Gastronomy & Private Salons',
    description:
      'Design exclusive culinary pairings, bespoke botanical or spirits rituals, and elevated mezzanine lounge hospitality for discerning audiences.',
    deliverables: [
      'Exclusive mezzanine bar and tasting sanctuary curation',
      'Custom vessel, menu, and sensory atmosphere design',
      'Direct integration with private SOLSTICE salon commissions',
    ],
  },
];

export const PRIVATE_FORMATS: PrivateFormat[] = [
  {
    id: 'executive-salon',
    title: 'Executive Cultural Salons',
    setting: '20 – 80 Guests · Private Estates & Galleries',
    description:
      'Architectural dining tables beneath custom suspended light canopies, paired with bespoke chamber soundscapes and discreet concierge hospitality.',
    elements: [
      'Custom geometric lighting installation',
      'Live electro-acoustic or chamber electronic score',
      'Multi-course chef collaboration and sommelier pairing',
    ],
  },
  {
    id: 'brand-takeover',
    title: 'Architectural Brand Launches',
    setting: '100 – 600 Guests · Raw Warehouses & Waterfronts',
    description:
      'Full-scale transformation of industrial or waterfront sites for luxury fashion houses, automotive unveilings, and international cultural launches.',
    elements: [
      'Spatial stage & kinetic sculpture fabrication',
      'International & West African talent curation',
      'Guest journey, arrival architecture, and press hospitality',
    ],
  },
  {
    id: 'private-celebration',
    title: 'Bespoke Milestone Celebrations',
    setting: 'Curated Private Commissions · Global Destinations',
    description:
      'Turnkey creative direction, technical production, and private artist programming for milestone celebrations demanding absolute discretion.',
    elements: [
      'End-to-end creative & architectural direction',
      'Private security, arrival transit, and guest concierge',
      'Custom acoustic and lighting choreography',
    ],
  },
];
