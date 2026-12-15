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
  {
    id: "site-shower-renovation",
    title: "Modern Shower Zone & Concealed Diverter Bathroom",
    category: "Bathroom Renovation",
    image: "/images/projects/project-shower-renovation.webp",
    width: 576,
    height: 1024,
    alt: "Completed bathroom renovation featuring marble-finish wall tiles, concealed chrome diverter and shower, granite wet-area divider, and one-piece western commode",
    description:
      "Complete bathroom upgrade with concealed chrome shower diverter, granite wet/dry floor partition, stainless traps, and one-piece EWC.",
    isRepresentative: false,
  },
  {
    id: "site-wallhung-ewc",
    title: "Wall-Hung EWC & Concealed Cistern Fit-Off",
    category: "Bathroom Renovation",
    image: "/images/projects/project-wallhung-ewc.webp",
    width: 460,
    height: 1024,
    alt: "Modern wall-hung ceramic commode and dual-flush concealed cistern plate mounted on black marble-veined porcelain wall tile",
    description:
      "Precision mounting of wall-hung sanitary ware and dual-flush concealed cistern plate against black marble-vein tile.",
    isRepresentative: false,
  },
  {
    id: "site-indian-pan-bathroom",
    title: "Squatting Pan Bathroom Tiling & Cistern Work",
    category: "Bathroom Renovation",
    image: "/images/projects/project-indian-pan-bathroom.webp",
    width: 460,
    height: 1024,
    alt: "Completed Indian squatting pan bathroom with grey marble-finish floor tiles, decorative wall border tiles, and wall-mounted flush cistern",
    description:
      "Cleanly tiled Indian squatting pan platform with grey vitrified flooring, decorative wall tiles, and flush cistern connection.",
    isRepresentative: false,
  },
  {
    id: "site-dark-tile-grouting",
    title: "Dark Floor Tile Grouting & Joint Finishing",
    category: "Grouting",
    image: "/images/projects/project-dark-tile-grouting.webp",
    width: 768,
    height: 1024,
    alt: "Technician grouting charcoal bathroom floor tiles with white waterproof grout around shower and western commode",
    description:
      "Active floor tile joint grouting around dark bathroom floor tiles, floor drain, and sanitary fixtures.",
    isRepresentative: false,
  },
  {
    id: "site-crack-grinding",
    title: "Terrace Crack Opening & Joint Sealing Prep",
    category: "Grouting",
    image: "/images/projects/project-crack-grinding.webp",
    width: 1024,
    height: 768,
    alt: "Technician opening hairline concrete cracks on residential roof terrace with an angle grinder before waterproof joint sealing",
    description:
      "Mechanical V-groove crack routing on terrace slab prior to crack filling and waterproof joint sealing.",
    isRepresentative: false,
  },
  {
    id: "site-rooftop-cpvc",
    title: "Sealed Rooftop CPVC Supply Line Routing",
    category: "Plumbing",
    image: "/images/projects/project-rooftop-cpvc.webp",
    width: 1024,
    height: 768,
    alt: "Dual parallel CPVC water supply lines neatly anchored along waterproofed rooftop parapet wall",
    description:
      "Clean parallel CPVC supply piping neatly anchored and sealed along a waterproofed terrace parapet.",
    isRepresentative: false,
  },
  {
    id: "site-balcony-waterproofing",
    title: "Balcony & Utility Slab Waterproof Screed",
    category: "Plumbing",
    image: "/images/projects/project-balcony-waterproofing.webp",
    width: 457,
    height: 1024,
    alt: "Balcony floor finished with cementitious waterproof screed, wall-edge coving, and rainwater drain outlet",
    description:
      "Sloped waterproof screed bed with perimeter wall coving and drainage outlet pipework.",
    isRepresentative: false,
  },
  {
    id: "site-terrace-coating-team",
    title: "Terrace Waterproof Coating Application",
    category: "Plumbing",
    image: "/images/projects/project-terrace-coating-team.webp",
    width: 1024,
    height: 768,
    alt: "Two technicians applying white elastomeric waterproof roof coating across a residential terrace near overhead tanks",
    description:
      "Multi-coat elastomeric roof waterproofing applied cleanly around overhead water tanks and parapet walls.",
    isRepresentative: false,
  },
  {
    id: "site-terrace-waterproof-finish",
    title: "Completed White Waterproof Terrace Finish",
    category: "Plumbing",
    image: "/images/projects/project-terrace-waterproof-finish.webp",
    width: 768,
    height: 1024,
    alt: "Completed bright white waterproof roof coating covering the entire terrace floor, tank plinth, and parapet walls",
    description:
      "Finished heat-reflective waterproof terrace coating protecting slab joints and overhead tank plumbing lines.",
    isRepresentative: false,
  },
  {
    id: "site-roofseal-material",
    title: "Waterproofing Coating Material Used On-Site",
    category: "Plumbing",
    image: "/images/projects/project-roofseal-material.webp",
    width: 768,
    height: 1024,
    alt: "Dr. Fixit 652 Roofseal Classic waterproof coating container used during terrace waterproofing work",
    description:
      "Dr. Fixit 652 Roofseal Classic elastomeric waterproof coating applied as part of our terrace sealing projects.",
    isRepresentative: false,
  },
  {
    id: "site-dual-washbasin-washroom",
    title: "Dual Washbasin & Tiled Washroom Fit-Off",
    category: "Bathroom Renovation",
    image: "/images/projects/project-dual-washbasin-washroom.webp",
    width: 768,
    height: 1024,
    alt: "Completed tiled washroom with two wall-mounted ceramic washbasins, bottle traps, concealed angle valves, and grey vitrified floor tiles",
    description:
      "Twin wall-mounted washbasins installed with neat waste traps, angle cocks, vertical plumbing risers, and grouted matte grey floor tiles.",
    isRepresentative: false,
  },
  {
    id: "site-grey-roof-coating-work",
    title: "Grey Elastomeric Terrace Coating Work",
    category: "Plumbing",
    image: "/images/projects/project-grey-roof-coating-work.webp",
    width: 461,
    height: 1024,
    alt: "Technician applying grey elastomeric waterproof roof coating on a residential building terrace",
    description:
      "On-site application of grey elastomeric waterproofing membrane across concrete terrace slab and parapet joints.",
    isRepresentative: false,
  },
  {
    id: "site-grey-terrace-pipes-finish",
    title: "Completed Waterproofed Terrace & Sealed Pipe Supports",
    category: "Plumbing",
    image: "/images/projects/project-grey-terrace-pipes-finish.webp",
    width: 1024,
    height: 461,
    alt: "Completed grey waterproofed terrace floor with sealed supply pipe saddle blocks and painted parapet walls",
    description:
      "Finished grey waterproof terrace surface with neatly sealed concrete pipe supports along the perimeter wall.",
    isRepresentative: false,
  },
  {
    id: "site-grey-terrace-walkway",
    title: "Seamless Grey Waterproof Terrace Walkway",
    category: "Plumbing",
    image: "/images/projects/project-grey-terrace-walkway.webp",
    width: 1024,
    height: 461,
    alt: "Completed smooth grey waterproofed terrace walkway and white-coated parapet walls",
    description:
      "Smooth, uniform waterproof roof finish sealing terrace slab and perimeter corners against rainwater seepage.",
    isRepresentative: false,
  },
  {
    id: "site-raincoat-neo-material",
    title: "Raincoat Neo Waterproofing Material On-Site",
    category: "Plumbing",
    image: "/images/projects/project-raincoat-neo-material.webp",
    width: 461,
    height: 1024,
    alt: "Dr. Fixit Raincoat Neo waterproof coating buckets staged on site for exterior wall and terrace sealing",
    description:
      "Dr. Fixit Raincoat Neo waterproofing drums prepared on site for exterior parapet and terrace sealing work.",
    isRepresentative: false,
  },
];
