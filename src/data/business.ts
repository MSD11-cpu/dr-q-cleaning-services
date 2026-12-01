import { MEDIA_ASSETS } from './media';

export const BUSINESS_INFO = {
  brandName: 'DR. Q Cleaning Services',
  shortMark: 'DR. Q',
  fullRegisteredStyle: 'DR. Q Cleaning & Fumigation Services',
  spokenMotto: 'We deliver quality, nothing less.',
  phoneDisplay: '0813 736 1625',
  phoneRaw: '08137361625',
  phoneInternational: '+234 813 736 1625',
  telHref: 'tel:+2348137361625',
  whatsappNumber: '2348137361625',
  whatsappBaseUrl: 'https://wa.me/2348137361625',
  address: '8 Imoje St, Isolo, Lagos 102214, Lagos, Nigeria',
  serviceArea: 'Isolo, Lekki, Victoria Island, Ikoyi, Ikeja & Greater Lagos',
  googleMapsUrl: 'https://maps.app.goo.gl/atUehbm6NWyz6FjVA',
  studioCredit: 'Concept crafted by Nova Webs',
} as const;

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Transformations', href: '#before-after' },
  { label: 'Contact', href: '#booking' },
] as const;

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  category: string;
  summary: string;
  deliverables: string[];
  image: string;
  imageAlt: string;
  whatsappTopic: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'residential',
    index: '01',
    title: 'Residential & Deep Home Cleaning',
    category: 'Homes · Apartments · Move-In Resets',
    summary:
      'Thorough room-by-room restoration for occupied homes, apartments, and move-in or move-out handovers across Lagos.',
    deliverables: [
      'Kitchen degreasing, cabinetry, and tiled bathroom descaling',
      'Floor scrubbing, grout brightening, and fixture polishing',
      'Full home decluttering resets and post-renovation dust removal',
    ],
    image: MEDIA_ASSETS.services.residential,
    imageAlt: 'Spotless double-height tiled living area cleaned by DR. Q Cleaning Services',
    whatsappTopic: 'Residential Deep Cleaning',
  },
  {
    id: 'commercial',
    index: '02',
    title: 'Commercial & Post-Construction',
    category: 'Offices · Retail · New Developments',
    summary:
      'Structured site cleanup for newly completed buildings, corporate suites, and commercial floors requiring inspection-grade finish.',
    deliverables: [
      'Removal of fine construction dust, paint specks, and adhesive marks',
      'High-traffic stone, porcelain, and marble floor conditioning',
      'Scheduled office, lobby, and restroom hygiene maintenance',
    ],
    image: MEDIA_ASSETS.services.commercial,
    imageAlt: 'Technician detailing windows and newly laid marble floor tiles',
    whatsappTopic: 'Commercial or Post-Construction Cleaning',
  },
  {
    id: 'upholstery',
    index: '03',
    title: 'Upholstery, Sofa & Rug Extraction',
    category: 'Velvet · Woven Fabric · Area Rugs',
    summary:
      'Deep-fibre extraction and rotary agitation that lift embedded soil, allergens, and stains without saturating delicate weaves.',
    deliverables: [
      'Industrial wet-dry vacuum extraction for sectionals and armchairs',
      'Rotary brush shampooing and controlled rinse for area rugs',
      'Tailored hand-agitation for velvet and textured cushion fabrics',
    ],
    image: MEDIA_ASSETS.services.upholstery,
    imageAlt: 'DR. Q specialist operating industrial upholstery extractor on grey sofa cushions',
    whatsappTopic: 'Upholstery, Sofa & Area Rug Cleaning',
  },
  {
    id: 'windows',
    index: '04',
    title: 'Window, Glass & Facade Detailing',
    category: 'Interior Glass · Louvers · Balustrades',
    summary:
      'Streak-free detailing for tall residential glazing, aluminum frames, louver blades, and interior glass stair balustrades.',
    deliverables: [
      'Track vacuuming and frame wipe-down before glass polishing',
      'Streak-free squeegee and microfiber finishing on tall panes',
      'Interior glass partitions, mirrors, and stair railing clarity',
    ],
    image: MEDIA_ASSETS.services.windows,
    imageAlt: 'Specialist in high-vis vest cleaning interior window frames and panes',
    whatsappTopic: 'Window & Glass Cleaning',
  },
  {
    id: 'fumigation',
    index: '05',
    title: 'Fumigation & Pest Control',
    category: 'Bed Bug Extermination · Perimeter Defense',
    summary:
      'Targeted, methodical fumigation and bed bug eradication carried out with protective protocol across bedrooms, drapery, and crevices.',
    deliverables: [
      'Targeted bed bug extermination across mattresses, joints, and seams',
      'High-reach wall, ceiling corner, and curtain perimeter treatment',
      'Follow-through surface sanitation after active treatment',
    ],
    image: MEDIA_ASSETS.services.fumigation,
    imageAlt: 'Pest control technician applying targeted ceiling and curtain perimeter treatment',
    whatsappTopic: 'Fumigation & Pest Control',
  },
];

export const WHY_CHOOSE_PILLARS = [
  {
    index: '01',
    title: 'Equipment-Grade Execution',
    description:
      'From industrial wet-dry extractors to rotary rug scrubbers and protective PPE, every crew arrives with purpose-built machinery rather than makeshift household tools.',
  },
  {
    index: '02',
    title: 'Unified Cleaning & Fumigation',
    description:
      'One vetted team handles post-construction dust, delicate upholstery, window detailing, and targeted pest control under a single accountable standard.',
  },
  {
    index: '03',
    title: 'Documented Accountability',
    description:
      'Every project is inspected on-site from intake walkthrough to final floor check—captured transparently in real client project footage across Lagos.',
  },
  {
    index: '04',
    title: 'Direct Line, Rapid Dispatch',
    description:
      'Speak directly with our Isolo operations desk on WhatsApp or phone for immediate scheduling across Mainland and Island districts.',
  },
] as const;
