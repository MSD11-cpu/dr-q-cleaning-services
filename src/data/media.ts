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
    mainAlt: 'Bright reception room with marble-look floor tiles, wood wall panels, and a staircase',
  },
  beforeAfterCases: [
    {
      id: 'ba-pool',
      index: '01',
      category: 'Pool & Exterior Deck',
      title: 'Swimming Pool Before & After',
      caption: 'A green, debris-filled pool is shown beside the same pool with clear blue water and a clean surrounding deck.',
      beforeSrc: '/assets/images/ba-pool-before.jpg',
      beforeAlt: 'Swimming pool with green water and debris before cleaning',
      afterSrc: '/assets/images/ba-pool-after.jpg',
      afterAlt: 'Swimming pool with clear blue water and a clean tiled surround',
    },
    {
      id: 'ba-kitchen',
      index: '02',
      category: 'Kitchen Cleaning',
      title: 'Bright Kitchen Interior',
      caption: 'A bright fitted kitchen is shown in two views, including its white cabinets, counters, island, and tiled floor.',
      beforeSrc: '/assets/images/ba-kitchen-before.jpg',
      beforeAlt: 'Fitted kitchen with white cabinets, counters, island, and tiled floor',
      afterSrc: '/assets/images/ba-kitchen-after.jpg',
      afterAlt: 'Bright fitted kitchen with white cabinets, counters, island, and a warm-toned floor',
    },
    {
      id: 'ba-hexbath',
      index: '03',
      category: 'Bathroom Floor Cleaning',
      title: 'Hexagon Tile Floor Cleaning',
      caption: 'The same black hexagon-tile bathroom floor is shown with white residue before cleaning and a cleaner finish afterward.',
      beforeSrc: '/assets/images/ba-hexbath-before.jpg',
      beforeAlt: 'Black hexagon bathroom floor with visible white residue',
      afterSrc: '/assets/images/ba-hexbath-after.jpg',
      afterAlt: 'Black hexagon bathroom floor with a clean, even finish',
    },
  ] satisfies BeforeAfterCase[],
  sofaGallery: [
    {
      id: 'sofa-rotary',
      index: '01',
      src: '/assets/images/upholstery-rotary-scrub.jpg',
      alt: 'Cleaning worker using an upholstery cleaning machine on a light-coloured sofa',
      title: 'Sofa Cleaning in Progress',
      caption: 'A cleaning worker operates an extraction machine beside a light-coloured sofa.',
      cropFocus: 'object-[50%_28%]',
    },
    {
      id: 'sofa-blower',
      index: '02',
      src: '/assets/images/upholstery-blower-dry.jpg',
      alt: 'Blue air blower positioned beside a light-coloured sofa indoors',
      title: 'Sofa Drying Setup',
      caption: 'A blue air blower is positioned beside a light-coloured sofa after cleaning.',
      cropFocus: 'object-center',
    },
    {
      id: 'sofa-recliner',
      index: '03',
      src: '/assets/images/upholstery-recliner-finish.jpg',
      alt: 'Close view of a light-coloured upholstered recliner armchair',
      title: 'Upholstered Recliner',
      caption: 'Close view of the fabric, seat, and armrest of a light-coloured recliner.',
      cropFocus: 'object-center',
    },
    {
      id: 'sofa-rug',
      index: '04',
      src: '/assets/images/upholstery-rug-clean.jpg',
      alt: 'Close view of a light textured fabric surface after cleaning',
      title: 'Textured Fabric Cleaning',
      caption: 'Close view of a light, textured fabric surface with its pile clearly visible.',
      cropFocus: 'object-center',
    },
  ] satisfies GallerySlide[],
  residentialGallery: [
    {
      id: 'res-living',
      index: '01',
      src: '/assets/images/res-living-room.jpg',
      alt: 'Bright open room with glossy white floor tiles and black-framed windows',
      title: 'Bright Living Space',
      caption: 'Open interior with glossy white floor tiles, large windows, and bright walls.',
      cropFocus: 'object-center',
    },
    {
      id: 'res-team',
      index: '02',
      src: '/assets/images/res-team-mopping.jpg',
      alt: 'Two cleaning workers mopping a tiled interior space',
      title: 'Cleaning Team at Work',
      caption: 'Two workers mop the floor of an interior space with tiled surfaces.',
      cropFocus: 'object-[50%_60%]',
    },
    {
      id: 'res-bedroom',
      index: '03',
      src: '/assets/images/res-bedroom-tiles.jpg',
      alt: 'Marble-look tiled floor beside a wardrobe and window',
      title: 'Marble-Look Floor',
      caption: 'Marble-look tiled floor with a wardrobe and window visible in the background.',
      cropFocus: 'object-center',
    },
    {
      id: 'res-lounge',
      index: '04',
      src: '/assets/images/luxury-living-room-after.jpg',
      alt: 'Large polished interior with a dark marble feature wall and staircase',
      title: 'Polished Reception Interior',
      caption: 'Spacious interior with glossy floor tiles, a dark feature wall, staircase, and seating area.',
      cropFocus: 'object-center',
    },
  ] satisfies GallerySlide[],
  moveInGallery: [
    {
      id: 'movein-lounge',
      index: '01',
      src: '/assets/images/movein-marble-lounge.jpg',
      alt: 'Bright reception room with marble-look floor, wood wall panels, and staircase',
      title: 'Main Reception Room',
      caption: 'Bright reception room with marble-look floor tiles, wood wall panels, and a staircase.',
      cropFocus: 'object-[50%_55%]',
    },
    {
      id: 'movein-kitchen',
      index: '02',
      src: '/assets/images/movein-kitchen.jpg',
      alt: 'Fitted kitchen with dark wall tiles, wood cabinets, island, and counter',
      title: 'Fitted Kitchen',
      caption: 'Fitted kitchen with dark wall tiles, wood cabinets, island, and light counters.',
      cropFocus: 'object-center',
    },
    {
      id: 'movein-bathroom',
      index: '03',
      src: '/assets/images/movein-bathroom.jpg',
      alt: 'Bright bathroom with a black freestanding tub, vanity, mirror, and white walls',
      title: 'Bathroom Interior',
      caption: 'Bright bathroom with a black freestanding tub, vanity, mirror, and white wall tiles.',
      cropFocus: 'object-center',
    },
    {
      id: 'movein-chandelier',
      index: '04',
      src: '/assets/images/movein-chandelier-hall.jpg',
      alt: 'Bright reception room with chandelier, glossy floor tiles, and dark feature wall',
      title: 'Chandelier Reception Hall',
      caption: 'Bright reception room with a chandelier, glossy floor tiles, and a dark feature wall.',
      cropFocus: 'object-[50%_45%]',
    },
  ] satisfies GallerySlide[],
  whyDrQ: {
    crewImage: '/assets/images/clean-lobby-lagos.jpg',
    crewAlt: 'Clean marble-floored lobby lounge with reception counter, bar stools and seating finished by DR. Q Cleaning & Fumigation Services in Lagos',
    crewCaption: 'Polished lobby interior, finished and handed over in Lagos.',
  },
} as const;
