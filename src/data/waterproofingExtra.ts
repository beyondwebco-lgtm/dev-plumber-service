import { businessConfig } from "@/config/business";

export interface LeakageProblemItem {
  id: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  relatedServiceSlug: string;
}

export interface TechnologyItem {
  id: string;
  name: string;
  summary: string;
  bestSuitedFor: string;
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
}

export interface PropertyCategoryItem {
  id: string;
  name: string;
  description: string;
  image: string;
  alt: string;
}

export const leakageProblems: LeakageProblemItem[] = [
  {
    id: "ceiling-water-leakage",
    title: "Ceiling Water Leakage",
    description:
      "Brownish water stains and dripping moisture caused by roof slab cracks or upper-floor bathroom seepage.",
    image: "/images/problem-ceiling-leakage.webp",
    alt: "Water stains and moisture damage on a residential concrete ceiling slab",
    relatedServiceSlug: "roof-waterproofing",
  },
  {
    id: "damp-patches-walls",
    title: "Damp Patches on Walls",
    description:
      "Persistent dark wet spots and salt efflorescence from external rain penetration or adjacent wet rooms.",
    image: "/images/problem-damp-wall.webp",
    alt: "Damp patches and white salt efflorescence spreading across an interior wall",
    relatedServiceSlug: "wall-seepage-treatment",
  },
  {
    id: "peeling-paint",
    title: "Peeling Paint",
    description:
      "Blistering and flaking interior paint triggered by trapped moisture behind wall plaster.",
    image: "/images/problem-peeling-paint.webp",
    alt: "Peeling and blistering wall paint caused by trapped moisture and wall seepage",
    relatedServiceSlug: "wall-seepage-treatment",
  },
  {
    id: "bathroom-seepage",
    title: "Bathroom Seepage",
    description:
      "Water migrating under sunken slabs and through tile joints into adjacent bedroom walls and ceilings below.",
    image: "/images/service-bathroom-wp.webp",
    alt: "Bathroom floor and wall corners prepared for waterproof barrier treatment",
    relatedServiceSlug: "bathroom-waterproofing",
  },
  {
    id: "terrace-leakage",
    title: "Terrace Leakage",
    description:
      "Rainwater pooling and seeping through weathered terrace screed and perimeter parapet joints.",
    image: "/images/projects/project-terrace-coating-team.webp",
    alt: "Residential terrace surface treated to stop rainwater leakage",
    relatedServiceSlug: "terrace-waterproofing",
  },
  {
    id: "roof-cracks",
    title: "Roof Cracks",
    description:
      "Thermal expansion and shrinkage cracks across flat concrete roofs allowing rainwater ingress.",
    image: "/images/projects/project-crack-grinding.webp",
    alt: "Concrete roof crack opened along V-groove for waterproofing crack treatment",
    relatedServiceSlug: "crack-sealing",
  },
  {
    id: "balcony-leakage",
    title: "Balcony Leakage",
    description:
      "Wind-driven rain penetrating open balcony tile joints and wall-to-floor corners.",
    image: "/images/projects/project-balcony-waterproofing.webp",
    alt: "Balcony floor screed and perimeter coving prepared for waterproof sealing",
    relatedServiceSlug: "balcony-waterproofing",
  },
  {
    id: "basement-dampness",
    title: "Basement Dampness",
    description:
      "Subsurface ground moisture and hydrostatic water ingress through below-grade concrete walls and slabs.",
    image: "/images/service-basement-wp.webp",
    alt: "Concrete basement wall and floor junction treated against dampness",
    relatedServiceSlug: "basement-waterproofing",
  },
  {
    id: "mould-growth",
    title: "Moisture-Related Mould Growth",
    description:
      "Dark fungal spots and musty indoor odours developing on persistently damp corners and ceilings.",
    image: "/images/problem-mould-growth.webp",
    alt: "Moisture-driven dark mould patches forming on a damp interior wall corner",
    relatedServiceSlug: "wall-seepage-treatment",
  },
  {
    id: "water-tank-leakage",
    title: "Water Tank Leakage",
    description:
      "Seepage from overhead or underground concrete water tanks causing water loss and surrounding dampness.",
    image: "/images/service-water-tank.webp",
    alt: "Concrete water tank interior protected with smooth waterproof lining",
    relatedServiceSlug: "water-tank-waterproofing",
  },
  {
    id: "damaged-tile-joints",
    title: "Damaged Tile Joints",
    description:
      "Cracked, hollow, or discoloured grout joints permitting water seepage beneath bathroom and balcony tiles.",
    image: "/images/before-grouting.webp",
    alt: "Cracked and damp open floor tile joints allowing moisture penetration",
    relatedServiceSlug: "tile-joint-waterproofing",
  },
  {
    id: "rainwater-penetration",
    title: "Rainwater Penetration",
    description:
      "Monsoon water entering through exterior wall hairline cracks, parapet junctions, and exposed slab edges.",
    image: "/images/projects/project-grey-terrace-walkway.webp",
    alt: "Exposed building terrace and parapet walls sealed against monsoon rainwater penetration",
    relatedServiceSlug: "terrace-waterproofing",
  },
];

export const waterproofingTechnologies: TechnologyItem[] = [
  {
    id: "pu-waterproofing",
    name: "PU Waterproofing",
    summary:
      "Seamless, highly elastic polyurethane coating that bridges hairline concrete cracks and resists standing rainwater.",
    bestSuitedFor: "Exposed terraces, flat roofs, and weather-exposed slabs.",
  },
  {
    id: "acrylic-waterproofing",
    name: "Acrylic Waterproofing",
    summary:
      "UV-stable, flexible water-based elastomeric coating offering breathable protection against sun and monsoon exposure.",
    bestSuitedFor: "Residential roofs, exterior parapet walls, and sunny terraces.",
  },
  {
    id: "cementitious-waterproofing",
    name: "Cementitious Waterproofing",
    summary:
      "Durable rigid or flexible polymer-modified cement slurry applied directly over wet-zone concrete and masonry.",
    bestSuitedFor: "Bathrooms, sunken slabs, balconies, and water storage tanks.",
  },
  {
    id: "membrane-waterproofing",
    name: "Membrane Waterproofing",
    summary:
      "Uniform sheet or liquid-applied barrier layers forming a continuous waterproof shield across large flat surfaces.",
    bestSuitedFor: "Large concrete roofs, podium slabs, and commercial terraces.",
  },
  {
    id: "bituminous-waterproofing",
    name: "Bituminous Waterproofing",
    summary:
      "Heavy-duty asphalt-based protective layer designed to resist prolonged moisture contact in concealed zones.",
    bestSuitedFor: "Sub-grade foundations, retaining walls, and covered roof slabs.",
  },
  {
    id: "chemical-injection-grouting",
    name: "Chemical Injection Grouting",
    summary:
      "Pressurized injection of reactive grouting resins into internal concrete cracks and honeycombed voids to block active water paths.",
    bestSuitedFor: "Basement seepage, overhead slab joints, and structural water leaks.",
  },
  {
    id: "epoxy-grouting",
    name: "Epoxy Grouting",
    summary:
      "Non-porous, stain-resistant multi-part joint filler that permanently seals gaps between ceramic and vitrified tiles.",
    bestSuitedFor: "Bathroom floors, shower enclosures, balconies, and wet utility tiles.",
  },
  {
    id: "protective-coatings",
    name: "Protective Waterproof Coatings",
    summary:
      "Multi-coat exterior barrier finishes designed to repel wind-driven rain and minimize surface moisture absorption.",
    bestSuitedFor: "Exterior masonry walls, parapet tops, and terrace walkways.",
  },
  {
    id: "crack-injection-treatment",
    name: "Crack Injection Treatment",
    summary:
      "Targeted V-groove preparation, priming, and flexible sealant or resin injection along active structural and shrinkage cracks.",
    bestSuitedFor: "Roof slab cracks, parapet separation lines, and wall fissures.",
  },
];

export const waterproofingProcessSteps: ProcessStep[] = [
  {
    stepNumber: "Step 01",
    title: "Site Inspection",
    description:
      "Assess the property condition and visible leakage symptoms.",
  },
  {
    stepNumber: "Step 02",
    title: "Leakage Assessment",
    description:
      "Understand potential causes of water penetration and seepage.",
  },
  {
    stepNumber: "Step 03",
    title: "Surface Preparation",
    description:
      "Prepare affected surfaces according to the selected waterproofing method.",
  },
  {
    stepNumber: "Step 04",
    title: "Waterproofing Application",
    description:
      "Apply suitable waterproofing materials and treatments.",
  },
  {
    stepNumber: "Step 05",
    title: "Final Inspection",
    description:
      "Inspect the completed treatment and provide relevant maintenance guidance.",
  },
];

export const whyChooseFeatures = [
  {
    title: "16 Years of Professional Experience",
    description:
      "Sixteen years of field experience protecting residential and commercial properties across Hyderabad since 2012.",
  },
  {
    title: "Waterproofing-Focused Expertise",
    description:
      "Dedicated focus on moisture tracing, terrace sealing, seepage control, and leakage treatment.",
  },
  {
    title: "Property-Specific Solutions",
    description:
      "Treatments recommended based on substrate condition, exposure, and actual source of water ingress.",
  },
  {
    title: "Quality Workmanship",
    description:
      "Disciplined surface preparation, corner detailing, and multi-coat application standards.",
  },
  {
    title: "Professional Service",
    description:
      "Respectful site conduct, tidy execution, and clear communication throughout the project.",
  },
  {
    title: "Attention to Detail",
    description:
      "Careful sealing around parapet coving, slab joints, drain corners, and hairline cracks.",
  },
  {
    title: "Transparent Quotations",
    description:
      "Straightforward scope explanations and clear estimates shared after site inspection.",
  },
  {
    title: "Convenient Local Service",
    description:
      "Based in Miyapur (500049) with coverage across 15 residential and commercial areas in Hyderabad.",
  },
];

const rawProperties: PropertyCategoryItem[] = [
  {
    id: "independent-houses",
    name: "Independent Houses",
    description:
      "Terrace coatings, parapet crack sealing, overhead tank lining, and damp wall protection for family homes.",
    image: "/images/projects/project-terrace-waterproof-finish.webp",
    alt: "Independent house residential terrace protected with white waterproof coating",
  },
  {
    id: "apartments",
    name: "Apartments",
    description:
      "Bathroom seepage control, epoxy tile joint sealing, balcony waterproofing, and top-floor ceiling protection.",
    image: "/images/service-bathroom-wp.webp",
    alt: "Apartment bathroom sunken slab waterproof barrier protection",
  },
  {
    id: "villas",
    name: "Villas",
    description:
      "Multi-terrace waterproofing, balcony deck sealing, basement dampness treatment, and exterior wall coatings.",
    image: "/images/projects/project-balcony-waterproofing.webp",
    alt: "Villa balcony deck protected with cementitious waterproofing screed",
  },
  {
    id: "residential-complexes",
    name: "Residential Complexes",
    description:
      "Large terrace waterproof membranes, podium sealing, and overhead/underground sump waterproofing.",
    image: "/images/hero-terrace.webp",
    alt: "Residential complex terrace waterproof coating applied by specialists",
  },
  {
    id: "commercial-buildings",
    name: "Commercial Buildings",
    description:
      "Flat roof waterproofing, expansion joint treatment, and concrete crack injection for commercial structures.",
    image: "/images/service-roof-wp.webp",
    alt: "Commercial building flat concrete roof membrane waterproofing",
  },
  {
    id: "office-buildings",
    name: "Office Buildings",
    description:
      "Terrace weatherproofing, washroom floor sealing, and basement moisture barrier treatments for workspaces.",
    image: "/images/service-basement-wp.webp",
    alt: "Office building basement retaining wall waterproofing protection",
  },
  {
    id: "retail-properties",
    name: "Retail Properties",
    description:
      "Interior damp wall remediation, roof leak sealing, and floor joint waterproofing for retail spaces.",
    image: "/images/service-wall-seepage.webp",
    alt: "Retail property interior wall treated against moisture and dampness",
  },
];

export const propertiesWeServe: PropertyCategoryItem[] = rawProperties.filter(
  (p) => !businessConfig.disabledProperties.includes(p.id)
);
