import type {
  CareerRole,
  CoimbatoreArea,
  SafetyStep,
  ServiceItem,
} from "@/types";

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/why-choose-us", label: "Why Choose Us" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Reach Us" },
] as const;

export const HOME_HIGHLIGHTS = [
  {
    title: "Acting Driver",
    summary: "A trained driver for your own car: outings, office, airport.",
    href: "/services#acting-driver",
    code: "01",
    image: "/images/driveon-service-acting.jpg",
    imageAlt: "Drive ON acting driver beside a client car in Coimbatore",
  },
  {
    title: "Night Safe Drive",
    summary: "A driver takes you and your car home after a party or dinner.",
    href: "/services#night-safe-drive",
    code: "02",
    image: "/images/driveon-service-night.jpg",
    imageAlt: "Drive ON night safe driver driving along a city road at night",
  },
  {
    title: "Valet Parking",
    summary: "Receive, park and return guest vehicles for hotels, bars and events.",
    href: "/services#valet-parking",
    code: "03",
    image: "/images/driveon-service-valet.jpg",
    imageAlt: "Drive ON valet attendant holding a numbered key tag at a venue entrance",
  },
  {
    title: "Wedding and Event Parking",
    summary: "Valet staff and parking coordination for weddings and functions.",
    href: "/services#wedding-event-parking",
    code: "04",
    image: "/images/driveon-service-wedding.jpg",
    imageAlt: "Drive ON wedding valet supervisors coordinating guest arrivals",
  },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: "acting-driver",
    number: "01",
    title: "Acting Driver",
    shortTitle: "Acting Driver",
    category: "Personal Chauffeur",
    tagline: "Start your drive at your place",
    description: "A trained driver for your own car: outings, office, airport.",
    idealFor: [
      "Daily office commutes & executive schedules",
      "Coimbatore airport pickups & drops",
      "Family outings & senior citizen errands",
    ],
    image: "/images/driveon-service-acting.jpg",
    imageAlt:
      "Uniformed Drive ON acting driver standing beside a client sedan along a tree-lined Coimbatore avenue",
    accentLabel: "Personal & Family Mobility",
    enquiryTopic: "Acting Driver",
  },
  {
    id: "night-safe-drive",
    number: "02",
    title: "Night Safe Drive",
    shortTitle: "Night Safe Drive",
    category: "Personal Chauffeur",
    tagline: "Return home safely in your own vehicle",
    description: "A driver takes you and your car home after a party or dinner.",
    idealFor: [
      "Late-evening dinners, celebrations & club evenings",
      "Safe drop at your door with keys returned",
      "Zero overnight parking hassle away from home",
    ],
    image: "/images/driveon-service-night.jpg",
    imageAlt:
      "Drive ON night driver guiding a personal car smoothly along a warmly lit Coimbatore boulevard at night",
    accentLabel: "Evening & Late-Night Safety",
    enquiryTopic: "Night Safe Drive",
  },
  {
    id: "outstation-driver",
    number: "03",
    title: "Outstation Driver",
    shortTitle: "Outstation Driver",
    category: "Personal Chauffeur",
    tagline: "Highway composure in the comfort of your car",
    description: "Experienced driver for long trips in your own car.",
    idealFor: [
      "Intercity family & business journeys from Coimbatore",
      "Hill-station & highway routes in familiar personal comfort",
      "Preferred-route driving with disciplined speed & rules",
    ],
    image: "/images/driveon-service-outstation.jpg",
    imageAlt:
      "Luxury SUV cruising on a scenic misty Western Ghats highway road near Coimbatore",
    accentLabel: "Long-Distance Journeys",
    enquiryTopic: "Outstation Driver",
  },
  {
    id: "valet-parking",
    number: "04",
    title: "Valet Parking",
    shortTitle: "Valet Parking",
    category: "Hospitality & Events",
    tagline: "Controlled, courteous arrival & departure",
    description: "Receive, park and return guest vehicles for hotels, bars and events.",
    idealFor: [
      "Hotels, fine-dining restaurants & lounges",
      "Condition check at receiving with numbered key tags",
      "Keys secured in one controlled place; ticket-matched return",
    ],
    image: "/images/driveon-service-valet.jpg",
    imageAlt:
      "Neatly uniformed Drive ON valet attendant receiving a guest sedan under a warm hotel entrance porch",
    accentLabel: "Hotels, Bars & Venues",
    enquiryTopic: "Valet Parking",
  },
  {
    id: "wedding-event-parking",
    number: "05",
    title: "Wedding and Event Parking",
    shortTitle: "Wedding & Event Parking",
    category: "Hospitality & Events",
    tagline: "Coordinated guest flow for milestone gatherings",
    description: "Valet staff and parking coordination for weddings and functions.",
    idealFor: [
      "Weddings, receptions & private family celebrations",
      "Dedicated parking supervisors & uniformed valet attendants",
      "Smooth ingress and rapid vehicle retrieval for guests",
    ],
    image: "/images/driveon-service-wedding.jpg",
    imageAlt:
      "Evening wedding venue driveway with organized guest cars and uniformed valet coordination under warm lights",
    accentLabel: "Weddings & Functions",
    enquiryTopic: "Wedding and Event Parking",
  },
];

export const CORE_VALUES = [
  {
    number: "01",
    title: "Safety first",
    detail:
      "Valid licences, disciplined traffic habits, seat belts, zero phone distraction, and strict sobriety on every assignment.",
  },
  {
    number: "02",
    title: "Respect for your vehicle",
    detail:
      "Pre-trip walk-around checks, careful handling of every car size, and full respect for your privacy and belongings.",
  },
  {
    number: "03",
    title: "Clear charges",
    detail:
      "Pickup, drop, schedule, and charges confirmed clearly at booking before your trip begins.",
  },
  {
    number: "04",
    title: "Punctuality",
    detail:
      "Driver details shared ahead of pickup so you can start your drive at your place right on time.",
  },
] as const;

export const SAFETY_WORKFLOW_STEPS: SafetyStep[] = [
  {
    stepNumber: 1,
    code: "STEP 01",
    title: "Book",
    description: "You call or email. We confirm pickup, drop, time and charges.",
    highlights: [
      "Direct dispatch coordination across Coimbatore",
      "Pickup, drop, timing & charges agreed upfront",
    ],
  },
  {
    stepNumber: 2,
    code: "STEP 02",
    title: "Assign",
    description: "We share the driver's name and number before pickup.",
    highlights: [
      "Know exactly who is arriving at your doorstep",
      "Direct telephone coordination prior to arrival",
    ],
  },
  {
    stepNumber: 3,
    code: "STEP 03",
    title: "Check",
    description: "Drivers hold a valid licence and report fit for duty.",
    highlights: [
      "Valid LMV / driving licence verification",
      "Fit-for-duty readiness check before dispatch",
    ],
    hasPendingConfigSlot: true,
    pendingConfigNote:
      "Owner Configuration Slot: Additional driver screening steps (placeholder from business brief) to be confirmed before launch.",
  },
  {
    stepNumber: 4,
    code: "STEP 04",
    title: "Walk-around",
    description:
      "Driver and you check the car's condition and fuel before starting.",
    highlights: [
      "Joint visual inspection of exterior & interior",
      "Fuel level acknowledged together pre-trip",
    ],
  },
  {
    stepNumber: 5,
    code: "STEP 05",
    title: "Drive",
    description:
      "Traffic rules, seat belt, no phone use, your preferred route.",
    highlights: [
      "Strict adherence to traffic laws & seat belt use",
      "Zero mobile phone distraction while driving",
      "Follows your preferred route comfortably",
    ],
  },
  {
    stepNumber: 6,
    code: "STEP 06",
    title: "Drop",
    description:
      "Keys returned, belongings checked, trip confirmed. Night trips: safe drop at your door.",
    highlights: [
      "Keys handed back directly to you",
      "Belongings checked & trip completion confirmed",
      "Night drives conclude with safe drop at your door",
    ],
  },
];

export const VALET_SAFETY_PROTOCOL = [
  {
    number: "01",
    title: "Condition check at receiving",
    description:
      "Every guest vehicle undergoes an attentive visual inspection upon arrival at the porch.",
  },
  {
    number: "02",
    title: "Numbered key tag and ticket",
    description:
      "Paired numbered key tags and guest claim tickets link every vehicle unambiguously.",
  },
  {
    number: "03",
    title: "Keys kept in one controlled place",
    description:
      "All vehicle keys remain secured inside a single supervised valet key desk.",
  },
  {
    number: "04",
    title: "Matching ticket handover only",
    description:
      "Vehicles are returned strictly against presentation of the matching numbered guest ticket.",
  },
] as const;

export const DRIVER_RULES = [
  "No alcohol or substances on duty",
  "Polite behaviour",
  "Your privacy respected",
  "Your belongings respected",
] as const;

export const COIMBATORE_AREAS: CoimbatoreArea[] = [
  {
    name: "Saravanampatti",
    zone: "North",
    highlights: "IT corridor, residential enclaves & evening commutes",
    coordinates: { x: 64, y: 18 },
  },
  {
    name: "Kalapatti",
    zone: "North",
    highlights: "Airport approach & residential hubs",
    coordinates: { x: 76, y: 26 },
  },
  {
    name: "Ganapathy",
    zone: "North",
    highlights: "Central-north arterial links & family pickups",
    coordinates: { x: 54, y: 31 },
  },
  {
    name: "Saibaba Colony",
    zone: "West",
    highlights: "Residential avenues & daily office acting drivers",
    coordinates: { x: 35, y: 38 },
  },
  {
    name: "Vadavalli",
    zone: "West",
    highlights: "Marudamalai road residences & outstation starts",
    coordinates: { x: 18, y: 45 },
  },
  {
    name: "RS Puram",
    zone: "West",
    highlights: "Boutique dining, shopping & night safe drives",
    coordinates: { x: 33, y: 55 },
  },
  {
    name: "Gandhipuram",
    zone: "Central",
    highlights: "Commercial heart, transit & hotel valet points",
    coordinates: { x: 50, y: 47 },
  },
  {
    name: "Town",
    zone: "Central",
    highlights: "Town Hall, heritage trade district & railway access",
    coordinates: { x: 42, y: 69 },
  },
  {
    name: "Race Course",
    zone: "Central",
    highlights: "Hospitality venues, clubs & evening valet operations",
    coordinates: { x: 53, y: 61 },
  },
  {
    name: "Avinashi Road",
    zone: "East",
    highlights: "Premier hotels, convention halls & airport corridor",
    coordinates: { x: 68, y: 44 },
  },
  {
    name: "Peelamedu",
    zone: "East",
    highlights: "Coimbatore International Airport, campuses & hotels",
    coordinates: { x: 74, y: 53 },
  },
  {
    name: "Ramanathapuram",
    zone: "South",
    highlights: "Trichy Road residences & wedding mandapam routes",
    coordinates: { x: 58, y: 74 },
  },
  {
    name: "Singanallur",
    zone: "East",
    highlights: "Eastern residential zones & highway connectors",
    coordinates: { x: 73, y: 72 },
  },
  {
    name: "Neelambur",
    zone: "East",
    highlights: "L&T Bypass, wedding venues & outstation gateways",
    coordinates: { x: 88, y: 41 },
  },
];

export const CAREER_ROLES: CareerRole[] = [
  {
    id: "acting-driver",
    code: "ROLE 01",
    title: "Acting Driver",
    employmentType: "Full-time / Shift Dispatch",
    experienceRequirement: "2+ years' experience",
    requirements: [
      "Valid LMV licence",
      "2+ years' experience",
      "Knows Coimbatore roads",
    ],
    summary:
      "Chauffeur individual and family clients safely in their own vehicles across Coimbatore and outstation highways.",
  },
  {
    id: "valet-attendant",
    code: "ROLE 02",
    title: "Valet Attendant",
    employmentType: "Hotel, Restaurant & Event Shifts",
    experienceRequirement: "Valid licence required",
    requirements: [
      "Valid licence",
      "Comfortable with all car sizes",
      "Neat and polite",
    ],
    summary:
      "Receive guest vehicles with courteous precision, record arrival conditions, and return cars strictly against matching tickets.",
  },
  {
    id: "parking-supervisor",
    code: "ROLE 03",
    title: "Parking Supervisor",
    employmentType: "Hospitality & Event Leadership",
    experienceRequirement: "1+ years in events or hospitality",
    requirements: [
      "1+ years in events or hospitality",
      "Can lead a team",
    ],
    summary:
      "Coordinate valet teams, manage key-desk control, and oversee smooth traffic arrival and departure at weddings and venues.",
  },
];

export const CAREER_EXPECTATIONS = [
  "Punctuality",
  "Neat uniform",
  "No alcohol on duty",
  "Honest handling of vehicles",
] as const;

export const CAREER_DOCUMENTS = [
  "Driving licence",
  "Aadhaar",
  "Photograph",
  "Address proof",
] as const;
