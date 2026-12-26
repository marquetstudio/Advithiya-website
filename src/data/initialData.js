const img = (filename) => `${import.meta.env.BASE_URL}assets/images/${filename}`;
const urbanChaletAsset = (filename) => `${import.meta.env.BASE_URL}assets/urbanChalet/${filename}`;
const shreyasAsset = (filename) => `${import.meta.env.BASE_URL}assets/shreyas/${filename}`;

export const initialData = {
  company: {
    name: "Advithiya",
    corporateName: "Advithiya Developers",
    tagline: "Thoughtfully built. Transparently delivered.",
    subtagline: "Creating thoughtfully designed residential and commercial communities in Bangalore.",
    phone: "+91 9886036366",
    phoneDisplay: "+91 98860 36366",
    email: "admin@advithiya.co.in",
    address: "RC Heights, No. 5, 3rd Floor, 4th Cross, New BEL Road, RMV 2nd Stage, Bangalore - 560094",
    reraReg: "PRM/KA/RERA/1251/309/AG/190212/001205",
    grievanceContact: "Customer Support | Reach out to admin@advithiya.co.in"
  },
  projects: [
    {
      id: "shreyas",
      name: "Advithiya Shreyas",
      tagline: "16 homes. One considered community.",
      subheadline: "Boutique communities. Everyday intelligence.",
      status: "Ongoing",
      statusBadgeStyle: "ongoing",
      type: "Residential",
      residentialType: "Apartments",
      location: "Bangalore",
      locationSubtitle: "Bangalore",
      neighborhoodDescription: "Located in Bangalore with convenient access to established residential, employment and everyday-service corridors.",
      neighborhoodHighlights: [
        "Well connected to key North Bangalore corridors",
        "Access to established schools, healthcare and retail",
        "Detailed site location shared during a project enquiry"
      ],
      units: "16 Homes",
      floors: "4 Floors",
      typology: "2 & 3 BHK",
      specsTag: "16 Homes | 4 Floors | 2 & 3 BHK",
      cardSummary: "16 homes across four levels, with 2 and 3 BHK residences designed around privacy, comfort and everyday functionality.",
      landExtent: "0.42 Acres",
      carpetArea: "1,240 – 1,890 sq. ft.",
      // reraNo: "PRM/KA/RERA/1251/309/PR/240826/006892",
      reraNo: "",
      cardImage: shreyasAsset("shreyas_front.webp"),
      heroImage: shreyasAsset("shreyas_side_front.webp"),
      interiorImage: shreyasAsset("shreyas_hero.webp"),
      textureImage: img("material_texture.webp"),
      galleryImages: [
        { title: "Front Elevation", src: shreyasAsset("1 (1).webp") },
        { title: "Side Perspective", src: shreyasAsset("2 (1).webp") },
        { title: "Dusk Exterior", src: shreyasAsset("shreyas_hero.webp") },
        { title: "Day Exterior", src: shreyasAsset("shreyas_side_front.webp") },
        { title: "Common Corridor", src: shreyasAsset("3.webp") },
        { title: "Covered Parking", src: shreyasAsset("4.webp") },
        { title: "Children's Play Area", src: shreyasAsset("5.webp") },
        { title: "Rooftop Garden", src: shreyasAsset("6.webp") },
        { title: "Rooftop Social Terrace", src: shreyasAsset("7.webp") }
      ],
      description: "A boutique residential community designed around privacy, comfort and everyday functionality.",
      vision: "A considered collection of 16 homes across four levels, offering 2 and 3 BHK residences designed around privacy, comfort and everyday functionality.",
      pricing: "Pricing on request",
      pricingNote: "Verified project facts, approvals, and pricing basis are shared during a project enquiry.",
      amenities: [
        { title: "Considered privacy", desc: "Designed around acoustic separation, low resident density, and peaceful living." },
        { title: "Everyday intelligence", desc: "Thoughtful space planning, natural daylight channeling, and cross-ventilation." },
        { title: "Quality handover", desc: "Rigorous construction checkpoints and transparent documentation from ground up." }
      ],
      specifications: [
        { category: "Structure", detail: "RCC framed structure built to verified seismic standards and quality review checkpoints." },
        { category: "Flooring & Finishes", detail: "Carefully curated premium materials with attention to long-term durability." },
        { category: "Doors & Windows", detail: "Acoustically insulated window sections and precision timber door joinery." },
        { category: "Sanitary & Plumbing", detail: "Water-efficient branded fixtures and dual-plumbing infrastructure." }
      ],
      faqs: [
        {
          category: "Facilities & amenities",
          items: [
            { q: "What facilities are provided at Shreyas?", a: "Advithiya Shreyas provides covered parking, elevator access, low-density living with only 16 homes across 4 levels, and landscaped building frontage." },
            { q: "How is privacy maintained in the community?", a: "Considered Privacy: Designed around acoustic separation, low resident density, and peaceful everyday living." },
            { q: "How are natural light and ventilation incorporated?", a: "Everyday Intelligence: Thoughtful space planning, natural daylight channeling, and cross-ventilation are designed into every residence." },
            { q: "What is the quality handover and construction assurance process?", a: "Quality Handover: Rigorous multi-stage construction checkpoints and transparent documentation from ground up." },
            { q: "What configurations and unit sizes are available?", a: "The project offers a considered collection of 16 homes across four levels, featuring 2 and 3 BHK residences with carpet areas from 1,240 to 1,890 sq. ft." }
          ]
        },
        {
          category: "Materials & specifications",
          items: [
            { q: "What type of structure is used at Shreyas?", a: "RCC framed structure built to verified seismic standards and quality review checkpoints." },
            { q: "What flooring and finishes are provided?", a: "Carefully curated premium materials with attention to long-term durability and aesthetic refinement." },
            { q: "What type of doors and windows are specified?", a: "Acoustically insulated window sections and precision timber door joinery." },
            { q: "What are the sanitary and plumbing specifications?", a: "Water-efficient branded fixtures and dual-plumbing infrastructure." }
          ]
        }
      ],
      constructionLogs: [
        {
          date: "Q3 2026",
          milestone: "Project planning & internal verification",
          description: "Micro-climate site analysis, structural engineering reviews, and RERA documentation completed.",
          image: img("hero image.webp")
        }
      ],
      mapUrl: "https://www.google.com/maps/place/Advithiya+Shreyas/@13.0651722,77.6304932,17z/",
      mapEmbedUrl: "https://www.google.com/maps?q=13.0651722,77.6304932&output=embed",
      lastUpdated: "September 2026"
    },
    {
      id: "urban-chalet",
      name: "Advithiya Urban Chalet",
      tagline: "Boutique design homes. Limited by design.",
      subheadline: "A boutique collection of 3 BHK homes across two towers, created for just 8 Families.",
      status: "Completed",
      statusBadgeStyle: "completed",
      type: "Residential",
      residentialType: "Apartments",
      location: "Hebbal Kempapura, Bengaluru",
      locationSubtitle: "Hebbal Kempapura, Bengaluru",
      fullAddress: "24, 14th Cross Road, Sonnappa Layout, H A Farm Post, Maruthi Layout, Hebbal Kempapura, Bengaluru, Karnataka 560024",
      mapUrl: "https://maps.app.goo.gl/2YNzNfXCYog362gY8?g_st=aw",
      mapEmbedUrl: "https://www.google.com/maps?q=Advithiya+Urban+Chalet,+24,+14th+Cross+Rd,+Sonnappa+Layout,+H+A+Farm+Post,+Maruthi+Layout,+Hebbal+Kempapura,+Bengaluru,+Karnataka+560024&output=embed",
      neighborhoodDescription: "Located in Hebbal Kempapura, with convenient access to North Bangalore's major employment, healthcare and transport corridors.",
      neighborhoodHighlights: [
        "Kempegowda International Airport (BLR) – 25 minutes",
        "Manyata Tech Park – 10 minutes",
        "Aster CMI Hospital – 7 minutes",
        "Manipal Hospital (Hebbal) – 5 minutes",
        "Sindhi High School (Kempapura) – 5 minutes",
        "Vidya Niketan School – 4 minutes"
      ],
      units: "8 Families",
      floors: "4 Stories (2 Towers)",
      towers: "2 Towers",
      parking: "2 Parking Spaces per Apartment",
      typology: "3 BHK",
      specsTag: "2 Towers | 4 Stories | 8 Families | 2 Parking Spaces per Apartment",
      landExtent: "Boutique Enclave",
      carpetArea: "3 BHK Boutique Residences",
      reraNo: "PRM/KA/RERA/1251/309/PR/210515/004120",
      cardImage: urbanChaletAsset("UC_hero image.webp"),
      heroImage: urbanChaletAsset("UC_hero image2.webp"),
      interiorImage: img("hero_architecture.webp"),
      textureImage: img("material_texture.webp"),
      galleryImages: [
        { title: "Front Elevation", src: urbanChaletAsset("1_1 - Photo.jpg.webp") },
        { title: "Corner Perspective", src: urbanChaletAsset("1_6 - Photo.jpg.webp") },
        { title: "Balcony & Facade Detail", src: urbanChaletAsset("1_4 - Photo.jpg.webp") },
        { title: "Landscaped Arrival", src: urbanChaletAsset("1_2 - Photo.jpg.webp") }
      ],
      floorPlanPdf: urbanChaletAsset("URBAN CHALET_REVISED PLAN RENDERS (R2)_12.07.25.pdf"),
      floorPlanDownloadName: "Advithiya-Urban-Chalet-Floor-Plans.pdf",
      description: "A boutique collection of 3 BHK homes across two towers, created for just 8 Families.",
      vision: "Boutique design homes limited by design. Featuring two towers across five stories with two parking spaces per apartment and elevator access in Hebbal Kempapura.",
      pricing: "Delivered & Occupied",
      pricingNote: "Successfully completed and handed over to 8 Families.",
      faqs: [
        {
          category: "Facilities & amenities",
          items: [
            { q: "What facilities are provided at Urban Chalet?", a: "Urban Chalet provides covered parking, elevator access, common areas and landscaped areas along the building frontage. The project is planned as a limited community of 8 Families across two towers." },
            { q: "How many parking spaces are provided for each apartment?", a: "Each apartment is provided with two parking spaces. The project specifications identify these as covered stack car parking." },
            { q: "Is an elevator provided?", a: "Yes. Urban Chalet has one lift of a reputed make serving the residential floors." },
            { q: "Is power backup provided?", a: "Yes. The project provides 24-hour power backup for residence lighting, common areas and the lift." },
            { q: "Is Urban Chalet Vastu compliant?", a: "The brochure states that the project is 100% Vastu compliant." },
            { q: "Are balconies provided in the apartments?", a: "Yes. The apartment plans show three balconies for each typical apartment." },
            { q: "Is there a terrace?", a: "Yes. The project plans include a terrace floor with terrace areas for the residential blocks." }
          ]
        },
        {
          category: "Materials & specifications",
          items: [
            { q: "What type of structure is used at Urban Chalet?", a: "The project uses an RCC frame structure with solid concrete block walls of 150 mm / 100 mm thickness." },
            { q: "What flooring is provided?", a: "Main flooring and toilet flooring are specified as 600 × 1200 × 9 mm vitrified tiles." },
            { q: "Which brands are specified for the flooring?", a: "The brochure specifies Simpolo / Qutone / Equivalent." },
            { q: "What type of doors are provided?", a: "Factory-made engineered wooden frame flush doors are specified, with Pyramid / Equivalent as the make." },
            { q: "What type of windows are provided?", a: "The project uses aluminium windows with a powder-coated finish, with 2½-inch thickness specified." },
            { q: "What wall finishes are provided in the toilets?", a: "Toilet walls are finished with 600 × 1200 × 9 mm ceramic tiles up to the false ceiling." },
            { q: "What wall finish is provided in the kitchen?", a: "Kitchen dado is specified with 600 × 1200 × 9 mm vitrified tiles, extending 600 mm above the granite countertop." },
            { q: "What false ceiling is provided?", a: "The lobby is specified with Gypsum Boards, using Saint-Gobain Gyproc or equivalent. Toilets use PVC panels, with VOX or equivalent." },
            { q: "What sanitary fixtures are provided?", a: "Sanitary fixtures are specified as Jaquar / Hindware / Equivalent." },
            { q: "What CP fittings are provided?", a: "CP fittings are specified as Jaquar / Equivalent." },
            { q: "What switches are provided?", a: "Switches are specified as Schneider / L&T / Equivalent." },
            { q: "What paint finishes are specified?", a: "Interiors use premium emulsion paint, with Asian Paints / Equivalent specified. Exteriors use weatherproof emulsion paint, also specified as Asian Paints / Equivalent." },
            { q: "Are telephone and internet points provided?", a: "Yes. Telephone and internet points are provided as provisions." },
            { q: "What is the water supply arrangement?", a: "Water supply is provided through the Municipal Corporation and borewell." },
            { q: "What type of railings are provided?", a: "MS railings with enamel paint are specified for the staircase, balconies and terrace." },
            { q: "What type of parking is provided?", a: "The project provides covered stack car parking." }
          ]
        }
      ],
      constructionLogs: [
        {
          date: "Completed & Delivered",
          milestone: "Handover to 8 families",
          description: "All residences completed and handed over in Hebbal Kempapura, Bengaluru.",
          image: urbanChaletAsset("UC_hero image.webp")
        }
      ],
      lastUpdated: "September 2026"
    },
    {
      id: "rr-nagar",
      name: "Advithiya RR Nagar",
      tagline: "Thoughtfully designed boutique living. Coming soon to RR Nagar.",
      subheadline: "Boutique residential community in RR Nagar, Bengaluru.",
      status: "LAUNCHING SOON",
      statusBadgeStyle: "upcoming",
      type: "Residential",
      residentialType: "Apartments",
      location: "RR Nagar, Bengaluru",
      locationSubtitle: "RR Nagar, Bengaluru",
      neighborhoodDescription: "Located in Rajarajeshwari Nagar (RR Nagar), Bengaluru with excellent connectivity to major IT corridors, top schools, healthcare, and metro transit.",
      neighborhoodHighlights: [
        "Prime residential enclave in RR Nagar",
        "Seamless connectivity via Mysore Road & Metro",
        "Close to healthcare, educational & retail landmarks"
      ],
      units: "Launching Soon",
      floors: "Launching Soon",
      typology: "Boutique Residences",
      specsTag: "Boutique Residences | Launching Soon",
      landExtent: "Launching Soon",
      carpetArea: "Details on Request",
      reraNo: "Coming Soon",
      cardImage: img("RRNagar_placeholder.webp"),
      heroImage: img("RRNagar_placeholder.webp"),
      interiorImage: img("shreyas_interior.webp"),
      textureImage: img("material_texture.webp"),
      description: "Upcoming boutique residential development in RR Nagar, Bangalore. Details launching soon.",
      vision: "A considered boutique community designed around comfort, connectivity, and everyday functionality in RR Nagar.",
      pricing: "Launching Soon",
      pricingNote: "Pricing and project details will be released upon launch.",
      amenities: [],
      specifications: [],
      constructionLogs: [],
      isEmptyPage: true,
      lastUpdated: "September 2026"
    },
    {
      id: "malur",
      name: "Advithiya Malur",
      tagline: "Thoughtfully planned plots. Coming soon to Malur.",
      subheadline: "Plotted development in Malur.",
      status: "LAUNCHING SOON",
      statusBadgeStyle: "upcoming",
      type: "Residential",
      residentialType: "Plotted Developments",
      location: "Malur",
      locationSubtitle: "Malur",
      neighborhoodDescription: "",
      neighborhoodHighlights: [],
      units: "Launching Soon",
      floors: "",
      typology: "Plotted Development",
      specsTag: "Plotted Development | Launching Soon",
      landExtent: "Launching Soon",
      carpetArea: "Details on Request",
      reraNo: "Coming Soon",
      cardImage: img("Malur_placeholder.webp"),
      heroImage: img("Malur_placeholder.webp"),
      interiorImage: img("Malur_placeholder.webp"),
      textureImage: img("material_texture.webp"),
      description: "Upcoming plotted development in Malur. Details launching soon.",
      vision: "A considered plotted community in Malur, planned for those who want to build a home of their own.",
      pricing: "Launching Soon",
      pricingNote: "Pricing and project details will be released upon launch.",
      amenities: [],
      specifications: [],
      constructionLogs: [],
      isEmptyPage: true,
      lastUpdated: "December 2026"
    }
  ],
  articles: [
    {
      id: "verify-rera-karnataka",
      title: "How do I verify a residential project's RERA registration in Karnataka?",
      category: "Project Verification",
      readTime: "5 min read",
      date: "August 2026",
      excerpt: "Step-by-step guidance on verifying approvals, promoter records, and sanctioned plans on the official Karnataka RERA portal.",
      content: `Verifying a residential project's RERA registration is the first and most critical step for any homebuyer in Karnataka.

1. **Locate the RERA Registration Number**: Every compliant real estate project must display a registration number format like PRM/KA/RERA/1251/309/PR/XXXXXX.
2. **Visit the Official Karnataka RERA Portal**: Navigate to rera.karnataka.gov.in. Always ensure you are on the government domain.
3. **Search for Project Records**: Under the 'Project Status' section, enter the registration number or project title.
4. **Inspect Sanctioned Drawings & Approvals**: Check approved floor plans, commencement certificates, land titles, and registered encumbrance certificates directly.
5. **Review Quarterly Progress Reports (QPR)**: Check whether the developer regularly files quarterly updates on construction and financial milestones.

At Advithiya, we believe in radical transparency: all project facts, RERA certificates, and verifiable documents are made directly accessible to our buyers.`
    },
    {
      id: "carpet-vs-builtup-area",
      title: "What is the difference between carpet area, built-up area and saleable area?",
      category: "Buying Guidance",
      readTime: "6 min read",
      date: "July 2026",
      excerpt: "Understanding usable floor space versus loading multipliers so you make fully informed homebuying decisions.",
      content: `Understanding real estate area terminologies ensures you know exactly how much usable space you are purchasing.

- **Carpet Area**: The net usable floor area of an apartment, measured from inner face of walls, excluding the area covered by external walls and service shafts. RERA mandates that all home sales and pricing must strictly be based on Carpet Area.
- **Built-Up Area**: Includes the carpet area plus the thickness of internal & external walls, along with private balconies and terraces.
- **Saleable Area (Super Built-Up Area)**: A commercial metric that adds a proportionate share of common areas (elevators, staircases, lobbies, amenities) to the built-up area.

**Advithiya Standard**: We believe in clear information with no unnecessary complexity. We provide verified carpet area measurements alongside room-by-room dimensions so you know exactly what you are receiving.`
    },
    {
      id: "booking-amount-checklist",
      title: "What should a buyer check before paying a booking amount?",
      category: "Legal & Due Diligence",
      readTime: "4 min read",
      date: "June 2026",
      excerpt: "Key legal, financial, and title checks to perform before signing or transferring initial deposits.",
      content: `Before paying any booking amount or token deposit for a home, review these crucial checkpoints:

1. **RERA Approved Bank Escrow Account**: Verify that payment cheques or transfers are made directly to the project's designated RERA Escrow Account, not a general developer account.
2. **Review Agreement for Sale Terms**: Request a standard draft of the Agreement for Sale to review handover timelines, force majeure clauses, and cancellation policies.
3. **Clear Title & Ownership Chain**: Ensure clear, unencumbered land title search report validated by an independent legal counsel.
4. **All Statutory Sanctions in Place**: Confirm building plan sanction from civic authorities (BBMP/BDA) and pollution/fire NOCs where required.

Advithiya provides transparent documentation and respectful guidance at every step of your home journey.`
    },
    {
      id: "boutique-apartment-living",
      title: "What makes a low-density or boutique apartment community different?",
      category: "Design & Living",
      readTime: "5 min read",
      date: "May 2026",
      excerpt: "Why discerning homeowners choose low-density communities with privacy, spaciousness, and thoughtful design.",
      content: `Urban living is evolving. More families are seeking low-density, boutique residential communities instead of overcrowded high-rise complexes.

- **Privacy & Quiet**: With fewer homes (like 10 to 16 families), daily living is calm, quiet, and private without crowded elevators or lobbies.
- **Higher Land Share (UDS)**: Low-density developments allocate a significantly higher undivided share of land to each homeowner.
- **Personalized Architectural Detailing**: Boutique scales enable higher attention to detail, quality materials, and bespoke space planning.
- **Efficient Living & Maintenance**: Without oversized, under-utilized amenities, maintenance costs remain sensible while community governance remains harmonious.`
    }
  ],
  leadership: [
    {
      name: "Advithiya Leadership Team",
      role: "Multidisciplinary Experience",
      bio: "More than 30 years of collective experience across project management, construction, procurement, land, legal, marketing and operations."
    },
    {
      name: "Project Management & Construction",
      role: "Engineering & Execution",
      bio: "Dedicated to disciplined site management, structural safety standards, and rigorous quality controls from planning to handover."
    },
    {
      name: "Design & Procurement",
      role: "Architectural & Materials",
      bio: "Focused on thoughtful space planning, durable material selections, and sustainable resource choices tailored for Bangalore."
    },
    {
      name: "Legal, Land & Customer Relations",
      role: "Transparency & Governance",
      bio: "Ensuring uncompromised title due diligence, RERA compliance, and clear, respectful customer communication."
    }
  ],
  charter: [
    {
      title: "We verify.",
      desc: "Project information is reviewed internally before publication."
    },
    {
      title: "We disclose.",
      desc: "Important information such as approvals, pricing basis, availability and timelines is presented with relevant dates and context."
    },
    {
      title: "We communicate.",
      desc: "Material changes are explained and project updates are maintained."
    },
    {
      title: "We respect your choice.",
      desc: "We collect only the information required to respond and respect communication preferences."
    },
    {
      title: "We provide a route forward.",
      desc: "Questions, complaints and escalations have a clear channel and accountable owner."
    }
  ],
  qualityPillars: [
    {
      title: "Design reviews",
      summary: "Spaces considered around how people live.",
      detail: "Thorough planning and architectural evaluation before construction begins to ensure optimal light, ventilation, and space utilization."
    },
    {
      title: "Construction controls",
      summary: "Attention to detail throughout the build phase.",
      detail: "On-site quality monitoring, structural integrity audits, and rigorous engineering checkpoints at every milestone."
    },
    {
      title: "Material selection",
      summary: "Considered choices around resources and materials.",
      detail: "Selecting proven, high-grade materials that guarantee structural longevity, safety, and aesthetic timelessness."
    },
    {
      title: "Safety",
      summary: "Safety standards for workers, residents, and structural systems.",
      detail: "Adhering to strict safety protocols, structural codes, and site welfare practices."
    },
    {
      title: "Handover quality",
      summary: "Precision checks before handing over keys.",
      detail: "Detailed pre-handover snagging and documentation review to ensure homes are delivered to committed standards."
    }
  ],
  standardsPillars: [
    {
      title: "Thoughtful design",
      desc: "Spaces considered around how people live."
    },
    {
      title: "Quality",
      desc: "Attention to detail from planning through delivery."
    },
    {
      title: "Responsible development",
      desc: "Considered choices around resources, materials and long-term community well-being."
    },
    {
      title: "Transparency",
      desc: "Clear information, respectful guidance and accountable delivery."
    }
  ],
  values: [
    {
      title: "Thoughtfulness",
      desc: "Consider the way spaces are experienced and used."
    },
    {
      title: "Integrity",
      desc: "Communicate clearly. Act with accountability."
    },
    {
      title: "Quality",
      desc: "Pay attention to the details that matter."
    },
    {
      title: "Transparency",
      desc: "Make relevant information clear and accessible."
    },
    {
      title: "Responsibility",
      desc: "Consider the long-term impact of development decisions."
    }
  ],
  visibleStandards: [
    {
      title: "Verified project facts",
      desc: "Key information with relevant dates and revisions."
    },
    {
      title: "Approvals & documentation",
      desc: "Applicable RERA registration and approval information."
    },
    {
      title: "Construction updates",
      desc: "Dated photographs, videos and milestone updates."
    },
    {
      title: "Current pricing information",
      desc: "Price basis, applicable charges and validity information where published."
    },
    {
      title: "Customer support",
      desc: "Clear contact routes and escalation channels."
    }
  ]
};
