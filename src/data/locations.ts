export interface LocationItem {
  slug: string;
  name: string;
  distanceNote: string;
  propertyMix: string;
  overview: string;
  localConsiderations: string[];
  popularServices: {
    serviceSlug: "plumbing" | "bathroom-renovation" | "water-meter-work" | "grouting-work";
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
    propertyMix: "Independent houses, multi-storey gated communities, and commercial complexes along NH-65",
    overview:
      "As our home base in Kalapuram Basti, Miyapur, we serve residential colonies, gated apartment complexes, and commercial buildings across Miyapur X Roads, Bollaram Road, Madinaguda border, and Bachupally Road.",
    localConsiderations: [
      "Hard borewell water mixed with Manjeera supply often causes mineral scaling in taps, angle valves, and shower cartridges.",
      "Older independent houses around Kalapuram Basti and Miyapur village frequently benefit from bathroom floor re-tiling and concealed pipeline upgrades.",
      "Apartment associations regularly request individual flat water meter installations and balcony or bathroom epoxy regrouting.",
    ],
    popularServices: [
      {
        serviceSlug: "plumbing",
        localNeed: "Tap servicing, pressure valve fixes, overhead tank lines, and kitchen sink plumbing.",
      },
      {
        serviceSlug: "bathroom-renovation",
        localNeed: "Modern tile replacement, concealed diverter upgrades, and floor slope correction.",
      },
      {
        serviceSlug: "water-meter-work",
        localNeed: "Domestic water meter fitting and inline shut-off valve upgrades for apartments and duplexes.",
      },
      {
        serviceSlug: "grouting-work",
        localNeed: "Waterproof epoxy grouting for shower floors and wall joints to prevent seepage.",
      },
    ],
    nearbySlugs: ["nizampet", "bachupally", "chanda-nagar", "kphb"],
    seoTitle: "Plumber & Bathroom Renovation in Miyapur, Hyderabad | Dev Plumbing and Tiles Work",
    seoDescription:
      "Based in Kalapuram Basti, Miyapur (500049). Professional plumbing repairs, bathroom renovation, water meter installation, and tile grouting services in Miyapur.",
    localFaq: {
      question: "Where are you located in Miyapur?",
      answer:
        "We are based in Kalapuram Basti, Miyapur, Hyderabad – 500049, making site assessments across Miyapur colonies and nearby localities convenient.",
    },
  },
  {
    slug: "nizampet",
    name: "Nizampet",
    distanceNote: "Adjacent to Miyapur via Nizampet X Roads",
    propertyMix: "Dense residential apartment blocks, standalone buildings, and retail storefronts",
    overview:
      "Nizampet and Nizampet X Roads feature a high concentration of multi-floor residential apartments and standalone flats where reliable plumbing maintenance, bathroom tile repairs, and water meter tracking are essential.",
    localConsiderations: [
      "Shared vertical plumbing shafts in 5-floor apartment blocks require neat joint sealing and isolation valves to avoid disrupting neighbouring flats.",
      "High-occupancy family flats often need quick turnaround on worn bathroom tile joints and epoxy regrouting.",
    ],
    popularServices: [
      {
        serviceSlug: "plumbing",
        localNeed: "Shaft pipeline leak repairs, cistern maintenance, and kitchen utility plumbing.",
      },
      {
        serviceSlug: "grouting-work",
        localNeed: "Raking out darkened bathroom floor grout and sealing with stain-resistant epoxy grout.",
      },
      {
        serviceSlug: "water-meter-work",
        localNeed: "Flat-wise water meter replacement and inlet shut-off valve fitting.",
      },
      {
        serviceSlug: "bathroom-renovation",
        localNeed: "Sanitary fitting replacement, wall tiling, and anti-skid bathroom flooring.",
      },
    ],
    nearbySlugs: ["miyapur", "pragathi-nagar", "kphb", "kukatpally"],
    seoTitle: "Plumber in Nizampet, Hyderabad | Plumbing, Grouting & Bathroom Renovation",
    seoDescription:
      "Trusted plumbing services, bathroom renovation, water meter work, and epoxy tile grouting in Nizampet, Hyderabad. Serving apartments and independent homes.",
    localFaq: {
      question: "Do you undertake apartment shaft and bathroom seepage repairs in Nizampet?",
      answer:
        "Yes. We inspect bathroom floor joints, drain traps, and vertical supply/waste lines in Nizampet apartments to address seepage and fitting issues.",
    },
  },
  {
    slug: "pragathi-nagar",
    name: "Pragathi Nagar",
    distanceNote: "Northwest residential hub near Nizampet & Bachupally",
    propertyMix: "Independent duplex homes, residential layouts, and mid-rise apartments",
    overview:
      "Pragathi Nagar has grown into a well-established family neighbourhood around its lakes and residential avenues, with both newly occupied apartments and 10-to-15-year-old independent houses needing modern upgrades.",
    localConsiderations: [
      "Older independent houses frequently upgrade dated ceramic bathrooms to modern vitrified wall tiles and concealed mixers.",
      "Dual-supply sump and overhead tank configurations benefit from dedicated isolation valves and water meters.",
    ],
    popularServices: [
      {
        serviceSlug: "bathroom-renovation",
        localNeed: "Full bathroom tile upgrades, vanity basin mounting, and concealed shower modifications.",
      },
      {
        serviceSlug: "plumbing",
        localNeed: "Overhead tank piping, geyser connections, and pressure-line repairs.",
      },
      {
        serviceSlug: "grouting-work",
        localNeed: "Balcony, utility, and bathroom tile joint sealing and old grout replacement.",
      },
      {
        serviceSlug: "water-meter-work",
        localNeed: "Supply meter installation for independent multi-floor homes.",
      },
    ],
    nearbySlugs: ["nizampet", "bachupally", "kukatpally", "miyapur"],
    seoTitle: "Plumbing & Bathroom Renovation in Pragathi Nagar | Dev Plumbing and Tiles Work",
    seoDescription:
      "Experienced plumbing, bathroom renovation, water meter installation, and tile grouting services for homes and apartments in Pragathi Nagar, Hyderabad.",
    localFaq: {
      question: "Can you renovate a single bathroom in an occupied home in Pragathi Nagar?",
      answer:
        "Yes. We plan dismantling, plumbing changes, tiling, and grouting cleanly so disruption to the rest of your home is kept to a minimum.",
    },
  },
  {
    slug: "bachupally",
    name: "Bachupally",
    distanceNote: "Connected directly along Miyapur–Bachupally Road",
    propertyMix: "Large gated villa communities, high-rise apartments, and educational institutions",
    overview:
      "Along the Miyapur–Bachupally corridor, homeowners and facility managers rely on dependable workmanship for modern high-pressure bathroom fittings, villa plumbing lines, and clean tile grouting.",
    localConsiderations: [
      "High-rise apartments with booster pump pressure need properly rated CPVC joints, PRVs, and sturdy brass valves.",
      "Villas and row houses often require terrace drainage checks, utility sink points, and multiple bathroom tile upgrades.",
    ],
    popularServices: [
      {
        serviceSlug: "plumbing",
        localNeed: "Mixer cartridge servicing, booster-line valve fitting, and drainage maintenance.",
      },
      {
        serviceSlug: "grouting-work",
        localNeed: "Epoxy grouting for wet shower enclosures and large-format floor tiles.",
      },
      {
        serviceSlug: "bathroom-renovation",
        localNeed: "Fitting replacement, floor re-sloping, and modern sanitary ware installation.",
      },
      {
        serviceSlug: "water-meter-work",
        localNeed: "Sub-metering and valve maintenance for villa complexes and commercial blocks.",
      },
    ],
    nearbySlugs: ["miyapur", "pragathi-nagar", "nizampet", "bhel"],
    seoTitle: "Plumber in Bachupally, Hyderabad | Plumbing & Tile Services",
    seoDescription:
      "Plumbing services, bathroom tiling & renovation, water meter work, and epoxy grouting in Bachupally, Hyderabad. Quality residential & commercial workmanship.",
    localFaq: {
      question: "Do you service gated communities and villas in Bachupally?",
      answer:
        "Yes. We work across gated apartment towers, villa layouts, and commercial premises throughout Bachupally.",
    },
  },
  {
    slug: "kukatpally",
    name: "Kukatpally",
    distanceNote: "Major residential and commercial hub along NH-65",
    propertyMix: "Established colonies, commercial shops, apartment complexes, and clinics",
    overview:
      "Kukatpally combines decades-old residential neighbourhoods with busy commercial streets. Many homes and clinics here need thoughtful replacement of ageing pipelines alongside modern, hygienic bathroom renovations.",
    localConsiderations: [
      "Older GI pipelines in legacy buildings are commonly upgraded to corrosion-free CPVC or UPVC lines.",
      "Commercial offices, clinics, and retail spaces require reliable washroom plumbing and cleanly grouted tiled floors.",
    ],
    popularServices: [
      {
        serviceSlug: "plumbing",
        localNeed: "Old pipeline replacement, leakage tracing, washbasin and flush repairs.",
      },
      {
        serviceSlug: "bathroom-renovation",
        localNeed: "Complete tearing out and modern tiling of older residential bathrooms.",
      },
      {
        serviceSlug: "water-meter-work",
        localNeed: "Replacing rusted or jammed water meters on main and commercial lines.",
      },
      {
        serviceSlug: "grouting-work",
        localNeed: "Tile gap filling and stain-resistant regrouting for homes and clinics.",
      },
    ],
    nearbySlugs: ["kphb", "nizampet", "miyapur", "madhapur"],
    seoTitle: "Plumber in Kukatpally, Hyderabad | Bathroom Renovation & Grouting",
    seoDescription:
      "Reliable plumber in Kukatpally, Hyderabad for leakage repairs, pipe replacement, bathroom renovation, water meter work, and tile grouting.",
    localFaq: {
      question: "Do you handle commercial washroom plumbing and tiling in Kukatpally?",
      answer:
        "Yes. We provide plumbing maintenance, sanitary fitting installation, and durable floor tiling and grouting for shops, offices, and clinics in Kukatpally.",
    },
  },
  {
    slug: "chanda-nagar",
    name: "Chanda Nagar",
    distanceNote: "Westward along Mumbai Highway from Miyapur",
    propertyMix: "Residential apartments, independent houses, and busy retail corridors",
    overview:
      "Located right next to Miyapur along NH-65, Chanda Nagar hosts thriving residential colonies and commercial centres that depend on prompt, practical plumbing and tiling services.",
    localConsiderations: [
      "Frequent hard-water scaling affects showerheads, health faucets, and concealed cistern internals.",
      "Ground-floor and first-floor homes often need proper floor trap alignment and tile joint sealing to avoid damp patches.",
    ],
    popularServices: [
      {
        serviceSlug: "plumbing",
        localNeed: "Health faucet, angle valve, kitchen tap, and concealed leak repairs.",
      },
      {
        serviceSlug: "water-meter-work",
        localNeed: "New water meter fitting and damaged meter union repairs.",
      },
      {
        serviceSlug: "grouting-work",
        localNeed: "Kitchen backsplash and bathroom floor tile grouting.",
      },
      {
        serviceSlug: "bathroom-renovation",
        localNeed: "Wall & floor tile upgrades and modern sanitary ware replacement.",
      },
    ],
    nearbySlugs: ["miyapur", "bhel", "ramachandrapuram", "nallagandla"],
    seoTitle: "Plumber in Chanda Nagar, Hyderabad | Plumbing, Water Meter & Grouting",
    seoDescription:
      "Professional plumbing services, bathroom renovation, water meter installation, and tile grouting in Chanda Nagar, Hyderabad.",
    localFaq: {
      question: "How do I book a site inspection in Chanda Nagar?",
      answer:
        "You can submit your location and requirement through our Quick Service Enquiry form or WhatsApp/Call options, and we will discuss the scope and quotation with you.",
    },
  },
  {
    slug: "ramachandrapuram",
    name: "Ramachandrapuram",
    distanceNote: "Industrial & residential belt adjoining BHEL and Chanda Nagar",
    propertyMix: "Independent residential plots, staff quarters, workshops, and apartments",
    overview:
      "Ramachandrapuram blends established family homes, residential colonies, and small commercial establishments that value straightforward pricing and durable plumbing and masonry-grade tile work.",
    localConsiderations: [
      "Independent homes with ground-level sumps and rooftop tanks require robust supply piping and non-return valves.",
      "Utility areas and outdoor wash spaces benefit from heavy-duty anti-skid tiles and deep-filled grout joints.",
    ],
    popularServices: [
      {
        serviceSlug: "plumbing",
        localNeed: "Sump-to-tank pipeline repairs, outdoor tap lines, and bathroom plumbing.",
      },
      {
        serviceSlug: "water-meter-work",
        localNeed: "Main supply water meter installation and pipeline connection modifications.",
      },
      {
        serviceSlug: "bathroom-renovation",
        localNeed: "Practical floor renovations, Indian/western commode conversions, and wall tiling.",
      },
      {
        serviceSlug: "grouting-work",
        localNeed: "Floor tile joint repairs and cement or epoxy regrouting.",
      },
    ],
    nearbySlugs: ["bhel", "chanda-nagar", "miyapur", "nallagandla"],
    seoTitle: "Plumbing & Tiles Work in Ramachandrapuram, Hyderabad | Dev Plumbing",
    seoDescription:
      "Plumbing repairs, water meter work, bathroom renovation, and tile grouting in Ramachandrapuram, Hyderabad. Residential and commercial solutions.",
    localFaq: {
      question: "Do you handle Indian-to-western commode and bathroom layout upgrades in Ramachandrapuram?",
      answer:
        "Yes. During bathroom renovation, we modify the outlet alignment, floor levels, and tiling to install wall-hung or floor-mounted western sanitary fixtures.",
    },
  },
  {
    slug: "manikonda",
    name: "Manikonda",
    distanceNote: "West Hyderabad residential hub near Puppalaguda & Financial District",
    propertyMix: "Modern high-rise apartments, gated townships, and independent builder floors",
    overview:
      "Manikonda’s fast-growing residential towers and builder-floor apartments require neat, minimally invasive plumbing fixes, modern fixture upgrades, and waterproof epoxy grouting for master and guest bathrooms.",
    localConsiderations: [
      "Builder-floor apartments often need secondary bathroom floor slope corrections and proper floor trap sealing.",
      "High-rise units require compatible cartridge replacements for branded concealed diverters and wall-hung cisterns.",
    ],
    popularServices: [
      {
        serviceSlug: "grouting-work",
        localNeed: "Epoxy grouting for wet shower zones, niches, and porcelain floor tiles.",
      },
      {
        serviceSlug: "plumbing",
        localNeed: "Concealed cistern servicing, RO points, and bathroom/kitchen leakage repairs.",
      },
      {
        serviceSlug: "bathroom-renovation",
        localNeed: "Sanitary upgrades, modern wall tiling, and vanity fitting installation.",
      },
      {
        serviceSlug: "water-meter-work",
        localNeed: "Apartment inlet water meter replacement and valve servicing.",
      },
    ],
    nearbySlugs: ["gachibowli", "kondapur", "hitech-city", "madhapur"],
    seoTitle: "Plumber & Bathroom Renovation in Manikonda, Hyderabad | Dev Plumbing",
    seoDescription:
      "Plumbing services, epoxy tile grouting, bathroom renovation, and water meter work in Manikonda, Hyderabad for flats and gated communities.",
    localFaq: {
      question: "Can you fix leaking shower floor tile joints in Manikonda apartments without breaking tiles?",
      answer:
        "If the tiles themselves are sound, we rake out damaged grout joints, dry the surface, and apply waterproof epoxy grout to seal the floor.",
    },
  },
  {
    slug: "kondapur",
    name: "Kondapur",
    distanceNote: "Between Miyapur, Gachibowli, and HITECH City",
    propertyMix: "Gated residential complexes, co-living buildings, offices, and family flats",
    overview:
      "Situated directly between Miyapur and the IT corridor, Kondapur has a mix of family apartments, rental residences, and commercial offices where clean plumbing maintenance and bathroom upgrades are constantly in demand.",
    localConsiderations: [
      "Rental turnovers and family flats often schedule bathroom regrouting and tap/sanitary replacements between occupancies.",
      "Multi-unit buildings rely on accurate sub-metering and well-maintained distribution headers.",
    ],
    popularServices: [
      {
        serviceSlug: "plumbing",
        localNeed: "Faucet and mixer repairs, drainage clearing, and kitchen/bathroom piping.",
      },
      {
        serviceSlug: "bathroom-renovation",
        localNeed: "Fast, clean bathroom tile and sanitary fixture refurbishment.",
      },
      {
        serviceSlug: "grouting-work",
        localNeed: "Bathroom and kitchen tile regrouting for hygienic, fresh-looking joints.",
      },
      {
        serviceSlug: "water-meter-work",
        localNeed: "Water meter installation and replacement for residential blocks.",
      },
    ],
    nearbySlugs: ["miyapur", "madhapur", "hitech-city", "gachibowli"],
    seoTitle: "Plumbing Services in Kondapur, Hyderabad | Dev Plumbing and Tiles Work",
    seoDescription:
      "Plumbing repairs, bathroom renovation, tile grouting, and water meter services in Kondapur, Hyderabad. Trusted local workmanship since 2012.",
    localFaq: {
      question: "Do you take up bathroom refreshing and regrouting before moving into a flat in Kondapur?",
      answer:
        "Yes. Deep joint regrouting, tap/faucet replacement, and sanitary fixture servicing are popular pre-move-in jobs we handle in Kondapur.",
    },
  },
  {
    slug: "gachibowli",
    name: "Gachibowli",
    distanceNote: "West Hyderabad IT & residential district",
    propertyMix: "High-rise apartments, villas, corporate campuses, and commercial suites",
    overview:
      "Gachibowli’s residential towers and commercial workspaces demand refined workmanship—clean concealed plumbing alignments, contemporary bathroom tile finishes, and neat epoxy grouting that holds up to daily use.",
    localConsiderations: [
      "High-pressure multi-storey water systems require sturdy valves, flexible braided connectors, and leak-free compression joints.",
      "Large-format vitrified bathroom tiles require accurate levelling and uniform epoxy joint widths.",
    ],
    popularServices: [
      {
        serviceSlug: "bathroom-renovation",
        localNeed: "Contemporary tile installation, concealed diverter fit-offs, and sanitary upgrades.",
      },
      {
        serviceSlug: "grouting-work",
        localNeed: "Colour-matched epoxy grouting for showers, balconies, and living-area floors.",
      },
      {
        serviceSlug: "plumbing",
        localNeed: "Leak diagnostics, geyser piping, sink traps, and commercial washroom servicing.",
      },
      {
        serviceSlug: "water-meter-work",
        localNeed: "Sub-meter servicing and isolation valve upgrades.",
      },
    ],
    nearbySlugs: ["kondapur", "nallagandla", "hitech-city", "manikonda"],
    seoTitle: "Plumber in Gachibowli, Hyderabad | Bathroom Renovation & Grouting",
    seoDescription:
      "Professional plumber, bathroom renovation, epoxy grouting, and water meter work in Gachibowli, Hyderabad for residential and commercial spaces.",
    localFaq: {
      question: "Do you handle commercial office pantry and washroom plumbing in Gachibowli?",
      answer:
        "Yes. We provide plumbing repairs, pipeline modifications, sanitary fitting replacement, and floor tile grouting for commercial offices and suites.",
    },
  },
  {
    slug: "hitech-city",
    name: "HITECH City",
    distanceNote: "Core commercial & residential corridor",
    propertyMix: "IT offices, commercial buildings, serviced apartments, and gated residences",
    overview:
      "Around HITECH City, both serviced apartments and commercial offices need dependable plumbing upkeep, restroom fixture upgrades, and low-maintenance epoxy tile grouting.",
    localConsiderations: [
      "High-traffic commercial washrooms wear down flush valves, angle cocks, and floor grout quickly.",
      "Pantry and utility zones require clean sink waste plumbing and grease-resistant tile joint sealing.",
    ],
    popularServices: [
      {
        serviceSlug: "plumbing",
        localNeed: "Commercial washroom & pantry plumbing, valve replacements, and drain maintenance.",
      },
      {
        serviceSlug: "grouting-work",
        localNeed: "Heavy-duty epoxy grouting for high-traffic washroom and pantry floors.",
      },
      {
        serviceSlug: "bathroom-renovation",
        localNeed: "Restroom tile upgrades and modern sanitary ware installation.",
      },
      {
        serviceSlug: "water-meter-work",
        localNeed: "Commercial and apartment water meter connections and maintenance.",
      },
    ],
    nearbySlugs: ["madhapur", "kondapur", "gachibowli", "manikonda"],
    seoTitle: "Plumbing & Washroom Renovation in HITECH City, Hyderabad | Dev Plumbing",
    seoDescription:
      "Commercial and residential plumbing, restroom renovation, tile grouting, and water meter work in HITECH City, Hyderabad.",
    localFaq: {
      question: "Can commercial washroom tiling and plumbing be quoted after a walkthrough?",
      answer:
        "Yes. We assess the site in HITECH City, review the required fixtures and tile area, and provide a clear quotation before work begins.",
    },
  },
  {
    slug: "bhel",
    name: "BHEL",
    distanceNote: "Township & residential neighbourhood west of Miyapur",
    propertyMix: "Township quarters, independent family homes, and surrounding residential layouts",
    overview:
      "BHEL Township and its surrounding residential colonies feature spacious older quarters and independent houses where durable pipe replacements, practical bathroom renovations, and water meter installations are frequently needed.",
    localConsiderations: [
      "Classic residential bathrooms often need full floor re-levelling and anti-skid tile upgrades for senior family members.",
      "Ageing exterior supply lines and meters benefit from neat CPVC conversions and brass ball valves.",
    ],
    popularServices: [
      {
        serviceSlug: "bathroom-renovation",
        localNeed: "Senior-friendly anti-skid flooring, grab-friendly layouts, and modern fittings.",
      },
      {
        serviceSlug: "plumbing",
        localNeed: "External supply pipeline replacement, leakage fixes, and tap repairs.",
      },
      {
        serviceSlug: "water-meter-work",
        localNeed: "Water meter replacement and neat wall-clamped pipeline connections.",
      },
      {
        serviceSlug: "grouting-work",
        localNeed: "Bathroom and verandah tile joint sealing and old grout replacement.",
      },
    ],
    nearbySlugs: ["chanda-nagar", "ramachandrapuram", "nallagandla", "miyapur"],
    seoTitle: "Plumber & Bathroom Renovation in BHEL, Hyderabad | Dev Plumbing",
    seoDescription:
      "Trusted plumber in BHEL, Hyderabad for pipeline repairs, anti-skid bathroom renovation, water meter installation, and tile grouting.",
    localFaq: {
      question: "Do you install anti-skid floor tiles during bathroom renovations in BHEL?",
      answer:
        "Yes. We recommend and install matte anti-skid floor tiles with accurate drainage slope and sealed grout joints for safety and easy upkeep.",
    },
  },
  {
    slug: "nallagandla",
    name: "Nallagandla",
    distanceNote: "Residential villa & apartment belt near Lingampally & Gachibowli",
    propertyMix: "Gated residential townships, duplex villas, and modern apartment towers",
    overview:
      "Nallagandla’s modern apartment communities and gated villas value clean execution, protective floor coverings during indoor work, and reliable sealing around wet bathroom zones.",
    localConsiderations: [
      "Villas and large flats with multiple bathrooms often schedule preventative epoxy grouting to protect sub-floors.",
      "Terrace and balcony rainwater outlets need periodic clearance and perimeter tile gap filling.",
    ],
    popularServices: [
      {
        serviceSlug: "grouting-work",
        localNeed: "Epoxy grouting for master showers, balconies, and bathroom wall joints.",
      },
      {
        serviceSlug: "plumbing",
        localNeed: "Concealed mixer servicing, pressure pump line checks, and drainage work.",
      },
      {
        serviceSlug: "bathroom-renovation",
        localNeed: "Tile upgrades, vanity installations, and fitting replacements.",
      },
      {
        serviceSlug: "water-meter-work",
        localNeed: "Individual villa or flat water meter installation and line maintenance.",
      },
    ],
    nearbySlugs: ["gachibowli", "bhel", "chanda-nagar", "ramachandrapuram"],
    seoTitle: "Plumber & Epoxy Grouting in Nallagandla, Hyderabad | Dev Plumbing",
    seoDescription:
      "Plumbing services, epoxy tile grouting, bathroom renovation, and water meter work in Nallagandla, Hyderabad for apartments and villas.",
    localFaq: {
      question: "Do you provide epoxy grouting for newly purchased flats in Nallagandla?",
      answer:
        "Yes. Replacing builder cement grout with stain-resistant epoxy grout in bathroom wet areas is a common service we perform in Nallagandla.",
    },
  },
  {
    slug: "kphb",
    name: "KPHB",
    distanceNote: "Kukatpally Housing Board Colony — Phase 1 to 15",
    propertyMix: "Independent LIG/MIG/HIG houses, builder apartments, hostels, and clinics",
    overview:
      "Across KPHB’s busy residential phases, multi-tenant homes, and commercial clinics, dependable plumbing and bathroom refurbishment keep daily water systems running smoothly.",
    localConsiderations: [
      "Multi-portion independent houses often require individual floor water meters and separate isolation valves.",
      "High-usage shared bathrooms benefit from sturdy brass/chrome fittings and waterproof epoxy tile joints.",
    ],
    popularServices: [
      {
        serviceSlug: "water-meter-work",
        localNeed: "Separate floor/portion water meters and main header pipeline branching.",
      },
      {
        serviceSlug: "plumbing",
        localNeed: "Riser repairs, tank float valves, kitchen sink drains, and tap servicing.",
      },
      {
        serviceSlug: "bathroom-renovation",
        localNeed: "Complete bathroom tiling and sanitary ware modernisation for KPHB homes.",
      },
      {
        serviceSlug: "grouting-work",
        localNeed: "Floor and wall tile regrouting to fix damp, darkened joints.",
      },
    ],
    nearbySlugs: ["kukatpally", "nizampet", "miyapur", "madhapur"],
    seoTitle: "Plumber in KPHB, Hyderabad | Plumbing, Water Meter & Bathroom Work",
    seoDescription:
      "Experienced plumber in KPHB Colony, Hyderabad for water meter installation, bathroom renovation, leakage repairs, and tile grouting.",
    localFaq: {
      question: "Can you install separate water meters for each floor in a KPHB house?",
      answer:
        "Yes. We modify the supply distribution lines cleanly to mount individual water meters with isolation valves for each floor or tenant portion.",
    },
  },
  {
    slug: "madhapur",
    name: "Madhapur",
    distanceNote: "Residential & commercial hub bordering HITECH City and Jubilee Hills",
    propertyMix: "Apartments, boutique offices, studio flats, and commercial hospitality spaces",
    overview:
      "Madhapur’s mix of compact apartments, studio residences, and commercial offices requires efficient space-conscious plumbing modifications, modern sanitary fittings, and crisp tile grouting.",
    localConsiderations: [
      "Compact urban bathrooms benefit from wall-hung sanitary fittings and light-toned full-height wall tiles.",
      "Commercial studios and cafes require grease-trap friendly kitchen drainage and sealed floor tile joints.",
    ],
    popularServices: [
      {
        serviceSlug: "bathroom-renovation",
        localNeed: "Space-saving wall-hung basins, concealed cisterns, and fresh modern tiling.",
      },
      {
        serviceSlug: "plumbing",
        localNeed: "Kitchen & washroom plumbing, leakage repairs, and drainage solutions.",
      },
      {
        serviceSlug: "grouting-work",
        localNeed: "Stain-resistant epoxy grouting for studio bathrooms and commercial floors.",
      },
      {
        serviceSlug: "water-meter-work",
        localNeed: "Water meter fitting and supply line maintenance for commercial and residential units.",
      },
    ],
    nearbySlugs: ["hitech-city", "kondapur", "kphb", "kukatpally"],
    seoTitle: "Plumber & Bathroom Renovation in Madhapur, Hyderabad | Dev Plumbing",
    seoDescription:
      "Reliable plumbing, bathroom renovation, tile grouting, and water meter services in Madhapur, Hyderabad for homes, studios, and offices.",
    localFaq: {
      question: "Do you handle compact bathroom remodels in Madhapur flats?",
      answer:
        "Yes. We help re-plan fitting positions, install wall-hung basins and concealed cisterns, and finish walls and floors with neat, durable tiling.",
    },
  },
];

export function getLocationBySlug(slug: string): LocationItem | undefined {
  return locationsData.find((loc) => loc.slug === slug);
}

export const locationNames = locationsData.map((loc) => loc.name);
