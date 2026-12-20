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

export type GallerySectionId =
  | "crack-repair-mesh"
  | "reinforced-base-coat"
  | "reflective-terrace-finish"
  | "interior-wet-areas-tanks";

export interface GallerySectionMeta {
  id: GallerySectionId;
  stageLabel: string;
  title: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  section: GallerySectionId;
  title: string;
  category: Exclude<GalleryCategory, "All Projects">;
  image: string;
  width: number;
  height: number;
  alt: string;
  description: string;
  isRepresentative: boolean;
}

export const projectSections: GallerySectionMeta[] = [
  {
    id: "crack-repair-mesh",
    stageLabel: "Section 01 — Surface Preparation & Crack Treatment",
    title: "Concrete Crack Sealing & Junction Detailing",
    description:
      "Routing concrete cracks, filling structural fissures, embedding alkali-resistant fiberglass mesh strips, and sealing high-stress plinth corners and parapet edges before coating.",
  },
  {
    id: "reinforced-base-coat",
    stageLabel: "Section 02 — Fiberglass Mesh & Base Membrane",
    title: "Reinforced Grey Base Coat & Full-Roof Mesh Systems",
    description:
      "Full-slab polymer-modified base coat application embedded with overlapping fiberglass mesh sheets and detailed smoothly around rooftop AC units, rainwater outlets, and antenna mounts.",
  },
  {
    id: "reflective-terrace-finish",
    stageLabel: "Section 03 — Reflective Topcoat & Finished Decks",
    title: "Finished Terrace, Parapet Curb & Balcony Waterproofing",
    description:
      "High-build reflective white and grey elastomeric topcoats featuring continuous curved wall-to-floor upstands, parapet beam sealing, and sloped waterproof balcony screeds.",
  },
  {
    id: "interior-wet-areas-tanks",
    stageLabel: "Section 04 — Bathrooms, Walls & Water Storage",
    title: "Bathroom Tile Joint Sealing, Wall Seepage & Water Tanks",
    description:
      "Non-porous epoxy tile joint grouting, sunken bathroom membranes, breathable damp-wall barriers, chemical injection grouting, and interior water tank linings.",
  },
];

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
  // Section 01: Concrete Crack Sealing & Junction Detailing
  {
    id: "proj-crack-grinding",
    section: "crack-repair-mesh",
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
    id: "proj-crack-mesh-rolling",
    section: "crack-repair-mesh",
    title: "Crack Sealing & Fiberglass Mesh Rolling",
    category: "Crack Sealing",
    image: "/images/projects/project-crack-mesh-rolling.webp",
    width: 540,
    height: 960,
    alt: "Waterproofing technician embedding fiberglass mesh and rolling primer over filled concrete roof cracks",
    description:
      "Rolling protective waterproofing over sealed roof slab cracks reinforced with alkali-resistant fiberglass mesh to prevent re-cracking.",
    isRepresentative: false,
  },
  {
    id: "proj-crack-sealing-mesh-pair",
    section: "crack-repair-mesh",
    title: "Branching Roof Crack Filling & Strip Mesh",
    category: "Crack Sealing",
    image: "/images/projects/project-crack-sealing-mesh-pair.webp",
    width: 960,
    height: 540,
    alt: "Two waterproofing workers sealing branching terrace cracks and bonding fiberglass mesh along parapet borders",
    description:
      "Multi-crack elastomeric filling followed by continuous fiberglass strip mesh along perimeter parapet joints.",
    isRepresentative: false,
  },
  {
    id: "proj-plinth-corner-sealing",
    section: "crack-repair-mesh",
    title: "Equipment Plinth & Curb Junction Sealing",
    category: "Roof Waterproofing",
    image: "/images/projects/project-plinth-corner-sealing.webp",
    width: 960,
    height: 540,
    alt: "Technicians brushing waterproof coating around concrete equipment plinth corners on mesh-reinforced roof deck",
    description:
      "Focused brush application sealing masonry corners and slab junctions around rooftop AC plinths where water collects.",
    isRepresentative: false,
  },
  {
    id: "proj-villa-parapet-inspection",
    section: "crack-repair-mesh",
    title: "Villa Parapet Edge & Exterior Slab Inspection",
    category: "Roof Waterproofing",
    image: "/images/projects/project-villa-parapet-inspection.webp",
    width: 960,
    height: 540,
    alt: "Waterproofing specialist inspecting upper roof parapet edge and facade slab joint of a white modern villa",
    description:
      "On-site structural assessment along the upper villa parapet and exterior slab overhang to locate edge seepage paths.",
    isRepresentative: false,
  },

  // Section 02: Reinforced Grey Base Coat & Full-Roof Mesh Systems
  {
    id: "proj-roof-mesh-tank-stage",
    section: "reinforced-base-coat",
    title: "Progressive Roof Mesh & Base Coat Sealing",
    category: "Roof Waterproofing",
    image: "/images/projects/project-roof-mesh-tank-stage.webp",
    width: 960,
    height: 540,
    alt: "Roof deck showing prepared cracked concrete near water tank alongside freshly laid mesh-reinforced grey base coat",
    description:
      "In-progress roof waterproofing showing bare prepared slab transitioning into mesh-reinforced grey base membrane around dish and tank bases.",
    isRepresentative: false,
  },
  {
    id: "proj-roof-mesh-basecoat-1",
    section: "reinforced-base-coat",
    title: "Full-Roof Overlapping Fiberglass Mesh Coat",
    category: "Roof Waterproofing",
    image: "/images/projects/project-roof-mesh-basecoat-1.webp",
    width: 540,
    height: 960,
    alt: "Full concrete roof deck stabilized with overlapping fiberglass mesh sheets embedded in grey base coat",
    description:
      "Continuous overlapping fiberglass mesh bonded into grey waterproofing base layer right up to the parapet curb.",
    isRepresentative: false,
  },
  {
    id: "proj-roof-mesh-basecoat-wide",
    section: "reinforced-base-coat",
    title: "Continuous Slab & PVC Pipe Edge Waterproofing",
    category: "Roof Waterproofing",
    image: "/images/projects/project-roof-mesh-basecoat-wide.webp",
    width: 960,
    height: 540,
    alt: "Wide roof surface covered in grey mesh-reinforced waterproof base coat extending neatly up to perimeter pipes",
    description:
      "Broad roof surface reinforced across the entire deck and dressed neatly around perimeter plumbing pipes before topcoating.",
    isRepresentative: false,
  },
  {
    id: "proj-roof-mesh-utility-mounts",
    section: "reinforced-base-coat",
    title: "Base Membrane Around AC & Antenna Mounts",
    category: "Roof Waterproofing",
    image: "/images/projects/project-roof-mesh-utility-mounts.webp",
    width: 960,
    height: 540,
    alt: "Mesh-reinforced grey waterproof roof base coat sealed around rooftop AC outdoor unit and satellite dish tripod",
    description:
      "Uniform mesh-reinforced base coat carefully detailed around rooftop AC stands, satellite dish anchor legs, and white parapet curbs.",
    isRepresentative: false,
  },
  {
    id: "proj-grey-roof-work",
    section: "reinforced-base-coat",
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

  // Section 03: Finished Terrace, Parapet Curb & Balcony Waterproofing
  {
    id: "proj-white-topcoat-roller",
    section: "reflective-terrace-finish",
    title: "Long-Roller White Waterproof Topcoat Application",
    category: "Terrace Waterproofing",
    image: "/images/projects/project-white-topcoat-roller.webp",
    width: 960,
    height: 540,
    alt: "Technician rolling bright white reflective waterproof topcoat over cured grey mesh-reinforced roof base coat",
    description:
      "Applying thick white UV-reflective elastomeric topcoat over the cured fiberglass mesh base layer for weather protection.",
    isRepresentative: false,
  },
  {
    id: "proj-parapet-curb-topcoat",
    section: "reflective-terrace-finish",
    title: "Parapet Coping & Curb Band Waterproof Finishing",
    category: "Terrace Waterproofing",
    image: "/images/projects/project-parapet-curb-topcoat.webp",
    width: 540,
    height: 960,
    alt: "Close-up of concrete roof parapet beam coated in bright white elastomeric waterproofing over edge mesh",
    description:
      "Heavy white waterproof coating rolled directly across parapet top coping and vertical wall bands to block side wall seepage.",
    isRepresentative: false,
  },
  {
    id: "proj-villa-terrace-white-1",
    section: "reflective-terrace-finish",
    title: "Completed Villa Terrace White Barrier Finish",
    category: "Terrace Waterproofing",
    image: "/images/projects/project-villa-terrace-white-1.webp",
    width: 960,
    height: 540,
    alt: "Finished bright white waterproof coating across residential villa terrace floor, railings, and AC brackets",
    description:
      "Seamless reflective white villa terrace waterproofing sealing floor slabs, railing posts, and wall-mounted AC brackets.",
    isRepresentative: false,
  },
  {
    id: "proj-villa-terrace-upstand",
    section: "reflective-terrace-finish",
    title: "Terrace Membrane & Door Threshold Upstands",
    category: "Terrace Waterproofing",
    image: "/images/projects/project-villa-terrace-upstand.webp",
    width: 960,
    height: 540,
    alt: "Completed white villa terrace waterproofing with continuous curved upstands along walls and doorway threshold",
    description:
      "Full-terrace waterproof membrane featuring smooth curved wall-to-floor upstands and sealed doorway sills.",
    isRepresentative: false,
  },
  {
    id: "proj-villa-terrace-white-2",
    section: "reflective-terrace-finish",
    title: "Seamless Corner-to-Corner Terrace Waterproof Deck",
    category: "Terrace Waterproofing",
    image: "/images/projects/project-villa-terrace-white-2.webp",
    width: 960,
    height: 540,
    alt: "Clean finished white terrace waterproof coating covering deck, parapet corners, and perimeter walls",
    description:
      "Uniform multi-coat waterproof barrier shielding open terrace decks and corner parapet junctions from heavy monsoon rain.",
    isRepresentative: false,
  },
  {
    id: "proj-terrace-team",
    section: "reflective-terrace-finish",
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
    section: "reflective-terrace-finish",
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
    id: "proj-grey-walkway",
    section: "reflective-terrace-finish",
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
    section: "reflective-terrace-finish",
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
    section: "reflective-terrace-finish",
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

  // Section 04: Bathroom Tile Joint Sealing, Wall Seepage & Water Tanks
  {
    id: "proj-dark-grouting",
    section: "interior-wet-areas-tanks",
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
    section: "interior-wet-areas-tanks",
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
    section: "interior-wet-areas-tanks",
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
    section: "interior-wet-areas-tanks",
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
    section: "interior-wet-areas-tanks",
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
    section: "interior-wet-areas-tanks",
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
    section: "interior-wet-areas-tanks",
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
