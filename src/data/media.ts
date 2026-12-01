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
    residential: '/assets/images/upholstery-armchair-overhead.jpg',
    moveIn: '/assets/images/after-bedroom-floor.jpg',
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
} as const;
