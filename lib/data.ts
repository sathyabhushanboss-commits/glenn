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
  location: string;
  image: string;
  size: "portrait" | "landscape" | "square" | "wide";
  description: string;
};

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "contemporary-bengaluru-residence",
    title: "Contemporary Bengaluru Residence",
    category: ["Residential", "Living Room"],
    location: "Jayanagar, Bengaluru",
    image:
      "/images/living-sunlit.webp",
    size: "wide",
    description:
      "A full-home interior for a family of four, built around warm oak tones, quiet storage and a living room designed for slow evenings.",
  },
  {
    id: "warm-minimal-kitchen",
    title: "Warm Minimal Kitchen",
    category: ["Residential", "Kitchen"],
    location: "Indiranagar, Bengaluru",
    image:
      "/images/kitchen-white-island.webp",
    size: "portrait",
    description:
      "An L-shaped modular kitchen in matte laminate with a breakfast island, engineered for a family that cooks together.",
  },
  {
    id: "modern-urban-apartment",
    title: "Modern Urban Apartment",
    category: ["Residential"],
    location: "HSR Layout, Bengaluru",
    image:
      "/images/living-neutral.webp",
    size: "landscape",
    description:
      "A 3BHK apartment reworked with an open living-dining flow, custom joinery and a restrained material palette.",
  },
  {
    id: "luxe-master-bedroom",
    title: "Luxe Master Bedroom",
    category: ["Residential", "Bedroom"],
    location: "Whitefield, Bengaluru",
    image:
      "/images/bedroom-chandelier.webp",
    size: "portrait",
    description:
      "A master suite with an upholstered bed-back panel, cove lighting and a walk-in wardrobe finished in walnut veneer.",
  },
  {
    id: "contemporary-villa",
    title: "Contemporary Villa",
    category: ["Residential"],
    location: "Sarjapur Road, Bengaluru",
    image:
      "/images/living-white-luxe.webp",
    size: "wide",
    description:
      "A four-bedroom villa designed end-to-end, from the entrance foyer to the terrace, in a single cohesive material language.",
  },
  {
    id: "premium-family-residence",
    title: "Premium Family Residence",
    category: ["Residential", "Living Room"],
    location: "Koramangala, Bengaluru",
    image:
      "/images/living-family.webp",
    size: "landscape",
    description:
      "A generous living and dining layout with custom seating, a feature wall in fluted panelling and layered lighting.",
  },
  {
    id: "minimalist-home",
    title: "Minimalist Home",
    category: ["Residential"],
    location: "JP Nagar, Bengaluru",
    image:
      "/images/dining-open.webp",
    size: "square",
    description:
      "A pared-back 2BHK where every surface, handle and edge is carefully considered, with nothing added just to fill space.",
  },
  {
    id: "luxury-wardrobe-project",
    title: "Luxury Wardrobe Project",
    category: ["Residential"],
    location: "Malleshwaram, Bengaluru",
    image:
      "/images/wardrobe-joinery.webp",
    size: "portrait",
    description:
      "A walk-in wardrobe with soft-close shutters, internal lighting and a dedicated vanity nook.",
  },
  {
    id: "modern-living-room",
    title: "Modern Living Room",
    category: ["Residential", "Living Room"],
    location: "Yelahanka, Bengaluru",
    image:
      "/images/living-teal-wall.webp",
    size: "landscape",
    description:
      "A double-height living room anchored by a full-wall TV unit in fluted wood and stone-effect laminate.",
  },
  {
    id: "corporate-workspace",
    title: "Corporate Workspace",
    category: ["Office"],
    location: "Electronic City, Bengaluru",
    image:
      "/images/home-office-bright.webp",
    size: "wide",
    description:
      "A 12,000 sq. ft. corporate floor combining collaborative zones, quiet cabins and a staff cafeteria.",
  },
  {
    id: "contemporary-duplex",
    title: "Contemporary Duplex",
    category: ["Residential"],
    location: "Hebbal, Bengaluru",
    image:
      "/images/living-open-plan.webp",
    size: "wide",
    description:
      "A duplex interior linking two floors with a shared material language and a statement staircase.",
  },
  {
    id: "modern-kids-room",
    title: "Modern Kids' Room",
    category: ["Residential", "Bedroom"],
    location: "Bellandur, Bengaluru",
    image:
      "/images/bedroom-blue.webp",
    size: "portrait",
    description:
      "A room built to grow with your child, with a study zone, loft storage and a bed with hidden drawers.",
  },
  {
    id: "luxury-kitchen",
    title: "Luxury Kitchen",
    category: ["Residential", "Kitchen"],
    location: "Rajajinagar, Bengaluru",
    image:
      "/images/kitchen-dark-l-shape.webp",
    size: "landscape",
    description:
      "A parallel kitchen with an island, quartz worktops and integrated appliances finished in a single continuous run.",
  },
  {
    id: "complete-home-transformation",
    title: "Complete Home Transformation",
    category: ["Residential"],
    location: "Basavanagudi, Bengaluru",
    image:
      "/images/living-arched-windows.webp",
    size: "square",
    description:
      "A full renovation of a 20-year-old apartment: new layout, new services and new interiors at the same address.",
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
  { value: 20, suffix: "+", label: "Years of Experience" },
  { value: 5000, suffix: "+", label: "Projects Delivered" },
  { value: 100, suffix: "%", label: "In-House Manufacturing" },
  { value: 2003, suffix: "", label: "Established In" },
] as const;
