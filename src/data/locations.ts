export interface LocationItem {
  slug: string;
  name: string;
  distanceNote: string;
  propertyMix: string;
  overview: string;
  localConsiderations: string[];
  popularServices: {
    serviceSlug:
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
    localNeed: string;
  }[];
  nearbySlugs: string[];
  seoTitle: string;
  seoDescription: string;
  localFaq: { question: string; answer: string };
}

export const locationsData: LocationItem[] = [
  {
    slug: "miyapur",
    name: "Miyapur",
    distanceNote: "Home Base — Kalapuram Basti, Miyapur (500049)",
    propertyMix:
      "Independent houses, multi-storey gated apartments, and commercial complexes along NH-65",
    overview:
      "From our base in Kalapuram Basti, Miyapur, ARYAN Waterproofing Solutions protects residential colonies, apartment towers, and commercial buildings across Miyapur X Roads, Bollaram Road, Madinaguda border, and Bachupally Road against terrace leakage, wall dampness, and bathroom seepage.",
    localConsiderations: [
      "Intense summer heat followed by heavy monsoon rain frequently creates hairline cracks on flat concrete terraces across Miyapur.",
      "Older independent houses around Kalapuram Basti and Miyapur colonies benefit from protective terrace coatings, overhead tank lining, and damp wall remediation.",
      "Multi-storey apartment flats often require epoxy tile joint waterproofing and chemical injection grouting to stop bathroom seepage into lower ceilings.",
    ],
    popularServices: [
      {
        serviceSlug: "terrace-waterproofing",
        localNeed:
          "Crack sealing, parapet coving reinforcement, and protective terrace coatings for independent houses and top-floor flats.",
      },
      {
        serviceSlug: "bathroom-waterproofing",
        localNeed:
          "Stopping bathroom floor seepage and shower-zone moisture migration into adjacent bedroom walls.",
      },
      {
        serviceSlug: "wall-seepage-treatment",
        localNeed:
          "Treating damp interior walls, peeling paint, and exterior monsoon rain penetration.",
      },
      {
        serviceSlug: "water-tank-waterproofing",
        localNeed:
          "Internal waterproof lining for underground sumps and concrete overhead storage tanks.",
      },
    ],
    nearbySlugs: ["nizampet", "bachupally", "chanda-nagar", "kphb"],
    seoTitle:
      "Waterproofing Services in Miyapur, Hyderabad | ARYAN Waterproofing Solutions",
    seoDescription:
      "Trusted waterproofing specialists based in Kalapuram Basti, Miyapur (500049). Terrace waterproofing, roof leakage treatment, wall seepage control, and chemical grouting.",
    localFaq: {
      question: "Where are you located in Miyapur?",
      answer:
        "We are based in Kalapuram Basti, Miyapur, Hyderabad – 500049, making site inspections across Miyapur and surrounding neighbourhoods straightforward.",
    },
  },
  {
    slug: "nizampet",
    name: "Nizampet",
    distanceNote: "Adjacent to Miyapur via Nizampet X Roads",
    propertyMix:
      "Multi-floor residential apartment blocks, standalone buildings, and retail storefronts",
    overview:
      "Nizampet’s dense residential apartment blocks and standalone buildings frequently experience shared-floor bathroom seepage, open balcony tile joints, and top-floor roof leakage during monsoon months.",
    localConsiderations: [
      "Top-floor flats in 5-storey apartment buildings often suffer summer roof slab cracking and ceiling damp patches.",
      "Eroded bathroom floor grout in family apartments commonly causes dampness to appear on lower-floor ceilings.",
    ],
    popularServices: [
      {
        serviceSlug: "roof-waterproofing",
        localNeed:
          "Protective concrete roof coatings and expansion joint sealing for top-floor apartments.",
      },
      {
        serviceSlug: "tile-joint-waterproofing",
        localNeed:
          "Raking out damaged bathroom grout and sealing with non-porous epoxy grouting.",
      },
      {
        serviceSlug: "chemical-grouting",
        localNeed:
          "Injection grouting to seal slab seepage without breaking intact apartment bathroom tiles.",
      },
      {
        serviceSlug: "wall-seepage-treatment",
        localNeed:
          "Exterior wall waterproof coatings and interior damp-wall remediation.",
      },
    ],
    nearbySlugs: ["miyapur", "pragathi-nagar", "kphb", "kukatpally"],
    seoTitle:
      "Waterproofing Services in Nizampet, Hyderabad | ARYAN Waterproofing Solutions",
    seoDescription:
      "Terrace, roof, bathroom waterproofing, chemical grouting, and wall seepage treatment in Nizampet, Hyderabad for apartments and homes.",
    localFaq: {
      question: "Can you stop bathroom seepage affecting a downstairs flat in Nizampet?",
      answer:
        "Yes. We inspect the tile joints, floor corners, and ceiling dampness below to recommend epoxy joint sealing, chemical injection grouting, or sunken slab treatment.",
    },
  },
  {
    slug: "pragathi-nagar",
    name: "Pragathi Nagar",
    distanceNote: "Northwest residential hub near Nizampet & Bachupally",
    propertyMix:
      "Independent duplex houses, residential plots, and mid-rise apartment buildings",
    overview:
      "Homes around Pragathi Nagar face high exposure to monsoon rain and humidity near local water bodies, making terrace weatherproofing, exterior wall protection, and underground sump waterproofing essential.",
    localConsiderations: [
      "Independent duplex terraces benefit from elastomeric PU or acrylic protective coatings and crack sealing.",
      "Ground-level underground water sumps in independent homes require internal waterproofing to prevent soil moisture ingress.",
    ],
    popularServices: [
      {
        serviceSlug: "terrace-waterproofing",
        localNeed:
          "Full-terrace crack treatment and UV-stable waterproof coatings for independent duplex homes.",
      },
      {
        serviceSlug: "water-tank-waterproofing",
        localNeed:
          "Underground sump and rooftop concrete water tank waterproofing.",
      },
      {
        serviceSlug: "wall-seepage-treatment",
        localNeed:
          "Treating damp patches, salt efflorescence, and monsoon rainwater penetration on exterior walls.",
      },
      {
        serviceSlug: "balcony-waterproofing",
        localNeed:
          "Sealing balcony decks, railing bases, and floor tile joints.",
      },
    ],
    nearbySlugs: ["nizampet", "bachupally", "kukatpally", "miyapur"],
    seoTitle:
      "Terrace & Wall Waterproofing in Pragathi Nagar | ARYAN Waterproofing Solutions",
    seoDescription:
      "Professional terrace waterproofing, water tank sealing, damp wall treatment, and epoxy grouting in Pragathi Nagar, Hyderabad.",
    localFaq: {
      question: "Do you inspect both terraces and underground sumps in Pragathi Nagar?",
      answer:
        "Yes. We assess terraces, parapet walls, exterior walls, and underground/overhead concrete water tanks during a site inspection.",
    },
  },
  {
    slug: "bachupally",
    name: "Bachupally",
    distanceNote: "Along the Miyapur–Bachupally corridor",
    propertyMix:
      "Gated villa communities, high-rise apartment complexes, and institutional buildings",
    overview:
      "Along Bachupally’s gated villas and high-rise residential towers, exposed villa terraces, open balconies, and wet-zone shower enclosures require disciplined waterproofing protection against seasonal weather.",
    localConsiderations: [
      "Independent villas with multiple terrace levels and open balconies need perimeter coving and expansion joint sealing.",
      "High-rise utility balconies and shower cubicles benefit from waterproof epoxy tile joint sealing.",
    ],
    popularServices: [
      {
        serviceSlug: "terrace-waterproofing",
        localNeed:
          "Multi-level villa terrace coatings and expansion joint waterproofing.",
      },
      {
        serviceSlug: "balcony-waterproofing",
        localNeed:
          "Balcony floor waterproofing and perimeter corner sealing against wind-driven rain.",
      },
      {
        serviceSlug: "tile-joint-waterproofing",
        localNeed:
          "Epoxy tile joint waterproofing for shower zones and utility decks.",
      },
      {
        serviceSlug: "crack-sealing",
        localNeed:
          "V-groove concrete crack sealing along exterior walls and roof slabs.",
      },
    ],
    nearbySlugs: ["miyapur", "pragathi-nagar", "nizampet", "bhel"],
    seoTitle:
      "Waterproofing Services in Bachupally, Hyderabad | ARYAN Waterproofing Solutions",
    seoDescription:
      "Villa terrace waterproofing, balcony sealing, bathroom seepage control, and crack sealing in Bachupally, Hyderabad.",
    localFaq: {
      question: "Do you undertake villa terrace waterproofing in Bachupally?",
      answer:
        "Yes. We treat open terraces, sit-out balconies, parapet joints, and water tanks across gated villa communities and apartments in Bachupally.",
    },
  },
  {
    slug: "kukatpally",
    name: "Kukatpally",
    distanceNote: "Major residential and commercial hub along NH-65",
    propertyMix:
      "Established residential colonies, commercial buildings, clinics, and apartments",
    overview:
      "Kukatpally blends older residential buildings with busy commercial properties where weathered roofs, exterior wall cracks, and long-standing dampness require durable restoration treatments.",
    localConsiderations: [
      "Older concrete roofs often need removal of loose weathered coatings before applying a fresh waterproof membrane.",
      "Commercial buildings and ground-floor retail units frequently deal with dampness along shared walls and washroom zones.",
    ],
    popularServices: [
      {
        serviceSlug: "roof-waterproofing",
        localNeed:
          "Restoring aged residential and commercial concrete roof slabs.",
      },
      {
        serviceSlug: "wall-seepage-treatment",
        localNeed:
          "Remediation of persistent wall dampness, blistering paint, and exterior hairline cracks.",
      },
      {
        serviceSlug: "crack-sealing",
        localNeed:
          "Roof and facade crack treatment with flexible waterproof sealants.",
      },
      {
        serviceSlug: "bathroom-waterproofing",
        localNeed:
          "Floor and shower waterproofing for homes, offices, and clinics.",
      },
    ],
    nearbySlugs: ["kphb", "nizampet", "miyapur", "madhapur"],
    seoTitle:
      "Waterproofing Contractors in Kukatpally, Hyderabad | ARYAN Waterproofing",
    seoDescription:
      "Roof waterproofing, terrace leakage treatment, damp wall protection, and chemical grouting in Kukatpally, Hyderabad.",
    localFaq: {
      question: "Can older commercial roofs in Kukatpally be waterproofed without major disruption?",
      answer:
        "Yes. After cleaning and preparing cracks and joints, protective waterproof coatings or membranes are applied cleanly over sound roof concrete.",
    },
  },
  {
    slug: "chanda-nagar",
    name: "Chanda Nagar",
    distanceNote: "Westward along Mumbai Highway from Miyapur",
    propertyMix:
      "Residential apartments, independent family homes, and commercial complexes",
    overview:
      "Located right next to Miyapur, Chanda Nagar homes and commercial buildings rely on timely waterproofing inspections to stop ceiling leaks, damp bedroom walls, and tank seepage.",
    localConsiderations: [
      "Overhead concrete water tanks above top-floor rooms need proper interior waterproof lining to prevent ceiling dampness.",
      "Exterior walls exposed to west-facing monsoon rain benefit from protective crack sealing and waterproof coatings.",
    ],
    popularServices: [
      {
        serviceSlug: "terrace-waterproofing",
        localNeed:
          "Terrace leakage control and protective surface barriers for homes and flats.",
      },
      {
        serviceSlug: "water-tank-waterproofing",
        localNeed:
          "Overhead tank and underground sump waterproofing treatment.",
      },
      {
        serviceSlug: "wall-seepage-treatment",
        localNeed:
          "Exterior wall moisture protection and damp interior wall remediation.",
      },
      {
        serviceSlug: "chemical-grouting",
        localNeed:
          "Injection grouting for concrete ceiling drips and sunken slab seepage.",
      },
    ],
    nearbySlugs: ["miyapur", "bhel", "ramachandrapuram", "nallagandla"],
    seoTitle:
      "Waterproofing Services in Chanda Nagar, Hyderabad | ARYAN Waterproofing",
    seoDescription:
      "Terrace waterproofing, ceiling leakage treatment, wall seepage solutions, and tank waterproofing in Chanda Nagar, Hyderabad.",
    localFaq: {
      question: "How can I request a waterproofing site inspection in Chanda Nagar?",
      answer:
        "Submit your location and leakage details through our Quick Waterproofing Enquiry form or call/WhatsApp +91 99493 35076.",
    },
  },
  {
    slug: "ramachandrapuram",
    name: "Ramachandrapuram",
    distanceNote: "Residential & industrial belt adjoining BHEL and Chanda Nagar",
    propertyMix:
      "Independent residential plots, multi-storey houses, workshops, and apartments",
    overview:
      "Ramachandrapuram’s independent homes and commercial workshops require dependable roof slab sealing, sump waterproofing, and exterior wall crack treatments built for long-term weather resistance.",
    localConsiderations: [
      "Large open concrete roofs and workshop slabs require crack routing and continuous elastomeric coatings.",
      "Ground-level sumps and wash zones need cementitious barrier protection against moisture seepage.",
    ],
    popularServices: [
      {
        serviceSlug: "roof-waterproofing",
        localNeed:
          "Concrete roof sealing and crack treatment for homes and workshops.",
      },
      {
        serviceSlug: "water-tank-waterproofing",
        localNeed:
          "Sealing underground concrete sumps and overhead storage tanks.",
      },
      {
        serviceSlug: "crack-sealing",
        localNeed:
          "Structural shrinkage crack sealing on roofs and masonry walls.",
      },
      {
        serviceSlug: "terrace-waterproofing",
        localNeed:
          "Full-terrace waterproof coating and parapet corner sealing.",
      },
    ],
    nearbySlugs: ["bhel", "chanda-nagar", "miyapur", "nallagandla"],
    seoTitle:
      "Waterproofing Services in Ramachandrapuram | ARYAN Waterproofing Solutions",
    seoDescription:
      "Roof waterproofing, terrace leakage control, crack sealing, and sump waterproofing in Ramachandrapuram, Hyderabad.",
    localFaq: {
      question: "Do you handle large flat roof waterproofing in Ramachandrapuram?",
      answer:
        "Yes. We inspect both residential roofs and commercial/industrial concrete slabs and provide site-specific waterproofing quotations.",
    },
  },
  {
    slug: "manikonda",
    name: "Manikonda",
    distanceNote: "West Hyderabad residential hub near Puppalaguda",
    propertyMix:
      "Modern high-rise apartments, gated townships, and builder-floor residences",
    overview:
      "Manikonda’s multi-storey apartments and builder floors commonly encounter bathroom floor seepage, balcony rainwater penetration, and basement cellar dampness.",
    localConsiderations: [
      "Builder-floor bathrooms often need chemical injection grouting and epoxy tile joint sealing to protect ceilings below.",
      "Basement parking levels and lower retaining walls benefit from crystalline moisture barriers.",
    ],
    popularServices: [
      {
        serviceSlug: "bathroom-waterproofing",
        localNeed:
          "Wet-zone floor waterproofing and non-destructive bathroom seepage treatment.",
      },
      {
        serviceSlug: "tile-joint-waterproofing",
        localNeed:
          "Epoxy grouting for master showers, utility areas, and balcony floor tiles.",
      },
      {
        serviceSlug: "chemical-grouting",
        localNeed:
          "Targeted injection grouting for slab joints and sunken bathroom leaks.",
      },
      {
        serviceSlug: "basement-waterproofing",
        localNeed:
          "Treating cellar wall dampness and below-ground seepage patches.",
      },
    ],
    nearbySlugs: ["gachibowli", "kondapur", "hitech-city", "madhapur"],
    seoTitle:
      "Bathroom & Terrace Waterproofing in Manikonda | ARYAN Waterproofing",
    seoDescription:
      "Bathroom waterproofing, chemical grouting, epoxy tile joint sealing, and basement waterproofing in Manikonda, Hyderabad.",
    localFaq: {
      question: "Can shower floor joint leaks in Manikonda flats be sealed without breaking tiles?",
      answer:
        "If the tiles are intact, raking out worn grout and applying waterproof epoxy grouting—paired with injection grouting where needed—can seal seepage paths cleanly.",
    },
  },
  {
    slug: "kondapur",
    name: "Kondapur",
    distanceNote: "Between Miyapur, Gachibowli, and HITECH City",
    propertyMix:
      "Gated residential complexes, co-living buildings, offices, and family apartments",
    overview:
      "Located centrally between Miyapur and the IT corridor, Kondapur properties rely on clean, durable waterproofing for apartment terraces, exterior facades, bathrooms, and commercial washrooms.",
    localConsiderations: [
      "Top-floor flats and duplex penthouses need UV-resistant terrace waterproof coatings and skylight/parapet sealing.",
      "High-usage bathrooms and balconies benefit from epoxy joint waterproofing between occupancies.",
    ],
    popularServices: [
      {
        serviceSlug: "terrace-waterproofing",
        localNeed:
          "Terrace leakage control and protective coatings for apartments and commercial roofs.",
      },
      {
        serviceSlug: "wall-seepage-treatment",
        localNeed:
          "Fixing damp bedroom walls, blistering paint, and exterior facade seepage.",
      },
      {
        serviceSlug: "tile-joint-waterproofing",
        localNeed:
          "Epoxy tile joint waterproofing in bathrooms and balconies.",
      },
      {
        serviceSlug: "balcony-waterproofing",
        localNeed:
          "Sealing balcony decks against driving monsoon rain.",
      },
    ],
    nearbySlugs: ["miyapur", "madhapur", "hitech-city", "gachibowli"],
    seoTitle:
      "Waterproofing Services in Kondapur, Hyderabad | ARYAN Waterproofing Solutions",
    seoDescription:
      "Terrace, roof, bathroom waterproofing, wall seepage treatment, and epoxy grouting in Kondapur, Hyderabad.",
    localFaq: {
      question: "Do you treat damp exterior walls in multi-storey buildings in Kondapur?",
      answer:
        "Yes. We inspect exterior wall cracks, parapet edges, and internal damp patches to recommend suitable wall waterproofing treatments.",
    },
  },
  {
    slug: "gachibowli",
    name: "Gachibowli",
    distanceNote: "West Hyderabad residential & corporate district",
    propertyMix:
      "High-rise towers, gated villas, corporate campuses, and office buildings",
    overview:
      "Gachibowli’s residential towers, luxury villas, and corporate buildings require engineered waterproofing solutions—from seamless PU roof membranes and basement protection to precision epoxy grouting.",
    localConsiderations: [
      "Large concrete roof decks and podium slabs demand continuous membrane or PU waterproofing systems.",
      "Villas and commercial offices benefit from basement seepage control and exterior facade protection.",
    ],
    popularServices: [
      {
        serviceSlug: "roof-waterproofing",
        localNeed:
          "Membrane and elastomeric roof waterproofing for villas and office buildings.",
      },
      {
        serviceSlug: "basement-waterproofing",
        localNeed:
          "Below-grade retaining wall and cellar floor waterproofing.",
      },
      {
        serviceSlug: "chemical-grouting",
        localNeed:
          "Precision injection grouting for structural joints and concealed slab leaks.",
      },
      {
        serviceSlug: "tile-joint-waterproofing",
        localNeed:
          "Epoxy grouting for wet shower enclosures, balconies, and utility decks.",
      },
    ],
    nearbySlugs: ["kondapur", "nallagandla", "hitech-city", "manikonda"],
    seoTitle:
      "Waterproofing Contractors in Gachibowli | ARYAN Waterproofing Solutions",
    seoDescription:
      "Commercial and residential roof waterproofing, basement waterproofing, chemical grouting, and bathroom sealing in Gachibowli, Hyderabad.",
    localFaq: {
      question: "Do you provide waterproofing for corporate office buildings in Gachibowli?",
      answer:
        "Yes. We inspect office roofs, podiums, basements, and washroom areas and provide clear project quotations.",
    },
  },
  {
    slug: "hitech-city",
    name: "HITECH City",
    distanceNote: "Core commercial & residential corridor",
    propertyMix:
      "Corporate office towers, commercial complexes, serviced apartments, and residences",
    overview:
      "Around HITECH City, commercial buildings, serviced apartments, and offices rely on dependable roof waterproofing, basement moisture control, and heavy-duty tile joint sealing.",
    localConsiderations: [
      "Commercial flat roofs with HVAC plinths and parapet joints need reinforced waterproof detailing.",
      "High-traffic commercial washrooms and pantries benefit from non-porous epoxy tile joint sealing.",
    ],
    popularServices: [
      {
        serviceSlug: "roof-waterproofing",
        localNeed:
          "Protective concrete roof coatings and joint sealing around rooftop equipment plinths.",
      },
      {
        serviceSlug: "basement-waterproofing",
        localNeed:
          "Basement wall and parking slab seepage treatment.",
      },
      {
        serviceSlug: "tile-joint-waterproofing",
        localNeed:
          "Epoxy grouting for commercial washroom and pantry floors.",
      },
      {
        serviceSlug: "chemical-grouting",
        localNeed:
          "Injection grouting for active structural concrete leaks.",
      },
    ],
    nearbySlugs: ["madhapur", "kondapur", "gachibowli", "manikonda"],
    seoTitle:
      "Commercial & Residential Waterproofing in HITECH City | ARYAN Waterproofing",
    seoDescription:
      "Roof waterproofing, basement seepage treatment, chemical grouting, and epoxy grouting in HITECH City, Hyderabad.",
    localFaq: {
      question: "Can commercial roof and basement inspections be scheduled in HITECH City?",
      answer:
        "Yes. Contact us with your building details and we will arrange a site inspection and quotation.",
    },
  },
  {
    slug: "bhel",
    name: "BHEL",
    distanceNote: "Township & residential neighbourhood west of Miyapur",
    propertyMix:
      "Township quarters, spacious independent homes, and surrounding residential colonies",
    overview:
      "BHEL Township and nearby residential colonies feature mature concrete roofs and independent homes where seasonal crack sealing, terrace restoration, and damp wall treatments preserve property interiors.",
    localConsiderations: [
      "Ageing concrete roof slabs often develop thermal fissures that benefit from V-groove crack sealing and elastomeric coatings.",
      "Ground-floor walls and older bathrooms benefit from damp-proofing and tile joint sealing.",
    ],
    popularServices: [
      {
        serviceSlug: "terrace-waterproofing",
        localNeed:
          "Restoring older concrete terraces with crack sealing and protective barrier coats.",
      },
      {
        serviceSlug: "crack-sealing",
        localNeed:
          "Treating roof and exterior wall cracks to prevent monsoon ceiling leaks.",
      },
      {
        serviceSlug: "wall-seepage-treatment",
        localNeed:
          "Stopping rising damp and blistering paint along interior walls.",
      },
      {
        serviceSlug: "water-tank-waterproofing",
        localNeed:
          "Protective lining for overhead and underground water tanks.",
      },
    ],
    nearbySlugs: ["chanda-nagar", "ramachandrapuram", "nallagandla", "miyapur"],
    seoTitle:
      "Waterproofing Services in BHEL, Hyderabad | ARYAN Waterproofing Solutions",
    seoDescription:
      "Terrace waterproofing, concrete crack sealing, damp wall treatment, and tank waterproofing in BHEL, Hyderabad.",
    localFaq: {
      question: "Can older concrete roofs in BHEL be restored without heavy breaking?",
      answer:
        "In most cases, cleaning weathered layers, V-grooving cracks, and applying a multi-coat elastomeric or membrane system restores roof protection cleanly.",
    },
  },
  {
    slug: "nallagandla",
    name: "Nallagandla",
    distanceNote: "Residential villa & apartment belt near Lingampally & Gachibowli",
    propertyMix:
      "Gated apartment communities, duplex villas, and modern residential complexes",
    overview:
      "Nallagandla’s modern apartments and gated villas rely on proactive waterproofing—sealing open balconies, shower tile joints, villa terraces, and wall-to-roof junctions before seepage spreads.",
    localConsiderations: [
      "Preventative epoxy grouting in newly occupied apartment bathrooms helps prevent sub-floor seepage.",
      "Villa terraces and utility balconies benefit from flexible surface waterproof coatings.",
    ],
    popularServices: [
      {
        serviceSlug: "tile-joint-waterproofing",
        localNeed:
          "Preventative epoxy grouting in master showers, bathrooms, and balconies.",
      },
      {
        serviceSlug: "terrace-waterproofing",
        localNeed:
          "Villa roof terrace waterproofing and parapet coving sealing.",
      },
      {
        serviceSlug: "balcony-waterproofing",
        localNeed:
          "Balcony deck sealing against driving rain and edge dampness.",
      },
      {
        serviceSlug: "bathroom-waterproofing",
        localNeed:
          "Wet-zone barrier treatment for master and guest bathrooms.",
      },
    ],
    nearbySlugs: ["gachibowli", "bhel", "chanda-nagar", "ramachandrapuram"],
    seoTitle:
      "Waterproofing & Epoxy Grouting in Nallagandla | ARYAN Waterproofing",
    seoDescription:
      "Villa terrace waterproofing, balcony sealing, epoxy tile joint waterproofing, and bathroom seepage control in Nallagandla, Hyderabad.",
    localFaq: {
      question: "Do you provide epoxy tile joint waterproofing for newly handed-over flats in Nallagandla?",
      answer:
        "Yes. Replacing standard builder cement grout with waterproof epoxy grout in bathroom floors and balconies is a frequent request in Nallagandla.",
    },
  },
  {
    slug: "kphb",
    name: "KPHB",
    distanceNote: "Kukatpally Housing Board Colony — Phases 1 to 15",
    propertyMix:
      "Independent multi-floor houses, builder apartments, clinics, and commercial units",
    overview:
      "Across KPHB’s residential phases and commercial streets, multi-floor homes and clinics depend on reliable roof waterproofing, bathroom seepage control, and damp wall treatment.",
    localConsiderations: [
      "Multi-floor independent buildings need proper terrace sealing to protect top-floor ceilings from heat cracks and rain.",
      "High-usage bathrooms across multi-portion homes benefit from epoxy joint waterproofing and chemical grouting.",
    ],
    popularServices: [
      {
        serviceSlug: "terrace-waterproofing",
        localNeed:
          "Full-terrace waterproofing and expansion crack treatment across KPHB homes.",
      },
      {
        serviceSlug: "chemical-grouting",
        localNeed:
          "Injection grouting for active ceiling or bathroom slab leaks.",
      },
      {
        serviceSlug: "wall-seepage-treatment",
        localNeed:
          "Damp wall remediation and exterior weatherproofing coats.",
      },
      {
        serviceSlug: "water-tank-waterproofing",
        localNeed:
          "Sump and overhead tank crack sealing and waterproof lining.",
      },
    ],
    nearbySlugs: ["kukatpally", "nizampet", "miyapur", "madhapur"],
    seoTitle:
      "Waterproofing Services in KPHB, Hyderabad | ARYAN Waterproofing Solutions",
    seoDescription:
      "Terrace waterproofing, chemical grouting, bathroom seepage control, and damp wall treatment in KPHB Colony, Hyderabad.",
    localFaq: {
      question: "Do you inspect multi-portion residential buildings in KPHB?",
      answer:
        "Yes. We inspect terraces, exterior walls, bathrooms, and concrete water tanks across all phases of KPHB.",
    },
  },
  {
    slug: "madhapur",
    name: "Madhapur",
    distanceNote: "Residential & commercial hub bordering HITECH City",
    propertyMix:
      "Apartments, studio residences, boutique offices, and retail buildings",
    overview:
      "Madhapur’s mix of compact urban apartments, commercial offices, and retail spaces relies on neat, low-disruption waterproofing—stopping wall dampness, roof seepage, and bathroom leaks.",
    localConsiderations: [
      "Studio and apartment bathrooms often need non-destructive epoxy tile joint waterproofing and targeted grouting.",
      "Commercial buildings and boutique retail roofs benefit from protective waterproof coatings and crack sealing.",
    ],
    popularServices: [
      {
        serviceSlug: "bathroom-waterproofing",
        localNeed:
          "Targeted bathroom seepage control and shower floor waterproofing.",
      },
      {
        serviceSlug: "roof-waterproofing",
        localNeed:
          "Flat concrete roof waterproofing for apartments and commercial spaces.",
      },
      {
        serviceSlug: "wall-seepage-treatment",
        localNeed:
          "Treating interior damp spots, peeling paint, and exterior wall seepage.",
      },
      {
        serviceSlug: "tile-joint-waterproofing",
        localNeed:
          "Epoxy tile joint waterproofing for washrooms, balconies, and retail floors.",
      },
    ],
    nearbySlugs: ["hitech-city", "kondapur", "kphb", "kukatpally"],
    seoTitle:
      "Waterproofing Services in Madhapur, Hyderabad | ARYAN Waterproofing Solutions",
    seoDescription:
      "Roof waterproofing, bathroom seepage treatment, wall dampness control, and epoxy grouting in Madhapur, Hyderabad.",
    localFaq: {
      question: "Do you handle retail and boutique office waterproofing in Madhapur?",
      answer:
        "Yes. We assess retail spaces, offices, and residential flats in Madhapur for roof, wall, and washroom leakage.",
    },
  },
];

export function getLocationBySlug(slug: string): LocationItem | undefined {
  return locationsData.find((loc) => loc.slug === slug);
}

export const locationNames = locationsData.map((loc) => loc.name);
