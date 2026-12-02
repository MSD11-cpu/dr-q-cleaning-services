export type MediaCategory = 'residential' | 'upholstery' | 'fumigation';

export interface MediaAsset {
  id: string;
  src: string;
  alt: string;
  caption: string;
  sectionTag: string;
  category: MediaCategory;
}

export interface VideoAsset {
  id: string;
  src: string;
  poster: string;
  title: string;
  caption: string;
  category: MediaCategory;
}

/**
 * Central section-indexed asset registry for DR. Q Cleaning & Fumigation Services.
 * Official logo and supplied photos/videos are tracked per section for seamless replacement
 * as additional section assets arrive.
 */
export const MEDIA_ASSETS = {
  brand: {
    logo: '/assets/aistudio/file_00000000e35882109c204df5385ba798_d865b5f5.png',
    logoAlt: 'DR. Q Cleaning & Fumigation Services official logo',
    status: 'official-supplied',
  },
  hero: {
    mainImage: '/assets/images/luxury-living-room-after.jpg',
    mainAlt: 'Spotless double-height residence finished by DR. Q Cleaning & Fumigation Services in Lagos',
    walkthroughVideo: '/assets/aistudio/videoplayback-2_9cd41950.mp4',
    status: 'active-business-photo',
  },
  services: {
    beforeAfter: '/assets/images/ba-pool-after.jpg',
    sofaUpholstery: '/assets/images/sofa-extraction-machine.jpg',
    residential: '/assets/images/res-team-mopping.jpg',
    moveIn: '/assets/images/movein-marble-lounge.jpg',
    postConstruction: '/assets/images/after-bathroom-marble.jpg',
    windows: '/assets/images/window-floor-cleaning.jpg',
    fumigation: '/assets/images/pest-control-treatment.jpg',
  },
  team: {
    supervisor: {
      id: 'team-supervisor',
      src: '/assets/images/team-drq-uniform.jpg',
      alt: 'DR. Q Cleaning & Fumigation Services technician in branded royal blue uniform on site in Lagos',
      caption: 'Uniformed field supervision from intake assessment to handover',
      sectionTag: 'Operations & Field Crew',
      category: 'residential' as MediaCategory,
    },
    arrival: {
      id: 'team-arrival',
      src: '/assets/images/team-lead-arrival.jpg',
      alt: 'DR. Q field lead conducting pre-clean site briefing inside a Lagos residence',
      caption: 'Pre-clean site assessment prior to deep home reset',
      sectionTag: 'Site Briefing',
      category: 'residential' as MediaCategory,
    },
  },
  gallery: [
    {
      id: 'gal-luxury-living',
      src: '/assets/images/luxury-living-room-after.jpg',
      alt: 'Double-height marble wall and polished floor tiles after residential finishing',
      caption: 'Double-height marble wall and glossy floor finishing',
      sectionTag: 'Post-Construction & Residential',
      category: 'residential',
    },
    {
      id: 'gal-sofa-extraction',
      src: '/assets/images/sofa-extraction-machine.jpg',
      alt: 'DR. Q technician operating wet-dry extraction vacuum on grey fabric sofa cushions',
      caption: 'Industrial wet-dry extraction on modular sofa cushions',
      sectionTag: 'Sofa / Upholstery Cleaning',
      category: 'upholstery',
    },
    {
      id: 'gal-area-rug',
      src: '/assets/images/area-rug-cleaning.jpg',
      alt: 'Technician performing rotary brush shampooing and extraction on a cream area rug',
      caption: 'Rotary agitation and rinse extraction on woven area rugs',
      sectionTag: 'Area Rug Cleaning',
      category: 'upholstery',
    },
    {
      id: 'gal-window-floor',
      src: '/assets/images/window-floor-cleaning.jpg',
      alt: 'Specialist in high-visibility vest detailing tall interior windows over tiled flooring',
      caption: 'Window frame detailing and marble-look floor restoration',
      sectionTag: 'Window & Floor Detailing',
      category: 'residential',
    },
    {
      id: 'gal-pest-control',
      src: '/assets/images/pest-control-treatment.jpg',
      alt: 'Specialist applying high-reach perimeter fumigation treatment around ceiling corners and drapery',
      caption: 'High-reach perimeter fumigation and bed bug extermination',
      sectionTag: 'Targeted Fumigation',
      category: 'fumigation',
    },
    {
      id: 'gal-velvet-armchair',
      src: '/assets/images/upholstery-velvet-detail.jpg',
      alt: 'DR. Q specialist hand-cleaning a charcoal velvet armchair in a Lagos living room',
      caption: 'Targeted velvet armchair agitation and stain lift',
      sectionTag: 'Upholstery Detailing',
      category: 'upholstery',
    },
    {
      id: 'gal-armchair-overhead',
      src: '/assets/images/upholstery-armchair-overhead.jpg',
      alt: 'Overhead view of DR. Q Cleaning & Fumigation Services specialist servicing living room seating',
      caption: 'Full living room seating and floor sanitation',
      sectionTag: 'Residential Living Room',
      category: 'upholstery',
    },
    {
      id: 'gal-bathroom-marble',
      src: '/assets/images/after-bathroom-marble.jpg',
      alt: 'Clean marble-patterned bathroom walls, pedestal sink, and tiled floor after residential cleaning',
      caption: 'Descaled marble bathroom walls, sink, and tiled flooring',
      sectionTag: 'Move-In Bath Detailing',
      category: 'residential',
    },
  ] satisfies MediaAsset[],
  videos: [
    {
      id: 'vid-home-walkthrough',
      src: '/assets/aistudio/videoplayback-2_9cd41950.mp4',
      poster: '/assets/images/after-bedroom-floor.jpg',
      title: 'Move-In Apartment Walkthrough',
      caption: 'Post-cleaning floor, window, and marble bathroom inspection.',
      category: 'residential',
    },
    {
      id: 'vid-home-reset',
      src: '/assets/aistudio/videoplayback-1_b5e3ab43.mp4',
      poster: '/assets/images/team-lead-arrival.jpg',
      title: 'Full Home Reset Intake',
      caption: 'On-site briefing prior to full decluttering and deep reset.',
      category: 'residential',
    },
    {
      id: 'vid-floor-prep',
      src: '/assets/aistudio/videoplayback_a50dfbbd.mp4',
      poster: '/assets/images/after-bedroom-floor.jpg',
      title: 'Bedroom & Surface Preparation',
      caption: 'Methodical sweeping, fixture wipe-down, and floor prep.',
      category: 'residential',
    },
  ] satisfies VideoAsset[],
  beforeAfter: [
    {
      id: 'ba-pool',
      category: 'Pool & Exterior Deck',
      title: 'Swimming Pool & Wooden-Tile Deck Restoration',
      subtitle:
        'Algae buildup, stagnant debris, and dusty surround cleared to crystal-blue mosaic tiles and clean decking.',
      beforeSrc: '/assets/images/ba-pool-before.jpg',
      beforeAlt: 'Swimming pool filled with green algae water and debris prior to DR. Q restoration',
      beforeLabel: 'BEFORE',
      afterSrc: '/assets/images/ba-pool-after.jpg',
      afterAlt: 'Crystal-blue tiled swimming pool and clean wooden-tile deck after DR. Q cleaning',
      afterLabel: 'AFTER',
    },
    {
      id: 'ba-kitchen',
      category: 'Post-Construction Kitchen',
      title: 'Luxury Kitchen & Floor Tile Detailing',
      subtitle:
        'Paint splatters, grout dust, and construction haze lifted from dark floor tiles, counters, and cabinetry.',
      beforeSrc: '/assets/images/ba-kitchen-before.jpg',
      beforeAlt: 'White kitchen floor covered in post-construction dust and paint specks before cleaning',
      beforeLabel: 'BEFORE',
      afterSrc: '/assets/images/ba-kitchen-after.jpg',
      afterAlt: 'Spotless modern white kitchen with rich polished floor tiles and clean island after DR. Q detailing',
      afterLabel: 'AFTER',
    },
    {
      id: 'ba-hexbath',
      category: 'Tile & Grout Descaling',
      title: 'Matte Black Hexagon Floor & Marble Wall Reset',
      subtitle:
        'Heavy white builders dust and residue stripped from matte hexagon tiles and marble-veined alcove walls.',
      beforeSrc: '/assets/images/ba-hexbath-before.jpg',
      beforeAlt: 'Black hexagon bathroom floor coated in heavy white builders dust before cleaning',
      beforeLabel: 'BEFORE',
      afterSrc: '/assets/images/ba-hexbath-after.jpg',
      afterAlt: 'Crisp matte-black hexagon floor tiles and clean marble-veined walls after DR. Q descaling',
      afterLabel: 'AFTER',
    },
    {
      id: 'ba-utility',
      category: 'Deep Stain & Haze Removal',
      title: 'Terracotta Utility Wash Basin & Floor Restoration',
      subtitle:
        'Thick cement haze and construction grime scrubbed clean across terracotta floor tiles, drain, and wall backsplash.',
      beforeSrc: '/assets/images/ba-utility-before.jpg',
      beforeAlt: 'Outdoor terracotta tiled wash basin covered in white cement haze and dirt before cleaning',
      beforeLabel: 'BEFORE',
      afterSrc: '/assets/images/ba-utility-after.jpg',
      afterAlt: 'Clean restored terracotta utility wash basin, tap, and floor tiles after DR. Q cleaning',
      afterLabel: 'AFTER',
    },
  ],
  upholsterySection: [
    {
      id: 'sofa-rotary-scrub',
      src: '/assets/images/upholstery-rotary-scrub.jpg',
      alt: 'DR. Q upholstery specialist deep-scrubbing a taupe sofa with a rotary brush and commercial extractor',
      tag: 'Deep Agitation & Extraction',
      caption: 'Rotary brush stain lift paired with wet-dry suction on fabric seating',
      cropFocus: 'object-[50%_25%]',
    },
    {
      id: 'sofa-blower-dry',
      src: '/assets/images/upholstery-blower-dry.jpg',
      alt: 'Royal blue industrial air-mover drying a freshly cleaned cream sofa inside a Lagos living room',
      tag: 'Air-Mover Drying',
      caption: 'High-velocity air circulation accelerating post-extraction dry time',
      cropFocus: 'object-center',
    },
    {
      id: 'sofa-recliner-finish',
      src: '/assets/images/upholstery-recliner-finish.jpg',
      alt: 'Freshly cleaned plush grey-beige microfiber recliner armchair with groomed pile finish',
      tag: 'Microfiber & Recliner Care',
      caption: 'Uniform pile grooming across cushioned armrests and headrests',
      cropFocus: 'object-center',
    },
    {
      id: 'sofa-bedframe-clean',
      src: '/assets/images/upholstery-bedframe-clean.jpg',
      alt: 'DR. Q technician deep-cleaning a cream tufted upholstered bed frame beside a protective-wrapped mattress',
      tag: 'Upholstered Bed Frames',
      caption: 'Detail extraction along pleated bed surrounds and headboards',
      cropFocus: 'object-[50%_30%]',
    },
    {
      id: 'sofa-lounge-chairs',
      src: '/assets/images/upholstery-lounge-chairs.jpg',
      alt: 'Red, yellow, charcoal, and brown commercial lounge chairs and ottomans cleaned outdoors by DR. Q',
      tag: 'Commercial Lounge Suites',
      caption: 'Batch shampooing and open-air drying for multi-piece lounge seating',
      cropFocus: 'object-center',
    },
    {
      id: 'sofa-accent-chairs',
      src: '/assets/images/upholstery-accent-chairs.jpg',
      alt: 'Teal and neutral grey upholstered dining and accent chairs freshly serviced by DR. Q',
      tag: 'Dining & Accent Seating',
      caption: 'Fabric dining chairs and accent armchairs treated without fibre distortion',
      cropFocus: 'object-center',
    },
    {
      id: 'sofa-rug-foam',
      src: '/assets/images/upholstery-rug-foam.jpg',
      alt: 'DR. Q technician applying rotary shampoo foam wash across a cream textured area rug',
      tag: 'Deep Foam Agitation',
      caption: 'Controlled shampoo lather breaking down embedded rug soil',
      cropFocus: 'object-center',
    },
    {
      id: 'sofa-rug-clean',
      src: '/assets/images/upholstery-rug-clean.jpg',
      alt: 'Bright, freshly washed cream textured area rug restored to clean pile finish',
      tag: 'Restored Rug Finish',
      caption: 'Clean, residue-free textured weave ready to return indoors',
      cropFocus: 'object-center',
    },
  ],
  residentialSection: {
    featured: {
      id: 'res-living-room',
      src: '/assets/images/res-living-room.jpg',
      alt: 'Bright spacious modern residential living room with mirror-gloss white floor tiles and framed windows cleaned by DR. Q',
      areaLabel: 'Main Living Room & Glazing',
      caption: 'Mirror-gloss tile finishing, black-framed glazing, and spotless wall-to-wall living space preparation.',
      cropFocus: 'object-center',
    },
    supporting: [
      {
        id: 'res-team-mopping',
        src: '/assets/images/res-team-mopping.jpg',
        alt: 'Two uniformed DR. Q crew members wet-mopping tiled living and sink areas inside a Lagos home',
        areaLabel: 'Living Areas & Wash Stations',
        caption: 'Uniformed DR. Q team damp-mopping living room floor borders and adjacent basin zones.',
        cropFocus: 'object-[50%_30%]',
      },
      {
        id: 'res-bedroom-tiles',
        src: '/assets/images/res-bedroom-tiles.jpg',
        alt: 'Clean marble-veined tiled bedroom with built-in dark wood wardrobe and sunlit window frames',
        areaLabel: 'Bedrooms & Wardrobes',
        caption: 'Marble-look floor care, built-in wardrobe wiping, and window frame detailing.',
        cropFocus: 'object-center',
      },
      {
        id: 'res-bedframe-suite',
        src: '/assets/images/upholstery-bedframe-clean.jpg',
        alt: 'DR. Q technician deep-cleaning a cream tufted upholstered bed frame inside a bedroom',
        areaLabel: 'Master Bedroom Detailing',
        caption: 'Detailed extraction around upholstered bed frames while keeping mattresses wrapped clean.',
        cropFocus: 'object-[50%_30%]',
      },
      {
        id: 'res-polished-lounge',
        src: '/assets/images/res-polished-lounge.jpg',
        alt: 'Spacious open lounge hall with gleaming marble-patterned floor tiles and spotless seating zones',
        areaLabel: 'Open Lounges & Reception',
        caption: 'High-sheen marble-tile floor care and dust-free lounge seating zones.',
        cropFocus: 'object-[50%_40%]',
      },
      {
        id: 'res-floor-extraction',
        src: '/assets/images/res-floor-extraction.jpg',
        alt: 'Commercial wet-dry canister extractor vacuuming textured indoor carpet flooring',
        areaLabel: 'Carpeted Rooms & Corridors',
        caption: 'Commercial wet-dry extraction lifting tracked-in dust from carpeted residential spaces.',
        cropFocus: 'object-[50%_20%]',
      },
      {
        id: 'res-area-rug-fresh',
        src: '/assets/images/upholstery-rug-clean.jpg',
        alt: 'Bright freshly washed textured cream area rug ready for residential living spaces',
        areaLabel: 'Living Room Soft Furnishings',
        caption: 'Clean, residue-free textured area rugs finished for family living rooms.',
        cropFocus: 'object-center',
      },
    ],
  },
  moveInSection: {
    featured: {
      id: 'movein-marble-lounge',
      src: '/assets/images/movein-marble-lounge.jpg',
      alt: 'Spotless modern move-in living room with gleaming marble-veined floor tiles, fluted timber feature wall, and glass-rail staircase',
      roomZone: 'Main Living Hall & Staircase',
      caption: 'High-gloss marble-veined porcelain floors, fluted timber console, and glass-balustrade stairway prepared for immediate occupancy.',
      cropFocus: 'object-[50%_55%]',
    },
    supporting: [
      {
        id: 'movein-kitchen',
        src: '/assets/images/movein-kitchen.jpg',
        alt: 'Clean modern fitted kitchen with dark marble wall tiles, light wood cabinets, marble waterfall island, and spotless sink',
        roomZone: 'Fitted Kitchen & Island',
        caption: 'Degreased marble waterfall counters, wood-grain cabinetry, sink fittings, and spotless wall tiles ready to unpack.',
        cropFocus: 'object-center',
      },
      {
        id: 'movein-bathroom',
        src: '/assets/images/movein-bathroom.jpg',
        alt: 'Pristine modern bathroom featuring a black freestanding tub, floating dual-sink vanity, frameless mirror, and porcelain walls',
        roomZone: 'Primary Bathroom Suite',
        caption: 'Sanitized black soaking tub, dual-basin vanity, mirror glass, and gold-trimmed porcelain walls.',
        cropFocus: 'object-center',
      },
      {
        id: 'movein-chandelier-hall',
        src: '/assets/images/movein-chandelier-hall.jpg',
        alt: 'Bright crystal-chandelier reception hall with mirror-gloss white tiles and black marble media wall cleaned for move-in',
        roomZone: 'Chandelier Lounge',
        caption: 'Crystal light fixture surround, obsidian feature wall, and dust-free gloss porcelain floor tiles.',
        cropFocus: 'object-[50%_45%]',
      },
      {
        id: 'movein-stair-hall',
        src: '/assets/images/movein-stair-hall.jpg',
        alt: 'Move-in ready hall with white decorative wainscoting, crystal chandelier, architectural staircase, and clean burglar-bar windows',
        roomZone: 'Wainscoting & Staircase Hall',
        caption: 'Cleaned decorative wall panels, stair treads, glass balustrade, and burglar-bar window glazing.',
        cropFocus: 'object-[50%_50%]',
      },
      {
        id: 'movein-entry-foyer',
        src: '/assets/images/movein-entry-foyer.jpg',
        alt: 'Spotless sunlit entry foyer with twin timber-and-black doors, clean marble floor tiles, and sleek wall console',
        roomZone: 'Entry Foyer & Doors',
        caption: 'Freshly wiped entry doors, high-sheen floor tiles, and clean perimeter skirting welcoming new occupants.',
        cropFocus: 'object-center',
      },
      {
        id: 'movein-stairway-landing',
        src: '/assets/images/movein-stairway-landing.jpg',
        alt: 'Wide marble-veined residential lounge leading toward a hardwood staircase and spotless window frames',
        roomZone: 'Upper Landing & Corridor',
        caption: 'Dust-free corridor floors, window grille bars, and timber staircase steps cleared before move-in day.',
        cropFocus: 'object-center',
      },
      {
        id: 'movein-windowed-living',
        src: '/assets/images/movein-windowed-living.jpg',
        alt: 'Sunlit spacious living room with recessed tray ceiling, spotless white porcelain floor, and clean black-framed windows',
        roomZone: 'Windowed Living Suite',
        caption: 'Streak-free full-height window glazing, recessed ceiling trim, and bright move-in-ready living room tiles.',
        cropFocus: 'object-center',
      },
    ],
  },
} as const;
