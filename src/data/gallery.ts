export type GalleryCategory =
  | "All Works"
  | "Plumbing"
  | "Bathroom Renovation"
  | "Water Meter Work"
  | "Grouting";

export interface BeforeAfterPair {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "All Works">;
  locationLabel: string;
  summary: string;
  beforeImage: string;
  beforeAlt: string;
  afterImage: string;
  afterAlt: string;
  isRepresentative: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "All Works">;
  image: string;
  alt: string;
  description: string;
  isRepresentative: boolean;
}

export const galleryCategories: GalleryCategory[] = [
  "All Works",
  "Plumbing",
  "Bathroom Renovation",
  "Water Meter Work",
  "Grouting",
];

export const beforeAfterPairs: BeforeAfterPair[] = [
  {
    id: "ba-bathroom-renovation",
    title: "Complete Residential Bathroom Renovation",
    category: "Bathroom Renovation",
    locationLabel: "Representative Visual — Bathroom Transformation",
    summary:
      "Full upgrade replacing weathered beige tiles and corroded taps with large-format matte porcelain tiles, concealed diverter fittings, wall-hung basin, and anti-skid flooring.",
    beforeImage: "/images/before-bathroom.webp",
    beforeAlt:
      "Dated residential bathroom before renovation showing faded beige wall tiles, worn washbasin, and corroded chrome taps",
    afterImage: "/images/after-bathroom.webp",
    afterAlt:
      "Renovated modern bathroom in the same layout with sleek grey and white porcelain tiles, chrome mixer fittings, and wall-hung basin",
    isRepresentative: true,
  },
  {
    id: "ba-tile-grouting",
    title: "Bathroom Floor Epoxy Regrouting & Joint Sealing",
    category: "Grouting",
    locationLabel: "Representative Visual — Tile Joint Restoration",
    summary:
      "Raking out damp, discoloured grout joints and refilling every joint cleanly with waterproof light-grey epoxy grout without disturbing intact floor tiles.",
    beforeImage: "/images/before-grouting.webp",
    beforeAlt:
      "Bathroom floor tiles with cracked, darkened, and damp open grout joints before regrouting",
    afterImage: "/images/after-grouting.webp",
    afterAlt:
      "Same ceramic floor tiles after cleaning and waterproof light-grey epoxy grouting with crisp uniform joints",
    isRepresentative: true,
  },
];

export const galleryItems: GalleryItem[] = [
  {
    id: "gal-bathroom-modern",
    title: "Modern Bathroom Tile & Sanitary Fit-Off",
    category: "Bathroom Renovation",
    image: "/images/service-bathroom-renovation.webp",
    alt: "Modern renovated bathroom with matte grey and white ceramic wall tiles, glass shower partition, and wall-hung basin",
    description:
      "Wall-to-floor ceramic tiling paired with concealed chrome shower fittings and backlit vanity setup.",
    isRepresentative: true,
  },
  {
    id: "gal-plumbing-piping",
    title: "CPVC & UPVC Supply Pipeline Assembly",
    category: "Plumbing",
    image: "/images/service-plumbing.webp",
    alt: "Clean CPVC and UPVC water supply pipes with brass ball valves and pressure gauge mounted on tiled utility wall",
    description:
      "Neat utility wall pipe layout featuring brass isolation valves, unions, and pressure gauge monitoring.",
    isRepresentative: true,
  },
  {
    id: "gal-water-meter",
    title: "Inline Domestic Water Meter Installation",
    category: "Water Meter Work",
    image: "/images/service-water-meter.webp",
    alt: "Brass domestic water meter fitted inline with shut-off ball valves and CPVC supply piping on apartment exterior wall",
    description:
      "Brass domestic water meter with dedicated inlet and outlet shut-off valves clamped cleanly on supply piping.",
    isRepresentative: true,
  },
  {
    id: "gal-epoxy-grouting",
    title: "Precision Waterproof Epoxy Tile Grouting",
    category: "Grouting",
    image: "/images/service-grouting.webp",
    alt: "Craftsman using a rubber grout float to apply grey epoxy grout between porcelain floor tiles",
    description:
      "Smooth application of non-porous epoxy grout between porcelain bathroom floor tiles using a rubber float.",
    isRepresentative: true,
  },
  {
    id: "gal-mixer-fitting",
    title: "Chrome Mixer & Wall Fitting Installation",
    category: "Plumbing",
    image: "/images/hero-plumber.webp",
    alt: "Plumbing technician fitting a chrome wall-mounted bathroom mixer in a freshly tiled bathroom",
    description:
      "Careful alignment and tightening of chrome bathroom mixer fittings without marking surrounding porcelain tiles.",
    isRepresentative: true,
  },
  {
    id: "gal-tile-levelling",
    title: "Precision Wall Tile Alignment & Levelling",
    category: "Bathroom Renovation",
    image: "/images/about-craftsmanship.webp",
    alt: "Technician checking wall tile alignment with a spirit level inside a bright bathroom under renovation",
    description:
      "Checking vertical and horizontal tile alignment with spirit levels and uniform spacers during bathroom refurbishment.",
    isRepresentative: true,
  },
  {
    id: "gal-before-after-bath",
    title: "Renovated Bathroom Finish View",
    category: "Bathroom Renovation",
    image: "/images/after-bathroom.webp",
    alt: "Completed modern bathroom renovation with light grey wall tiles, frosted window, and wall-hung ceramic basin",
    description:
      "Clean, practical layout featuring anti-skid floor tiles, concealed plumbing, and easy-to-clean wall surfaces.",
    isRepresentative: true,
  },
  {
    id: "gal-tools-kit",
    title: "Professional Plumbing & Tiling Equipment",
    category: "Plumbing",
    image: "/images/plumbing-tools.webp",
    alt: "Organized plumbing and tiling tools including pipe wrench, CPVC cutter, brass valves, spirit level, grout float, and trowel",
    description:
      "Dedicated pipe cutters, brass fittings, spirit levels, notched trowels, and rubber grout floats for accurate work.",
    isRepresentative: true,
  },
];
