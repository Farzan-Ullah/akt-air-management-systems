import {
  AboutData,
  FaqItem,
  IndustryItem,
  NavItem,
  ProjectItem,
  ServiceItem,
  SiteSettings
} from "../types";

export const SITE_SETTINGS: SiteSettings = {
  companyName: "AKT Air Management Systems Private Limited",
  shortName: "AKT AIR MANAGEMENT SYSTEMS",
  tagline:
    "Engineering high-performance HVAC air distribution systems and heavy-duty architectural & industrial steel structures—built to international standards from our Patancheru manufacturing hub.",
  description:
    "AKT Air Management Systems Pvt. Ltd. is a premier engineering and manufacturing partner based in Patancheru, Hyderabad. While we deliver end-to-end HVAC air management solutions, our core strength lies in precision sheet metal ducting fabrication and custom steel fabrication works. From high-velocity industrial ductwork to heavy-duty MS/SS handrails, staircases, and equipment supports, we combine modern machinery with skilled craftsmanship to deliver durable, safe, and cost-effective installations.",
  phone: "",
  email: "info@aktams.com",
  whatsapp: "",
  website: "www.aktams.com",
  address:
    "Building No./Flat No. 6-79/2, M G Road, Patancheru, Sangareddy District, Hyderabad, Telangana – 502319, India",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=M+G+Road+Patancheru+Hyderabad+Telangana+502319",
  businessHours: "Monday – Saturday | 9:30 AM – 6:30 PM",
  heroImageUrl: "/images/hero-duct-1.jpg",
  aboutImageUrl: "/images/hero-duct-3.jpg",
  footerTagline: "PRECISION DUCTING & STEEL FABRICATION",
  footerDescription:
    "Headquartered in Patancheru, Hyderabad, delivering precision sheet metal HVAC ducting, custom MS/SS steel fabrication, AHUs, air distribution terminals, and Central AC AMC across Telangana.",
  seo: {
    defaultTitle:
      "AKT Air Management Systems Pvt. Ltd. | Precision Ducting & Custom Steel Fabrication in Hyderabad",
    defaultDescription:
      "Precision HVAC ducting fabrication (GI, SS 304/316, Aluminum), MS/SS handrails, industrial platforms, AHUs, air diffusers, grilles, and Central AC AMC from our Patancheru, Hyderabad manufacturing hub.",
    defaultKeywords:
      "HVAC ducting fabrication Hyderabad, GI ducting Patancheru, stainless steel ducting cleanroom, MS SS handrails Hyderabad, industrial steel fabrication Hyderabad, Air Handling Units Hyderabad, aluminum air diffusers grilles Hyderabad, Central AC AMC Hyderabad",
    ogImageUrl: "/images/hero-duct-1.jpg"
  }
};

export const NAV_LINKS: NavItem[] = [
  { label: "Home", url: "/" },
  { label: "About Us", url: "/about" },
  {
    label: "Products & Services",
    url: "/services",
    children: [
      { label: "All Products & Services", url: "/services" },
      { label: "HVAC Ducting Fabrication", url: "/services?group=ducting" },
      { label: "Steel Fabrication Works", url: "/services?group=steel" },
      { label: "AHUs & Air Distribution", url: "/services?group=hvac" }
    ]
  },
  { label: "Projects", url: "/projects" },
  { label: "Why Us?", url: "/#why-us" },
  { label: "Industries", url: "/#industries" },
  { label: "Contact Us", url: "/contact" }
];

export const HERO_SLIDES = [
  {
    src: "/images/hero-duct-1.jpg",
    alt: "Parallel galvanized spiral HVAC air ducts and ceiling distribution network",
    eyebrow: "PATANCHERU MANUFACTURING HUB",
    title: "Precision Ducting & Custom Steel Fabrication in Hyderabad"
  },
  {
    src: "/images/hero-duct-3.jpg",
    alt: "Commercial Air Handling Units connected to insulated supply and return ducts",
    eyebrow: "HVAC AIR DISTRIBUTION & AHUs",
    title: "Engineered HVAC Ductwork & Air Handling Systems"
  },
  {
    src: "/images/steel-stairs.jpg",
    alt: "Custom fabricated stainless steel handrails and architectural safety railings",
    eyebrow: "STRUCTURAL & ARCHITECTURAL STEEL",
    title: "Heavy-Duty MS & SS Handrails, Platforms & Supports"
  },
  {
    src: "/images/hero-duct-2.jpg",
    alt: "Commercial curved ventilation ductwork and air distribution manifold",
    eyebrow: "SMACNA / IS STANDARD FABRICATION",
    title: "Custom Sheet Metal & Cleanroom Ducting Works"
  },
  {
    src: "/images/hero-duct-5.jpg",
    alt: "Industrial centrifugal air handling blower and intake damper grille",
    eyebrow: "INDUSTRIAL VENTILATION",
    title: "High-Velocity Exhaust & Fresh Air Systems"
  }
];

export const CORE_VALUE_STRIP = [
  {
    title: "In-House Manufacturing",
    description: "Dedicated fabrication facility in Patancheru, Hyderabad."
  },
  {
    title: "Dual Expertise",
    description: "Seamless execution across sheet metal HVAC ducting and structural/stainless steel fabrication."
  },
  {
    title: "Custom Engineering",
    description: "Tailor-made solutions built to exact project drawings and site specifications."
  },
  {
    title: "On-Time Execution",
    description: "Strict quality checks and rapid turnaround for industrial, commercial, and infrastructure projects."
  }
];

export const CORE_CAPABILITIES = [
  {
    title: "HVAC Ducting Fabrication",
    description:
      "Rectangular, spiral, and custom GI, SS, and Aluminum ducting fabricated for zero-leakage airflow.",
    imageUrl: "/images/hero-duct-1.jpg",
    url: "/services?group=ducting"
  },
  {
    title: "Steel Fabrication Works",
    description:
      "Precision-welded MS & SS handrails, safety railings, industrial platforms, ladders, and structural supports.",
    imageUrl: "/images/steel-stairs.jpg",
    url: "/services?group=steel"
  },
  {
    title: "Air Distribution & AHUs",
    description:
      "High-efficiency Air Handling Units (AHUs), aluminum air grilles, diffusers, and Central AC Annual Maintenance Contracts (AMC).",
    imageUrl: "/images/hero-duct-3.jpg",
    url: "/services?group=hvac"
  }
];

export const WHY_CHOOSE_AKT = [
  {
    title: "Strict Quality Assurance",
    description:
      "All ducting adheres to SMACNA/IS standards, and all steel fabrication undergoes rigorous weld, dimension, and finish inspections."
  },
  {
    title: "Skilled Fabrication Workforce",
    description:
      "Experienced TIG/MIG welders, sheet metal technicians, and HVAC site engineers."
  },
  {
    title: "Custom-Built to Drawing",
    description:
      "Share your CAD drawings or BOQ—we fabricate exact dimensions to minimize on-site adjustments."
  },
  {
    title: "Timely Delivery & Installation",
    description:
      "Streamlined Patancheru workshop operations guarantee adherence to tight project schedules."
  },
  {
    title: "Dedicated After-Sales & AMC",
    description:
      "Long-term operational peace of mind through proactive maintenance support."
  }
];

export const SERVICES: ServiceItem[] = [
  // A. HVAC Ducting Fabrication (Core Specialty)
  {
    slug: "gi-galvanized-iron-ducting",
    group: "ducting",
    groupLabel: "HVAC Ducting Fabrication",
    title: "GI (Galvanized Iron) Ducting",
    category: "HVAC Ducting",
    shortDescription:
      "Fabricated using high-grade galvanized steel sheets (18G to 26G) with precision Pittsburgh/snap-lock seams and TDF/angle flanges.",
    fullDescription:
      "Manufactured at our Patancheru facility using high-grade galvanized steel sheets (18G to 26G) with precision Pittsburgh and snap-lock seams, TDF flanges, and angle-iron stiffeners for commercial and industrial HVAC systems.",
    specifications: "18G to 26G GI sheets · Pittsburgh / snap-lock seams · TDF & angle flanges",
    imageUrl: "/images/hero-duct-1.jpg",
    features: [
      "18G to 26G high-grade galvanized steel sheets",
      "Precision Pittsburgh and snap-lock seams",
      "TDF and angle-iron flange joints for leak-tight airflow",
      "SMACNA / IS aligned reinforcement and hanger supports"
    ],
    benefits: [
      "Zero-leakage static pressure retention",
      "Fast on-site assembly with minimal adjustments",
      "Long-term corrosion protection for commercial & plant HVAC"
    ]
  },
  {
    slug: "stainless-steel-ss-ducting",
    group: "ducting",
    groupLabel: "HVAC Ducting Fabrication",
    title: "Stainless Steel (SS) Ducting",
    category: "HVAC Ducting",
    shortDescription:
      "Corrosion-resistant SS 304 / SS 316 ductwork engineered for cleanrooms, pharmaceutical labs, hospitals, and commercial kitchen exhausts.",
    fullDescription:
      "Precision-fabricated SS 304 and SS 316 ductwork with clean TIG-welded seams and sanitary finishes, engineered specifically for sterile cleanrooms, pharmaceutical labs, hospital air distribution, and heavy-duty kitchen exhaust lines.",
    specifications: "SS 304 / SS 316 grades · TIG-welded hygienic joints",
    imageUrl: "/images/hero-duct-2.jpg",
    features: [
      "SS 304 and SS 316 corrosion-resistant construction",
      "TIG-welded leak-proof and liquid-tight exhaust options",
      "Clean brushed or matte finishes suitable for cleanrooms",
      "Custom transitions, plenums, and access doors"
    ],
    benefits: [
      "Hygienic performance in pharmaceutical and sterile zones",
      "Withstands chemical fumes, moisture, and high-temp exhaust",
      "Low maintenance and high structural durability"
    ]
  },
  {
    slug: "aluminum-ducting",
    group: "ducting",
    groupLabel: "HVAC Ducting Fabrication",
    title: "Aluminum Ducting",
    category: "HVAC Ducting",
    shortDescription:
      "Lightweight, rust-proof ducting ideal for high-humidity environments and specialized industrial ventilation.",
    fullDescription:
      "Custom-formed aluminum sheet metal ducting offering lightweight handling, rust-proof reliability, and clean air transport in high-humidity facilities, coastal/chemical zones, and specialized industrial ventilation setups.",
    specifications: "Lightweight corrosion-proof aluminum alloy sheets",
    imageUrl: "/images/hero-duct-6.jpg",
    features: [
      "Lightweight and non-corrosive aluminum construction",
      "Precision bends, tapers, and flanged connections",
      "Suitable for moisture-prone and specialized process air"
    ],
    benefits: [
      "Reduced structural roof/ceiling load",
      "Rust-free longevity in high-humidity spaces",
      "Clean appearance for exposed architectural layouts"
    ]
  },
  {
    slug: "pre-insulated-acoustic-ducting",
    group: "ducting",
    groupLabel: "HVAC Ducting Fabrication",
    title: "Pre-Insulated & Acoustic Ducting",
    category: "HVAC Ducting",
    shortDescription:
      "Thermal and acoustic-lined ducts designed to minimize energy loss and dampen operational noise.",
    fullDescription:
      "Thermal and acoustic-lined ducting assemblies engineered to reduce conductive heat gain, prevent surface condensation, and absorb equipment fan noise across offices, hospitals, auditoriums, and cleanrooms.",
    specifications: "Thermal cladding & acoustic inner lining",
    imageUrl: "/images/hero-duct-3.jpg",
    features: [
      "Nitrile rubber / glass-wool thermal insulation",
      "Perforated acoustic liner options near AHU discharges",
      "Vapor-barrier sealing to eliminate condensation"
    ],
    benefits: [
      "Lower HVAC chiller/AHU energy losses",
      "Quiet indoor acoustic comfort",
      "Prevents ceiling sweating and moisture damage"
    ]
  },
  {
    slug: "duct-accessories",
    group: "ducting",
    groupLabel: "HVAC Ducting Fabrication",
    title: "Duct Accessories (Dampers, Plenums & Transitions)",
    category: "HVAC Ducting",
    shortDescription:
      "Volume Control Dampers (VCDs), Fire Dampers, plenums, transitions, elbows, and flexible connectors.",
    fullDescription:
      "Complete range of precision-fabricated duct accessories including manual and motorized Volume Control Dampers (VCDs), Fire Dampers, acoustic plenums, eccentric transitions, vane elbows, and canvas flexible connectors.",
    specifications: "VCDs · Fire Dampers · Plenums · Transitions · Elbows · Flexible Connectors",
    imageUrl: "/images/hero-duct-5.jpg",
    features: [
      "Opposed-blade Volume Control Dampers (VCDs)",
      "UL/IS-aligned Fire & Smoke Damper sleeves",
      "Custom AHU canvas connectors and plenum boxes"
    ],
    benefits: [
      "Accurate branch airflow balancing",
      "Code-compliant fire compartmentation",
      "Vibration isolation between AHU and main trunk"
    ]
  },

  // B. Steel Fabrication Works (Core Specialty)
  {
    slug: "handrails-safety-railings",
    group: "steel",
    groupLabel: "Steel Fabrication Works",
    title: "Handrails & Safety Railings",
    category: "Steel Fabrication",
    shortDescription:
      "Custom-fabricated MS and SS 304/316 handrails for staircases, balconies, mezzanines, ramps, and industrial walkways.",
    fullDescription:
      "Our structural and architectural steel division fabricates high-strength Mild Steel (MS) and Stainless Steel (SS 304 / SS 316) handrails and safety railings for staircases, balconies, mezzanines, ramps, and industrial walkways—available in brushed, mirror-polished, or powder-coated finishes.",
    specifications: "MS & SS 304 / 316 · Brushed, mirror-polished, or powder-coated",
    imageUrl: "/images/steel-handrail.jpg",
    features: [
      "Custom MS and SS 304 / SS 316 tubular & flat-bar railings",
      "Brushed satin, mirror-polished, or powder-coated finishes",
      "Precision TIG/MIG welds ground flush for clean aesthetics",
      "Heavy anchor baseplates and compliant height/toe-guard options"
    ],
    benefits: [
      "Long-term structural safety for commercial & industrial traffic",
      "Corrosion-resistant finish for indoor and outdoor ramps",
      "Tailored to architectural drawings and site dimensions"
    ]
  },
  {
    slug: "industrial-platforms-walkways",
    group: "steel",
    groupLabel: "Steel Fabrication Works",
    title: "Industrial Platforms & Walkways",
    category: "Steel Fabrication",
    shortDescription:
      "Heavy-duty catwalks, maintenance platforms, crossover bridges, and grating structures for factories and plant rooms.",
    fullDescription:
      "Engineered heavy-duty steel catwalks, elevated maintenance platforms, equipment crossover bridges, and anti-slip MS grating structures built for safe plant room, warehouse, and production-line access.",
    specifications: "Heavy-duty MS structural sections · Anti-slip grating & kickplates",
    imageUrl: "/images/steel-stairs.jpg",
    features: [
      "Load-bearing I-beam, channel, and angle frameworks",
      "Chequered plate or galvanized bar-grating decking",
      "Integrated safety handrails and kickplates"
    ],
    benefits: [
      "Safe elevated maintenance access around chillers and machinery",
      "High load-bearing reliability",
      "Modular shop fabrication for rapid site erection"
    ]
  },
  {
    slug: "staircases-caged-ladders",
    group: "steel",
    groupLabel: "Steel Fabrication",
    title: "Staircases & Caged Ladders",
    category: "Steel Fabrication",
    shortDescription:
      "Industrial MS spiral staircases, fire escape stairs, and safety-caged vertical ladders built to workplace safety norms.",
    fullDescription:
      "Custom-fabricated industrial MS spiral and straight-flight staircases, exterior fire-escape stairways, and OSHA/IS-aligned safety-caged vertical access ladders for rooftops, silos, and plant rooms.",
    specifications: "MS spiral & fire-escape stairs · Safety-caged vertical ladders",
    imageUrl: "/images/steel-railing-2.jpg",
    features: [
      "Anti-skid chequered or grating stair treads",
      "Full safety hoops and intermediate landing platforms on caged ladders",
      "Epoxy primer and industrial enamel/PU topcoat finishes"
    ],
    benefits: [
      "Compliant emergency egress and rooftop equipment access",
      "Built to withstand heavy industrial use and weather",
      "Custom footprint engineered for tight plant layouts"
    ]
  },
  {
    slug: "hvac-mep-structural-supports",
    group: "steel",
    groupLabel: "Steel Fabrication",
    title: "HVAC & MEP Structural Supports",
    category: "Steel Fabrication",
    shortDescription:
      "Heavy-duty AHU skids, chiller frames, pipe racks, duct support brackets, and rooftop equipment pedestals.",
    fullDescription:
      "Precision structural supports fabricated in-house for MEP contractors and facility owners—including heavy-duty AHU base skids, chiller structural frames, multi-tier pipe racks, duct trapeze brackets, and rooftop equipment pedestals.",
    specifications: "AHU skids · Chiller frames · Pipe racks · Rooftop pedestals",
    imageUrl: "/images/steel-welding.jpg",
    features: [
      "Heavy channel & ISMB structural equipment skids",
      "Vibration-isolated chiller and AHU mounting frames",
      "Multi-service MEP pipe racks and duct support brackets"
    ],
    benefits: [
      "Eliminates third-party delays between ducting and support fabrication",
      "Engineered for equipment dynamic loads",
      "Clean galvanized or epoxy-coated corrosion protection"
    ]
  },
  {
    slug: "custom-gates-grills-enclosures",
    group: "steel",
    groupLabel: "Steel Fabrication",
    title: "Custom Gates, Grills & Enclosures",
    category: "Steel Fabrication",
    shortDescription:
      "Security gates, perimeter fencing, machine guards, louver frames, and bespoke architectural metalwork.",
    fullDescription:
      "Bespoke MS and SS fabrication covering industrial sliding/swing security gates, perimeter safety fencing, OSHA-style rotating machine guards, heavy-duty louver sub-frames, and custom architectural metalwork.",
    specifications: "Security gates · Machine guards · Louver frames · Custom metalwork",
    imageUrl: "/images/steel-stairs.jpg",
    features: [
      "Heavy-duty sliding and hinged industrial gates",
      "Perforated/mesh machine safety enclosures",
      "Architectural façade louver frames and safety grilles"
    ],
    benefits: [
      "Enhanced site security and operator safety",
      "Custom sizing to site openings",
      "Durable powder-coated or painted finish"
    ]
  },

  // C. Complete HVAC Systems & Air Distribution
  {
    slug: "air-handling-units-ahus",
    group: "hvac",
    groupLabel: "HVAC Systems & Air Distribution",
    title: "Air Handling Units (AHUs)",
    category: "Air Handling",
    shortDescription:
      "High-performance modular AHUs engineered for precise temperature, humidity, and filtration control in hospitals, cleanrooms, and plants.",
    fullDescription:
      "Supply and integration of high-performance double-skin modular Air Handling Units (AHUs) configured with chilled-water/DX coils, backward-curved plug fans, and multi-stage filtration (Pre, Fine, HEPA) for hospitals, cleanrooms, and industrial manufacturing.",
    specifications: "Modular double-skin AHUs · Multi-stage filtration",
    imageUrl: "/images/hero-duct-3.jpg",
    features: [
      "Double-skin PUF-insulated panel construction",
      "High-efficiency cooling/heating coils and drain pans",
      "Pre-filter, fine filter, and HEPA module compatibility"
    ],
    benefits: [
      "Consistent temperature, humidity, and cleanroom air quality",
      "Low thermal bridging and quiet operation",
      "Seamless integration with our custom ducting & skids"
    ]
  },
  {
    slug: "aluminum-air-diffusers",
    group: "hvac",
    groupLabel: "HVAC Systems & Air Distribution",
    title: "Aluminum Air Diffusers",
    category: "Air Distribution",
    shortDescription:
      "Supply and return square, round, and linear slot diffusers combining uniform air throw with modern architectural finishes.",
    fullDescription:
      "Extruded aluminum supply and return air diffusers—including 4-way square ceiling diffusers, round jet/cone diffusers, swirl diffusers, and linear slot diffusers—powder-coated for uniform, draft-free air distribution.",
    specifications: "Square, round & linear slot · Powder-coated aluminum",
    imageUrl: "/images/hero-duct-4.jpg",
    features: [
      "Extruded aluminum profiles with baked powder coating",
      "Removable core options with opposed-blade dampers",
      "Square ceiling, round, and linear architectural slot variants"
    ],
    benefits: [
      "Uniform, draft-free conditioned air throw",
      "Crisp integration with gypsum and grid ceilings",
      "Quiet air velocity performance"
    ]
  },
  {
    slug: "aluminum-air-grills",
    group: "hvac",
    groupLabel: "HVAC Systems & Air Distribution",
    title: "Aluminum Air Grills",
    category: "Air Distribution",
    shortDescription:
      "Durable, powder-coated supply/return air grills, fresh air louvers, and linear bar grills for wall and ceiling mounting.",
    fullDescription:
      "Heavy-duty extruded aluminum supply and return air grilles, double-deflection registers, weatherproof fresh air intake louvers with bird screens, and continuous linear bar grilles for commercial walls, ducts, and facades.",
    specifications: "Supply/return grills · Fresh air louvers · Linear bar grills",
    imageUrl: "/images/hero-duct-5.jpg",
    features: [
      "Single and double deflection adjustable blade grilles",
      "Weatherproof exterior fresh-air louvers with bird mesh",
      "Custom RAL powder-coated finishes"
    ],
    benefits: [
      "Reliable directional airflow control",
      "Corrosion-resistant outdoor louver protection",
      "Clean architectural finish"
    ]
  },
  {
    slug: "central-ac-amc-services",
    group: "hvac",
    groupLabel: "HVAC Systems & Air Distribution",
    title: "Central AC AMC Services",
    category: "HVAC Maintenance",
    shortDescription:
      "Comprehensive and non-comprehensive Annual Maintenance Contracts—preventive maintenance, coil cleaning, duct inspection, and breakdown support.",
    fullDescription:
      "Structured comprehensive and non-comprehensive Annual Maintenance Contracts (AMC) for commercial buildings, pharma plants, and hospitals—covering scheduled preventive maintenance, AHU/chiller coil cleaning, damper & duct leakage inspection, filter replacement, and priority breakdown support.",
    specifications: "Comprehensive & Non-Comprehensive AMC · Preventive & Emergency Support",
    imageUrl: "/images/hero-duct-2.jpg",
    features: [
      "Scheduled monthly/quarterly preventive maintenance visits",
      "AHU coil, blower, belt, and filter servicing",
      "Ductwork, damper, and insulation integrity audits",
      "Rapid emergency breakdown response across Hyderabad"
    ],
    benefits: [
      "Maximized HVAC uptime and equipment lifespan",
      "Consistent cooling efficiency and lower power bills",
      "Single-point accountability for HVAC & duct health"
    ]
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "patancheru-pharma-ss-cleanroom-ducting",
    title: "Pharmaceutical Cleanroom SS Ducting & AHU Integration",
    category: "HVAC Ducting & Cleanrooms",
    clientName: "Pharmaceutical & Biotech Facility",
    location: "Patancheru & Pashamylaram Industrial Area, Hyderabad",
    completionDate: "2025",
    description:
      "SS 304 cleanroom ductwork, HEPA terminal plenums, acoustic lining, and SS safety railings engineered for sterile production zones.",
    fullDescription:
      "Fabricated and installed SS 304 cleanroom air distribution ducting paired with double-skin AHU connections, VCD balancing dampers, and brushed SS safety railings for cleanroom corridors and plant mezzanine access.",
    imageUrl: "/images/hero-duct-3.jpg"
  },
  {
    slug: "industrial-exhaust-ducting-and-steel-platforms",
    title: "Industrial Exhaust Ducting & Structural Steel Platforms",
    category: "Steel Fabrication & Ventilation",
    clientName: "Manufacturing Plant",
    location: "Sangareddy & Jeedimetla, Telangana",
    completionDate: "2025",
    description:
      "Heavy-gauge GI exhaust duct runs, structural pipe racks, MS catwalk maintenance platforms, and caged access ladders.",
    fullDescription:
      "Delivered integrated sheet-metal exhaust ducting alongside heavy structural MS maintenance platforms, anti-slip grating walkways, safety handrails, and equipment support skids—manufactured in-house at M G Road, Patancheru.",
    imageUrl: "/images/hero-duct-1.jpg"
  },
  {
    slug: "commercial-it-park-gi-ducting-and-handrails",
    title: "Commercial Complex GI Ducting, Diffusers & SS Handrails",
    category: "Commercial HVAC & Steel",
    clientName: "Commercial & IT Workspace",
    location: "HITEC City & Gachibowli, Hyderabad",
    completionDate: "2025",
    description:
      "High-volume TDF-flanged GI duct networks, powder-coated aluminum diffusers/grilles, and brushed SS 304 staircase handrails.",
    fullDescription:
      "Executed multi-floor GI supply/return ducting fabricated to CAD drawings, fitted with linear slot diffusers and double-deflection grilles, complemented by architectural SS 304 staircase and mezzanine handrails.",
    imageUrl: "/images/steel-stairs.jpg"
  }
];

export const INDUSTRIES: IndustryItem[] = [
  {
    slug: "pharmaceuticals-cleanrooms",
    title: "Pharmaceuticals & Cleanrooms",
    description:
      "SS ducting, HEPA filtration setups, and hygienic SS railings.",
    servicesOffered: ["SS 304/316 Ducting", "HEPA AHUs", "Hygienic SS Railings"],
    imageUrl: "/images/cleanroom.jpg"
  },
  {
    slug: "manufacturing-industrial-plants",
    title: "Manufacturing & Industrial Plants",
    description:
      "Heavy exhaust ducting, structural steel platforms, safety handrails, and equipment supports.",
    servicesOffered: ["Exhaust Ducting", "Steel Platforms", "Equipment Supports"],
    imageUrl: "/images/hero-duct-1.jpg"
  },
  {
    slug: "hospitals-healthcare",
    title: "Hospitals & Healthcare",
    description:
      "Precision AHUs, sterile air distribution, and corrosion-resistant fabrication.",
    servicesOffered: ["Modular AHUs", "Sterile Air Distribution", "SS Fabrication"],
    imageUrl: "/images/hospital.jpg"
  },
  {
    slug: "commercial-it-parks",
    title: "Commercial & IT Parks",
    description:
      "High-volume GI ducting, architectural diffusers/grills, and staircase handrails.",
    servicesOffered: ["GI Ducting", "Diffusers & Grills", "Staircase Handrails"],
    imageUrl: "/images/commercial-bldg.jpg"
  },
  {
    slug: "warehouses-logistics",
    title: "Warehouses & Logistics",
    description:
      "Industrial ventilation systems, mezzanine railings, and heavy-duty gates.",
    servicesOffered: ["Industrial Ventilation", "Mezzanine Railings", "Security Gates"],
    imageUrl: "/images/warehouse.jpg"
  }
];

export const FAQS: FaqItem[] = [
  {
    question: "Do you manufacture both HVAC ducting and steel fabrication works in-house?",
    answer:
      "Yes. From our manufacturing workshop at M G Road, Patancheru, Hyderabad, we fabricate GI, SS, and Aluminum HVAC ducting as well as custom MS/SS handrails, industrial platforms, staircases, caged ladders, and MEP structural supports."
  },
  {
    question: "Can you fabricate directly from our CAD drawings or BOQ?",
    answer:
      "Yes. Share your CAD drawings or BOQ through our Quick Inquiry form or email info@aktams.com. Our engineering team fabricates exact dimensions to minimize on-site adjustments and speed up installation."
  },
  {
    question: "What standards do your ducting and steel works follow?",
    answer:
      "All sheet metal ducting adheres to SMACNA/IS standards, and every steel fabrication assembly undergoes strict weld, dimensional, and finish inspections before dispatch and site handover."
  },
  {
    question: "Do you provide Central AC AMC and after-sales support?",
    answer:
      "Yes. We offer both comprehensive and non-comprehensive Annual Maintenance Contracts (AMC) covering preventive maintenance, coil cleaning, duct inspection, and emergency breakdown support."
  }
];

export const ABOUT_DATA: AboutData = {
  eyebrow: "ABOUT AKT AIR MANAGEMENT SYSTEMS PVT. LTD.",
  title: "Precision Ducting & Custom Steel Fabrication Hub in Patancheru",
  subtitle:
    "Founded on a commitment to structural integrity, aerodynamic efficiency, and engineering excellence.",
  whoWeAre:
    "Headquartered in the industrial hub of Patancheru, Hyderabad, AKT Air Management Systems Pvt. Ltd. specializes in precision fabrication and HVAC engineering. Founded on a commitment to structural integrity, aerodynamic efficiency, and engineering excellence, we serve commercial complexes, pharmaceutical facilities, hospitals, laboratories, warehouses, and manufacturing plants across Telangana and beyond.",
  mission:
    "To deliver safe, energy-efficient, and structurally sound ducting and steel fabrication solutions through precision engineering, superior raw materials, and customer-centric execution.",
  vision:
    "To be the most trusted name in South India for integrated HVAC ducting and custom industrial steel fabrication.",
  manufacturingEdgeTitle: "Our Manufacturing Edge — M G Road, Patancheru",
  manufacturingEdge:
    "Located at M G Road, Patancheru, our workshop is equipped to handle bulk manufacturing as well as bespoke site-specific fabrication. By maintaining strict control over material sourcing, cutting, bending, welding, and finishing, we eliminate middleman delays and ensure consistent quality across every linear foot of ducting and every ton of fabricated steel.",
  heroImageUrl: "/images/hero-duct-3.jpg",
  introImageUrl: "/images/hero-duct-1.jpg",
  workshopImageUrl: "/images/steel-welding.jpg"
};
