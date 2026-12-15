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
  width: number;
  height: number;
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
    locationLabel: "Representative Comparison — Bathroom Transformation",
    summary:
      "Illustrative comparison showing replacement of dated tiles and corroded taps with large-format porcelain tiles, concealed diverter fittings, wall-hung basin, and anti-skid flooring.",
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
    locationLabel: "Representative Comparison — Tile Joint Restoration",
    summary:
      "Illustrative comparison showing raking out damp, discoloured grout joints and refilling every joint cleanly with waterproof light-grey epoxy grout.",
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
    id: "site-bathroom-complete",
    title: "Completed Bathroom Tiling & Sanitary Fit-Off",
    category: "Bathroom Renovation",
    image: "/images/projects/project-bathroom-complete.webp",
    width: 768,
    height: 1024,
    alt: "Completed bathroom renovation with glossy stone-pattern wall and floor tiles, one-piece western commode, health faucet, and floor trap",
    description:
      "Full bathroom wall and floor tiling finished with one-piece western commode, health faucet, taps, and stainless floor drain.",
    isRepresentative: false,
  },
  {
    id: "site-water-meter-manifold",
    title: "5-Unit CPVC Water Meter Manifold Installation",
    category: "Water Meter Work",
    image: "/images/projects/project-water-meter-manifold.webp",
    width: 1024,
    height: 768,
    alt: "Five inline domestic water meters with red shut-off ball valves connected via neat CPVC supply lines",
    description:
      "Parallel five-meter CPVC supply header with individual isolation ball valves for multi-unit water usage monitoring.",
    isRepresentative: false,
  },
  {
    id: "site-water-meter-box",
    title: "Enclosed Water Meter Chamber & Valve Assembly",
    category: "Water Meter Work",
    image: "/images/projects/project-water-meter-box.webp",
    width: 768,
    height: 1024,
    alt: "Five blue water meters and red isolation valves fitted neatly inside a hinged metal protective chamber box",
    description:
      "Protected five-line water meter manifold installed inside a hinged access chamber with individual shut-off valves.",
    isRepresentative: false,
  },
  {
    id: "site-grouting-grey",
    title: "Matte Grey Bathroom Tile & White Joint Grouting",
    category: "Grouting",
    image: "/images/projects/project-grouting-grey.webp",
    width: 768,
    height: 1024,
    alt: "Matte grey bathroom floor and wall tiles finished with crisp uniform white grout lines around western commode",
    description:
      "Precision floor and wall tile alignment sealed with clean, uniform white grout lines and sanitary base finishing.",
    isRepresentative: false,
  },
  {
    id: "site-grouting-beige",
    title: "Floor Tile Joint Grouting & Drain Trap Finish",
    category: "Grouting",
    image: "/images/projects/project-grouting-beige.webp",
    width: 768,
    height: 1024,
    alt: "Matte stone-tone bathroom floor tiles with crisp white perimeter and cross-joint grouting leading to stainless floor drain",
    description:
      "Cleanly sloped floor tiles with sealed perimeter joints and neat grouting around the stainless-steel floor trap.",
    isRepresentative: false,
  },
  {
    id: "site-drainage-piping",
    title: "Exterior SWR & CPVC Drainage Pipeline Work",
    category: "Plumbing",
    image: "/images/projects/project-drainage-piping.webp",
    width: 1024,
    height: 461,
    alt: "Exterior building drainage pipeline with orange SWR horizontal line, grey Y-branch cleanout tee, and wall-mounted brackets",
    description:
      "Wall-bracketed exterior drainage header with cleanout tees, vertical stack connection, and parallel CPVC line routing.",
    isRepresentative: false,
  },
  {
    id: "site-concealed-piping",
    title: "Concealed CPVC Piping & Sunken Slab Prep",
    category: "Plumbing",
    image: "/images/projects/project-concealed-piping.webp",
    width: 768,
    height: 1024,
    alt: "Bathroom renovation stage showing concealed CPVC water supply piping, concealed mixer body, and waterproofed sunken slab screed",
    description:
      "Concealed hot and cold CPVC plumbing layout, mixer valve body, and waterproofed screed bed prepared prior to tiling.",
    isRepresentative: false,
  },
  {
    id: "site-wall-tiling",
    title: "On-Site Bathroom Wall Tile Installation",
    category: "Bathroom Renovation",
    image: "/images/projects/project-wall-tiling.webp",
    width: 457,
    height: 1024,
    alt: "Craftsman installing decorative ceramic wall tiles with mortar during a residential bathroom renovation",
    description:
      "Hand-aligned wall tile laying with decorative border band and concealed plumbing point cut-outs.",
    isRepresentative: false,
  },
  {
    id: "site-floor-tiling",
    title: "Terrace & Utility Floor Tile Laying",
    category: "Bathroom Renovation",
    image: "/images/projects/project-floor-tiling.webp",
    width: 457,
    height: 1024,
    alt: "Large-format grey outdoor floor tiles laid on terrace using spirit level and rubber mallet",
    description:
      "Large-format grey floor tile installation checked with a spirit level for uniform surface slope and flatness.",
    isRepresentative: false,
  },
  {
    id: "site-tile-prep",
    title: "Wall Plaster Prep & First-Course Tiling",
    category: "Bathroom Renovation",
    image: "/images/projects/project-tile-prep.webp",
    width: 457,
    height: 1024,
    alt: "Bathroom wall rendered in cement plaster with initial course of grey tiles installed around concealed pipe outlets",
    description:
      "Cement plaster surface preparation and first-course wall tile alignment fitted cleanly around plumbing points.",
    isRepresentative: false,
  },
];
