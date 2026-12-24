// Centralised content so imagery and copy can be swapped without touching components.
// Replace the `image` URLs below with real project photography whenever it's ready —
// every component reads from this file only.

export type PortfolioCategory =
  | "Residential"
  | "Kitchen"
  | "Living Room"
  | "Bedroom"
  | "Office";

export type PortfolioProject = {
  id: string;
  title: string;
  category: PortfolioCategory[];
  image: string;
  size: "portrait" | "landscape" | "square" | "wide";
  description: string;
};

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "contemporary-residence",
    title: "Contemporary Residence",
    category: ["Residential", "Living Room"],
    image: "/images/living-white-luxe.webp",
    size: "wide",
    description:
      "We delivered a grand double-height home in warm whites and stone, where every room flows into the next with calm, effortless luxury.",
  },
  {
    id: "warm-minimal-kitchen",
    title: "Warm Minimal Kitchen",
    category: ["Residential", "Kitchen"],
    image: "/images/kitchen-white-island.webp",
    size: "portrait",
    description:
      "We crafted a sleek modular kitchen with a statement island and warm oak accents, built to be the heart of the home.",
  },
  {
    id: "modern-urban-apartment",
    title: "Modern Urban Apartment",
    category: ["Residential"],
    image: "/images/living-wood-panel.webp",
    size: "landscape",
    description:
      "We transformed an apartment into an open, light-filled residence with rich wood panelling and floor-to-ceiling glass.",
  },
  {
    id: "luxe-master-bedroom",
    title: "Luxe Master Bedroom",
    category: ["Residential", "Bedroom"],
    image: "/images/bedroom-luxury.webp",
    size: "portrait",
    description:
      "We created a hotel-grade master suite with a sculpted channel-tufted bed, brass lighting and layered textures.",
  },
  {
    id: "contemporary-villa",
    title: "Contemporary Villa",
    category: ["Residential"],
    image: "/images/living-open-plan.webp",
    size: "wide",
    description:
      "We designed and delivered a complete villa where indoor living opens seamlessly onto the terrace in one cohesive material story.",
  },
  {
    id: "premium-family-residence",
    title: "Premium Family Residence",
    category: ["Residential", "Living Room"],
    image: "/images/living-family.webp",
    size: "landscape",
    description:
      "We achieved a generous, welcoming family home with a floating staircase, custom seating and layered lighting throughout.",
  },
  {
    id: "minimalist-home",
    title: "Minimalist Home",
    category: ["Residential"],
    image: "/images/dining-open.webp",
    size: "square",
    description:
      "We completed a refined, pared-back home where every surface, handle and edge has been considered and nothing is there just to fill space.",
  },
  {
    id: "luxury-suite-wardrobe",
    title: "Luxury Suite & Wardrobe",
    category: ["Residential", "Bedroom"],
    image: "/images/bedroom-classic.webp",
    size: "portrait",
    description:
      "We delivered a classic luxury suite with a tufted bed, bespoke storage and soft-close wardrobes finished to the highest standard.",
  },
  {
    id: "modern-living-room",
    title: "Grand Living Room",
    category: ["Residential", "Living Room"],
    image: "/images/living-arched-windows.webp",
    size: "landscape",
    description:
      "We shaped a stately living room with arched windows, exposed beams and a fireplace as its centrepiece.",
  },
  {
    id: "corporate-workspace",
    title: "Corporate Workspace",
    category: ["Office"],
    image: "/images/home-office-bright.webp",
    size: "wide",
    description:
      "We built a premium workspace with panoramic glazing, clean lines and calm, focused zones for the whole team.",
  },
  {
    id: "contemporary-duplex",
    title: "Contemporary Duplex",
    category: ["Residential"],
    image: "/images/living-teal.webp",
    size: "wide",
    description:
      "We linked two floors into one striking duplex, with soaring ceilings, a bold feature wall and a shared material language.",
  },
  {
    id: "elegant-guest-bedroom",
    title: "Elegant Guest Bedroom",
    category: ["Residential", "Bedroom"],
    image: "/images/bedroom-chandelier.webp",
    size: "portrait",
    description:
      "We created a serene guest suite with a crystal chandelier, upholstered bench and quietly luxurious finishes.",
  },
  {
    id: "luxury-kitchen",
    title: "Luxury Kitchen",
    category: ["Residential", "Kitchen"],
    image: "/images/kitchen-classic-white.webp",
    size: "landscape",
    description:
      "We delivered a chef-worthy kitchen with marble waterfall worktops, a professional range and handcrafted shaker cabinetry.",
  },
  {
    id: "complete-home-transformation",
    title: "Complete Home Transformation",
    category: ["Residential"],
    image: "/images/dining-green.webp",
    size: "square",
    description:
      "We achieved a complete transformation: a new layout, new services and elegant new interiors, from the dining room through to every bedroom.",
  },
];

export const portfolioFilters: ("ALL" | PortfolioCategory)[] = [
  "ALL",
  "Residential",
  "Kitchen",
  "Living Room",
  "Bedroom",
  "Office",
];

export type ServiceItem = {
  slug: string;
  title: string;
  short: string;
  description: string;
  benefits: string[];
  image: string;
  /** Gallery photos shown under the service on /services. */
  gallery: string[];
};

const img = (name: string) => `/images/${name}.webp`;

export const services: ServiceItem[] = [
  {
    slug: "full-home-interiors",
    title: "Full Home Interiors",
    short: "End-to-end interiors for apartments, villas and independent homes.",
    description:
      "From the first floor plan to the last handle fitted, we design, manufacture and install every element of your home as one seamless project, with no juggling of separate vendors.",
    benefits: [
      "Single point of accountability",
      "Consistent material language across rooms",
      "Predictable timelines and costs",
    ],
    image: img("living-warm-lounge"),
    gallery: ["living-sunlit", "living-warm-lounge", "living-family", "dining-open", "dining-bay-window", "living-neutral"].map(img),
  },
  {
    slug: "modular-kitchen-living",
    title: "Modular Kitchen & Living Room",
    short: "Modular kitchens in every layout, plus TV units, feature walls and living-room storage.",
    description:
      "The two rooms your family uses most, designed together. Kitchens are manufactured in-house, so shutters, carcass and hardware match perfectly, and living rooms are built to handle everyday life in style.",
    benefits: [
      "In-house manufacturing",
      "Soft-close hardware",
      "Custom layouts",
      "Integrated storage",
      "Considered lighting",
    ],
    image: img("kitchen-white-island"),
    gallery: ["kitchen-white-island", "kitchen-dark-l-shape", "kitchen-classic-white", "kitchen-modern", "living-dark-feature-wall", "living-boho"].map(img),
  },
  {
    slug: "bedroom-home-office",
    title: "Bedroom & Home Office",
    short: "Master, kids' and guest bedrooms, wardrobes, and a dedicated space to work from home.",
    description:
      "Restful, storage-rich bedrooms designed around the people who use them, with a quiet, well-organised home office built in wherever you need one.",
    benefits: [
      "Custom bed-back panels",
      "Made-to-measure wardrobes",
      "Ergonomic study and work desks",
      "Ambient lighting",
    ],
    image: img("bedroom-cosy"),
    gallery: ["bedroom-classic", "bedroom-chandelier", "bedroom-dark", "bedroom-grey-headboard", "bedroom-modern", "home-office-bright"].map(img),
  },
  {
    slug: "turnkey-projects",
    title: "Turnkey Projects",
    short: "One team from design to handover. You simply move in when it's ready.",
    description:
      "We take the whole project off your hands: design, manufacturing, installation and final finishing, delivered ready to live in.",
    benefits: ["Design to handover", "One point of contact", "Ready-to-move-in finish"],
    image: img("living-white-luxe"),
    gallery: ["living-white-luxe", "living-open-plan", "living-arched-windows", "living-soft-neutral", "living-teal", "dining-green"].map(img),
  },
];

export const processSteps = [
  { number: "01", title: "Consultation", description: "We understand your space, your needs and your budget." },
  { number: "02", title: "Site Measurement", description: "Precise on-site measurement to remove guesswork from the design." },
  { number: "03", title: "Design", description: "Layouts, materials and finishes developed and finalised with you." },
  { number: "04", title: "Material Selection", description: "You choose from curated, quality-checked material options." },
  { number: "05", title: "Manufacturing", description: "Furniture and fittings built in-house to exact specification." },
  { number: "06", title: "Assembly", description: "Every piece pre-fitted and quality-checked before it leaves our facility." },
  { number: "07", title: "Installation", description: "Careful, coordinated on-site installation by our own teams." },
  { number: "08", title: "Final Handover", description: "A snag-free final walkthrough before we hand the keys back to you." },
] as const;

export const testimonials = [
  {
    id: "t1",
    quote:
      "We are extremely happy with our modular kitchen and wardrobe design.",
  },
  {
    id: "t2",
    quote:
      "The entire process was smooth, professional and well coordinated.",
  },
  {
    id: "t3",
    quote: "One of the best services. Very happy with the work. 💯",
  },
] as const;

export const stats = [
  {
    value: 20,
    suffix: "+",
    label: "Years of Experience",
    detail: "Designing and building home interiors in Bengaluru since 2003.",
  },
  {
    value: 5000,
    suffix: "+",
    label: "Projects Delivered",
    detail: "Apartments, villas and independent homes across Bengaluru and Karnataka.",
  },
  {
    value: 100,
    suffix: "%",
    label: "In-House Manufacturing",
    detail: "Designed, manufactured, assembled and installed by our own team.",
  },
  {
    value: 2003,
    suffix: "",
    label: "Established In",
    detail: "Over two decades of trusted interiors from our Bengaluru base.",
  },
] as const;

// Brands whose hardware, boards and appliances we build with. Logos live in /public/images/brands.
export const brandPartners = [
  { name: "Ebco", file: "ebco", w: 176, h: 78 },
  { name: "Hettich", file: "hettich", w: 194, h: 111 },
  { name: "Blum", file: "blum", w: 195, h: 78 },
  { name: "Häfele", file: "hafele", w: 230, h: 46 },
  { name: "Centuryply", file: "centuryply", w: 218, h: 96 },
  { name: "Greenply", file: "greenply", w: 192, h: 112 },
  { name: "Elica", file: "elica", w: 201, h: 72 },
  { name: "Faber", file: "faber", w: 239, h: 59 },
  { name: "Hindware", file: "hindware", w: 195, h: 52 },
  { name: "Merino", file: "merino", w: 205, h: 39 },
  { name: "Greenlam", file: "greenlam", w: 249, h: 73 },
  { name: "Airolam", file: "airolam", w: 231, h: 46 },
  { name: "Aristo", file: "aristo", w: 247, h: 52 },
  { name: "Gyproc Saint-Gobain", file: "gyproc", w: 286, h: 93 },
] as const;

// The 8 process steps grouped into three phases for the home page.
export const processPhases = [
  { name: "Plan", steps: ["01", "02", "03", "04"] },
  { name: "Make", steps: ["05", "06"] },
  { name: "Deliver", steps: ["07", "08"] },
] as const;

// Home page FAQ. Shown on the page and sent to Google as FAQPage structured data.
export const faqs = [
  {
    q: "Who are the best home interior designers in Bengaluru?",
    a: "Glenn Interior has designed, manufactured and installed home interiors in Bengaluru since 2003, with 5000+ projects delivered. Because design, manufacturing and installation are all done by our own team, quality, finish and cost stay in one place.",
  },
  {
    q: "Do you take up interior projects outside Bengaluru, across Karnataka?",
    a: "Yes. Along with every part of Bengaluru, we take up home interior projects across Karnataka, including Mysuru, Mangaluru, Hubballi-Dharwad, Belagavi, Davanagere, Shivamogga, Tumakuru, Udupi and Hassan. Furniture is made in our Bengaluru unit and installed on site by our own team.",
  },
  {
    q: "What interior design services do you offer?",
    a: "Full home interiors, modular kitchens, living rooms and TV units, bedrooms and wardrobes, home offices, and complete turnkey projects for apartments, villas and independent homes.",
  },
  {
    q: "Do you manufacture the furniture yourselves?",
    a: "Yes. Kitchens, wardrobes and furniture are manufactured and pre-assembled in our own facility, using branded boards, laminates and hardware from brands such as Hettich, Blum, Häfele, Ebco, Centuryply and Greenply.",
  },
  {
    q: "How does the interior design process work?",
    a: "We follow eight steps: consultation, site measurement, design, material selection, manufacturing, assembly, installation and final handover. One team is responsible from start to finish.",
  },
  {
    q: "How much do home interiors cost in Bengaluru?",
    a: "Cost depends on the size of your home, the rooms included and the materials and finishes you choose. After a free consultation and site measurement, we share a detailed quote for your home.",
  },
] as const;
