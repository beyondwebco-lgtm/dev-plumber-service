import { businessConfig } from "@/config/business";

export type WaterproofingServiceSlug =
  | "terrace-waterproofing"
  | "roof-waterproofing"
  | "bathroom-waterproofing"
  | "wall-seepage-treatment"
  | "water-tank-waterproofing"
  | "balcony-waterproofing"
  | "basement-waterproofing"
  | "chemical-grouting"
  | "tile-joint-waterproofing"
  | "crack-sealing";

export type ServiceIconKey =
  | "sun"
  | "layers"
  | "droplets"
  | "shield"
  | "database"
  | "umbrella"
  | "arrowDown"
  | "syringe"
  | "grid"
  | "wrench";

export interface SubServiceItem {
  id: string;
  label: string;
  description: string;
}

export interface WaterproofingServiceItem {
  number: string;
  slug: WaterproofingServiceSlug;
  title: string;
  shortTitle: string;
  dropdownValue: string;
  iconKey: ServiceIconKey;
  tagline: string;
  shortDescription: string;
  longDescription: string;
  image: string;
  imageAlt: string;
  seoTitle: string;
  seoDescription: string;
  highlights: string[];
  offerings: SubServiceItem[];
  processNotes: { title: string; detail: string }[];
  faqs: { question: string; answer: string }[];
}

const rawServices: WaterproofingServiceItem[] = [
  {
    number: "01",
    slug: "terrace-waterproofing",
    title: "Terrace Waterproofing",
    shortTitle: "Terrace Waterproofing",
    dropdownValue: "Terrace Waterproofing",
    iconKey: "sun",
    tagline:
      "Protect residential and commercial terraces from rainwater penetration and weathering",
    shortDescription:
      "Protect terraces from rainwater penetration and moisture-related deterioration.",
    longDescription:
      "Exposed building terraces face continuous heat expansion and heavy monsoon rain. ARYAN Waterproofing Solutions inspects slab slope, hairline fissures, parapet junctions, and expansion joints to recommend and apply suitable protective terrace waterproofing coatings and barrier treatments.",
    image: "/images/projects/project-terrace-coating-team.webp",
    imageAlt:
      "Waterproofing specialists applying seamless protective waterproof coating on a residential terrace",
    seoTitle:
      "Terrace Waterproofing in Miyapur & Hyderabad | ARYAN Waterproofing Solutions",
    seoDescription:
      "Professional terrace waterproofing, terrace leakage treatment, crack sealing, and protective coatings in Miyapur and across Hyderabad.",
    highlights: [
      "Thorough inspection of slab cracks, parapet coving, and ponding areas",
      "UV-resistant and flexible protective waterproof coating options",
      "Suitable for both new terraces and existing weathered slabs",
    ],
    offerings: [
      {
        id: "terrace-leakage-treatment",
        label: "Terrace leakage treatment",
        description:
          "Tracing moisture entry across flat slabs and stopping ceiling seepage below.",
      },
      {
        id: "surface-waterproof-coatings",
        label: "Surface waterproof coatings",
        description:
          "Multi-coat elastomeric or PU protective barrier systems suited to sun and rain exposure.",
      },
      {
        id: "terrace-crack-sealing",
        label: "Terrace crack sealing",
        description:
          "V-grooving, priming, and sealing shrinkage and thermal concrete cracks.",
      },
      {
        id: "expansion-joint-treatment",
        label: "Expansion joint treatment",
        description:
          "Flexible joint sealing along structural movement gaps and parapet intersections.",
      },
      {
        id: "existing-waterproofing-restoration",
        label: "Existing waterproofing restoration",
        description:
          "Removing peeling old layers and restoring protective continuity across older terraces.",
      },
    ],
    processNotes: [
      {
        title: "Surface Cleaning & Defect Mapping",
        detail:
          "Loose dust, moss, and failed old coatings are removed to expose sound concrete and map cracks.",
      },
      {
        title: "Crack & Coving Preparation",
        detail:
          "Shrinkage cracks and parapet wall-to-floor corners are sealed and reinforced prior to coating.",
      },
      {
        title: "Multi-Coat Protective Barrier",
        detail:
          "Priming and waterproofing coats are applied evenly with proper drying intervals.",
      },
    ],
    faqs: [
      {
        question: "Can terrace waterproofing be done over an existing concrete terrace?",
        answer:
          "Yes. After cleaning loose dust, moss, and flaking old layers, cracks and corner joints are prepared and treated with a suitable coating or membrane system.",
      },
      {
        question: "Which terrace waterproofing method is recommended?",
        answer:
          "The suitable method—such as PU, elastomeric acrylic, cementitious, or membrane waterproofing—depends on slab condition, foot traffic, and existing surface finish.",
      },
    ],
  },
  {
    number: "02",
    slug: "roof-waterproofing",
    title: "Roof Waterproofing",
    shortTitle: "Roof Waterproofing",
    dropdownValue: "Roof Waterproofing",
    iconKey: "layers",
    tagline:
      "Durable flat concrete roof protection against monsoon seepage and thermal stress",
    shortDescription:
      "Protect roofs from water penetration and weather-related damage.",
    longDescription:
      "Concrete roofs endure intense summer temperatures followed by sudden monsoon downpours. We assess structural roof slabs, water stagnation points, and roof joints to apply targeted roof waterproofing treatments that protect top-floor ceilings from dampness.",
    image: "/images/service-roof-wp.webp",
    imageAlt:
      "Waterproofing technicians installing protective membrane sheet across a flat concrete roof slab",
    seoTitle:
      "Roof Waterproofing Services in Hyderabad | ARYAN Waterproofing Solutions",
    seoDescription:
      "Concrete roof waterproofing, roof leakage treatment, crack sealing, and protective roof coatings in Miyapur and across Hyderabad.",
    highlights: [
      "Addresses top-floor ceiling damp stains and monsoon dripping",
      "Membrane, PU, and acrylic barrier systems matched to roof condition",
      "Reinforced sealing at roof-to-parapet and slab joints",
    ],
    offerings: [
      {
        id: "concrete-roof-waterproofing",
        label: "Concrete roof waterproofing",
        description:
          "Continuous protective layers bonded over clean reinforced concrete roof decks.",
      },
      {
        id: "roof-leakage-treatment",
        label: "Roof leakage treatment",
        description:
          "Diagnosing active ceiling drips and sealing slab penetration paths.",
      },
      {
        id: "roof-crack-sealing",
        label: "Roof crack sealing",
        description:
          "Treating thermal and settlement cracks before applying overall waterproof coats.",
      },
      {
        id: "protective-waterproof-coatings",
        label: "Protective waterproof coatings",
        description:
          "Weather-resistant surface barriers reducing water absorption and surface wear.",
      },
      {
        id: "roof-joint-treatment",
        label: "Roof joint treatment",
        description:
          "Sealing cold joints, parapet edges, and slab projections against wind-driven rain.",
      },
    ],
    processNotes: [
      {
        title: "Roof Condition Inspection",
        detail:
          "We inspect slab cracks, stagnation zones, and ceiling damp patterns beneath the roof.",
      },
      {
        title: "Joint & Crack Stabilization",
        detail:
          "Visible fissures and slab joints are prepared and sealed before full-surface treatment.",
      },
      {
        title: "Waterproof System Application",
        detail:
          "Selected membrane or liquid coating layers are applied uniformly across the roof deck.",
      },
    ],
    faqs: [
      {
        question: "Why does roof leakage appear far from the actual roof crack?",
        answer:
          "Water often travels laterally along reinforcement paths or under screed layers before dripping through a ceiling low point, which is why full-surface assessment matters.",
      },
      {
        question: "Do you handle commercial flat roofs as well as residential roofs?",
        answer:
          "Yes. We treat concrete roofs on independent houses, apartment towers, commercial buildings, and offices.",
      },
    ],
  },
  {
    number: "03",
    slug: "bathroom-waterproofing",
    title: "Bathroom Waterproofing",
    shortTitle: "Bathroom Waterproofing",
    dropdownValue: "Bathroom Waterproofing",
    iconKey: "droplets",
    tagline:
      "Stop bathroom seepage into adjacent bedrooms, corridors, and lower-floor ceilings",
    shortDescription:
      "Help prevent water leakage from bathrooms into adjacent walls and lower floors.",
    longDescription:
      "Bathrooms undergo constant daily wet-zone exposure. Whether sealing a newly prepared sunken slab before tiling or treating seepage from an existing tiled bathroom into adjacent walls and lower floors, we apply targeted cementitious, epoxy joint, and injection waterproofing treatments.",
    image: "/images/service-bathroom-wp.webp",
    imageAlt:
      "Technicians applying grey cementitious waterproofing membrane across a sunken bathroom floor and wall corners",
    seoTitle:
      "Bathroom Waterproofing & Seepage Control Hyderabad | ARYAN Waterproofing Solutions",
    seoDescription:
      "Stop bathroom seepage and leakage into lower floors and adjacent walls. Sunken slab waterproofing, shower waterproofing, and tile joint sealing in Hyderabad.",
    highlights: [
      "Focused protection for sunken slabs, shower zones, and wall-floor corners",
      "Options for non-destructive tile joint sealing where tiles are sound",
      "Prevents damp patches on adjacent bedroom and hallway walls",
    ],
    offerings: [
      {
        id: "bathroom-floor-waterproofing",
        label: "Bathroom floor waterproofing",
        description:
          "Flexible cementitious barrier coats across wet floors and sunken concrete beds.",
      },
      {
        id: "bathroom-wall-waterproofing",
        label: "Bathroom wall waterproofing",
        description:
          "Sealing lower wet-zone wall heights and corner intersections before finishing.",
      },
      {
        id: "shower-area-waterproofing",
        label: "Shower area waterproofing",
        description:
          "Targeted moisture-barrier reinforcement across high-exposure shower zones.",
      },
      {
        id: "bathroom-seepage-treatment",
        label: "Bathroom seepage treatment",
        description:
          "Addressing active seepage affecting ceilings below or adjoining bedroom walls.",
      },
      {
        id: "bathroom-tile-joint-wp",
        label: "Tile joint waterproofing",
        description:
          "Sealing open or eroded grout joints with non-porous epoxy waterproofing grout.",
      },
    ],
    processNotes: [
      {
        title: "Seepage Path Identification",
        detail:
          "We check tile joints, corner junctions, and ceiling dampness below to pinpoint moisture escape.",
      },
      {
        title: "Targeted Surface or Joint Prep",
        detail:
          "Depending on the condition, joints are raked clean or sunken surfaces are prepared cleanly.",
      },
      {
        title: "Barrier Application & Testing",
        detail:
          "Waterproof membrane, epoxy joint seal, or chemical grouting is applied and inspected.",
      },
    ],
    faqs: [
      {
        question: "Can bathroom seepage be treated without removing existing tiles?",
        answer:
          "When tiles are firmly bonded and leakage comes through deteriorated grout joints, epoxy regrouting and targeted grouting can help without full tile removal.",
      },
      {
        question: "Why does dampness show up on the wall outside my bathroom?",
        answer:
          "Moisture trapped beneath bathroom floor tiles often wicks outward through mortar beds into adjacent hallway or bedroom walls until properly sealed.",
      },
    ],
  },
  {
    number: "04",
    slug: "wall-seepage-treatment",
    title: "Wall Seepage and Dampness Treatment",
    shortTitle: "Wall Seepage Treatment",
    dropdownValue: "Wall Seepage Treatment",
    iconKey: "shield",
    tagline:
      "Stop peeling paint, damp patches, and efflorescence on interior and exterior walls",
    shortDescription:
      "Address moisture-related problems affecting internal and external walls.",
    longDescription:
      "Wall dampness, bubbling paint, and white salt deposits indicate moisture penetrating masonry through exterior hairline cracks, monsoon rain exposure, or rising damp. We identify the moisture entry source and apply suitable exterior or internal wall waterproofing barrier treatments.",
    image: "/images/service-wall-seepage.webp",
    imageAlt:
      "Technician applying white waterproof cementitious barrier coat over scraped damp interior wall plaster",
    seoTitle:
      "Wall Seepage & Damp Wall Treatment in Hyderabad | ARYAN Waterproofing Solutions",
    seoDescription:
      "Effective damp wall treatment, exterior wall waterproofing, wall crack sealing, and peeling paint moisture solutions in Miyapur & Hyderabad.",
    highlights: [
      "Treats root moisture penetration rather than simply repainting over dampness",
      "Addresses exterior rain seepage, skirting dampness, and salt efflorescence",
      "Exterior elastomeric barriers and internal damp-proofing coatings",
    ],
    offerings: [
      {
        id: "damp-wall-treatment",
        label: "Damp wall treatment",
        description:
          "Scraping affected plaster zones, treating salt efflorescence, and applying damp barriers.",
      },
      {
        id: "external-wall-waterproofing",
        label: "External wall waterproofing",
        description:
          "Flexible weatherproof exterior coatings sealing masonry against monsoon wind-rain.",
      },
      {
        id: "moisture-penetration-treatment",
        label: "Moisture penetration treatment",
        description:
          "Blocking lateral and rising moisture paths inside residential and commercial walls.",
      },
      {
        id: "wall-crack-sealing",
        label: "Wall crack sealing",
        description:
          "Filling hairline and plaster cracks along exterior facades and parapet junctions.",
      },
      {
        id: "seepage-assessment-treatment",
        label: "Seepage assessment and treatment",
        description:
          "Tracing whether dampness stems from exterior rain, roof edges, or wet rooms.",
      },
    ],
    processNotes: [
      {
        title: "Moisture Source Diagnosis",
        detail:
          "We inspect both the damp internal wall and corresponding exterior wall or wet zone.",
      },
      {
        title: "Loose Paint & Plaster Removal",
        detail:
          "Blistered paint and salt-affected powdery layers are scraped back to firm masonry.",
      },
      {
        title: "Waterproof Barrier Coating",
        detail:
          "Damp-proofing primers and waterproof barrier coats are applied before finishing.",
      },
    ],
    faqs: [
      {
        question: "Why does peeling paint return quickly if you only repaint a damp wall?",
        answer:
          "Standard paint traps moisture behind the film, causing bubbling and flaking again. Treating the moisture source and applying a waterproof barrier is essential.",
      },
      {
        question: "Do you treat both external walls and interior damp patches?",
        answer:
          "Yes. Sealing the exterior wall surface stops rainwater ingress while internal damp-proofing addresses residual moisture.",
      },
    ],
  },
  {
    number: "05",
    slug: "water-tank-waterproofing",
    title: "Water Tank Waterproofing",
    shortTitle: "Water Tank Waterproofing",
    dropdownValue: "Water Tank Waterproofing",
    iconKey: "database",
    tagline:
      "Protective waterproofing for underground sumps and overhead concrete water tanks",
    shortDescription:
      "Provide suitable waterproofing solutions for water storage structures.",
    longDescription:
      "Leaking underground sumps and overhead concrete tanks waste stored water and cause dampness in surrounding structures or allow groundwater contamination inside sumps. We prepare interior tank concrete, seal corner joints and cracks, and apply suitable potable-water-contact waterproof linings where applicable.",
    image: "/images/service-water-tank.webp",
    imageAlt:
      "Clean light-blue food-grade cementitious waterproof lining inside a concrete water storage tank",
    seoTitle:
      "Water Tank Waterproofing (Overhead & Sump) Hyderabad | ARYAN Waterproofing",
    seoDescription:
      "Underground sump and overhead concrete water tank waterproofing, crack sealing, and protective waterproof lining in Miyapur and Hyderabad.",
    highlights: [
      "Uses suitable potable-water-contact waterproofing materials where applicable",
      "Coving reinforcement along tank wall-to-floor corner joints",
      "Prevents both outward water loss and inward groundwater seepage in sumps",
    ],
    offerings: [
      {
        id: "underground-tank-wp",
        label: "Underground water tank waterproofing",
        description:
          "Internal barrier lining resisting both stored water pressure and external soil moisture.",
      },
      {
        id: "overhead-tank-wp",
        label: "Overhead water tank waterproofing",
        description:
          "Sealing rooftop concrete water tanks to protect roof slabs below from dampness.",
      },
      {
        id: "water-tank-leakage-treatment",
        label: "Water tank leakage treatment",
        description:
          "Stopping seepage along tank wall joints, honeycomb concrete, and base corners.",
      },
      {
        id: "tank-crack-sealing",
        label: "Tank crack sealing",
        description:
          "Grooving and sealing structural or shrinkage fissures inside concrete tanks.",
      },
      {
        id: "protective-waterproof-lining",
        label: "Protective waterproof lining",
        description:
          "Smooth, cleanable interior waterproof coating suited for water storage chambers.",
      },
    ],
    processNotes: [
      {
        title: "Emptying & Thorough Cleaning",
        detail:
          "Tank walls and floor are cleaned free of algae, silt, and loose cement laitance.",
      },
      {
        title: "Crack & Corner Cove Treatment",
        detail:
          "Joints and cracks are sealed and wall-to-floor intersections are reinforced with coving.",
      },
      {
        title: "Lining & Curing Before Refill",
        detail:
          "Waterproof coats are applied evenly and cured properly prior to refilling.",
      },
    ],
    faqs: [
      {
        question: "Are safe materials used inside drinking-water storage tanks?",
        answer:
          "Yes. We use suitable potable-water-contact waterproofing materials where applicable and allow full curing and rinsing before refilling.",
      },
      {
        question: "Can leaking underground sumps allow dirty groundwater inside?",
        answer:
          "Yes. Cracks in underground sumps can permit outward leakage as well as inward soil moisture; internal waterproofing helps seal both directions.",
      },
    ],
  },
  {
    number: "06",
    slug: "balcony-waterproofing",
    title: "Balcony Waterproofing",
    shortTitle: "Balcony Waterproofing",
    dropdownValue: "Balcony Waterproofing",
    iconKey: "umbrella",
    tagline:
      "Protect balconies and utility decks from rainwater seepage and edge dampness",
    shortDescription:
      "Protect balcony surfaces from rainwater penetration and leakage.",
    longDescription:
      "Balconies are exposed to driving monsoon rain and frequent washing, often leading to damp spots on exterior walls or ceilings underneath. We inspect balcony floor slopes, wall-to-floor skirting junctions, and tile joints to apply durable waterproof coatings or epoxy joint sealing.",
    image: "/images/projects/project-balcony-waterproofing.webp",
    imageAlt:
      "Balcony concrete floor and perimeter coving finished with waterproof screed treatment",
    seoTitle:
      "Balcony Waterproofing Services in Hyderabad | ARYAN Waterproofing Solutions",
    seoDescription:
      "Balcony floor waterproofing, balcony leakage treatment, surface crack sealing, and tile joint sealing across Miyapur and Hyderabad.",
    highlights: [
      "Stops dripping from balcony overhangs and damp exterior soffits",
      "Seals wall-to-floor perimeter corners and railing base joints",
      "Options for both bare concrete balconies and tiled balcony decks",
    ],
    offerings: [
      {
        id: "balcony-floor-wp",
        label: "Balcony floor waterproofing",
        description:
          "Protective waterproof barrier coats across concrete or re-screeded balcony decks.",
      },
      {
        id: "balcony-leakage-treatment",
        label: "Balcony leakage treatment",
        description:
          "Addressing rainwater seepage affecting ceilings or rooms below the balcony.",
      },
      {
        id: "balcony-crack-sealing",
        label: "Surface crack sealing",
        description:
          "Filling hairline deck cracks and parapet corner separations.",
      },
      {
        id: "balcony-tile-joint-sealing",
        label: "Tile joint sealing",
        description:
          "Sealing open balcony floor tile joints with waterproof epoxy or elastomeric grout.",
      },
      {
        id: "balcony-protective-coating",
        label: "Protective waterproof coating",
        description:
          "Weather-resistant barrier finishes protecting balcony edges from moisture.",
      },
    ],
    processNotes: [
      {
        title: "Deck & Edge Inspection",
        detail:
          "We inspect balcony floor joints, skirting corners, and underside ceiling stains.",
      },
      {
        title: "Joint & Perimeter Sealing",
        detail:
          "Open tile joints, cracks, and perimeter coving lines are prepared and sealed.",
      },
      {
        title: "Protective Finish Application",
        detail:
          "Selected waterproof coating or epoxy grout system is applied and inspected.",
      },
    ],
    faqs: [
      {
        question: "Why do apartment balconies commonly leak into the flat below?",
        answer:
          "Open grout lines between outdoor balcony tiles and hairline cracks along skirting corners allow rainwater to pool under tiles and seep downward.",
      },
      {
        question: "Can tiled balconies be waterproofed without removing all tiles?",
        answer:
          "If tiles are firmly bonded, raking out deteriorated grout and sealing with waterproof epoxy joint treatment is often effective; otherwise, full surface treatment is advised.",
      },
    ],
  },
  {
    number: "07",
    slug: "basement-waterproofing",
    title: "Basement Waterproofing",
    shortTitle: "Basement Waterproofing",
    dropdownValue: "Basement Waterproofing",
    iconKey: "arrowDown",
    tagline:
      "Protect below-ground basement walls and slabs from dampness and water ingress",
    shortDescription:
      "Help protect below-ground structures from moisture and water ingress.",
    longDescription:
      "Basements and parking cellars face continuous surrounding soil moisture and groundwater pressure. We evaluate basement retaining walls, construction joints, and floor slabs to apply negative-side crystalline/cementitious coatings and chemical injection grouting treatments.",
    image: "/images/service-basement-wp.webp",
    imageAlt:
      "Technician brushing dark grey cementitious waterproofing slurry along a residential basement wall-to-floor joint",
    seoTitle:
      "Basement Waterproofing & Seepage Control Hyderabad | ARYAN Waterproofing",
    seoDescription:
      "Basement wall waterproofing, basement floor waterproofing, and underground seepage treatment in Miyapur and Hyderabad.",
    highlights: [
      "Targets retaining wall joints, floor-wall coving, and active seepage paths",
      "Combines surface barrier coatings with pressure injection where needed",
      "Helps reduce musty cellar dampness and slab moisture",
    ],
    offerings: [
      {
        id: "basement-wall-wp",
        label: "Basement wall waterproofing",
        description:
          "Crystalline and cementitious moisture barriers applied on below-grade retaining walls.",
      },
      {
        id: "basement-floor-wp",
        label: "Basement floor waterproofing",
        description:
          "Protective slab treatments reducing upward moisture vapour and damp floor patches.",
      },
      {
        id: "underground-seepage-treatment",
        label: "Underground seepage treatment",
        description:
          "Sealing active groundwater entry points along concrete joints and tie-rod holes.",
      },
      {
        id: "moisture-penetration-assessment",
        label: "Moisture penetration assessment",
        description:
          "Inspecting subterranean walls, honeycombing, and cold joints for entry paths.",
      },
      {
        id: "water-ingress-treatment",
        label: "Water ingress treatment",
        description:
          "Multi-stage grouting and barrier sealing tailored to basement moisture conditions.",
      },
    ],
    processNotes: [
      {
        title: "Subsurface Entry Assessment",
        detail:
          "We identify active trickle points, damp wall bands, and concrete construction joints.",
      },
      {
        title: "Active Leak Plugging & Grouting",
        detail:
          "Where active water ingress exists, cracks and joints are sealed via injection grouting.",
      },
      {
        title: "Continuous Barrier Coating",
        detail:
          "Crystalline or cementitious waterproofing layers are applied across walls and floor joints.",
      },
    ],
    faqs: [
      {
        question: "Can an existing damp basement be waterproofed from the inside?",
        answer:
          "Yes. Negative-side waterproofing using crystalline/cementitious coatings and targeted chemical injection grouting is specifically used on existing basements from the interior side.",
      },
      {
        question: "Do you inspect commercial basements and cellar parking areas?",
        answer:
          "Yes. We inspect residential cellars, villa basements, and commercial building basements across Hyderabad.",
      },
    ],
  },
  {
    number: "08",
    slug: "chemical-grouting",
    title: "Chemical Grouting",
    shortTitle: "Chemical Grouting",
    dropdownValue: "Chemical Grouting",
    iconKey: "syringe",
    tagline:
      "Pressurized injection grouting to seal internal concrete cracks, joints, and voids",
    shortDescription:
      "Provide suitable grouting treatments to address water penetration through cracks, joints and voids.",
    longDescription:
      "When water travels deep inside concrete slabs, retaining walls, or sunken bathroom beds through honeycombing or structural fissures, surface paint alone cannot stop it. Chemical injection grouting introduces reactive polyurethane or cementitious grout into internal voids to block water paths.",
    image: "/images/service-chemical-grouting.webp",
    imageAlt:
      "Technician injecting chemical polyurethane grout through mechanical packers along a leaking concrete wall crack",
    seoTitle:
      "Chemical Injection Grouting in Hyderabad | ARYAN Waterproofing Solutions",
    seoDescription:
      "Professional chemical injection grouting, leakage control grouting, crack injection treatment, and concrete joint sealing in Hyderabad.",
    highlights: [
      "Targets internal concrete voids and hidden water pathways under pressure",
      "Effective for ceiling slab leaks, retaining walls, and sunken slab seepage",
      "Minimal surface disturbance compared to full structural breaking",
    ],
    offerings: [
      {
        id: "injection-grouting",
        label: "Injection grouting",
        description:
          "Drilling injection ports and pumping reactive grout into porous concrete layers.",
      },
      {
        id: "leakage-control-grouting",
        label: "Leakage control grouting",
        description:
          "Blocking persistent moisture seepage through sunken slabs and concrete roofs.",
      },
      {
        id: "crack-injection-treatment",
        label: "Crack injection treatment",
        description:
          "High- or low-pressure resin injection sealing deep structural concrete fissures.",
      },
      {
        id: "concrete-joint-sealing",
        label: "Concrete joint sealing",
        description:
          "Filling cold joints and wall-slab interfaces where water penetrates.",
      },
    ],
    processNotes: [
      {
        title: "Port Mapping & Drilling",
        detail:
          "Injection packers are placed along cracks, joints, or damp zones at calculated spacing.",
      },
      {
        title: "Controlled Pressure Injection",
        detail:
          "Suitable PU or chemical grout is injected until internal voids and fissures are sealed.",
      },
      {
        title: "Port Removal & Surface Finish",
        detail:
          "Packers are removed and drill holes are patched neatly with waterproof mortar.",
      },
    ],
    faqs: [
      {
        question: "How does chemical injection grouting stop ceiling or basement leaks?",
        answer:
          "The injected grout expands or sets inside internal concrete capillaries and cracks, displacing water and forming a dense internal barrier.",
      },
      {
        question: "When is chemical grouting preferred over surface coating?",
        answer:
          "It is ideal when water originates inside structural concrete voids, deep cracks, or concealed zones where external excavation or tile removal isn't feasible.",
      },
    ],
  },
  {
    number: "09",
    slug: "tile-joint-waterproofing",
    title: "Tile Joint Waterproofing",
    shortTitle: "Tile Joint Waterproofing",
    dropdownValue: "Tile Joint Waterproofing",
    iconKey: "grid",
    tagline:
      "Epoxy grouting and waterproof tile joint sealing for bathrooms, balconies, and terraces",
    shortDescription:
      "Improve protection against water penetration through damaged tile joints.",
    longDescription:
      "Standard cement grout between floor and wall tiles absorbs water, cracks over time, and lets moisture pass beneath tiled surfaces. We carefully rake out damaged old grout, dry and clean the joints, and seal them with non-porous epoxy grouting and waterproof joint treatments.",
    image: "/images/service-grouting.webp",
    imageAlt:
      "Craftsman applying waterproof epoxy grout cleanly between porcelain floor tile joints",
    seoTitle:
      "Tile Joint Waterproofing & Epoxy Grouting Hyderabad | ARYAN Waterproofing",
    seoDescription:
      "Epoxy grouting, bathroom tile joint sealing, terrace tile joint sealing, and damaged grout replacement in Miyapur & Hyderabad.",
    highlights: [
      "Replaces porous, discoloured cement grout with waterproof epoxy joints",
      "Protects bathroom floors, shower enclosures, balconies, and tiled terraces",
      "Reduces seepage without breaking intact tiles",
    ],
    offerings: [
      {
        id: "epoxy-grouting",
        label: "Epoxy grouting",
        description:
          "Stain-resistant, non-porous epoxy joint filling for continuous wet-zone protection.",
      },
      {
        id: "bathroom-tile-joint-sealing",
        label: "Bathroom tile joint sealing",
        description:
          "Sealing shower floor joints, wall intersections, and perimeter corners.",
      },
      {
        id: "terrace-tile-joint-sealing",
        label: "Terrace tile joint sealing",
        description:
          "Weather-resistant joint waterproofing for tiled terraces and balconies.",
      },
      {
        id: "damaged-grout-replacement",
        label: "Damaged grout replacement",
        description:
          "Removing crumbling or blackened old grout before applying fresh waterproof grout.",
      },
      {
        id: "waterproof-tile-joint-treatment",
        label: "Waterproof tile joint treatment",
        description:
          "Comprehensive joint sealing around edges, drains, and wet floor perimeters.",
      },
    ],
    processNotes: [
      {
        title: "Old Grout Raking & Cleaning",
        detail:
          "Worn grout is carefully scraped from joints without chipping tile edges, then vacuumed dry.",
      },
      {
        title: "Epoxy Grout Application",
        detail:
          "Waterproof epoxy grout is pressed firmly into every joint using rubber floats.",
      },
      {
        title: "Clean Haze-Free Finishing",
        detail:
          "Excess residue is cleaned cleanly so tiles stay clear and joints cure evenly.",
      },
    ],
    faqs: [
      {
        question: "Why does white cement grout fail in bathrooms and balconies?",
        answer:
          "Regular cementitious grout is porous and erodes under soap, cleaning acids, and standing water. Epoxy grout is non-porous and far more moisture-resistant.",
      },
      {
        question: "Can epoxy grouting be done over existing tiled bathrooms?",
        answer:
          "Yes, provided the existing tiles are firmly bonded. We remove the old top grout layer and re-grout the cleaned joints.",
      },
    ],
  },
  {
    number: "10",
    slug: "crack-sealing",
    title: "Crack Sealing and Leakage Treatment",
    shortTitle: "Crack Sealing",
    dropdownValue: "Crack Sealing",
    iconKey: "wrench",
    tagline:
      "Precision roof, wall, and concrete crack sealing to prevent water entry",
    shortDescription:
      "Address suitable cracks and joints that contribute to water leakage.",
    longDescription:
      "Unsealed hairline and shrinkage cracks in concrete roofs, exterior walls, and parapet joints act as direct channels for rainwater ingress. We mechanically open cracks into clean V-grooves, remove loose debris, prime the channel, and fill them with flexible waterproof sealants or mortars.",
    image: "/images/projects/project-crack-grinding.webp",
    imageAlt:
      "Technician cutting a clean V-groove along a concrete terrace crack for waterproof sealing",
    seoTitle:
      "Crack Sealing & Water Leakage Treatment Hyderabad | ARYAN Waterproofing",
    seoDescription:
      "Roof crack sealing, wall crack treatment, ceiling leakage assessment, and concrete joint sealing across Miyapur and Hyderabad.",
    highlights: [
      "Proper V-groove mechanical preparation instead of thin surface patching",
      "Flexible elastomeric and polymer-modified crack-filling options",
      "Pairs cleanly with full roof or exterior wall waterproof coatings",
    ],
    offerings: [
      {
        id: "roof-crack-sealing-item",
        label: "Roof crack sealing",
        description:
          "Preparing and sealing thermal expansion and shrinkage cracks across concrete roofs.",
      },
      {
        id: "wall-crack-treatment",
        label: "Wall crack treatment",
        description:
          "Addressing vertical and diagonal exterior masonry cracks allowing rain seepage.",
      },
      {
        id: "ceiling-leakage-assessment",
        label: "Ceiling leakage assessment",
        description:
          "Inspecting ceiling crack patterns and tracing surface entry paths above.",
      },
      {
        id: "concrete-joint-sealing-item",
        label: "Concrete joint sealing",
        description:
          "Flexible joint filling along slab edges, parapets, and structural junctions.",
      },
      {
        id: "water-seepage-treatment",
        label: "Water seepage treatment",
        description:
          "Integrated crack sealing and protective barrier coats to halt recurring dampness.",
      },
    ],
    processNotes: [
      {
        title: "Crack Width & Depth Inspection",
        detail:
          "We assess crack patterns to confirm whether surface crack sealing or injection grouting is appropriate.",
      },
      {
        title: "V-Groove Cutting & Priming",
        detail:
          "Cracks are routed into clean V-grooves, blown dust-free, and primed for strong adhesion.",
      },
      {
        title: "Flexible Sealant Filling",
        detail:
          "Elastomeric crack filler or polymer-modified mortar is packed flush and finished smoothly.",
      },
    ],
    faqs: [
      {
        question: "Why is V-groove cutting done before sealing concrete cracks?",
        answer:
          "Simply smearing filler on top of a narrow crack peels off quickly. Cutting a clean V-groove gives the waterproof sealant depth and clean concrete sidewalls to bond onto.",
      },
      {
        question: "Is crack sealing enough on its own for a leaking terrace?",
        answer:
          "Targeted crack sealing helps isolated fissures, while weathered terraces with multiple hairline cracks typically benefit from crack sealing followed by a full waterproof coating.",
      },
    ],
  },
];

export const waterproofingServices: WaterproofingServiceItem[] = rawServices.filter(
  (s) => !businessConfig.disabledServices.includes(s.slug)
);

export function getServiceBySlug(slug: string): WaterproofingServiceItem | undefined {
  return waterproofingServices.find((s) => s.slug === slug);
}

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
