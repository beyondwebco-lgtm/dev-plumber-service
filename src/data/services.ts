import { businessConfig } from "@/config/business";

export type ServiceSlug =
  | "plumbing"
  | "bathroom-renovation"
  | "water-meter-work"
  | "grouting-work";

export interface SubServiceItem {
  id: string;
  label: string;
  description: string;
}

export interface ServiceItem {
  number: string;
  slug: ServiceSlug;
  title: string;
  shortTitle: string;
  dropdownValue: string;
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

const rawServices: ServiceItem[] = [
  {
    number: "01",
    slug: "plumbing",
    title: "Plumbing Services",
    shortTitle: "Plumbing",
    dropdownValue: "Plumbing Services",
    tagline: "Reliable residential & commercial plumbing solutions across Hyderabad",
    shortDescription:
      "Professional plumbing solutions for residential and commercial properties.",
    longDescription:
      "From minor tap and leakage repairs to complete CPVC and UPVC water supply piping and drainage work, Dev Plumbing and Tiles Work delivers clean, durable plumbing solutions across Miyapur and neighbouring Hyderabad localities.",
    image: "/images/service-plumbing.webp",
    imageAlt:
      "Neat CPVC and UPVC plumbing pipe installation with brass valves and pressure gauge on a tiled utility wall",
    seoTitle:
      "Plumbing Services in Miyapur & Hyderabad | Dev Plumbing and Tiles Work",
    seoDescription:
      "Trusted plumber in Miyapur, Hyderabad since 2012. Leakage repairs, tap & faucet fixes, pipe installation, drainage work, bathroom and kitchen plumbing.",
    highlights: [
      "Residential apartments, independent houses & commercial spaces",
      "Clean pipe routing with proper slope and pressure-tested joints",
      "Transparent requirement assessment and itemised quotation",
    ],
    offerings: [
      {
        id: "water-leakage-repairs",
        label: "Water leakage repairs",
        description:
          "Identifying and sealing concealed wall seepage, joint drips, and supply-line leaks.",
      },
      {
        id: "tap-faucet-repairs",
        label: "Tap and faucet repairs",
        description:
          "Cartridge replacement, spindle fixes, angle cock servicing, and new mixer installation.",
      },
      {
        id: "water-pipe-installation",
        label: "Water pipe installation",
        description:
          "Fresh hot and cold CPVC, UPVC, and PPR pipeline layouts for kitchens, bathrooms, and shafts.",
      },
      {
        id: "pipeline-repairs",
        label: "Pipeline repairs",
        description:
          "Replacing damaged risers, cracked elbows, and leaking overhead tank distribution lines.",
      },
      {
        id: "drainage-solutions",
        label: "Drainage solutions",
        description:
          "Floor trap alignment, sink waste-line clearing, and smooth outlet grading.",
      },
      {
        id: "bathroom-plumbing",
        label: "Bathroom plumbing",
        description:
          "Concealed diverters, flush cisterns, washbasins, geyser connections, and shower lines.",
      },
      {
        id: "kitchen-plumbing",
        label: "Kitchen plumbing",
        description:
          "Sink mixer installation, RO inlet/outlet points, utility tap lines, and trap fitting.",
      },
      {
        id: "plumbing-maintenance",
        label: "Plumbing maintenance",
        description:
          "Periodic inspection of valves, tank float controls, pressure lines, and bathroom fixtures.",
      },
    ],
    processNotes: [
      {
        title: "Site Inspection & Fault Tracing",
        detail:
          "We inspect visible fittings, pipe joints, and water pressure to locate the root cause without unnecessary wall breaking.",
      },
      {
        title: "Material & Scope Clarity",
        detail:
          "We discuss required fittings, pipe grades, and labour scope upfront so you know the exact quotation before work starts.",
      },
      {
        title: "Clean Execution & Testing",
        detail:
          "Every repaired joint and newly installed valve is checked for leaks and steady flow before handover.",
      },
    ],
    faqs: [
      {
        question: "Do you handle both small tap repairs and full pipeline work?",
        answer:
          "Yes. We attend to single fixture repairs such as leaking taps or flush valves as well as full bathroom, kitchen, and shaft pipeline installations.",
      },
      {
        question: "Do you work in gated communities and independent homes?",
        answer:
          "Yes. We serve apartment flats, villas, independent houses, offices, and commercial establishments across Miyapur and 14 nearby Hyderabad areas.",
      },
    ],
  },
  {
    number: "02",
    slug: "bathroom-renovation",
    title: "Bathroom Renovation",
    shortTitle: "Bathroom Renovation",
    dropdownValue: "Bathroom Renovation",
    tagline: "Complete bathroom transformations combining plumbing & tile craftsmanship",
    shortDescription:
      "Transform outdated bathrooms into modern, functional and comfortable spaces.",
    longDescription:
      "Because Dev Plumbing and Tiles Work combines plumbing expertise with precision wall and floor tiling under one roof, your bathroom renovation avoids coordination delays between separate contractors. We align concealed pipelines, slope floors accurately, lay tiles cleanly, and install modern sanitary fittings.",
    image: "/images/service-bathroom-renovation.webp",
    imageAlt:
      "Modern renovated Indian residential bathroom with large matte grey porcelain wall tiles and chrome shower fittings",
    seoTitle:
      "Bathroom Renovation in Miyapur & Hyderabad | Dev Plumbing and Tiles Work",
    seoDescription:
      "Complete bathroom renovation services in Miyapur and Hyderabad. Tile installation, plumbing modifications, sanitary fittings, and floor upgrades since 2012.",
    highlights: [
      "Unified plumbing modification and tile laying by one experienced team",
      "Proper floor gradient towards drain traps to prevent water pooling",
      "Clean alignment around concealed diverters, niches, and sanitary fixtures",
    ],
    offerings: [
      {
        id: "complete-bathroom-renovation",
        label: "Complete bathroom renovation",
        description:
          "End-to-end stripping of old surfaces, pipeline updates, tiling, grouting, and fixture installation.",
      },
      {
        id: "bathroom-tile-installation",
        label: "Bathroom tile installation",
        description:
          "Precision ceramic, vitrified, and porcelain tile laying with uniform spacing and level edges.",
      },
      {
        id: "bathroom-fitting-replacement",
        label: "Bathroom fitting replacement",
        description:
          "Upgrading old taps, overhead showers, health faucets, and concealed mixer assemblies.",
      },
      {
        id: "sanitary-fitting-installation",
        label: "Sanitary fitting installation",
        description:
          "Mounting wall-hung EWC units, floor-mounted commodes, vanity basins, and concealed cisterns.",
      },
      {
        id: "bathroom-floor-renovation",
        label: "Bathroom floor renovation",
        description:
          "Re-levelling floors with anti-skid tiles and proper drainage slope towards floor traps.",
      },
      {
        id: "wall-tile-installation",
        label: "Wall tile installation",
        description:
          "Full-height or dado wall tiling with clean corner trims and accurate plumbing cut-outs.",
      },
      {
        id: "plumbing-modifications",
        label: "Plumbing modifications",
        description:
          "Relocating hot/cold points, geyser inlets, and drain outlets to suit modern bathroom layouts.",
      },
    ],
    processNotes: [
      {
        title: "Layout & Fixture Planning",
        detail:
          "We review existing plumbing points, floor slope, and your chosen tiles and sanitary ware to plan practical point positions.",
      },
      {
        title: "Concealed Piping & Surface Prep",
        detail:
          "Internal lines are updated and checked before plastering, floor levelling, and tile installation begin.",
      },
      {
        title: "Tiling, Grouting & Final Fit-Off",
        detail:
          "Tiles are laid cleanly, joints are sealed with durable grout, and sanitary fixtures are mounted and tested.",
      },
    ],
    faqs: [
      {
        question: "Do you handle both plumbing changes and tiling during a bathroom remodel?",
        answer:
          "Yes. Our team handles both the concealed plumbing modifications and complete wall/floor tiling, ensuring pipe openings and tile levels match neatly.",
      },
      {
        question: "Can I renovate just the bathroom floor and fittings without breaking all wall tiles?",
        answer:
          "Yes. Depending on the condition of your existing wall tiles and lines, we can assess and quote for partial floor and fitting upgrades or a full renovation.",
      },
    ],
  },
  {
    number: "03",
    slug: "water-meter-work",
    title: "Water Meter Work",
    shortTitle: "Water Meter Work",
    dropdownValue: "Water Meter Work",
    tagline: "Accurate domestic & apartment water meter installations and line servicing",
    shortDescription:
      "Professional water meter solutions for efficient water usage monitoring.",
    longDescription:
      "Accurate water metering helps independent homes, apartment associations, and commercial properties monitor usage fairly and detect abnormal consumption early. We provide clean inline water meter installation, replacement of jammed or damaged meters, shut-off valve upgrades, and associated supply pipeline work.",
    image: "/images/service-water-meter.webp",
    imageAlt:
      "Brass domestic water meter neatly installed inline with shut-off ball valves and CPVC supply piping",
    seoTitle:
      "Water Meter Installation & Work in Miyapur, Hyderabad | Dev Plumbing and Tiles Work",
    seoDescription:
      "Water meter installation, replacement, repairs, and connection pipeline work in Miyapur and across Hyderabad by experienced plumbers.",
    highlights: [
      "Proper flow-direction alignment and accessible reading placement",
      "Isolation ball valves and unions for future maintenance convenience",
      "Neat clamping on exterior walls, utility shafts, and main supply lines",
    ],
    offerings: [
      {
        id: "water-meter-installation",
        label: "Water meter installation",
        description:
          "Inline installation on main supply lines or individual flat branches with isolation valves.",
      },
      {
        id: "water-meter-replacement",
        label: "Water meter replacement",
        description:
          "Swapping stuck, rusted, or unreadable meters with clean threaded unions and leak-free seals.",
      },
      {
        id: "water-meter-repairs",
        label: "Water meter repairs",
        description:
          "Addressing union leaks, flange gasket drips, and surrounding valve or strainer issues.",
      },
      {
        id: "water-meter-connection-work",
        label: "Water meter connection work",
        description:
          "Connecting branch lines cleanly from main risers or sump headers to individual meter assemblies.",
      },
      {
        id: "associated-pipeline-work",
        label: "Associated pipeline work",
        description:
          "Modifying CPVC, UPVC, or GI pipe sections, reducers, and non-return valves around the meter.",
      },
      {
        id: "water-meter-maintenance",
        label: "Water meter maintenance",
        description:
          "Checking line joints, shut-off valves, and inline strainers for unobstructed flow.",
      },
    ],
    processNotes: [
      {
        title: "Line Size & Access Check",
        detail:
          "We inspect pipe diameter, wall mounting space, and shut-off points so the meter remains easy to read and service.",
      },
      {
        title: "Secure Inline Assembly",
        detail:
          "Meters are fitted along the correct flow direction with unions and ball valves for clean future servicing.",
      },
      {
        title: "Pressure & Seal Verification",
        detail:
          "Supply is restored gradually to verify smooth dial rotation and zero seepage at threaded joints.",
      },
    ],
    faqs: [
      {
        question: "Do you install sub-meters for individual apartment flats or tenant floors?",
        answer:
          "Yes. We install and replace inline water meters for independent house floors, individual flat inlet lines, and commercial units.",
      },
      {
        question: "Can you add a shut-off valve next to an existing leaking water meter?",
        answer:
          "Yes. During meter replacement or repair, we can fit isolation ball valves and unions so future maintenance does not shut down the entire building.",
      },
    ],
  },
  {
    number: "04",
    slug: "grouting-work",
    title: "Grouting Work",
    shortTitle: "Grouting Work",
    dropdownValue: "Grouting Work",
    tagline: "Clean, durable tile grouting & epoxy joint sealing for bathrooms and floors",
    shortDescription:
      "Professional grouting solutions to improve tile finishes and address damaged tile joints.",
    longDescription:
      "Cracked, darkened, or missing tile grout not only makes a bathroom or floor look worn — it allows water to seep beneath tiles over time. Dev Plumbing and Tiles Work provides thorough joint cleaning, old grout raking, epoxy grouting, and colour-matched joint finishing for walls and floors.",
    image: "/images/service-grouting.webp",
    imageAlt:
      "Craftsman applying smooth waterproof grey epoxy grout between porcelain bathroom floor tiles",
    seoTitle:
      "Tile & Epoxy Grouting Services in Miyapur, Hyderabad | Dev Plumbing and Tiles Work",
    seoDescription:
      "Bathroom tile grouting, epoxy grouting, floor tile joint repairs, and old grout replacement in Miyapur and Hyderabad.",
    highlights: [
      "Thorough raking and cleaning of damaged old grout before refilling",
      "Stain-resistant epoxy and polymer-modified cement grout options",
      "Crisp, uniform joint lines that enhance hygiene and tile appearance",
    ],
    offerings: [
      {
        id: "bathroom-tile-grouting",
        label: "Bathroom tile grouting",
        description:
          "Sealing shower areas, wet zone floors, and wall joints against moisture penetration.",
      },
      {
        id: "floor-tile-grouting",
        label: "Floor tile grouting",
        description:
          "Uniform, durable grouting for bathroom, balcony, utility, and interior floor tiles.",
      },
      {
        id: "wall-tile-grouting",
        label: "Wall tile grouting",
        description:
          "Smooth joint finishing for kitchen backsplashes, bathroom walls, and dado tiles.",
      },
      {
        id: "epoxy-grouting",
        label: "Epoxy grouting",
        description:
          "Non-porous, stain-resistant two- or three-part epoxy grouting ideal for wet areas.",
      },
      {
        id: "tile-joint-repairs",
        label: "Tile joint repairs",
        description:
          "Targeted repair of hairline cracks, hollow edges, and perimeter gaps near drains and walls.",
      },
      {
        id: "old-grout-replacement",
        label: "Old grout replacement",
        description:
          "Carefully scraping out stained, crumbling grout and refilling joints for a fresh finish.",
      },
      {
        id: "tile-gap-filling",
        label: "Tile gap filling",
        description:
          "Sealing gaps around floor traps, sanitary bases, and corner wall-to-floor intersections.",
      },
    ],
    processNotes: [
      {
        title: "Joint Preparation & Cleaning",
        detail:
          "Loose or discoloured old grout is carefully raked out and joints are dried and cleaned of dust and soap residue.",
      },
      {
        title: "Precision Application",
        detail:
          "Epoxy or cementitious grout is pressed firmly into every joint using a rubber float to eliminate air pockets.",
      },
      {
        title: "Clean Haze Removal",
        detail:
          "Tile surfaces are wiped clean at the right set stage so tiles stay clear without residue haze.",
      },
    ],
    faqs: [
      {
        question: "Why choose epoxy grouting for bathroom floors?",
        answer:
          "Epoxy grout is non-porous and resists staining and water absorption far better than standard white cement, making it practical for shower zones and wet bathroom floors.",
      },
      {
        question: "Can old darkened bathroom grout be replaced without changing the tiles?",
        answer:
          "Yes. If your existing tiles are intact and firmly bonded, we can remove the worn grout from the joints and re-grout them cleanly.",
      },
    ],
  },
];

export const servicesData: ServiceItem[] = rawServices.map((service) => ({
  ...service,
  offerings: service.offerings.filter(
    (item) => !businessConfig.disabledSubServices.includes(item.id)
  ),
}));

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return servicesData.find((s) => s.slug === slug);
}

export const quickEnquiryServiceOptions = [
  "Plumbing Services",
  "Bathroom Renovation",
  "Water Meter Work",
  "Grouting Work",
  "Other Enquiry",
] as const;
