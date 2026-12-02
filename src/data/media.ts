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
      category: 'Pool Cleaning',
      title: 'Swimming Pool Cleaning Transformation',
      caption: 'Pool cleaning before and after: green water and debris replaced by a clear, clean pool and surrounding deck.',
      beforeSrc: '/assets/images/ba-pool-before.jpg',
      beforeAlt: 'Swimming pool with green water and debris before cleaning',
      afterSrc: '/assets/images/ba-pool-after.jpg',
      afterAlt: 'Swimming pool with clear blue water and a clean tiled surround',
    },
    {
      id: 'ba-kitchen',
      index: '02',
      category: 'Residential Cleaning',
      title: 'Kitchen Cleaning Transformation',
      caption: 'Residential kitchen cleaning before and after, showing the fitted cabinets, counters, island, and floor.',
      beforeSrc: '/assets/images/ba-kitchen-before.jpg',
      beforeAlt: 'Fitted kitchen with white cabinets, counters, island, and tiled floor',
      afterSrc: '/assets/images/ba-kitchen-after.jpg',
      afterAlt: 'Bright fitted kitchen with white cabinets, counters, island, and a warm-toned floor',
    },
    {
      id: 'ba-hexbath',
      index: '03',
      category: 'Bathroom Cleaning',
      title: 'Bathroom Tile Cleaning Transformation',
      caption: 'Bathroom tile cleaning before and after, showing the black hexagon floor before and after the clean.',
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
      title: 'Sofa & Upholstery Cleaning',
      caption: 'Sofa cleaning in progress with an upholstery extraction machine.',
      cropFocus: 'object-[50%_28%]',
    },
    {
      id: 'sofa-blower',
      index: '02',
      src: '/assets/images/upholstery-blower-dry.jpg',
      alt: 'Blue air blower positioned beside a light-coloured sofa indoors',
      title: 'Sofa Cleaning Drying',
      caption: 'Sofa cleaning followed by active air drying of the upholstery.',
      cropFocus: 'object-center',
    },
    {
      id: 'sofa-recliner',
      index: '03',
      src: '/assets/images/upholstery-recliner-finish.jpg',
      alt: 'Close view of a light-coloured upholstered recliner armchair',
      title: 'Upholstery Cleaning Care',
      caption: 'Close view of upholstery fabric on a recliner during sofa and upholstery care.',
      cropFocus: 'object-center',
    },
    {
      id: 'sofa-rug',
      index: '04',
      src: '/assets/images/upholstery-rug-clean.jpg',
      alt: 'Close view of a light textured fabric surface after cleaning',
      title: 'Rug & Fabric Cleaning',
      caption: 'Close view of textured fabric included in sofa, rug, and upholstery cleaning work.',
      cropFocus: 'object-center',
    },
  ] satisfies GallerySlide[],
  residentialGallery: [
    {
      id: 'res-living',
      index: '01',
      src: '/assets/images/res-living-room.jpg',
      alt: 'Bright open room with glossy white floor tiles and black-framed windows',
      title: 'Residential Floor Cleaning',
      caption: 'Residential cleaning focused on a tiled living area and its surrounding interior surfaces.',
      cropFocus: 'object-center',
    },
    {
      id: 'res-team',
      index: '02',
      src: '/assets/images/res-team-mopping.jpg',
      alt: 'Two cleaning workers mopping a tiled interior space',
      title: 'Residential Cleaning Team',
      caption: 'Residential cleaning in progress with the team mopping a tiled interior.',
      cropFocus: 'object-[50%_60%]',
    },
    {
      id: 'res-bedroom',
      index: '03',
      src: '/assets/images/res-bedroom-tiles.jpg',
      alt: 'Marble-look tiled floor beside a wardrobe and window',
      title: 'Residential Room Cleaning',
      caption: 'Residential cleaning of a marble-look tiled room with wardrobe and window areas.',
      cropFocus: 'object-center',
    },
    {
      id: 'res-lounge',
      index: '04',
      src: '/assets/images/luxury-living-room-after.jpg',
      alt: 'Large polished interior with a dark marble feature wall and staircase',
      title: 'Residential Interior Cleaning',
      caption: 'Residential cleaning finished across a large tiled interior with feature wall and staircase.',
      cropFocus: 'object-center',
    },
  ] satisfies GallerySlide[],
  moveInGallery: [
    {
      id: 'movein-lounge',
      index: '01',
      src: '/assets/images/movein-marble-lounge.jpg',
      alt: 'Bright reception room with marble-look floor, wood wall panels, and staircase',
      title: 'Move-In Living Area Cleaning',
      caption: 'Move-in cleaning for a reception and living area with tiled floors, wall panels, and stairs.',
      cropFocus: 'object-[50%_55%]',
    },
    {
      id: 'movein-kitchen',
      index: '02',
      src: '/assets/images/movein-kitchen.jpg',
      alt: 'Fitted kitchen with dark wall tiles, wood cabinets, island, and counter',
      title: 'Move-In Kitchen Cleaning',
      caption: 'Move-in kitchen cleaning across the tiled walls, cabinets, island, counters, and sink area.',
      cropFocus: 'object-center',
    },
    {
      id: 'movein-bathroom',
      index: '03',
      src: '/assets/images/movein-bathroom.jpg',
      alt: 'Bright bathroom with a black freestanding tub, vanity, mirror, and white walls',
      title: 'Move-In Bathroom Cleaning',
      caption: 'Move-in bathroom cleaning around the tub, vanity, mirror, fittings, and wall tiles.',
      cropFocus: 'object-center',
    },
    {
      id: 'movein-chandelier',
      index: '04',
      src: '/assets/images/movein-chandelier-hall.jpg',
      alt: 'Bright reception room with chandelier, glossy floor tiles, and dark feature wall',
      title: 'Move-In Reception Cleaning',
      caption: 'Move-in cleaning for a reception hall with chandelier, tiled floor, and feature wall.',
      cropFocus: 'object-[50%_45%]',
    },
  ] satisfies GallerySlide[],
  whyDrQ: {
    crewImage: '/assets/images/clean-lobby-lagos.jpg',
    crewAlt: 'Clean marble-floored lobby lounge with reception counter, bar stools and seating finished by DR. Q Cleaning & Fumigation Services in Lagos',
    crewCaption: 'Polished lobby interior, finished and handed over in Lagos.',
  },
} as const;
