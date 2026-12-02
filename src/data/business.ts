import { MEDIA_ASSETS } from './media';

export const BUSINESS_INFO = {
  brandName: 'DR. Q Cleaning & Fumigation Services',
  shortMark: 'DR. Q',
  spokenMotto: 'We deliver quality, nothing less.',
  phoneDisplay: '+234 813 736 1625',
  phoneLocal: '0813 736 1625',
  telHref: 'tel:+2348137361625',
  whatsappNumber: '2348137361625',
  whatsappBaseUrl: 'https://wa.me/2348137361625',
  address: '8 Imoje St, Isolo, Lagos 102214, Lagos, Nigeria',
  serviceArea: 'Isolo, Lekki, Victoria Island, Ikoyi, Ikeja & Greater Lagos',
  googleMapsUrl: 'https://maps.app.goo.gl/atUehbm6NWyz6FjVA',
} as const;

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Transformations', href: '#before-after' },
  { label: 'Sofa Care', href: '#upholstery' },
  { label: 'Home Care', href: '#residential' },
  { label: 'Move-In', href: '#move-in' },
  { label: 'Approach', href: '#approach' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#booking' },
] as const;

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  details: string[];
  image: string;
  imageAlt: string;
  whatsappTopic: string;
}

export const PRIMARY_SERVICES: ServiceItem[] = [
  {
    id: 'before-after',
    index: '01',
    title: 'Before & After Transformations',
    subtitle: 'Full Property Resets · Heavy Restoration',
    description:
      'End-to-end restoration for heavily lived-in or cluttered spaces, turning chaotic interiors into bright, inspection-ready homes.',
    details: [
      'Initial on-site walkthrough and structured room-by-room reset plan',
      'Full clearing, surface scrubbing, and deep stain removal across rooms',
      'Final handover verification backed by real field documentation',
    ],
    image: MEDIA_ASSETS.services.beforeAfter,
    imageAlt: 'Crystal-blue tiled swimming pool and deck restored by DR. Q Cleaning & Fumigation Services',
    whatsappTopic: 'Before & After Property Transformation',
  },
  {
    id: 'sofa-upholstery',
    index: '02',
    title: 'Sofa / Upholstery Cleaning',
    subtitle: 'Fabric Sectionals · Velvet · Area Rugs',
    description:
      'Commercial wet-dry extraction and delicate brush agitation designed to lift embedded dust, spills, and odours from seating and rugs.',
    details: [
      'Deep-fibre extraction on modular sofas, cushions, and fabric suites',
      'Delicate hand agitation for velvet and textured armchairs',
      'Rotary brush shampooing and controlled extraction for area rugs',
    ],
    image: MEDIA_ASSETS.services.sofaUpholstery,
    imageAlt: 'DR. Q technician operating wet-dry extraction vacuum on grey sofa cushions',
    whatsappTopic: 'Sofa / Upholstery Cleaning',
  },
  {
    id: 'residential',
    index: '03',
    title: 'Residential Cleaning',
    subtitle: 'Apartments · Duplexes · Recurring Upkeep',
    description:
      'Methodical home care covering living rooms, bedrooms, kitchens, and marble bathrooms with disciplined attention to every finish.',
    details: [
      'Living room, staircase, and high-traffic tile or marble floor care',
      'Kitchen degreasing, fixture wipe-downs, and bathroom descaling',
      'Scheduled recurring upkeep or thorough one-off deep cleans',
    ],
    image: MEDIA_ASSETS.services.residential,
    imageAlt: 'Overhead view of DR. Q technician servicing living room seating and floors',
    whatsappTopic: 'Residential Cleaning',
  },
  {
    id: 'move-in',
    index: '04',
    title: 'Move-In Cleaning',
    subtitle: 'Pre-Occupancy · Move-Out Handovers',
    description:
      'Thorough pre-occupancy sanitization ensuring floors, closets, window grilles, and bathrooms are spotless before you unpack.',
    details: [
      'Top-to-bottom dusting of ceilings, cornices, and louver frames',
      'Deep scrubbing of vacant bedroom tiles, bathrooms, and sinks',
      'Fresh sanitization of touchpoints and fittings ahead of move-in day',
    ],
    image: MEDIA_ASSETS.services.moveIn,
    imageAlt: 'Polished sunlit tiled bedroom floor ready for move-in occupancy',
    whatsappTopic: 'Move-In Cleaning',
  },
];

export const ADDITIONAL_SERVICES: ServiceItem[] = [
  {
    id: 'post-construction',
    index: '05',
    title: 'Post-Construction Cleaning',
    subtitle: 'New Builds · Renovations',
    description:
      'Fine builders-dust extraction, paint-speck removal, and marble or porcelain floor detailing for newly completed properties.',
    details: [
      'Removal of cement haze, grout residue, and fine construction dust',
      'Detailing of newly installed fixtures, cabinetry, and staircases',
    ],
    image: MEDIA_ASSETS.services.postConstruction,
    imageAlt: 'Newly finished marble bathroom walls, sink, and porcelain tiles cleaned after renovation',
    whatsappTopic: 'Post-Construction Cleaning',
  },
  {
    id: 'window-detailing',
    index: '06',
    title: 'Window Detailing',
    subtitle: 'Glazing · Tracks · Louvers',
    description:
      'Streak-free glass polishing and frame cleaning across tall residential windows, louvers, and interior glass balustrades.',
    details: [
      'Frame, track, and burglar-bar wipe-down before glass polishing',
      'Clear finishing across interior glazing and stair glass rails',
    ],
    image: MEDIA_ASSETS.services.windows,
    imageAlt: 'DR. Q team member detailing tall windows over polished flooring',
    whatsappTopic: 'Window Detailing',
  },
  {
    id: 'targeted-fumigation',
    index: '07',
    title: 'Targeted Fumigation',
    subtitle: 'Bed Bugs · Perimeter Control',
    description:
      'Focused indoor pest control and bed bug extermination delivered with protective gear across bedrooms, drapery, and crevices.',
    details: [
      'Targeted bed bug treatment across seams, frames, and high corners',
      'Perimeter indoor application followed by safe surface readiness',
    ],
    image: MEDIA_ASSETS.services.fumigation,
    imageAlt: 'Specialist applying high-reach perimeter fumigation treatment around drapery',
    whatsappTopic: 'Targeted Fumigation',
  },
];

export const ALL_SERVICES: ServiceItem[] = [...PRIMARY_SERVICES, ...ADDITIONAL_SERVICES];

export const OPERATIONAL_PILLARS = [
  {
    index: '01',
    title: 'Commercial-Grade Equipment',
    description:
      'Industrial wet-dry extractors, rotary rug scrubbers, and proper protective gear brought directly to every Lagos property.',
  },
  {
    index: '02',
    title: 'Cleaning & Fumigation Under One Roof',
    description:
      'Coordinate deep cleaning, upholstery extraction, post-construction finishing, and targeted pest control with one accountable crew.',
  },
  {
    index: '03',
    title: 'Transparent Field Documentation',
    description:
      'Our team records genuine intake walkthroughs and completed handovers so clients see the real standard of work.',
  },
  {
    index: '04',
    title: 'Direct Lagos Dispatch',
    description:
      'Reach our Isolo operations desk directly on +234 813 736 1625 by phone or WhatsApp for scheduling across Lagos.',
  },
] as const;
