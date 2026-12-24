export const site = {
  name: "Glenn Interior",
  tagline: "Residential Interiors",
  descriptor: "Design • Manufacture • Assemble • Install",
  since: 2003,
  phone: "090087 93906",
  phoneRaw: "09008793906",
  phoneHref: "tel:09008793906",
  whatsappNumber: "919008793906",
  whatsappMessage:
    "Hi Glenn Interior, I would like to discuss an interior design project.",
  address: {
    line1: "29th, 34th Cross Rd, Purnapragnya Layout,",
    line2: "Poornapragna Housing Society Layout,",
    line3: "Bengaluru, Karnataka 560061",
    full: "29th, 34th Cross Rd, Purnapragnya Layout, Poornapragna Housing Society Layout, Bengaluru, Karnataka 560061",
  },
  city: "Bengaluru",
  mapsEmbedQuery:
    "29th 34th Cross Rd Purnapragnya Layout Poornapragna Housing Society Layout Bengaluru Karnataka 560061",
  mapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=" +
    encodeURIComponent(
      "29th, 34th Cross Rd, Purnapragnya Layout, Poornapragna Housing Society Layout, Bengaluru, Karnataka 560061"
    ),
  url: "https://www.glenninterior.in",
} as const;

export function whatsappHref(customMessage?: string) {
  const message = encodeURIComponent(customMessage ?? site.whatsappMessage);
  return `https://wa.me/${site.whatsappNumber}?text=${message}`;
}

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
] as const;

// Bengaluru localities listed in the footer for local SEO ("interior designers in <area>").
export const serviceAreas = [
  "Jayanagar", "JP Nagar", "Banashankari", "Basavanagudi", "Padmanabhanagar",
  "Purnapragna Layout", "Uttarahalli", "Kumaraswamy Layout", "Girinagar", "Rajarajeshwari Nagar",
  "Kengeri", "Vijayanagar", "Rajajinagar", "Basaveshwaranagar", "Malleshwaram",
  "Sadashivanagar", "Yeshwanthpur", "Mahalakshmi Layout", "Nagarbhavi", "Chandra Layout",
  "Koramangala", "BTM Layout", "HSR Layout", "Bommanahalli", "Electronic City",
  "Bannerghatta Road", "Begur", "Hulimavu", "Arekere", "Sarjapur Road",
  "Bellandur", "Marathahalli", "Whitefield", "Brookefield", "Mahadevapura",
  "KR Puram", "Indiranagar", "Domlur", "HAL Old Airport Road", "CV Raman Nagar",
  "Ulsoor", "Frazer Town", "Richmond Town", "MG Road", "Shanti Nagar",
  "Wilson Garden", "Hebbal", "RT Nagar", "Sahakara Nagar", "Yelahanka",
  "Jakkur", "Thanisandra", "Hennur", "Kalyan Nagar", "HRBR Layout",
  "Banaswadi", "Ramamurthy Nagar", "Hoodi", "Varthur", "Panathur",
  "Kanakapura Road", "Talaghattapura", "Anjanapura", "Hosur Road", "Devanahalli",
] as const;

// The same localities grouped by part of the city, so the home page can show
// them as a short, readable list instead of one long wall of names.
export const serviceAreaGroups = [
  {
    region: "South",
    areas: ["Jayanagar", "JP Nagar", "Banashankari", "Basavanagudi", "Padmanabhanagar", "Purnapragna Layout", "Uttarahalli", "Kumaraswamy Layout", "Girinagar", "Kanakapura Road", "Talaghattapura", "Anjanapura"],
  },
  {
    region: "South-East",
    areas: ["Koramangala", "BTM Layout", "HSR Layout", "Bommanahalli", "Electronic City", "Bannerghatta Road", "Begur", "Hulimavu", "Arekere", "Sarjapur Road", "Hosur Road", "Wilson Garden"],
  },
  {
    region: "West",
    areas: ["Rajarajeshwari Nagar", "Kengeri", "Vijayanagar", "Rajajinagar", "Basaveshwaranagar", "Malleshwaram", "Sadashivanagar", "Yeshwanthpur", "Mahalakshmi Layout", "Nagarbhavi", "Chandra Layout"],
  },
  {
    region: "East",
    areas: ["Indiranagar", "Domlur", "HAL Old Airport Road", "CV Raman Nagar", "Bellandur", "Marathahalli", "Whitefield", "Brookefield", "Mahadevapura", "KR Puram", "Hoodi", "Varthur", "Panathur"],
  },
  {
    region: "North & Central",
    areas: ["Hebbal", "RT Nagar", "Sahakara Nagar", "Yelahanka", "Jakkur", "Thanisandra", "Hennur", "Kalyan Nagar", "HRBR Layout", "Banaswadi", "Ramamurthy Nagar", "Devanahalli", "Ulsoor", "Frazer Town", "Richmond Town", "MG Road", "Shanti Nagar"],
  },
] as const;

// Cities and towns across Karnataka where we take up projects, for the home
// page "Areas we serve" list, the footer and structured data (local SEO).
export const karnatakaCities = [
  "Mysuru", "Mangaluru", "Hubballi", "Dharwad", "Belagavi", "Davanagere",
  "Ballari", "Kalaburagi", "Shivamogga", "Tumakuru", "Udupi", "Manipal",
  "Hassan", "Mandya", "Chikkamagaluru", "Vijayapura", "Bidar", "Raichur",
  "Hosapete", "Chitradurga", "Kolar", "Ramanagara", "Chikkaballapura",
  "Hosakote", "Doddaballapura", "Nelamangala", "Anekal", "Madikeri",
  "Karwar", "Bagalkote", "Gadag", "Haveri", "Koppal", "Chamarajanagar",
] as const;
