export type GalleryCategory =
  | "All Projects"
  | "Terrace Waterproofing"
  | "Roof Waterproofing"
  | "Bathroom Waterproofing"
  | "Wall Seepage Treatment"
  | "Water Tank Waterproofing"
  | "Balcony Waterproofing"
  | "Chemical Grouting"
  | "Crack Sealing";

export interface BeforeAfterPair {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "All Projects">;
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
  category: Exclude<GalleryCategory, "All Projects">;
  image: string;
  width: number;
  height: number;
  alt: string;
  description: string;
  isRepresentative: boolean;
}

export const galleryCategories: GalleryCategory[] = [
  "All Projects",
  "Terrace Waterproofing",
  "Roof Waterproofing",
  "Bathroom Waterproofing",
  "Wall Seepage Treatment",
  "Water Tank Waterproofing",
  "Balcony Waterproofing",
  "Chemical Grouting",
  "Crack Sealing",
];

export const beforeAfterPairs: BeforeAfterPair[] = [
  {
    id: "ba-terrace-waterproofing",
    title: "Terrace Waterproofing & Coating Protection",
    category: "Terrace Waterproofing",
    locationLabel: "Illustrative Comparison — Terrace Treatment",
    summary:
      "Weathered, crack-prone terrace concrete restored with surface cleaning, crack preparation, and seamless multi-coat waterproof coating.",
    beforeImage: "/images/before-terrace.webp",
    beforeAlt:
      "Weathered residential concrete terrace with surface cracks and damp stains near parapet corners before waterproofing",
    afterImage: "/images/after-terrace.webp",
    afterAlt:
      "Same residential terrace finished with seamless white waterproof roof coating",
    isRepresentative: true,
  },
  {
    id: "ba-bathroom-seepage",
    title: "Bathroom Seepage & Sunken Barrier Treatment",
    category: "Bathroom Waterproofing",
    locationLabel: "Illustrative Comparison — Bathroom Seepage Control",
    summary:
      "Addressing porous damp bathroom surfaces with cementitious waterproof barrier membranes along floors and wall-to-floor corners.",
    beforeImage: "/images/before-bathroom.webp",
    beforeAlt:
      "Bare concrete bathroom floor and lower wall corners showing damp seepage staining before waterproofing",
    afterImage: "/images/after-bathroom.webp",
    afterAlt:
      "Same bathroom floor and lower wall corners sealed with cementitious waterproofing membrane",
    isRepresentative: true,
  },
  {
    id: "ba-roof-waterproofing",
    title: "Roof Crack Prep & Membrane Waterproofing",
    category: "Roof Waterproofing",
    locationLabel: "Illustrative Comparison — Flat Roof Protection",
    summary:
      "Preparing cracked flat roof concrete and installing continuous protective roof waterproofing membrane layers.",
    beforeImage: "/images/before-roof.webp",
    beforeAlt:
      "Weathered flat concrete roof deck with damp rainwater stains and surface cracks prior to waterproofing",
    afterImage: "/images/after-roof.webp",
    afterAlt:
      "Same flat concrete roof protected with continuous overlap-seamed waterproofing membrane",
    isRepresentative: true,
  },
  {
    id: "ba-damp-wall",
    title: "Damp Wall Restoration & Moisture Barrier",
    category: "Wall Seepage Treatment",
    locationLabel: "Illustrative Comparison — Wall Seepage Treatment",
    summary:
      "Scraping blistered paint and salt efflorescence to apply a breathable waterproof wall barrier coat.",
    beforeImage: "/images/problem-damp-wall.webp",
    beforeAlt:
      "Interior wall affected by rising damp, bubbling paint, and salt efflorescence",
    afterImage: "/images/after-damp-wall.webp",
    afterAlt:
      "Same interior wall and skirting restored with waterproof barrier treatment and smooth matte finish",
    isRepresentative: true,
  },
  {
    id: "ba-balcony-waterproofing",
    title: "Balcony Deck & Corner Coving Waterproofing",
    category: "Balcony Waterproofing",
    locationLabel: "Illustrative Comparison — Balcony Treatment",
    summary:
      "Restoring damp balcony concrete with sloped waterproof screed and reinforced wall-floor corner coving.",
    beforeImage: "/images/before-balcony.webp",
    beforeAlt:
      "Exposed concrete balcony deck showing damp staining and edge cracks before treatment",
    afterImage: "/images/after-balcony.webp",
    afterAlt:
      "Same balcony deck protected with waterproof elastomeric coating and neat wall-floor corner coving",
    isRepresentative: true,
  },
  {
    id: "ba-tile-joint",
    title: "Tile Joint Waterproofing & Epoxy Regrouting",
    category: "Bathroom Waterproofing",
    locationLabel: "Illustrative Comparison — Tile Joint Sealing",
    summary:
      "Raking out deteriorated damp tile grout and refilling joints cleanly with non-porous waterproof epoxy grout.",
    beforeImage: "/images/before-grouting.webp",
    beforeAlt:
      "Floor tiles with cracked and damp open grout joints before regrouting",
    afterImage: "/images/after-grouting.webp",
    afterAlt:
      "Same floor tiles sealed with uniform waterproof epoxy grout joints",
    isRepresentative: true,
  },
];

export const galleryItems: GalleryItem[] = [
  {
    id: "proj-terrace-team",
    title: "Terrace Elastomeric Waterproof Coating",
    category: "Terrace Waterproofing",
    image: "/images/projects/project-terrace-coating-team.webp",
    width: 900,
    height: 675,
    alt: "Waterproofing specialists applying white elastomeric roof coating on a residential terrace",
    description:
      "On-site multi-coat terrace waterproofing across roof slab, tank plinth, and parapet walls.",
    isRepresentative: false,
  },
  {
    id: "proj-terrace-finish",
    title: "Completed White Waterproof Terrace Finish",
    category: "Terrace Waterproofing",
    image: "/images/projects/project-terrace-waterproof-finish.webp",
    width: 675,
    height: 900,
    alt: "Completed bright white waterproof coating protecting residential terrace and parapet corners",
    description:
      "Seamless reflective waterproof terrace barrier protecting concrete slab from sun and rain.",
    isRepresentative: false,
  },
  {
    id: "proj-grey-roof-work",
    title: "Grey Elastomeric Roof Coating Application",
    category: "Roof Waterproofing",
    image: "/images/projects/project-grey-roof-coating-work.webp",
    width: 405,
    height: 900,
    alt: "Technician applying grey waterproof coating across residential roof deck",
    description:
      "Uniform roller application of grey waterproof roof barrier across prepared concrete deck.",
    isRepresentative: false,
  },
  {
    id: "proj-grey-walkway",
    title: "Seamless Grey Waterproof Roof Walkway",
    category: "Roof Waterproofing",
    image: "/images/projects/project-grey-terrace-walkway.webp",
    width: 900,
    height: 405,
    alt: "Finished grey waterproofed roof deck and white-sealed parapet walls",
    description:
      "Completed roof waterproofing barrier sealing slab surface and parapet wall joints.",
    isRepresentative: false,
  },
  {
    id: "proj-grey-finish",
    title: "Protected Roof Deck & Parapet Corners",
    category: "Terrace Waterproofing",
    image: "/images/projects/project-grey-terrace-pipes-finish.webp",
    width: 900,
    height: 405,
    alt: "Completed grey waterproofed terrace with sealed perimeter edges",
    description:
      "Finished waterproof terrace surface sealed cleanly around perimeter junctions and masonry blocks.",
    isRepresentative: false,
  },
  {
    id: "proj-balcony-screed",
    title: "Balcony Waterproof Screed & Coving",
    category: "Balcony Waterproofing",
    image: "/images/projects/project-balcony-waterproofing.webp",
    width: 402,
    height: 900,
    alt: "Balcony floor finished with cementitious waterproof screed and perimeter wall coving",
    description:
      "Sloped waterproof balcony bed with reinforced perimeter coving to block rainwater seepage.",
    isRepresentative: false,
  },
  {
    id: "proj-crack-grinding",
    title: "Terrace Concrete Crack V-Groove Prep",
    category: "Crack Sealing",
    image: "/images/projects/project-crack-grinding.webp",
    width: 900,
    height: 675,
    alt: "Technician cutting V-grooves along concrete terrace cracks prior to waterproof sealing",
    description:
      "Mechanical crack routing on concrete roof slab prior to priming and flexible crack sealing.",
    isRepresentative: false,
  },
  {
    id: "proj-dark-grouting",
    title: "Bathroom Floor Tile Joint Waterproofing",
    category: "Bathroom Waterproofing",
    image: "/images/projects/project-dark-tile-grouting.webp",
    width: 675,
    height: 900,
    alt: "Technician sealing dark bathroom floor tile joints with waterproof grout",
    description:
      "Active bathroom tile joint grouting sealing moisture pathways across wet-zone floors.",
    isRepresentative: false,
  },
  {
    id: "proj-grey-grouting",
    title: "Matte Grey Floor Tile Joint Sealing",
    category: "Bathroom Waterproofing",
    image: "/images/projects/project-grouting-grey.webp",
    width: 675,
    height: 900,
    alt: "Bathroom floor and wall tiles sealed with clean uniform waterproof white grout",
    description:
      "Uniform non-porous tile joint finishing across bathroom floor and wall intersections.",
    isRepresentative: false,
  },
  {
    id: "proj-beige-grouting",
    title: "Wet-Zone Tile Joint & Perimeter Sealing",
    category: "Bathroom Waterproofing",
    image: "/images/projects/project-grouting-beige.webp",
    width: 675,
    height: 900,
    alt: "Stone-tone wet floor tiles sealed with waterproof perimeter and cross-joint grouting",
    description:
      "Tightly sealed tile joints and perimeter wall edges preventing water seepage below tiles.",
    isRepresentative: false,
  },
  {
    id: "illus-bathroom-membrane",
    title: "Sunken Bathroom Waterproof Membrane",
    category: "Bathroom Waterproofing",
    image: "/images/service-bathroom-wp.webp",
    width: 800,
    height: 600,
    alt: "Waterproofing workers applying cementitious waterproof membrane on a concrete bathroom sunken floor",
    description:
      "Cementitious waterproof barrier applied across sunken concrete floors and wall corners before tiling.",
    isRepresentative: true,
  },
  {
    id: "illus-chemical-grouting",
    title: "Pressurized Chemical Injection Grouting",
    category: "Chemical Grouting",
    image: "/images/service-chemical-grouting.webp",
    width: 800,
    height: 600,
    alt: "Technician injecting polyurethane chemical grout through packers along a damp concrete crack",
    description:
      "Mechanical packer injection sealing internal structural concrete cracks and voids.",
    isRepresentative: true,
  },
  {
    id: "illus-wall-seepage",
    title: "Interior Wall Seepage Barrier Coating",
    category: "Wall Seepage Treatment",
    image: "/images/service-wall-seepage.webp",
    width: 800,
    height: 600,
    alt: "Technician brushing white waterproof barrier coat over scraped damp interior wall plaster",
    description:
      "Damp-proofing barrier coat applied over prepared masonry to stop moisture and peeling paint.",
    isRepresentative: true,
  },
  {
    id: "illus-water-tank",
    title: "Concrete Water Tank Waterproof Lining",
    category: "Water Tank Waterproofing",
    image: "/images/service-water-tank.webp",
    width: 800,
    height: 600,
    alt: "Interior of concrete water tank coated with smooth light-blue waterproof barrier lining",
    description:
      "Protective interior tank waterproofing with coved corners for overhead and underground water storage.",
    isRepresentative: true,
  },
];
