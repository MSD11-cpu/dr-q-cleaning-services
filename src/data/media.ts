export type MediaCategory = 'residential' | 'upholstery' | 'fumigation';

export interface MediaAsset {
  id: string;
  src: string;
  alt: string;
  caption: string;
  locationLabel: string;
  category: MediaCategory;
  aspect?: 'portrait' | 'landscape' | 'square';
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
 * Central media registry for DR. Q Cleaning Services.
 * All images are verified local photographs cropped from authentic business documentation.
 * Replace any entry here to update imagery across the entire site.
 */
export const MEDIA_ASSETS = {
  hero: {
    video: '/assets/aistudio/videoplayback-2_9cd41950.mp4',
    poster: '/assets/images/luxury-living-room-after.jpg',
    fallbackAlt: 'Spotless double-height Lagos residence finished by DR. Q Cleaning Services',
  },
  intro: {
    teamLead: {
      id: 'team-lead-uniform',
      src: '/assets/images/team-drq-uniform.jpg',
      alt: 'DR. Q Cleaning & Fumigation Services supervisor arriving on site in branded blue uniform and hard hat',
      caption: 'Site inspection and home reset preparation by our field team',
      locationLabel: 'Lagos Field Team',
      category: 'residential' as MediaCategory,
    },
    luxuryResidence: {
      id: 'luxury-residence-finish',
      src: '/assets/images/luxury-living-room-after.jpg',
      alt: 'Completed double-height marble living room and glass staircase cleaned by DR. Q Cleaning Services',
      caption: 'Post-construction finishing for double-height marble interiors',
      locationLabel: 'Completed Residence',
      category: 'residential' as MediaCategory,
    },
  },
  services: {
    residential: '/assets/images/luxury-living-room-after.jpg',
    commercial: '/assets/images/window-floor-cleaning.jpg',
    upholstery: '/assets/images/sofa-extraction-machine.jpg',
    rugs: '/assets/images/area-rug-cleaning.jpg',
    windows: '/assets/images/window-floor-cleaning.jpg',
    fumigation: '/assets/images/pest-control-treatment.jpg',
  },
  gallery: [
    {
      id: 'gal-luxury-living',
      src: '/assets/images/luxury-living-room-after.jpg',
      alt: 'Double-height marble wall and glossy white floor tiles after deep residential cleaning',
      caption: 'Double-height marble living space and glass balustrade detailing',
      locationLabel: 'Residential Finishing',
      category: 'residential',
      aspect: 'portrait',
    },
    {
      id: 'gal-sofa-extraction',
      src: '/assets/images/sofa-extraction-machine.jpg',
      alt: 'DR. Q technician operating wet-dry extraction vacuum on grey fabric sofa cushions',
      caption: 'Deep-fibre hot extraction on modular fabric seating',
      locationLabel: 'Upholstery Care',
      category: 'upholstery',
      aspect: 'portrait',
    },
    {
      id: 'gal-area-rug',
      src: '/assets/images/area-rug-cleaning.jpg',
      alt: 'Technician performing rotary brush shampooing and vacuum extraction on an ornate cream area rug',
      caption: 'Rotary agitation and rinse extraction on woven area rugs',
      locationLabel: 'Rug Restoration',
      category: 'upholstery',
      aspect: 'portrait',
    },
    {
      id: 'gal-window-floor',
      src: '/assets/images/window-floor-cleaning.jpg',
      alt: 'Technician in high-visibility vest detailing tall interior windows over polished marble-look flooring',
      caption: 'Window frame detailing and marble floor restoration',
      locationLabel: 'Windows & Floors',
      category: 'residential',
      aspect: 'portrait',
    },
    {
      id: 'gal-pest-control',
      src: '/assets/images/pest-control-treatment.jpg',
      alt: 'Specialist applying high-reach perimeter fumigation treatment around ceiling corners and drapery',
      caption: 'Targeted indoor perimeter treatment and bed bug extermination',
      locationLabel: 'Fumigation & Pest Control',
      category: 'fumigation',
      aspect: 'portrait',
    },
    {
      id: 'gal-velvet-armchair',
      src: '/assets/images/upholstery-velvet-detail.jpg',
      alt: 'DR. Q specialist hand-brushing a charcoal velvet armchair during residential upholstery servicing',
      caption: 'Delicate velvet upholstery agitation and stain lift',
      locationLabel: 'Velvet Detailing',
      category: 'upholstery',
      aspect: 'portrait',
    },
    {
      id: 'gal-armchair-overhead',
      src: '/assets/images/upholstery-armchair-overhead.jpg',
      alt: 'Overhead view of DR. Q Cleaning & Fumigation Services specialist cleaning living room seating',
      caption: 'Full living room suite conditioning and surface sanitation',
      locationLabel: 'Suite Refresh',
      category: 'upholstery',
      aspect: 'portrait',
    },
    {
      id: 'gal-bathroom-marble',
      src: '/assets/images/after-bathroom-marble.jpg',
      alt: 'Sanitized marble-patterned bathroom walls, pedestal sink, and tiled floor after residential cleaning',
      caption: 'Sanitized bath fixtures and descaled stone-look wall tiles',
      locationLabel: 'Bath & Tile Care',
      category: 'residential',
      aspect: 'portrait',
    },
  ] satisfies MediaAsset[],
  videos: [
    {
      id: 'vid-home-walkthrough',
      src: '/assets/aistudio/videoplayback-2_9cd41950.mp4',
      poster: '/assets/images/after-bedroom-floor.jpg',
      title: 'Completed Apartment Walkthrough',
      caption: 'Post-service inspection across bedroom floors, fittings, and marble-tiled bath.',
      category: 'residential',
    },
    {
      id: 'vid-home-reset',
      src: '/assets/aistudio/videoplayback-1_b5e3ab43.mp4',
      poster: '/assets/images/team-lead-arrival.jpg',
      title: 'Full Home Reset Intake',
      caption: 'On-site assessment prior to full decluttering, deep cleaning, and reset.',
      category: 'residential',
    },
    {
      id: 'vid-floor-prep',
      src: '/assets/aistudio/videoplayback_a50dfbbd.mp4',
      poster: '/assets/images/after-bedroom-floor.jpg',
      title: 'Bedroom & Fixture Detailing',
      caption: 'Methodical sweeping, appliance wipe-down, and floor preparation.',
      category: 'residential',
    },
  ] satisfies VideoAsset[],
  beforeAfter: [
    {
      id: 'ba-home-reset',
      title: 'Full Residential Reset & Surface Finishing',
      subtitle: 'From heavily cluttered move-in conditions to polished, dust-free living spaces.',
      beforeSrc: '/assets/images/before-room-reset.jpg',
      beforeAlt: 'Cluttered residential living space prior to DR. Q Cleaning Services home reset',
      beforeLabel: 'Before: Intake Inspection',
      afterSrc: '/assets/images/luxury-living-room-after.jpg',
      afterAlt: 'Spotless double-height tiled living room after DR. Q deep cleaning and finishing',
      afterLabel: 'After: Finished Interior',
    },
    {
      id: 'ba-bedroom-bath',
      title: 'Move-In Bedroom & Tiled Suite Preparation',
      subtitle: 'Clearing debris and preparing floors, window grilles, and fixtures for immediate occupancy.',
      beforeSrc: '/assets/images/team-lead-arrival.jpg',
      beforeAlt: 'Stacked luggage and household items awaiting deep residential clean',
      beforeLabel: 'Before: Pre-Clean Assessment',
      afterSrc: '/assets/images/after-bedroom-floor.jpg',
      afterAlt: 'Polished sunlit tiled bedroom floor and clean window louvers after service',
      afterLabel: 'After: Move-In Ready Floor',
    },
  ],
} as const;
