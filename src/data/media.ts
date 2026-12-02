export interface GallerySlide {
  id: string;
  index: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  cropFocus?: string;
}

export interface BeforeAfterCase {
  id: string;
  index: string;
  category: string;
  title: string;
  caption: string;
  beforeSrc: string;
  beforeAlt: string;
  afterSrc: string;
  afterAlt: string;
}

/**
 * Curated section-indexed original photography for DR. Q Cleaning & Fumigation Services.
 * Every image is authentic company documentation pre-processed cleanly in /public/assets/images/.
 */
export const MEDIA_ASSETS = {
  brand: {
    logo: '/assets/aistudio/file_00000000e35882109c204df5385ba798_d865b5f5.png',
    logoAlt: 'DR. Q Cleaning & Fumigation Services official logo',
  },
  hero: {
    mainImage: '/assets/images/movein-marble-lounge.jpg',
    mainAlt:
      'Spotless modern Lagos residence featuring gleaming marble-veined floors, fluted timber wall, and glass-rail staircase finished by DR. Q',
  },
  beforeAfterCases: [
    {
      id: 'ba-pool',
      index: '01',
      category: 'Pool & Exterior Deck',
      title: 'Swimming Pool & Deck Restoration',
      caption:
        'Algae buildup and surface debris stripped away to reveal crystal-clear mosaic water and clean decking.',
      beforeSrc: '/assets/images/ba-pool-before.jpg',
      beforeAlt: 'Swimming pool filled with algae water and surface debris prior to DR. Q cleaning',
      afterSrc: '/assets/images/ba-pool-after.jpg',
      afterAlt: 'Crystal-blue tiled swimming pool and clean surround after DR. Q restoration',
    },
    {
      id: 'ba-kitchen',
      index: '02',
      category: 'Post-Construction Kitchen',
      title: 'Kitchen & Porcelain Floor Reset',
      caption:
        'Paint specks, fine builders dust, and construction haze lifted from dark floor tiles, counters, and cabinetry.',
      beforeSrc: '/assets/images/ba-kitchen-before.jpg',
      beforeAlt: 'Kitchen floor coated in white builders dust and paint specks prior to cleaning',
      afterSrc: '/assets/images/ba-kitchen-after.jpg',
      afterAlt: 'Spotless modern kitchen with clean marble counters and glossy floor tiles after DR. Q',
    },
    {
      id: 'ba-hexbath',
      index: '03',
      category: 'Tile & Grout Descaling',
      title: 'Matte Hexagon Bath & Marble Walls',
      caption:
        'Heavy construction residue removed from dark hexagon tiles and marble-veined alcove walls.',
      beforeSrc: '/assets/images/ba-hexbath-before.jpg',
      beforeAlt: 'Black hexagon bathroom floor covered in builders dust before DR. Q cleaning',
      afterSrc: '/assets/images/ba-hexbath-after.jpg',
      afterAlt: 'Clean matte-black hexagon floor tiles and marble-veined walls after descaling',
    },
  ] satisfies BeforeAfterCase[],
  sofaGallery: [
    {
      id: 'sofa-rotary',
      index: '01',
      src: '/assets/images/upholstery-rotary-scrub.jpg',
      alt: 'DR. Q upholstery specialist deep-scrubbing a taupe sofa with a rotary brush and commercial extractor',
      title: 'Deep Agitation & Extraction',
      caption: 'Rotary brush stain lift paired with wet-dry suction across sofa cushions.',
      cropFocus: 'object-[50%_28%]',
    },
    {
      id: 'sofa-blower',
      index: '02',
      src: '/assets/images/upholstery-blower-dry.jpg',
      alt: 'Royal blue commercial air-mover drying a freshly extracted cream sofa in a Lagos living room',
      title: 'High-Velocity Air Drying',
      caption: 'Controlled air circulation accelerating post-extraction dry time indoors.',
      cropFocus: 'object-center',
    },
    {
      id: 'sofa-recliner',
      index: '03',
      src: '/assets/images/upholstery-recliner-finish.jpg',
      alt: 'Freshly cleaned plush grey-beige microfiber recliner armchair with groomed pile finish',
      title: 'Velvet & Microfiber Care',
      caption: 'Uniform pile grooming across cushioned armrests and delicate seating.',
      cropFocus: 'object-center',
    },
    {
      id: 'sofa-rug',
      index: '04',
      src: '/assets/images/upholstery-rug-clean.jpg',
      alt: 'Bright freshly washed cream textured area rug restored to clean pile finish',
      title: 'Area Rug Restoration',
      caption: 'Deep shampoo rinse leaving woven rugs residue-free and ready for living spaces.',
      cropFocus: 'object-center',
    },
  ] satisfies GallerySlide[],
  residentialGallery: [
    {
      id: 'res-living',
      index: '01',
      src: '/assets/images/res-living-room.jpg',
      alt: 'Bright spacious modern residential living room with mirror-gloss white floor tiles and framed windows cleaned by DR. Q',
      title: 'Living Spaces & Glazing',
      caption: 'Mirror-gloss porcelain floor care and black-framed window detailing.',
      cropFocus: 'object-center',
    },
    {
      id: 'res-team',
      index: '02',
      src: '/assets/images/res-team-mopping.jpg',
      alt: 'Two uniformed DR. Q crew members wet-mopping tiled living and sink areas inside a Lagos home',
      title: 'Uniformed Home Care Crew',
      caption: 'Disciplined damp-mopping across main reception floors and sink stations.',
      cropFocus: 'object-[50%_60%]',
    },
    {
      id: 'res-bedroom',
      index: '03',
      src: '/assets/images/res-bedroom-tiles.jpg',
      alt: 'Clean marble-veined tiled bedroom with built-in dark wood wardrobe and sunlit window frames',
      title: 'Bedrooms & Wardrobes',
      caption: 'Marble-look floor restoration, timber wardrobe wiping, and window track care.',
      cropFocus: 'object-center',
    },
    {
      id: 'res-lounge',
      index: '04',
      src: '/assets/images/luxury-living-room-after.jpg',
      alt: 'Spotless double-height residence finished by DR. Q Cleaning & Fumigation Services in Lagos',
      title: 'Double-Height Residences',
      caption: 'Floor-to-ceiling marble finishes and bright open-plan reception zones.',
      cropFocus: 'object-center',
    },
  ] satisfies GallerySlide[],
  moveInGallery: [
    {
      id: 'movein-lounge',
      index: '01',
      src: '/assets/images/movein-marble-lounge.jpg',
      alt: 'Spotless modern move-in living room with gleaming marble-veined floor tiles, fluted timber feature wall, and glass-rail staircase',
      title: 'Main Living Hall & Staircase',
      caption: 'Marble-veined porcelain tiles, fluted timber wall, and glass balustrade ready to occupy.',
      cropFocus: 'object-[50%_55%]',
    },
    {
      id: 'movein-kitchen',
      index: '02',
      src: '/assets/images/movein-kitchen.jpg',
      alt: 'Clean modern fitted kitchen with dark marble wall tiles, light wood cabinets, marble waterfall island, and spotless sink',
      title: 'Fitted Kitchen & Waterfall Island',
      caption: 'Degreased marble counters, wood-grain cabinetry, sink fittings, and dark wall tiling.',
      cropFocus: 'object-center',
    },
    {
      id: 'movein-bathroom',
      index: '03',
      src: '/assets/images/movein-bathroom.jpg',
      alt: 'Pristine modern bathroom featuring a black freestanding tub, floating dual-sink vanity, frameless mirror, and porcelain walls',
      title: 'Primary Bathroom Suite',
      caption: 'Sanitized black soaking tub, floating dual vanity, mirror glass, and porcelain walls.',
      cropFocus: 'object-center',
    },
    {
      id: 'movein-chandelier',
      index: '04',
      src: '/assets/images/movein-chandelier-hall.jpg',
      alt: 'Bright crystal-chandelier reception hall with mirror-gloss white tiles and black marble media wall cleaned for move-in',
      title: 'Chandelier Reception Lounge',
      caption: 'Obsidian feature wall, crystal fixture surround, and mirror-sheen white porcelain.',
      cropFocus: 'object-[50%_45%]',
    },
  ] satisfies GallerySlide[],
  whyDrQ: {
    crewImage: '/assets/images/clean-lobby-lagos.jpg',
    crewAlt:
      'Clean marble-floored lobby lounge with reception counter, bar stools and seating finished by DR. Q Cleaning & Fumigation Services in Lagos',
    crewCaption: 'Polished lobby interior, finished and handed over in Lagos.',
  },
} as const;
