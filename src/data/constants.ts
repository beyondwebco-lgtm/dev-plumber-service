export interface ServiceNavItem {
  number: string;
  slug: string;
  title: string;
  shortTitle: string;
}

export const serviceNavItems: ServiceNavItem[] = [
  { number: "01", slug: "terrace-waterproofing", title: "Terrace Waterproofing", shortTitle: "Terrace Waterproofing" },
  { number: "02", slug: "roof-waterproofing", title: "Roof Waterproofing", shortTitle: "Roof Waterproofing" },
  { number: "03", slug: "bathroom-waterproofing", title: "Bathroom Waterproofing", shortTitle: "Bathroom Waterproofing" },
  { number: "04", slug: "wall-seepage-treatment", title: "Wall Seepage and Dampness Treatment", shortTitle: "Wall Seepage Treatment" },
  { number: "05", slug: "water-tank-waterproofing", title: "Water Tank Waterproofing", shortTitle: "Water Tank Waterproofing" },
  { number: "06", slug: "balcony-waterproofing", title: "Balcony Waterproofing", shortTitle: "Balcony Waterproofing" },
  { number: "07", slug: "basement-waterproofing", title: "Basement Waterproofing", shortTitle: "Basement Waterproofing" },
  { number: "08", slug: "chemical-grouting", title: "Chemical Grouting", shortTitle: "Chemical Grouting" },
  { number: "09", slug: "tile-joint-waterproofing", title: "Tile Joint Waterproofing", shortTitle: "Tile Joint Waterproofing" },
  { number: "10", slug: "crack-sealing", title: "Crack Sealing and Leakage Treatment", shortTitle: "Crack Sealing" },
];

export const locationNames: string[] = [
  "Miyapur",
  "Nizampet",
  "Pragathi Nagar",
  "Bachupally",
  "Kukatpally",
  "Chanda Nagar",
  "Ramachandrapuram",
  "Manikonda",
  "Kondapur",
  "Gachibowli",
  "HITECH City",
  "BHEL",
  "Nallagandla",
  "KPHB",
  "Madhapur",
];

export const quickEnquiryServiceOptions = [
  "Terrace Waterproofing",
  "Roof Waterproofing",
  "Bathroom Waterproofing",
  "Wall Seepage Treatment",
  "Water Tank Waterproofing",
  "Balcony Waterproofing",
  "Basement Waterproofing",
  "Crack Sealing",
  "Chemical Grouting",
  "Tile Joint Waterproofing",
  "Other Waterproofing Requirement",
] as const;

export const propertyTypeOptions = [
  "Independent House",
  "Apartment",
  "Villa",
  "Commercial Building",
  "Residential Complex",
  "Other",
] as const;
