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
  { label: 'Transformations', href: '#before-after' },
  { label: 'Sofa Care', href: '#sofa-cleaning' },
  { label: 'Residential', href: '#residential-cleaning' },
  { label: 'Move-In', href: '#move-in-cleaning' },
  { label: 'Contact', href: '#booking' },
] as const;

export interface ServiceOption {
  id: string;
  index: string;
  title: string;
  whatsappTopic: string;
}

export const ALL_SERVICES: ServiceOption[] = [
  {
    id: 'before-after',
    index: '01',
    title: 'Before & After Transformations',
    whatsappTopic: 'Before & After Transformations',
  },
  {
    id: 'sofa-upholstery',
    index: '02',
    title: 'Sofa & Upholstery Cleaning',
    whatsappTopic: 'Sofa / Upholstery Cleaning',
  },
  {
    id: 'residential',
    index: '03',
    title: 'Residential Cleaning',
    whatsappTopic: 'Residential Cleaning',
  },
  {
    id: 'move-in',
    index: '04',
    title: 'Move-In Cleaning',
    whatsappTopic: 'Move-In Cleaning',
  },
  {
    id: 'fumigation-post-construction',
    index: '05',
    title: 'Post-Construction & Targeted Fumigation',
    whatsappTopic: 'Post-Construction & Targeted Fumigation',
  },
];

export const SERVICE_EXPERIENCE_COPY = {
  beforeAfter: {
    eyebrow: '01 · Restorative Proof',
    title: 'Before & After Transformations',
    description:
      'End-to-end restoration for weathered pools, post-construction kitchens, and tiled interiors—turning heavy buildup back into clean, inspection-ready spaces.',
    whatsappTopic: 'Before & After Transformations',
  },
  sofa: {
    eyebrow: '02 · Upholstery Extraction',
    title: 'Sofa & Upholstery Cleaning',
    description:
      'Commercial wet-dry extraction, gentle rotary brush agitation, and high-velocity air drying tailored for fabric sofas, armchairs, and woven area rugs.',
    whatsappTopic: 'Sofa / Upholstery Cleaning',
    highlights: [
      'Deep-fibre stain extraction for sectionals and velvet armchairs',
      'Rotary shampoo rinsing for textured living-room rugs',
      'High-velocity royal-blue air drying for faster room readiness',
    ],
  },
  residential: {
    eyebrow: '03 · Private Home Upkeep',
    title: 'Residential Cleaning',
    description:
      'Discreet, methodical care across Lagos living rooms, kitchens, bedrooms, and marble floors—delivering consistent domestic presentation without disruption.',
    whatsappTopic: 'Residential Cleaning',
  },
  moveIn: {
    eyebrow: '04 · Pre-Occupancy Handovers',
    title: 'Move-In Cleaning',
    description:
      'Top-to-bottom sanitization of kitchens, marble baths, glass balustrades, and wardrobes so your new home is immaculate before day-one arrival.',
    whatsappTopic: 'Move-In Cleaning',
    highlights: [
      'Kitchen waterfall islands, cabinetry, and porcelain walls degreased',
      'Primary bathrooms, soaking tubs, mirrors, and fittings sanitized',
      'Chandelier halls, staircases, and tall window frames detailed',
    ],
  },
  previewImage: MEDIA_ASSETS.moveInGallery[0].src,
} as const;

export const WHY_DRQ_PILLARS = [
  {
    index: '01',
    title: 'Commercial-Grade Equipment',
    description:
      'Industrial wet-dry extractors, rotary scrubbers, high-velocity dryers, and proper protective gear deployed directly to your site.',
  },
  {
    index: '02',
    title: 'Cleaning & Fumigation Unified',
    description:
      'Coordinate deep cleaning, upholstery restoration, post-construction finishing, and targeted pest control with one accountable crew.',
  },
  {
    index: '03',
    title: 'Documented Standards',
    description:
      'Every project is photographed truthfully at intake and handover—relying strictly on genuine results achieved by our Lagos team.',
  },
  {
    index: '04',
    title: 'Direct Isolo Dispatch',
    description:
      'Speak straight to our operations desk on +234 813 736 1625 by phone or WhatsApp for scheduling anywhere in Lagos.',
  },
] as const;
