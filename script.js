const services = [
  {
    slug: "event-planning-management",
    title: "Event Planning & Management",
    short: "Planning, timelines, vendor coordination, and on-ground supervision for seamless celebrations.",
    heroImage: "service images/Event Planning & Management 2.png",
    cardImage: "service images/Event Planning & Management 2.png",
    homeCardImage: "service cards/event planning and management.png",
    intro:
      "We coordinate event flow from concept to close, shaping timelines, managing vendors, and keeping every moving part aligned so hosts can stay present with their guests.",
    detail:
      "This service is ideal for weddings, receptions, engagement functions, private celebrations, and curated corporate gatherings that need a clear plan, practical sequencing, and confident on-site coordination.",
    bullets: [
      ["Run sheet planning", "Detailed timelines covering setup, rituals, meals, entertainment, and guest movement."],
      ["Vendor coordination", "A single operating rhythm across decor, food, media, travel, and stage requirements."],
      ["On-site supervision", "Real-time coordination to keep the event polished, punctual, and responsive."],
    ],
    includes: ["Consultation and event scope mapping", "Timeline creation and execution support", "Venue flow and guest experience planning", "Coordination across all booked service categories"],
  },
  {
    slug: "catering",
    title: "Catering (Veg & Non-Veg Multi Cuisine)",
    short: "Premium vegetarian and non-vegetarian menus for weddings, family functions, and corporate events.",
    heroImage: "service images/Catering 2.png",
    cardImage: "service images/Catering 2.png",
    homeCardImage: "service images/Catering 2.png",
    intro:
      "Our catering service blends scale, flavor, and presentation with menu planning tailored to your audience, service style, and event format.",
    detail:
      "From breakfast spreads and festive lunches to reception buffets and live counters, we design menus that feel generous, well-paced, and visually refined.",
    bullets: [
      ["Menu curation", "South Indian, North Indian, regional specialties, fusion counters, and dessert programs."],
      ["Service styles", "Buffet, plated service, live counters, family-style service, and event-specific meal planning."],
      ["Execution quality", "Clean prep standards, presentation consistency, and disciplined service flow."],
    ],
    includes: ["Veg and non-veg multi-cuisine options", "Live counters and sweets support", "Service staff and buffet layout guidance", "Custom menu planning based on guest profile"],
  },
  {
    slug: "decoration-floral-design",
    title: "Decoration & Floral Design",
    short: "Stage styling, entry concepts, tablescapes, and floral work with a premium event aesthetic.",
    heroImage: "service images/Decoration & Floral Design 2.png",
    cardImage: "service images/Decoration & Floral Design 2.png",
    homeCardImage: "service cards/Decoration & Floral Design.png",
    intro:
      "We create cohesive decor systems that shape the event mood without visual clutter, balancing florals, lighting accents, and ceremony focus areas.",
    detail:
      "Whether you need a traditional wedding stage, a modern engagement backdrop, or compact floral styling for family functions, the decor remains intentional and photo-ready.",
    bullets: [
      ["Stage and mandap design", "Traditional, contemporary, and hybrid styling directions."],
      ["Floral detailing", "Fresh floral arrangements for entrances, seating, tables, and ceremony zones."],
      ["Venue styling", "A complete visual layer aligned with your event format and photography plan."],
    ],
    includes: ["Theme consultation", "Floral and fabric styling", "Entry, stage, and dining decor", "Coordination with venue and media teams"],
  },
  {
    slug: "photography-videography",
    title: "Photography & Videography",
    short: "Event coverage, portraits, ceremony capture, highlight films, and curated storytelling.",
    heroImage: "service images/Photography 2.png",
    cardImage: "service images/Photography 2.png",
    homeCardImage: "service cards/Photography & Videography.png",
    intro:
      "We organize media teams that capture both the structure and emotion of your event, from family portraits and rituals to guest interactions and venue atmosphere.",
    detail:
      "Coverage is planned around the event timeline so important moments are documented cleanly without causing unnecessary interruptions to the flow.",
    bullets: [
      ["Still photography", "Portraits, candid moments, rituals, decor, food presentation, and guest coverage."],
      ["Videography", "Ceremony films, event highlights, and short-form edits for sharing and archives."],
      ["Coordination", "Aligned with timing, stage moments, and family requirements for better coverage."],
    ],
    includes: ["Photo and video crew planning", "Event timeline-based shot coverage", "Portrait and family capture support", "Highlight delivery coordination"],
  },
  {
    slug: "makeup-styling",
    title: "Makeup & Styling",
    short: "Bridal, family, and occasion styling support matched to the event mood and photography needs.",
    heroImage: "service images/Makeup & Styling image 2.png",
    cardImage: "service images/Makeup & Styling image 2.png",
    homeCardImage: "service cards/Makeup & Styling.png",
    intro:
      "Our styling support helps principals and close family look event-ready with hair, makeup, draping, and presentation aligned to the ceremony and visual plan.",
    detail:
      "The service works especially well for weddings, engagement functions, pre-wedding ceremonies, and hosted celebrations with dedicated photography coverage.",
    bullets: [
      ["Occasion styling", "Looks tailored for rituals, receptions, family photos, and stage appearances."],
      ["Artist coordination", "Scheduling and flow aligned with media, costume, and event timing."],
      ["Presentation support", "Attention to finishing details that hold up across long event windows."],
    ],
    includes: ["Bridal and family styling support", "Hair and makeup coordination", "Draping and finishing touches", "Scheduling around event timeline"],
  },
  {
    slug: "entertainment-live-music",
    title: "Entertainment & Live Music",
    short: "Curated performers, live bands, light entertainment, and event mood programming.",
    heroImage: "service images/Entertainment & Live Music 2.png",
    cardImage: "service images/Entertainment & Live Music 2.png",
    homeCardImage: "service cards/Entertainment & Live Music).png",
    intro:
      "We help shape the atmosphere of the celebration with performers and live acts that fit the event scale, guest profile, and overall tone.",
    detail:
      "From elegant ambient music to higher-energy performances for receptions and sangeet evenings, the entertainment plan stays coordinated with program flow.",
    bullets: [
      ["Artist booking", "Singers, bands, instrumentalists, and stage performers based on event needs."],
      ["Program planning", "Entertainment timed around rituals, dining, and guest engagement windows."],
      ["Technical alignment", "Support for stage readiness, sound, and transitions."],
    ],
    includes: ["Live singer and band coordination", "Reception entertainment planning", "Event mood programming", "Artist scheduling and cue support"],
  },
  {
    slug: "naadaswara-traditional-music",
    title: "Naadaswara & Traditional Music",
    short: "Traditional live music for ceremonies, arrivals, rituals, and culturally rooted event moments.",
    heroImage: "service images/Naadaswara & Traditional Music.png",
    cardImage: "service images/Naadaswara & Traditional Music.png",
    homeCardImage: "service cards/Naadaswara & Traditional Music).png",
    intro:
      "This offering brings ceremonial richness through live traditional music suited to weddings, poojas, and meaningful family functions.",
    detail:
      "We arrange performers whose timing and placement support rituals respectfully while adding warmth and a distinctive cultural identity to the event.",
    bullets: [
      ["Ceremony alignment", "Music cues arranged for entrances, rituals, and auspicious moments."],
      ["Traditional atmosphere", "A strong cultural layer that complements decor and rituals."],
      ["Flow support", "Performances timed to enhance the event, not overpower it."],
    ],
    includes: ["Naadaswara artist coordination", "Traditional ceremony music planning", "Entry and ritual cue support", "Coordination with purohitaru and family schedule"],
  },
  {
    slug: "mehendi-sangeet",
    title: "Mehendi & Sangeet",
    short: "Dedicated pre-wedding setup, decor, music, and coordination for lively celebration formats.",
    heroImage: "service images/Mehendi & Sangeet.png",
    cardImage: "service images/Mehendi & Sangeet.png",
    homeCardImage: "service cards/Mehendi & Sangeet.png",
    intro:
      "We design mehendi and sangeet events with stronger visual personality, entertainment planning, guest comfort, and pacing that keeps the energy up.",
    detail:
      "The setup can include lounge seating, themed decor, dance sequencing, catering, and stage management to build a complete pre-wedding experience.",
    bullets: [
      ["Format planning", "A coordinated blend of food, performances, decor, and guest interaction."],
      ["Pre-wedding styling", "Color-led setups, lounge zones, and family-focused celebration flow."],
      ["Performance support", "Dance, music, and stage moments aligned to the event timeline."],
    ],
    includes: ["Mehendi and sangeet event setup", "Dance and entertainment coordination", "Pre-wedding catering support", "Stage and guest flow planning"],
  },
  {
    slug: "invitations-printing",
    title: "Invitations & Printing",
    short: "Printed and digital invites, event stationery, signage, and coordinated guest communication materials.",
    heroImage: "service images/Invitation & Printing.png",
    cardImage: "service images/Invitation & Printing.png",
    homeCardImage: "service cards/Invitations & Printing.png",
    intro:
      "We help shape the event's first impression through invitations and print collateral that match the tone of the celebration.",
    detail:
      "This includes invitation concepts, print coordination, signage, menu cards, welcome notes, and practical materials guests interact with during the event.",
    bullets: [
      ["Invitation direction", "Visual styles that connect to your event identity and guest expectations."],
      ["Print collateral", "Menus, signage, welcome boards, table identifiers, and supporting materials."],
      ["Consistency", "A clean thread across invites, decor, and venue presentation."],
    ],
    includes: ["Printed and digital invite coordination", "Event signage and stationery", "Menu and welcome card support", "Visual alignment with decor"],
  },
  {
    slug: "gifting-solutions",
    title: "Gifting Solutions",
    short: "Guest hampers, return gifts, corporate gifting, and personalized celebration keepsakes.",
    heroImage: "service images/Gifting Solutions.png",
    cardImage: "service images/Gifting Solutions.png",
    homeCardImage: "service cards/Gifting Solutions.png",
    intro:
      "Our gifting service helps you round out the event with thoughtful hampers and keepsakes that feel aligned to the occasion rather than added at the last minute.",
    detail:
      "From wedding return gifts to corporate guest kits, we balance utility, packaging, presentation, and scale for a refined final touch.",
    bullets: [
      ["Gift curation", "Options tailored to budget, guest profile, and event identity."],
      ["Packaging support", "Clean presentation for table placement, room drops, or take-home gifting."],
      ["Bulk handling", "Practical planning for sorting, labeling, and coordinated distribution."],
    ],
    includes: ["Return gift planning", "Guest hamper coordination", "Packaging and presentation support", "Distribution planning for event day"],
  },
  {
    slug: "pooja-samagri-purohitaru",
    title: "Pooja Samagri & Purohitaru",
    short: "Traditional ritual support with pooja items, priest coordination, and ceremony readiness.",
    heroImage: "service images/Pooja Samagri & Purohitaru.png",
    cardImage: "service images/Pooja Samagri & Purohitaru.png",
    homeCardImage: "service cards/Pooja Samagri & Purohitaru).png",
    intro:
      "We help families prepare for important rituals with dependable coordination of pooja materials and purohitaru support.",
    detail:
      "This reduces last-minute ceremony stress by ensuring the required items, timing, and ritual flow are planned with care and cultural sensitivity.",
    bullets: [
      ["Ritual preparation", "Pooja samagri lists and ceremony needs gathered in advance."],
      ["Priest coordination", "Scheduling and communication aligned with family and venue timelines."],
      ["Ceremony flow", "Traditional requirements supported within the wider event plan."],
    ],
    includes: ["Pooja item coordination", "Purohitaru scheduling support", "Ritual sequence alignment", "Traditional event consultation"],
  },
  {
    slug: "travel-accommodation",
    title: "Travel & Accommodation",
    short: "Guest movement, room planning, pickup logistics, and stay coordination for outstation attendees.",
    heroImage: "service images/travel & accomodation.png",
    cardImage: "service images/travel & accomodation.png",
    homeCardImage: "service cards/Travel & Accommodation.png",
    intro:
      "This service helps simplify the movement and stay experience for families, VIP guests, and outstation attendees during larger celebrations.",
    detail:
      "We support room planning, pick-up coordination, local transport needs, and practical communication so guests reach the right place at the right time.",
    bullets: [
      ["Guest logistics", "Arrival tracking, transfers, and movement planning for key attendees."],
      ["Stay coordination", "Accommodation booking support and rooming organization."],
      ["Event alignment", "Travel and stay plans synchronized with ceremony schedules."],
    ],
    includes: ["Pickup and drop coordination", "Guest stay support", "Accommodation planning", "Travel timeline alignment with event schedule"],
  },
  {
    slug: "venue-booking-setup",
    title: "Venue Booking & Setup",
    short: "Venue selection support, setup planning, floor flow, and guest-ready spatial execution.",
    heroImage: "service images/Venue Booking & Setup 2.png",
    cardImage: "service images/Venue Booking & Setup 2.png",
    homeCardImage: "service cards/Venue Booking & Setup.png",
    intro:
      "We support hosts from venue shortlisting through final setup so the physical space works for rituals, dining, entertainment, and guest comfort.",
    detail:
      "Layout, access, decor interfaces, service placement, and movement planning are all considered before event day to avoid crowding and confusion.",
    bullets: [
      ["Venue selection support", "Shortlisting spaces based on guest count, rituals, and service requirements."],
      ["Setup design", "Stage, dining, entry, and utility zones arranged for practical flow."],
      ["Operational readiness", "Venue setup aligned with decor, food, media, and logistics teams."],
    ],
    includes: ["Venue shortlisting assistance", "Floor and setup planning", "Dining and stage layout support", "Coordination with venue management"],
  },
  {
    slug: "dance-choreography",
    title: "Dance & Choreography",
    short: "Performance planning and choreography for family entries, couple moments, and sangeet showcases.",
    heroImage: "service images/Dance & Choreography.png",
    cardImage: "service images/Dance & Choreography.png",
    homeCardImage: "service cards/Dance & Choreography.png",
    intro:
      "We coordinate choreography support for wedding celebrations and family events that include performances, special entries, or staged moments.",
    detail:
      "The focus is on making performances feel confident and event-ready, with rehearsals, sequencing, and stage coordination shaped around the wider program.",
    bullets: [
      ["Performance planning", "Entries, family sets, couple performances, and sangeet routines."],
      ["Rehearsal support", "Structured choreography guidance matched to comfort level and time."],
      ["Stage integration", "Performances fit cleanly into the event run sheet and technical plan."],
    ],
    includes: ["Dance concept and choreography support", "Family and couple performance planning", "Sangeet stage sequencing", "Coordination with music and event team"],
  },
];

const contactConfig = {
  whatsapp: "https://wa.me/918431472107?text=Hello%20I%20want%20details",
  quoteHref: "#contact",
  phones: ["8105319860", "9845161212"],
  email: "csspiceofindia@gmail.com",
  businessHours: [
    "Enquiries welcomed on call and WhatsApp throughout the week",
    "Planning consultations and venue discussions by prior appointment",
  ],
  serviceAreas: ["Basaveshwaranagar", "Rajajinagar", "Vijayanagar", "Malleshwaram", "Across Bengaluru"],
  addressLines: [
    "5/4, 1st Main Road, 3rd Stage,",
    "Next to Basaveshwaranagar Police Station,",
    "Bengaluru - 560079, Karnataka, India",
  ],
};

const serviceMenuGroups = [
  {
    label: "Planning & Core",
    slugs: ["event-planning-management", "venue-booking-setup", "travel-accommodation", "catering"],
  },
  {
    label: "Celebration Experience",
    slugs: ["decoration-floral-design", "photography-videography", "makeup-styling", "entertainment-live-music", "dance-choreography", "mehendi-sangeet"],
  },
  {
    label: "Traditional & Support",
    slugs: ["naadaswara-traditional-music", "pooja-samagri-purohitaru", "invitations-printing", "gifting-solutions"],
  },
];

const packagePlans = [
  {
    slug: "basic-package",
    title: "Basic Package",
    label: "Popular",
    price: "Rs. 25,000 Onwards",
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=80",
    description:
      "A practical package for intimate celebrations that need dependable catering support, tasteful decor basics, and smooth event-side coordination without overbuilding the setup.",
    features: [
      "Catering Services",
      "Basic Decoration",
      "Event Coordination",
      "Perfect for intimate family functions",
    ],
    guestFit: "Best for intimate events and focused family gatherings",
    bestFor: "House warmings, naming ceremonies, birthdays, and compact wedding functions",
    menuFormat: "Clean veg buffet flow with simple add-on flexibility",
    coordinationLevel: "Core event coordination with dependable service staff",
    signatureEdge: "Budget-conscious setup with food-first planning",
    menuSections: [
      {
        title: "Breakfast & Welcome",
        items: ["Idli", "Vada", "Dosa", "Kesari Bath", "Filter Coffee / Tea"],
      },
      {
        title: "Veg Main Course",
        items: ["South Indian Meals", "North Indian Curry", "Rice / Pulav", "Roti / Poori", "Dal & Sambar"],
      },
      {
        title: "Sweets & Desserts",
        items: ["Gulab Jamun", "Payasam", "Kesari", "Ice Cream Add-on"],
      },
      {
        title: "Service Style",
        items: ["Buffet Layout", "Basic Service Staff", "Family Function Friendly Setup", "Compact Menu Flow"],
      },
    ],
    menuPage: "menu/basic-package-menu.html",
    menuGroups: [
      {
        title: "Basic Veg Highlights",
        description: "A small, clean vegetarian spread best suited for intimate functions and simple family gatherings.",
        images: [
          { slug: "veg-package", image: "veg package/WhatsApp Image 2026-05-05 at 2.00.18 PM.jpeg", label: "Welcome & breakfast spread" },
          { slug: "veg-package", image: "veg package/WhatsApp Image 2026-05-05 at 2.12.07 PM.jpeg", label: "Main course selection" },
          { slug: "veg-menu", image: "veg menu/WhatsApp Image 2026-05-05 at 4.13.21 PM.jpeg", label: "Veg menu card" },
        ],
      },
    ],
  },
  {
    slug: "premium-package",
    title: "Premium Package",
    label: "Premium",
    price: "Rs. 75,000 Onwards",
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=80",
    description:
      "A more complete event package designed for polished premium celebrations where food, styling, photography, and guest experience all need to feel better coordinated.",
    features: [
      "Catering Services",
      "Decoration & Styling",
      "Photography",
      "Entertainment",
      "Ideal for stylish premium celebrations",
    ],
    guestFit: "Best for mid-size celebrations needing a more polished guest experience",
    bestFor: "Engagements, receptions, premium family events, and curated corporate functions",
    menuFormat: "Broader buffet with live counters and optional non-veg add-ons",
    coordinationLevel: "Stronger styling, photography, and entertainment alignment",
    signatureEdge: "Balanced premium finish without moving into full luxury scale",
    menuSections: [
      {
        title: "Starters & Counters",
        items: ["Chaat Counter", "Paneer Starters", "Soup / Welcome Drink", "Live Dosa / Pasta Counter"],
      },
      {
        title: "Premium Veg Spread",
        items: ["North Indian Gravies", "South Indian Specials", "Jeera Rice / Biryani", "Bread Basket"],
      },
      {
        title: "Optional Non-Veg Additions",
        items: ["Chicken Starter", "Mutton Curry", "Fish Fry", "Chicken Biryani"],
      },
      {
        title: "Desserts & Beverage",
        items: ["Sweets Counter", "Ice Cream", "Fruit Custard", "Juice / Mocktail Station"],
      },
    ],
    menuPage: "menu/premium-package-menu.html",
    menuGroups: [
      {
        title: "Premium Veg Highlights",
        description: "A richer vegetarian menu direction with more variety, live counters, and polished presentation.",
        images: [
          { slug: "veg-package", image: "veg package/WhatsApp Image 2026-05-05 at 2.19.05 PM.jpeg", label: "Premium veg buffet" },
          { slug: "veg-package", image: "veg package/WhatsApp Image 2026-05-05 at 2.47.29 PM.jpeg", label: "Curated veg package" },
          { slug: "veg-menu", image: "veg menu/WhatsApp Image 2026-05-05 at 4.15.45 PM.jpeg", label: "Veg menu card" },
        ],
      },
      {
        title: "Premium Non-Veg Highlights",
        description: "Focused non-veg additions that sit well alongside premium veg service for mixed guest groups.",
        images: [
          { slug: "non-veg-menu", image: "non veg menu/WhatsApp Image 2026-05-05 at 3.27.43 PM.jpeg", label: "Non-veg menu card" },
          { slug: "non-veg-menu", image: "non veg menu/WhatsApp Image 2026-05-05 at 3.39.43 PM.jpeg", label: "Signature non-veg options" },
        ],
      },
    ],
  },
  {
    slug: "luxury-package",
    title: "Luxury Package",
    label: "Signature",
    price: "Rs. 1,50,000 Onwards",
    image: "banner images/luxury image.jpeg",
    description:
      "A signature end-to-end package for grand celebrations, combining planning, premium catering, media coverage, live counters, and guest logistics into one elevated event experience.",
    features: [
      "Full Event Planning",
      "Multi-cuisine Catering",
      "Photography & Videography",
      "Live Counters",
      "Travel & Accommodation",
      "Designed for grand wedding experiences",
    ],
    guestFit: "Best for large-format wedding and celebration hosting",
    bestFor: "Grand weddings, receptions, high-guest-count functions, and signature hosted events",
    menuFormat: "Multi-cuisine spread with live counters, premium desserts, and fuller service layers",
    coordinationLevel: "End-to-end planning with guest logistics and premium support teams",
    signatureEdge: "Most complete package for hosts who want one coordinated event partner",
    menuSections: [
      {
        title: "Welcome & Signature Counters",
        items: ["Mocktail Bar", "Chaat Counter", "Live Tandoor", "Live Dosa / Italian Counter", "Dessert Studio"],
      },
      {
        title: "Grand Veg Selection",
        items: ["South Indian Feast", "North Indian Premium Gravies", "Pulao / Fried Rice", "Roti / Naan Variety", "Curated Salads"],
      },
      {
        title: "Signature Non-Veg Spread",
        items: ["Chicken Starters", "Mutton Specialty", "Fish / Grill Counter", "Signature Biryani", "Chef Specials"],
      },
      {
        title: "Desserts & Finale",
        items: ["Traditional Sweets", "Continental Desserts", "Ice Cream Counter", "Fruit Bar", "Late Night Beverage Service"],
      },
    ],
    menuPage: "menu/luxury-package-menu.html",
    menuGroups: [
      {
        title: "Luxury Veg Highlights",
        description: "Grand-format vegetarian service with broader selection, stronger presentation, and event-ready scale.",
        images: [
          { slug: "veg-package", image: "veg package/WhatsApp Image 2026-05-05 at 3.04.09 PM.jpeg", label: "Luxury veg buffet" },
          { slug: "veg-package", image: "veg package/WhatsApp Image 2026-05-05 at 3.05.43 PM.jpeg", label: "Premium service plating" },
          { slug: "veg-menu", image: "veg menu/WhatsApp Image 2026-05-05 at 4.18.20 PM.jpeg", label: "Veg menu card" },
        ],
      },
      {
        title: "Luxury Non-Veg Highlights",
        description: "The strongest non-veg options for larger celebrations, receptions, and full-scale premium dining.",
        images: [
          { slug: "non-veg-package", image: "non veg packge/WhatsApp Image 2026-05-05 at 1.50.42 PM.jpeg", label: "Luxury non-veg buffet" },
          { slug: "non-veg-package", image: "non veg packge/file_00000000d3247208810279861bf226d3.png", label: "Signature non-veg package" },
          { slug: "non-veg-menu", image: "non veg menu/WhatsApp Image 2026-05-05 at 3.50.28 PM.jpeg", label: "Non-veg menu card" },
        ],
      },
    ],
  },
];

const menuCollections = [
  {
    slug: "veg-package",
    title: "Veg Package",
    category: "Package",
    heroImage: "banner images/veg package.jpeg",
    cardImage: "veg package/WhatsApp Image 2026-05-05 at 2.02.32 PM.jpeg",
    short: "Complete vegetarian event catering packages designed for weddings, family functions, and corporate gatherings.",
    intro: "Our veg package combines menu planning, buffet structuring, live counters, and guest-friendly service flow into one coordinated vegetarian experience.",
    detail: "It works well for hosts who want a polished package instead of building every food element separately, while still keeping the menu flexible around guest count, timing, and event format.",
    galleryImages: [
      "veg package/WhatsApp Image 2026-05-05 at 2.00.18 PM.jpeg",
      "veg package/WhatsApp Image 2026-05-05 at 2.02.32 PM.jpeg",
      "veg package/WhatsApp Image 2026-05-05 at 2.03.20 PM.jpeg",
      "veg package/WhatsApp Image 2026-05-05 at 2.04.57 PM.jpeg",
      "veg package/WhatsApp Image 2026-05-05 at 2.12.07 PM.jpeg",
      "veg package/WhatsApp Image 2026-05-05 at 2.12.14 PM.jpeg",
      "veg package/WhatsApp Image 2026-05-05 at 2.16.24 PM.jpeg",
      "veg package/WhatsApp Image 2026-05-05 at 2.19.05 PM.jpeg",
      "veg package/WhatsApp Image 2026-05-05 at 2.41.21 PM.jpeg",
      "veg package/WhatsApp Image 2026-05-05 at 2.44.39 PM.jpeg",
      "veg package/WhatsApp Image 2026-05-05 at 2.47.29 PM.jpeg",
      "veg package/WhatsApp Image 2026-05-05 at 2.50.15 PM.jpeg",
      "veg package/WhatsApp Image 2026-05-05 at 3.04.09 PM.jpeg",
      "veg package/WhatsApp Image 2026-05-05 at 3.05.43 PM.jpeg",
    ],
    highlights: ["Breakfast, lunch, high-tea, and dinner combinations", "South Indian, North Indian, and festive specialities", "Service layout guidance for smooth guest movement"],
  },
  {
    slug: "non-veg-package",
    title: "Non Veg Package",
    category: "Package",
    heroImage: "banner images/non veg package.jpeg",
    cardImage: "non veg packge/WhatsApp Image 2026-05-05 at 1.49.26 PM.jpeg",
    short: "Curated non-vegetarian catering packages with balanced menu planning, presentation, and event-ready execution.",
    intro: "Our non veg package is built for celebrations that need variety, generous portions, and a structured food experience without losing visual polish.",
    detail: "Menus can be adapted for wedding events, receptions, private functions, and business gatherings with a practical mix of signature mains, sides, starters, and desserts.",
    galleryImages: [
      "non veg packge/file_00000000d3247208810279861bf226d3.png",
      "non veg packge/WhatsApp Image 2026-05-05 at 1.49.26 PM.jpeg",
      "non veg packge/WhatsApp Image 2026-05-05 at 1.50.02 PM.jpeg",
      "non veg packge/WhatsApp Image 2026-05-05 at 1.50.03 PM.jpeg",
      "non veg packge/WhatsApp Image 2026-05-05 at 1.50.16 PM.jpeg",
      "non veg packge/WhatsApp Image 2026-05-05 at 1.50.42 PM.jpeg",
    ],
    highlights: ["Signature biryani, starters, curries, and grills", "Balanced menu plans for mixed guest groups", "Buffet setup and service rhythm aligned to event timings"],
  },
  {
    slug: "veg-menu",
    title: "Veg Menu",
    category: "Menu Item",
    heroImage: "banner images/veg package.jpeg",
    cardImage: "veg menu/WhatsApp Image 2026-05-05 at 4.13.21 PM.jpeg",
    short: "Vegetarian menu selections with regional favorites, live counters, sweets, and guest-friendly meal pacing.",
    intro: "Our veg menu page gives hosts a quick way to explore the kinds of vegetarian dishes, formats, and service combinations we commonly plan.",
    detail: "You can use this as a starting point for weddings, poojas, engagement functions, family celebrations, or corporate events that need a generous vegetarian spread.",
    galleryImages: [
      "veg menu/WhatsApp Image 2026-05-05 at 3.41.35 PM.jpeg",
      "veg menu/WhatsApp Image 2026-05-05 at 3.42.53 PM.jpeg",
      "veg menu/WhatsApp Image 2026-05-05 at 3.44.35 PM.jpeg",
      "veg menu/WhatsApp Image 2026-05-05 at 3.50.28 PM.jpeg",
      "veg menu/WhatsApp Image 2026-05-05 at 3.55.58 PM.jpeg",
      "veg menu/WhatsApp Image 2026-05-05 at 4.13.21 PM.jpeg",
      "veg menu/WhatsApp Image 2026-05-05 at 4.13.54 PM.jpeg",
      "veg menu/WhatsApp Image 2026-05-05 at 4.15.45 PM.jpeg",
      "veg menu/WhatsApp Image 2026-05-05 at 4.18.20 PM.jpeg",
      "veg menu/WhatsApp Image 2026-05-05 at 4.19.38 PM.jpeg",
    ],
    highlights: ["South Indian breakfast and traditional meal spreads", "North Indian mains, breads, chaats, and live counters", "Desserts, sweets, and curated add-ons"],
  },
  {
    slug: "non-veg-menu",
    title: "Non Veg Menu",
    category: "Menu Item",
    heroImage: "banner images/non veg package.jpeg",
    cardImage: "non veg menu/WhatsApp Image 2026-05-05 at 3.27.36 PM.jpeg",
    short: "Non-vegetarian menu selections with starters, mains, rice dishes, grills, and balanced event buffet planning.",
    intro: "Our non veg menu page highlights the type of signature non-vegetarian options we can structure for larger celebrations and hosted gatherings.",
    detail: "It is intended for clients comparing menu direction before finalizing a package, guest count, or event-specific service style.",
    galleryImages: [
      "non veg menu/WhatsApp Image 2026-05-05 at 3.27.36 PM.jpeg",
      "non veg menu/WhatsApp Image 2026-05-05 at 3.27.43 PM.jpeg",
      "non veg menu/WhatsApp Image 2026-05-05 at 3.33.31 PM.jpeg",
      "non veg menu/WhatsApp Image 2026-05-05 at 3.34.58 PM.jpeg",
      "non veg menu/WhatsApp Image 2026-05-05 at 3.39.43 PM.jpeg",
      "non veg menu/WhatsApp Image 2026-05-05 at 3.41.35 PM.jpeg",
      "non veg menu/WhatsApp Image 2026-05-05 at 3.42.53 PM.jpeg",
      "non veg menu/WhatsApp Image 2026-05-05 at 3.44.35 PM.jpeg",
      "non veg menu/WhatsApp Image 2026-05-05 at 3.50.28 PM.jpeg",
      "non veg menu/WhatsApp Image 2026-05-05 at 3.55.58 PM.jpeg",
    ],
    highlights: ["Starters, curries, biryani, and regional mains", "Buffet and plated combinations for different event formats", "Custom balancing for mixed veg and non-veg audiences"],
  },
];

const whatsappIcon = `
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M20 11.5a8 8 0 0 1-11.76 7.05L4 20l1.55-4.04A8 8 0 1 1 20 11.5Z"></path>
    <path d="M8.9 9.25c.2-.45.42-.46.61-.47h.52c.17 0 .41.06.53.34.13.28.46 1.1.5 1.18.04.08.07.19.01.3-.06.12-.1.19-.2.29-.1.1-.21.22-.3.29-.1.08-.2.18-.08.36.12.19.55.9 1.18 1.45.81.72 1.49.95 1.7 1.06.21.11.34.09.47-.05.13-.14.54-.63.68-.84.14-.21.29-.18.49-.11.2.07 1.28.6 1.5.71.22.11.36.16.41.25.05.09.05.52-.12 1.01-.17.49-.98.94-1.34.98-.35.04-.79.06-1.27-.1-.29-.1-.66-.22-1.14-.42-2.01-.87-3.32-2.92-3.42-3.06-.1-.14-.81-1.08-.81-2.07 0-.99.52-1.48.7-1.68Z"></path>
  </svg>
`;

const phoneIcon = `
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.08 4.18 2 2 0 0 1 4.06 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.62a2 2 0 0 1-.45 2.11L8 9.91a16 16 0 0 0 6.09 6.09l1.46-1.23a2 2 0 0 1 2.11-.45c.84.29 1.72.5 2.62.62A2 2 0 0 1 22 16.92Z"></path>
  </svg>
`;

const mapsIcon = `
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 21s-6-5.33-6-11a6 6 0 1 1 12 0c0 5.67-6 11-6 11Z"></path>
    <circle cx="12" cy="10" r="2.5"></circle>
  </svg>
`;

const searchIcon = `
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="11" cy="11" r="6.5"></circle>
    <path d="M16 16l4.5 4.5"></path>
  </svg>
`;

const assistantIcon = `
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 3c4.97 0 9 3.58 9 8 0 1.84-.71 3.53-1.91 4.9L20 21l-5.24-2.08A10.4 10.4 0 0 1 12 19c-4.97 0-9-3.58-9-8s4.03-8 9-8Z"></path>
    <circle cx="9" cy="11" r="1"></circle>
    <circle cx="15" cy="11" r="1"></circle>
    <path d="M8.5 14.25c1.05.85 2.15 1.25 3.5 1.25s2.45-.4 3.5-1.25"></path>
  </svg>
`;

const body = document.body;
const pageType = body.dataset.page || "home";
const basePath = body.dataset.basePath || "";
const currentServiceSlug = body.dataset.serviceSlug || "";
const currentMenuSlug = body.dataset.menuSlug || "";
const currentPackageMenuSlug = body.dataset.packageMenuSlug || "";

const resolvePath = (path) => (/^(?:[a-z]+:)?\/\//i.test(path) ? path : `${basePath}${path}`);

const siteHeader = document.getElementById("site-header");
const siteFooter = document.getElementById("site-footer");

const serviceTitles = services.map((item) => item.title);
const packageTitles = packagePlans.map((item) => `${item.title} (${item.price})`);
const assistantQuickPrompts = [
  "Show package options",
  "What catering menus do you offer?",
  "Which events do you handle?",
  "How do I contact your team?",
  "Connect me with your team",
];
const assistantLeadSteps = [
  {
    key: "name",
    question: "Please share your name.",
    validate: (value) => value.length >= 2,
    error: "Please enter a valid name so our coordinator can address you properly.",
  },
  {
    key: "phone",
    question: "Please share your phone number.",
    validate: (value) => /^\d{10}$/.test(value.replace(/\D/g, "")),
    normalize: (value) => value.replace(/\D/g, ""),
    error: "Please enter a valid 10-digit phone number.",
  },
  {
    key: "eventType",
    question: "What type of event are you planning? For example: wedding, reception, corporate event, birthday.",
    validate: (value) => value.length >= 3,
    error: "Please share the event type so we can assign the right coordinator.",
  },
  {
    key: "guestCount",
    question: "Approx how many guests are you expecting?",
    validate: (value) => value.length >= 1,
    error: "Please share an approximate guest count.",
  },
  {
    key: "eventDate",
    question: "What is the event date or expected month?",
    validate: (value) => value.length >= 3,
    error: "Please share the event date or expected month.",
  },
  {
    key: "need",
    question: "What do you need help with most? You can mention catering, decor, package selection, or full event planning.",
    validate: (value) => value.length >= 3,
    error: "Please briefly tell us what support you need.",
  },
];
const assistantKeywordResponses = [
  {
    keywords: ["package", "price", "pricing", "cost", "budget"],
    answer: `We currently offer ${packageTitles.join(", ")}. If you tell me your guest count and event type, I can also help you choose the best fit.`,
  },
  {
    keywords: ["menu", "veg", "vegetarian", "non veg", "non-veg", "food", "catering"],
    answer:
      "We provide veg and non-veg multi-cuisine catering, including South Indian, North Indian, live counters, desserts, buffet planning, and event-specific meal flow.",
  },
  {
    keywords: ["service", "services", "offer"],
    answer: `Our main services include ${serviceTitles.slice(0, 6).join(", ")}, and more. We handle both food and event-side coordination depending on what you need.`,
  },
  {
    keywords: ["event", "wedding", "reception", "birthday", "corporate", "engagement"],
    answer:
      "We support weddings, pre-wedding functions, receptions, naming ceremonies, house warmings, birthdays, family gatherings, and corporate events.",
  },
  {
    keywords: ["area", "location", "bengaluru", "address", "where"],
    answer: `We are based at ${contactConfig.addressLines.join(" ")} and serve ${contactConfig.serviceAreas.join(", ")}.`,
  },
  {
    keywords: ["phone", "call", "contact", "email", "whatsapp"],
    answer: `You can call ${contactConfig.phones[0]}, reach us on WhatsApp, or email ${contactConfig.email}. If you want, I can collect your details and connect you with our team now.`,
  },
  {
    keywords: ["time", "timing", "available", "hours"],
    answer: `${contactConfig.businessHours[0]}. ${contactConfig.businessHours[1]}.`,
  },
];

const getNavHref = (anchor) => (pageType === "home" ? anchor : `${resolvePath("index.html")}${anchor}`);

const buildSearchDataset = () => {
  const menuItems = [
    { title: "South Indian Catering", url: resolvePath("menu/veg-menu.html"), keywords: "idli dosa vada breakfast traditional meal" },
    { title: "North Indian Catering", url: resolvePath("menu/veg-menu.html"), keywords: "paneer roti naan curry festive buffet" },
    { title: "Veg Catering", url: resolvePath("menu/veg-menu.html"), keywords: "vegetarian food buffet meals" },
    { title: "Non-Veg Catering", url: resolvePath("menu/non-veg-menu.html"), keywords: "chicken mutton fish biryani grills" },
    { title: "Live Counters", url: resolvePath("menu/veg-menu.html"), keywords: "chaat dosa pasta live station" },
    { title: "Desserts & Sweets", url: resolvePath("menu/veg-menu.html"), keywords: "dessert sweet payasam gulab jamun" },
    { title: "Buffet Menus", url: resolvePath("menu/veg-package.html"), keywords: "buffet spread event dining" },
  ];

  return [
    ...services.map((service) => ({
      title: service.title,
      category: "Services",
      url: resolvePath(`services/${service.slug}.html`),
      keywords: `${service.short} ${service.includes.join(" ")}`,
    })),
    ...menuCollections.map((item) => ({
      title: item.title,
      category: item.category === "Package" ? "Packages" : "Menu Items",
      url: resolvePath(`menu/${item.slug}.html`),
      keywords: `${item.short} ${item.highlights.join(" ")}`,
    })),
    ...menuItems.map((item) => ({
      title: item.title,
      category: "Menu Items",
      url: item.url,
      keywords: item.keywords,
    })),
  ].map((item) => ({
    ...item,
    searchText: `${item.title} ${item.category} ${item.keywords || ""}`.toLowerCase(),
  }));
};

const searchDataset = buildSearchDataset();

const getSearchMarkup = () => `
  <div class="site-search" data-search-root>
    <button class="site-search-toggle" type="button" aria-expanded="false" aria-label="Open search">
      <span class="site-search-toggle-icon" aria-hidden="true">${searchIcon}</span>
      <span class="site-search-toggle-text">Search menu and services</span>
        <img class="site-search-toggle-logo" src="${resolvePath("logo.jpeg")}" alt="">
    </button>
    <div class="site-search-overlay" hidden>
      <button class="site-search-backdrop" type="button" tabindex="-1" aria-hidden="true"></button>
      <div class="site-search-panel" role="dialog" aria-modal="true" aria-label="Site search">
        <button class="site-search-close" type="button" aria-label="Close search">
          <span></span>
          <span></span>
        </button>
        <div class="site-search-shell">
          <span class="site-search-icon" aria-hidden="true">${searchIcon}</span>
          <input
            class="site-search-input"
            type="search"
            placeholder="Search menu and servicesâ€¦"
            autocomplete="off"
            spellcheck="false"
            aria-label="Search menu and services"
            aria-autocomplete="list"
            aria-expanded="false"
          >
        </div>
        <div class="site-search-meta">
          <span>Categories: Menu Items, Services</span>
          <span class="site-search-enter-hint">Press Enter to open the top result</span>
        </div>
        <div class="site-search-dropdown" role="listbox"></div>
      </div>
    </div>
  </div>
`;

const renderHeader = () => {
  if (!siteHeader) {
    return;
  }

  const serviceLinks = services
    .reduce((markup, service) => {
      markup[service.slug] = {
        href: resolvePath(`services/${service.slug}.html`),
        currentClass: currentServiceSlug === service.slug ? "is-current" : "",
        title: service.title,
      };
      return markup;
    }, {});

  const groupedServiceLinks = serviceMenuGroups
    .map((group) => {
      const links = group.slugs
        .map((slug) => serviceLinks[slug])
        .filter(Boolean)
        .map((item) => `<a class="${item.currentClass}" href="${item.href}">${item.title}</a>`)
        .join("");

      return `
        <div class="submenu-group">
          <span class="submenu-label">${group.label}</span>
          ${links}
        </div>
      `;
    })
    .join("");

  const menuLinks = menuCollections
    .map((item) => {
      const href = resolvePath(`menu/${item.slug}.html`);
      const currentClass = currentMenuSlug === item.slug ? "is-current" : "";
      return `<a class="${currentClass}" href="${href}">${item.title}</a>`;
    })
    .join("");

  siteHeader.innerHTML = `
    <header class="site-header" id="top">
      <div class="container nav-shell">
        <a class="brand" href="${resolvePath("index.html")}" aria-label="CS Spice of India home">
            <img class="brand-logo" src="${resolvePath("logo.jpeg")}" alt="CS Spice of India logo">
          <span class="brand-copy">
            <strong>CS Spice of India</strong>
            <span>Catering & Event Management</span>
          </span>
        </a>

        <nav class="site-nav" id="site-nav" aria-label="Primary navigation">
          <div class="site-nav-mobile-head">
            <div class="site-nav-mobile-copy">
              <span class="site-nav-kicker">Navigation</span>
              <strong>Explore menus and services</strong>
            </div>
            <button class="site-nav-close" type="button" aria-label="Close navigation">
              <span></span>
              <span></span>
            </button>
          </div>
          <div class="nav-item ${pageType === "home" ? "is-current" : ""}">
            <a class="nav-link" href="${resolvePath("index.html")}">Home</a>
          </div>
          <div class="nav-item">
            <a class="nav-link" href="${getNavHref("#about")}">About</a>
          </div>
          <div class="nav-item has-dropdown ${pageType === "menu" ? "is-current" : ""}">
            <a class="nav-link dropdown-trigger" href="${resolvePath("menu/veg-menu.html")}">Menu</a>
            <div class="submenu submenu-simple">${menuLinks}</div>
          </div>
          <div class="nav-item has-dropdown ${pageType === "service" ? "is-current" : ""}">
            <a class="nav-link dropdown-trigger" href="${getNavHref("#services")}">Services</a>
            <div class="submenu">${groupedServiceLinks}</div>
          </div>
          <div class="nav-item">
            <a class="nav-link" href="${getNavHref("#contact")}">Contact</a>
          </div>
          <div class="site-nav-mobile-card">
            <p>Need help planning your event menu?</p>
            <div class="site-nav-mobile-actions">
              <a class="button button-primary" href="${contactConfig.whatsapp}" target="_blank" rel="noreferrer">WhatsApp</a>
              <a class="button button-secondary" href="tel:+91${contactConfig.phones[0]}">Call Us</a>
            </div>
          </div>
        </nav>
        <button class="site-nav-backdrop" type="button" aria-hidden="true" tabindex="-1"></button>

        <div class="nav-utility">
          ${getSearchMarkup()}
          <button class="nav-toggle" aria-expanded="false" aria-controls="site-nav" aria-label="Toggle navigation">
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  `;
};

const renderFooter = () => {
  if (!siteFooter) {
    return;
  }

  const mapLink = "https://www.google.com/maps/place/12%C2%B059'09.0%22N+77%C2%B032'32.1%22E/@12.9858396,77.5396606,851m/data=!3m2!1e3!4b1!4m4!3m3!8m2!3d12.9858396!4d77.5422355?entry=tts&g_ep=EgoyMDI2MDQyOS4wIPu8ASoASAFQAw%3D%3D&skid=2322842d-f19b-4281-bead-77c0b08021c5";
  const footerCredit = "© 2026 All Rights Reserved CS Spice of India | Developed by Arukien Technologies";

  siteFooter.innerHTML = `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-panel">
          <div class="footer-copy">
            <div class="footer-brand-head">
              <img class="footer-logo" src="${resolvePath("logo.jpeg")}" alt="CS Spice of India logo">
              <div class="footer-brand-copy">
                <strong>CS Spice of India</strong>
                <span>Catering & Event Management</span>
              </div>
            </div>
            <h3>About Us</h3>
            <p>
              With years of experience in catering and event management, CS Spice of India creates memorable celebrations
              with curated menus, dependable coordination, and guest-focused service across Bengaluru.
            </p>
          </div>
          <div class="footer-col">
            <h3>Quick Links</h3>
            <a href="${resolvePath("index.html")}">Home</a>
            <a href="${getNavHref("#about")}">About</a>
            <a href="${getNavHref("#gallery")}">Gallery</a>
            <a href="${getNavHref("#contact")}">Contact Us</a>
          </div>
          <div class="footer-col footer-map-col">
            <h3>Location Map</h3>
            <div class="footer-map-frame">
              <iframe
                title="CS Spice of India location map"
                src="https://www.google.com/maps?q=12.9858396,77.5422355&z=17&output=embed"
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                allowfullscreen
              ></iframe>
            </div>
          </div>
          <div class="footer-col footer-contact-col">
            <h3>Address</h3>
            <div class="footer-contact-lines">
              <p>${contactConfig.addressLines[0]}</p>
              <p>${contactConfig.addressLines[1]}</p>
              <p>${contactConfig.addressLines[2]}</p>
              <a href="tel:+91${contactConfig.phones[0]}">Number: +91 ${contactConfig.phones[0]}</a>
              <a href="tel:+91${contactConfig.phones[1]}">Number: +91 ${contactConfig.phones[1]}</a>
              <a href="mailto:${contactConfig.email}">Email: ${contactConfig.email}</a>
            </div>
            <div class="footer-socials">
              <a href="${contactConfig.whatsapp}" target="_blank" rel="noreferrer" aria-label="WhatsApp">${whatsappIcon}</a>
              <a href="${mapLink}" target="_blank" rel="noreferrer" aria-label="Google Maps">${mapsIcon}</a>
              <a href="tel:+91${contactConfig.phones[0]}" aria-label="Call">${phoneIcon}</a>
            </div>
          </div>
        </div>
        <p class="footer-credit">${footerCredit}</p>
      </div>
    </footer>
  `;
};

const renderFloatingActions = () => {
  const existing = document.querySelector(".floating-actions");

  if (existing) {
    existing.remove();
  }

  const wrapper = document.createElement("div");
  wrapper.className = "floating-actions";
  wrapper.setAttribute("aria-label", "Quick contact links");
  wrapper.innerHTML = `
    <a
      class="floating-button floating-whatsapp"
      href="${contactConfig.whatsapp}"
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
    >${whatsappIcon}</a>
    <a class="floating-button floating-call" href="tel:+91${contactConfig.phones[0]}" aria-label="Call us">${phoneIcon}</a>
  `;
  document.body.appendChild(wrapper);
};

const renderChatAssistant = () => {
  const existing = document.querySelector(".chat-assistant");

  if (existing) {
    existing.remove();
  }

  const wrapper = document.createElement("section");
  wrapper.className = "chat-assistant";
  wrapper.innerHTML = `
    <button class="chat-assistant-toggle" type="button" aria-expanded="false" aria-controls="chat-assistant-panel">
      <span class="chat-assistant-toggle-icon" aria-hidden="true">${assistantIcon}</span>
    </button>
    <section class="chat-assistant-panel" id="chat-assistant-panel" hidden>
      <div class="chat-assistant-head">
        <div class="chat-assistant-title">
          <span class="chat-assistant-status">Live help available</span>
          <strong>CS Assistant</strong>
          <span>Quick answers and team handoff</span>
        </div>
        <button class="chat-assistant-close" type="button" aria-label="Close assistant">
          <span></span>
          <span></span>
        </button>
      </div>
      <div class="chat-assistant-messages" aria-live="polite"></div>
      <div class="chat-assistant-quick-actions">
        ${assistantQuickPrompts
          .map((item) => `<button class="chat-chip" type="button" data-chat-prompt="${item}">${item}</button>`)
          .join("")}
      </div>
      <form class="chat-assistant-form">
        <input class="chat-assistant-input" name="message" type="text" placeholder="Ask about packages, menus, or your event" autocomplete="off">
        <button class="chat-assistant-send" type="submit">Send</button>
      </form>
    </section>
  `;
  document.body.appendChild(wrapper);
};

const renderServiceGrid = () => {
  const grid = document.getElementById("service-grid");

  if (!grid) {
    return;
  }

  grid.innerHTML = services
    .map(
      (service, index) => `
        <a class="service-card" href="${resolvePath(`services/${service.slug}.html`)}" aria-label="${service.title}">
          <img src="${service.homeCardImage || service.cardImage}" alt="${service.title}">
          <div class="service-card-body">
            <div class="service-card-head">
              <h3>${service.title}</h3>
              <span class="service-index">${String(index + 1).padStart(2, "0")}</span>
            </div>
            <p>${service.short}</p>
            <span>View details</span>
          </div>
        </a>
      `
    )
    .join("");
};

const initServiceCarousel = () => {
  const grid = document.getElementById("service-grid");
  const controls = document.querySelectorAll("[data-service-scroll]");

  if (!grid || !controls.length) {
    return;
  }

  const scrollAmount = () => {
    const firstCard = grid.querySelector(".service-card");
    return firstCard ? firstCard.getBoundingClientRect().width + 16 : 266;
  };

  controls.forEach((control) => {
    control.addEventListener("click", () => {
      const direction = control.getAttribute("data-service-scroll");
      const amount = scrollAmount();
      grid.scrollBy({
        left: direction === "next" ? amount : -amount,
        behavior: "smooth",
      });
    });
  });
};

const initDetailCarousel = () => {
  const grid = document.querySelector(".detail-points-carousel");
  const controls = document.querySelectorAll("[data-detail-scroll]");

  if (!grid || !controls.length) {
    return;
  }

  const scrollAmount = () => {
    const firstCard = grid.querySelector("li");
    return firstCard ? firstCard.getBoundingClientRect().width + 16 : 280;
  };

  controls.forEach((control) => {
    control.addEventListener("click", () => {
      const direction = control.getAttribute("data-detail-scroll");
      const amount = scrollAmount();
      grid.scrollBy({
        left: direction === "next" ? amount : -amount,
        behavior: "smooth",
      });
    });
  });
};

const initGalleryCarousel = () => {
  const grid = document.querySelector(".gallery-grid");
  const controls = document.querySelectorAll("[data-gallery-scroll]");

  if (!grid || !controls.length) {
    return;
  }

  const scrollAmount = () => {
    const firstCard = grid.querySelector(".gallery-card");
    return firstCard ? firstCard.getBoundingClientRect().width + 14 : 274;
  };

  controls.forEach((control) => {
    control.addEventListener("click", () => {
      const direction = control.getAttribute("data-gallery-scroll");
      const amount = scrollAmount();
      grid.scrollBy({
        left: direction === "next" ? amount : -amount,
        behavior: "smooth",
      });
    });
  });
};

const initAboutCarousel = () => {
  const grid = document.getElementById("about-feature-grid");

  if (!grid) {
    return;
  }

  const getCardWidth = () => {
    const firstCard = grid.querySelector(".feature-card");
    return firstCard ? firstCard.getBoundingClientRect().width + 16 : 296;
  };

  const scrollNext = () => {
    const amount = getCardWidth();
    const maxScrollLeft = Math.max(0, grid.scrollWidth - grid.clientWidth);
    const nearEnd = grid.scrollLeft + amount >= maxScrollLeft - 8;

    if (nearEnd) {
      grid.scrollTo({
        left: 0,
        behavior: "smooth",
      });
      return;
    }

    grid.scrollBy({
      left: amount,
      behavior: "smooth",
    });
  };

  let intervalId = window.setInterval(scrollNext, 2000);

  const restartAutoSlide = () => {
    window.clearInterval(intervalId);
    intervalId = window.setInterval(scrollNext, 2000);
  };

  grid.addEventListener("mouseenter", () => {
    window.clearInterval(intervalId);
  });

  grid.addEventListener("mouseleave", restartAutoSlide);
  grid.addEventListener("touchstart", () => {
    window.clearInterval(intervalId);
  }, { passive: true });
  grid.addEventListener("touchend", restartAutoSlide, { passive: true });
};

const bookingSectionMarkup = (heading, copy, tag = "Book Your Event") => `
  <section class="section booking-shell" id="booking">
    <div class="container">
      <div class="booking-card">
        <div class="booking-copy">
          <p class="section-tag">${tag}</p>
          <h2>${heading}</h2>
          <p>${copy}</p>
          <div class="booking-points">
            <span>Share your event type, guest count, preferred date, and required services.</span>
            <span>Submitting the form opens WhatsApp with your details prefilled for faster coordination.</span>
          </div>
        </div>
        <form class="booking-form" data-whatsapp-form>
          <div class="booking-grid">
            <div class="booking-field">
              <label for="booking-name">Name</label>
              <input id="booking-name" name="name" type="text" placeholder="Your name" required>
            </div>
            <div class="booking-field">
              <label for="booking-phone">Phone</label>
              <input id="booking-phone" name="phone" type="tel" placeholder="Phone number" required>
            </div>
            <div class="booking-field">
              <label for="booking-service">Service</label>
              <select id="booking-service" name="service" required>
                <option value="">Select a service</option>
                ${services.map((service) => `<option value="${service.title}">${service.title}</option>`).join("")}
                <option value="Custom Requirement">Custom Requirement</option>
              </select>
            </div>
            <div class="booking-field">
              <label for="booking-package">Package</label>
              <select id="booking-package" name="package">
                <option value="">Select a package</option>
                <option value="Basic Package">Basic Package</option>
                <option value="Premium Package">Premium Package</option>
                <option value="Luxury Package">Luxury Package</option>
              </select>
            </div>
            <div class="booking-field">
              <label for="booking-guests">Guests</label>
              <input id="booking-guests" name="guests" type="text" placeholder="Approx guest count">
            </div>
            <div class="booking-field">
              <label for="booking-date">Event Date</label>
              <input id="booking-date" name="date" type="date">
            </div>
            <div class="booking-field booking-field-full">
              <label for="booking-venue">Venue</label>
              <input id="booking-venue" name="venue" type="text" placeholder="Venue or area">
            </div>
          </div>
          <div class="booking-field">
            <label for="booking-message">Event Details</label>
            <textarea id="booking-message" name="message" placeholder="Function type, veg or non-veg, budget, timing, or anything else you'd like us to know"></textarea>
          </div>
          <button class="button button-primary" type="submit">Book Your Service</button>
        </form>
      </div>
    </div>
  </section>
`;

const serviceFaqMarkup = (service) => {
  const cleanTitle = service.title.replace(/\s*\([^)]*\)\s*/g, "").trim();
  const questions = [
    {
      question: `What does ${cleanTitle.toLowerCase()} include?`,
      answer: `${service.includes.join(", ")}.`,
    },
    {
      question: `Why choose CS Spice of India for ${cleanTitle.toLowerCase()}?`,
      answer: service.detail,
    },
    {
      question: "Can this service be customized for my event?",
      answer: `Yes. We tailor ${cleanTitle.toLowerCase()} based on your event type, guest count, venue, and overall celebration requirements.`,
    },
  ];

  return questions
    .map(
      (item, index) => `
        <details class="service-simple-faq-item"${index === 0 ? " open" : ""}>
          <summary>${item.question}</summary>
          <p>${item.answer}</p>
        </details>
      `
    )
    .join("");
};

const simpleServiceCtaMarkup = (service) => `
  <section class="section service-simple-cta-section">
    <div class="container">
      <div class="service-simple-cta">
        <h2>Book Your ${service.title} Today</h2>
        <p>Contact CS Spice of India to make your event memorable with clean planning and dependable service.</p>
        <div class="service-simple-cta-actions">
          <a class="button button-primary" href="${contactConfig.whatsapp}" target="_blank" rel="noreferrer">Get a Free Quote</a>
          <a class="button button-secondary" href="tel:+91${contactConfig.phones[0]}">Call Now</a>
        </div>
      </div>
    </div>
  </section>
`;

const renderBookingSection = () => {
  const root = document.getElementById("booking-section");

  if (!root) {
    return;
  }

  const service = services.find((item) => item.slug === currentServiceSlug);
  const heading =
    pageType === "service" && service
      ? `Book ${service.title} with a quick WhatsApp request.`
      : "Book catering and event services with a quick WhatsApp request.";
  const copy =
    pageType === "service" && service
      ? `Tell us what you need for ${service.title.toLowerCase()}, and we will continue the conversation on WhatsApp with your event requirements already filled in.`
      : "Use this short booking form to share your celebration details, and we will open WhatsApp with everything prefilled for a faster response.";

  root.innerHTML = bookingSectionMarkup(heading, copy);
};

const renderServicePage = () => {
  const root = document.getElementById("service-page-root");

  if (!root) {
    return;
  }

  const service = services.find((item) => item.slug === currentServiceSlug);

  if (!service) {
    root.innerHTML = `
      <section class="section">
        <div class="container">
          <div class="service-detail-card">
            <div class="detail-copy">
              <h2>Service not found</h2>
              <p>The requested service page could not be loaded.</p>
            </div>
          </div>
        </div>
      </section>
    `;
    return;
  }

  const detailPoints = service.bullets
    .map(
      ([title, copy]) => `
        <li>
          <strong>${title}</strong>
          <p>${copy}</p>
        </li>
      `
    )
    .join("");

  const includes = service.includes.map((item) => `<li>${item}</li>`).join("");
  const serviceHighlights = service.bullets
    .map(([title, copy]) => `<li><strong>${title}</strong><br>${copy}</li>`)
    .join("");
  const relatedServices = services
    .filter((item) => item.slug !== service.slug)
    .slice(0, 3)
    .map((item) => `<li><a href="${resolvePath(`services/${item.slug}.html`)}">${item.title}</a></li>`)
    .join("");
  const serviceContact = `
    <div class="service-side-contact">
      <strong>Quick contact</strong>
      <div class="service-side-contact-lines">
        <a href="tel:+918105319860">Phone: 8105319860</a>
        <a href="tel:+919845161212">Phone: 9845161212</a>
        <a href="mailto:${contactConfig.email}">Email: ${contactConfig.email}</a>
        <p>${contactConfig.addressLines[0]}</p>
        <p>${contactConfig.addressLines[1]}</p>
        <p>${contactConfig.addressLines[2]}</p>
      </div>
    </div>
  `;

  root.innerHTML = `
    <section class="hero">
      <div class="container">
        <div class="page-hero">
          <div class="page-hero-media" style="background-image: url('${resolvePath(service.heroImage)}')"></div>
          <div class="page-hero-overlay"></div>
          <div class="page-hero-copy">
            <p class="eyebrow">Service Detail</p>
            <h1>${service.title}</h1>
            <p>${service.short}</p>
            <div class="page-hero-actions">
              <a class="button button-primary" href="${contactConfig.whatsapp}" target="_blank" rel="noreferrer">Book Now</a>
              <a class="button button-secondary" href="${resolvePath("index.html#contact")}">Get Quote</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="service-layout">
          <article class="service-detail-card">
                <img src="${resolvePath(service.cardImage)}" alt="${service.title}">
            <div class="detail-copy">
              <p class="section-tag">Overview</p>
              <h2>Built to keep your event coordinated and guest-ready.</h2>
              <p>${service.intro}</p>
              <p>${service.detail}</p>
              <div class="service-detail-carousel-shell">
                <button class="carousel-control" type="button" data-detail-scroll="prev" aria-label="Scroll service details left">â€¹</button>
                <ul class="detail-points detail-points-carousel">${detailPoints}</ul>
                <button class="carousel-control" type="button" data-detail-scroll="next" aria-label="Scroll service details right">â€º</button>
              </div>
              <div class="service-detail-bridge">
                <div class="service-detail-bridge-line"></div>
                <div class="service-detail-bridge-copy">
                  <p class="service-detail-bridge-tag">Designed for smooth execution</p>
                  <p>Every element is aligned to keep the experience polished, comfortable, and guest-ready from start to finish.</p>
                </div>
                <div class="service-detail-bridge-line"></div>
              </div>
              <div class="service-detail-signature">
                <p class="service-detail-signature-tag">Why it stands out</p>
                <h3>Thoughtful coordination that keeps the experience polished, calm, and guest-ready.</h3>
                <div class="service-detail-signature-metrics" aria-label="Service benefits">
                  <span>Refined presentation</span>
                  <span>Smoother execution</span>
                  <span>Trusted local support</span>
                </div>
              </div>
            </div>
          </article>

          <aside class="service-side-card">
            <p class="section-tag">Includes</p>
            <h3>What this service covers</h3>
            <ul>${includes}</ul>
            <div class="service-side-bottom">
              <div class="service-side-highlight">
                <strong>Service highlights</strong>
                <ul>${serviceHighlights}</ul>
              </div>
              <div class="related-services">
                <strong>Related services</strong>
                <ul class="related-services-list">${relatedServices}</ul>
              </div>
              ${serviceContact}
              <div class="page-hero-actions">
                <a class="button button-primary" href="${contactConfig.whatsapp}" target="_blank" rel="noreferrer">WhatsApp Us</a>
                <a class="button button-secondary" href="tel:+91${contactConfig.phones[0]}">Call Us</a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
    ${bookingSectionMarkup(`Book ${service.title} with a quick WhatsApp request.`, `Tell us what you need for ${service.title.toLowerCase()}, and we will continue the conversation on WhatsApp with your event requirements already filled in.`, "Booking")}
  `;
};

const renderServicePageV2 = () => {
  const root = document.getElementById("service-page-root");

  if (!root) {
    return;
  }

  const service = services.find((item) => item.slug === currentServiceSlug);

  if (!service) {
    root.innerHTML = `
      <section class="section">
        <div class="container">
          <div class="service-detail-card">
            <div class="detail-copy">
              <h2>Service not found</h2>
              <p>The requested service page could not be loaded.</p>
            </div>
          </div>
        </div>
      </section>
    `;
    return;
  }

  const detailPoints = service.bullets
    .map(
      ([title, copy]) => `
        <article class="service-simple-highlight">
          <h3>${title}</h3>
          <p>${copy}</p>
        </article>
      `
    )
    .join("");

  const includes = service.includes.map((item) => `<li>${item}</li>`).join("");
  const faqMarkup = serviceFaqMarkup(service);

  root.innerHTML = `
    <section class="section service-simple-page">
      <div class="container">
        <div class="service-simple-hero">
          <div class="service-simple-copy">
            <p class="service-simple-kicker">${service.title.toUpperCase()}</p>
            <h1>${service.title}</h1>
            <div class="service-simple-bullets">
              ${service.bullets
                .map(
                  ([title, copy], index) => `
                    <p><strong>${index + 1}.</strong> ${title}: ${copy}</p>
                  `
                )
                .join("")}
            </div>
            <p>${service.intro}</p>
            <p>${service.detail}</p>
            <div class="service-simple-actions">
              <a class="button button-primary" href="${contactConfig.whatsapp}" target="_blank" rel="noreferrer">Book Your Event</a>
            </div>
          </div>
          <div class="service-simple-image-wrap">
            <img class="service-simple-image" src="${resolvePath(service.heroImage)}" alt="${service.title}">
          </div>
        </div>

        <section class="service-simple-section">
          <h2>Customized ${service.title}</h2>
          <p>
            We specialize in customized ${service.title.toLowerCase()} solutions for weddings, family events, and
            premium celebrations across Bengaluru.
          </p>
        </section>

        <section class="service-simple-section">
          <h2>${service.short}</h2>
          <p>
            Whether you need complete support or focused execution, CS Spice of India delivers ${service.title.toLowerCase()}
            with practical planning, refined presentation, and smooth coordination.
          </p>
        </section>

        <section class="service-simple-section">
          <h2>What We Offer</h2>
          <div class="service-simple-highlight-grid">
            ${detailPoints}
          </div>
        </section>

        <section class="service-simple-section">
          <h2>Included In This Service</h2>
          <ul class="service-simple-list">${includes}</ul>
        </section>

        <section class="service-simple-section service-simple-faq">
          <h2>Frequently Asked <span>Questions</span></h2>
          <div class="service-simple-faq-list">${faqMarkup}</div>
        </section>
      </div>
    </section>
    ${simpleServiceCtaMarkup(service)}
  `;
};

const renderCollectionPage = () => {
  const root = document.getElementById("collection-page-root");

  if (!root) {
    return;
  }

  const collection = menuCollections.find((item) => item.slug === currentMenuSlug);

  if (!collection) {
    root.innerHTML = `
      <section class="section">
        <div class="container">
          <div class="service-detail-card">
            <div class="detail-copy">
              <h2>Page not found</h2>
              <p>The requested menu page could not be loaded.</p>
            </div>
          </div>
        </div>
      </section>
    `;
    return;
  }

  const relatedItems = menuCollections
    .filter((item) => item.slug !== collection.slug)
    .map((item) => `<li><a href="${resolvePath(`menu/${item.slug}.html`)}">${item.title}</a></li>`)
    .join("");

  const highlightCards = collection.highlights
    .map(
      (item) => `
        <li>
          <strong>${item}</strong>
          <p>Planned around guest comfort, event timing, and the service style that best fits your celebration.</p>
        </li>
      `
    )
    .join("");
  const collectionGallery = (collection.galleryImages || [])
    .map(
      (image, index) => `
        <a class="package-gallery-card" href="${contactConfig.whatsapp}" target="_blank" rel="noreferrer">
          <img src="${resolvePath(image)}" alt="${collection.title} image ${index + 1}">
          <span>${collection.title} ${index + 1}</span>
        </a>
      `
    )
    .join("");

  root.innerHTML = `
    <section class="hero">
      <div class="container">
        <div class="page-hero">
          <div class="page-hero-media" style="background-image: url('${resolvePath(collection.heroImage)}')"></div>
          <div class="page-hero-overlay"></div>
          <div class="page-hero-copy">
            <p class="eyebrow">${collection.category}</p>
            <h1>${collection.title}</h1>
            <p>${collection.short}</p>
            <div class="page-hero-actions">
              <a class="button button-primary" href="${contactConfig.whatsapp}" target="_blank" rel="noreferrer">Ask on WhatsApp</a>
              <a class="button button-secondary" href="${getNavHref("#contact")}">Get Quote</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="package-page-intro">
          <p class="section-tag">${collection.category === "Package" ? "Package Details" : "Menu Details"}</p>
          <h2>${collection.title} at a glance</h2>
          <p>${collection.intro}</p>
          <p>${collection.detail}</p>
          <ul class="detail-points">${highlightCards}</ul>
        </div>
      </div>
    </section>

    ${
      collectionGallery
        ? `
    <section class="section section-tight">
      <div class="container">
        <div class="section-head">
          <div>
            <p class="section-tag">${collection.category === "Package" ? "Package Images" : "Menu Images"}</p>
            <h2>Shared images for the ${collection.title.toLowerCase()}.</h2>
          </div>
        </div>
        <div class="package-gallery-full">
          ${collectionGallery}
        </div>
      </div>
    </section>`
        : ""
    }

    <section class="section section-tight">
      <div class="container">
        <div class="package-page-intro">
          <p class="section-tag">Explore More</p>
          <h2>Browse related menu and package pages.</h2>
          <ul class="related-services-list">${relatedItems}</ul>
        </div>
      </div>
    </section>
    ${bookingSectionMarkup(`Ask about the ${collection.title.toLowerCase()} today.`, `Tell us your event date, guest count, and cuisine preference, and we will continue with the right ${collection.category.toLowerCase()} options on WhatsApp.`, collection.category)}
  `;
};

const renderPackageMenuPage = () => {
  const root = document.getElementById("package-menu-page-root");

  if (!root) {
    return;
  }

  const selectedPackage = packagePlans.find((item) => item.slug === currentPackageMenuSlug);

  if (!selectedPackage) {
    root.innerHTML = `
      <section class="section">
        <div class="container">
          <div class="service-detail-card">
            <div class="detail-copy">
              <h2>Package menu not found</h2>
              <p>The package you requested does not exist right now.</p>
            </div>
          </div>
        </div>
      </section>
    `;
    return;
  }

  const menuSectionsMarkup = (selectedPackage.menuGroups || [])
    .map((group) => {
      const groupImagesMarkup = (group.images || [])
        .map((entry, index) => {
          const collection = menuCollections.find((item) => item.slug === entry.slug);

          if (!collection) {
            return "";
          }

          return `
            <a class="package-gallery-card package-gallery-card-compact" href="${resolvePath(`menu/${collection.slug}.html`)}">
              <img src="${resolvePath(entry.image)}" alt="${entry.label || `${collection.title} image ${index + 1}`}">
              <span>${entry.label || collection.title}</span>
            </a>
          `;
        })
        .join("");

      const primaryCollection = group.images?.length
        ? menuCollections.find((item) => item.slug === group.images[0].slug)
        : null;

      return `
        <article class="package-menu-section-card package-menu-section-card-images">
          <div class="package-menu-section-head">
            <div class="package-menu-section-copy">
              <h3>${group.title}</h3>
              <p>${group.description || ""}</p>
            </div>
            ${
              primaryCollection
                ? `<a class="button button-secondary" href="${resolvePath(`menu/${primaryCollection.slug}.html`)}">View More</a>`
                : ""
            }
          </div>
          <div class="package-menu-image-grid package-menu-image-grid-curated">
            ${groupImagesMarkup}
          </div>
        </article>
      `;
    })
    .join("");

  root.innerHTML = `
      <section class="section">
        <div class="container">
        <div class="page-hero">
          <div
            class="page-hero-media"
            style="background-image: url('${resolvePath(selectedPackage.image)}');"
          ></div>
          <div class="page-hero-overlay"></div>
            <div class="page-hero-copy">
              <p class="section-tag">Package Menu</p>
              <h1>${selectedPackage.title}</h1>
              <p>
                Browse the available menu images for the ${selectedPackage.title.toLowerCase()}, grouped so you can compare
                the veg and non-veg options more easily.
              </p>
              <div class="page-hero-actions">
                <a class="button button-primary" href="${resolvePath("index.html#contact")}">Contact Us</a>
                <a class="button button-secondary" href="${contactConfig.whatsapp}" target="_blank" rel="noreferrer">Enquire Now</a>
              </div>
          </div>
        </div>
      </div>
    </section>
      <section class="section section-tight">
        <div class="container">
          <div class="package-menu-layout">
            <article class="package-menu-intro-card">
              <div class="package-menu-intro-shell">
                <img src="${resolvePath(selectedPackage.image)}" alt="${selectedPackage.title}">
                <div class="detail-copy">
                  <h2>Included package direction</h2>
                  <p>${selectedPackage.description}</p>
                </div>
              </div>
              <ul class="detail-points">
                ${selectedPackage.features
                  .map(
                    (feature) => `
                      <li>
                        <strong>${feature}</strong>
                        <p>This package has been arranged to support this part of the event experience.</p>
                      </li>
                    `
                  )
                  .join("")}
              </ul>
            </article>
            <div class="package-menu-sections-grid package-menu-sections-grid-wide">
              ${menuSectionsMarkup}
            </div>
          </div>
        </div>
      </section>
    `;
  };

const initChatAssistant = () => {
  const root = document.querySelector(".chat-assistant");

  if (!root) {
    return;
  }

  const toggle = root.querySelector(".chat-assistant-toggle");
  const panel = root.querySelector(".chat-assistant-panel");
  const closeButton = root.querySelector(".chat-assistant-close");
  const messages = root.querySelector(".chat-assistant-messages");
  const form = root.querySelector(".chat-assistant-form");
  const input = root.querySelector(".chat-assistant-input");
  const state = {
    leadMode: false,
    leadStepIndex: 0,
    leadData: {},
    greeted: false,
    transcript: [],
    profile: {
      eventType: "",
      guestCount: "",
      foodPreference: "",
      budget: "",
      interest: "",
    },
  };
  let chipButtons = [];
  let typingTimer = null;

  const openAssistant = () => {
    panel.hidden = false;
    root.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");

    if (!state.greeted) {
      pushAssistantMessage(
        "Hi, I can help you choose packages, catering, and event services. Tell me your event type or guest count and I will guide you like a planning assistant."
      );
      state.greeted = true;
      updateQuickActions([
        "Wedding for 300 guests",
        "Need catering for a family function",
        "Recommend a package",
        "Connect me with your team",
      ]);
    }

    window.setTimeout(() => input.focus(), 120);
  };

  const closeAssistant = () => {
    panel.hidden = true;
    root.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  };

  const scrollToBottom = () => {
    messages.scrollTop = messages.scrollHeight;
  };

  const setTyping = (active) => {
    root.classList.toggle("is-typing", active);

    if (active) {
      if (!messages.querySelector(".chat-typing")) {
        const typing = document.createElement("article");
        typing.className = "chat-message chat-message-assistant chat-typing";
        typing.innerHTML = `
          <div class="chat-message-bubble chat-typing-bubble">
            <span></span>
            <span></span>
            <span></span>
          </div>
        `;
        messages.appendChild(typing);
      }
      scrollToBottom();
      return;
    }

    messages.querySelector(".chat-typing")?.remove();
  };

  const appendMessage = (role, text, options = {}) => {
    const article = document.createElement("article");
    article.className = `chat-message chat-message-${role}`;
    const bubble = document.createElement("div");
    bubble.className = "chat-message-bubble";

    if (options.html) {
      bubble.innerHTML = text;
    } else {
      bubble.textContent = text;
    }

    article.appendChild(bubble);

    if (options.actions?.length) {
      const actions = document.createElement("div");
      actions.className = "chat-message-actions";
      actions.innerHTML = options.actions
        .map((action) => {
          if (action.href) {
            return `<a class="chat-inline-action" href="${action.href}" ${action.external ? 'target="_blank" rel="noreferrer"' : ""}>${escapeHtml(
              action.label
            )}</a>`;
          }

          return `<button class="chat-inline-action" type="button" data-chat-action="${escapeHtml(action.action)}">${escapeHtml(
            action.label
          )}</button>`;
        })
        .join("");
      article.appendChild(actions);
    }

    messages.appendChild(article);
    state.transcript.push({
      role,
      text: options.html ? bubble.textContent.trim() : text,
    });
    if (state.transcript.length > 12) {
      state.transcript = state.transcript.slice(-12);
    }
    scrollToBottom();
  };

  const pushAssistantMessage = (text, options = {}) => {
    window.clearTimeout(typingTimer);
    setTyping(true);
    typingTimer = window.setTimeout(() => {
      setTyping(false);
      appendMessage("assistant", text, options);
    }, options.delay || 420);
  };

  const updateQuickActions = (prompts) => {
    const actionsRoot = root.querySelector(".chat-assistant-quick-actions");
    actionsRoot.innerHTML = prompts
      .map((item) => `<button class="chat-chip" type="button" data-chat-prompt="${escapeHtml(item)}">${escapeHtml(item)}</button>`)
      .join("");
    chipButtons = Array.from(actionsRoot.querySelectorAll("[data-chat-prompt]"));
    chipButtons.forEach((button) => {
      button.addEventListener("click", () => {
        openAssistant();
        handleUserMessage(button.dataset.chatPrompt || "");
      });
    });
  };

  const eventKeywordMap = [
    { key: "wedding", label: "Wedding" },
    { key: "reception", label: "Reception" },
    { key: "engagement", label: "Engagement" },
    { key: "birthday", label: "Birthday Party" },
    { key: "corporate", label: "Corporate Event" },
    { key: "naming", label: "Naming Ceremony" },
    { key: "house warming", label: "House Warming" },
    { key: "family", label: "Family Gathering" },
    { key: "sangeet", label: "Mehendi / Sangeet" },
  ];

  const extractProfileFromText = (message) => {
    const normalized = message.toLowerCase();
    const guestMatch = normalized.match(/(\d{2,4})\s*(guest|guests|people|pax)?/);

    if (guestMatch) {
      state.profile.guestCount = guestMatch[1];
    }

    const eventMatch = eventKeywordMap.find((item) => normalized.includes(item.key));

    if (eventMatch) {
      state.profile.eventType = eventMatch.label;
    }

    if (/(veg only|vegetarian|pure veg)/.test(normalized)) {
      state.profile.foodPreference = "Veg";
    } else if (/(non veg|non-veg|both veg and non veg|veg and non veg|mixed menu)/.test(normalized)) {
      state.profile.foodPreference = "Veg and Non-Veg";
    }

    if (/(budget|low budget|simple|basic)/.test(normalized)) {
      state.profile.budget = "Budget-focused";
    } else if (/(premium|stylish|elegant)/.test(normalized)) {
      state.profile.budget = "Premium";
    } else if (/(luxury|grand|high end|high-end)/.test(normalized)) {
      state.profile.budget = "Luxury";
    }

    const serviceMatch = services.find((item) => normalized.includes(item.slug.replace(/-/g, " ")) || normalized.includes(item.title.toLowerCase()));

    if (serviceMatch) {
      state.profile.interest = serviceMatch.title;
    } else if (/(catering|menu|food)/.test(normalized)) {
      state.profile.interest = "Catering";
    }
  };

  const getServiceSpecificAnswer = (query) => {
    const normalized = query.toLowerCase();
    const service = services.find((item) => {
      const source = `${item.title} ${item.slug} ${item.short}`.toLowerCase();
      return normalized.split(/\s+/).some((term) => term.length > 3 && source.includes(term));
    });

    if (!service) {
      return null;
    }

    return `${service.title}: ${service.short} We commonly support ${service.includes.slice(0, 3).join(", ")}.`;
  };

  const getRecommendedPackage = () => {
    const guestCount = Number.parseInt(state.profile.guestCount, 10);
    const eventType = (state.profile.eventType || "").toLowerCase();
    const budget = (state.profile.budget || "").toLowerCase();

    if (budget.includes("luxury")) {
      return packagePlans.find((item) => item.slug === "luxury-package");
    }

    if (budget.includes("premium")) {
      return packagePlans.find((item) => item.slug === "premium-package");
    }

    if (!Number.isNaN(guestCount)) {
      if (guestCount <= 120) {
        return packagePlans.find((item) => item.slug === "basic-package");
      }

      if (guestCount <= 280) {
        return packagePlans.find((item) => item.slug === "premium-package");
      }

      return packagePlans.find((item) => item.slug === "luxury-package");
    }

    if (eventType.includes("wedding") || eventType.includes("reception")) {
      return packagePlans.find((item) => item.slug === "premium-package");
    }

    return packagePlans.find((item) => item.slug === "basic-package");
  };

  const getMissingPlanningPrompt = () => {
    if (!state.profile.eventType) {
      return "What type of event are you planning?";
    }

    if (!state.profile.guestCount) {
      return `How many guests are you expecting for the ${state.profile.eventType.toLowerCase()}?`;
    }

    if (!state.profile.foodPreference) {
      return "Do you need veg, non-veg, or mixed catering?";
    }

    return "";
  };

  const buildLeadWhatsappUrl = () => {
    const transcriptSummary = state.transcript
      .slice(-6)
      .map((entry) => `${entry.role === "user" ? "Customer" : "Assistant"}: ${entry.text}`)
      .join("\n");
    const lines = [
      "Hello, please connect this customer to a live human coordinator.",
      `Name: ${state.leadData.name || "-"}`,
      `Phone: ${state.leadData.phone || "-"}`,
      `Event Type: ${state.leadData.eventType || "-"}`,
      `Guest Count: ${state.leadData.guestCount || "-"}`,
      `Event Date: ${state.leadData.eventDate || "-"}`,
      `Requirement: ${state.leadData.need || "-"}`,
      `Food Preference: ${state.profile.foodPreference || "-"}`,
      `Budget Direction: ${state.profile.budget || "-"}`,
      `Primary Interest: ${state.profile.interest || "-"}`,
      `Source: Website chat assistant`,
      "",
      "Recent chat context:",
      transcriptSummary || "No transcript available",
    ];

    return `https://wa.me/918431472107?text=${encodeURIComponent(lines.join("\n"))}`;
  };

  const finishLeadFlow = () => {
    state.leadMode = false;
    appendMessage(
      "assistant",
      `Thanks. I have your details. Use the handoff below to start a live human conversation for ${escapeHtml(
        state.leadData.name || "this enquiry"
      )}.`,
      {
        html: true,
        actions: [
          { label: "Chat With Live Human", href: buildLeadWhatsappUrl(), external: true },
          { label: "Call Us", href: `tel:+91${contactConfig.phones[0]}` },
          { label: "Ask Another Question", action: "reset-chat" },
        ],
      }
    );
  };

  const askLeadStep = () => {
    const currentStep = assistantLeadSteps[state.leadStepIndex];

    if (!currentStep) {
      finishLeadFlow();
      return;
    }

    appendMessage("assistant", currentStep.question);
  };

  const startLeadFlow = () => {
    state.leadMode = true;
    state.leadStepIndex = 0;
    state.leadData = {};
    appendMessage(
      "assistant",
      "I can connect you to a live human now. I will collect a few details first so the right coordinator can pick up the chat faster."
    );
    askLeadStep();
  };

  const getAssistantReply = (query) => {
    const normalized = query.toLowerCase();
    extractProfileFromText(query);

    if (/(human|agent|team|coordinator|talk to someone|connect me|speak to)/.test(normalized)) {
      return { type: "lead" };
    }

    if (/(hi|hello|hey)\b/.test(normalized)) {
      return {
        type: "answer",
        text: "Hi. Tell me the event type, guest count, or the service you need, and I will narrow down the right option for you.",
        prompts: ["Wedding for 300 guests", "Need catering only", "Show package options", "Connect me with your team"],
      };
    }

    if (/(recommend|suggest|best package|which package|quote|estimate)/.test(normalized)) {
      const recommended = getRecommendedPackage();
      const followUp = getMissingPlanningPrompt();
      return {
        type: "answer",
        text: `${recommended.title} looks like the strongest fit right now${state.profile.eventType ? ` for your ${state.profile.eventType.toLowerCase()}` : ""}${state.profile.guestCount ? ` with around ${state.profile.guestCount} guests` : ""}. It starts at ${recommended.price} and is best when you need ${recommended.signatureEdge.toLowerCase()}. ${followUp}`.trim(),
        prompts: followUp ? [followUp, "Connect me with your team", "Show package options"] : ["View package details", "Connect me with your team", "Need catering only"],
      };
    }

    if (/(package|price|pricing|cost|budget)/.test(normalized) && state.profile.guestCount) {
      const recommended = getRecommendedPackage();
      return {
        type: "answer",
        text: `For around ${state.profile.guestCount} guests, I would start by showing you ${recommended.title}. It is aligned to ${recommended.bestFor.toLowerCase()} and starts at ${recommended.price}.`,
        prompts: ["View package details", "Need catering only", "Connect me with your team"],
      };
    }

    if (/(menu|veg|vegetarian|non veg|non-veg|food|catering)/.test(normalized)) {
      const preference = state.profile.foodPreference || "Veg and Non-Veg";
      const eventType = state.profile.eventType ? ` for your ${state.profile.eventType.toLowerCase()}` : "";
      const countNote = state.profile.guestCount ? ` for about ${state.profile.guestCount} guests` : "";
      return {
        type: "answer",
        text: `We can plan ${preference.toLowerCase()} catering${eventType}${countNote}, including South Indian, North Indian, live counters, desserts, and buffet flow. If you want, I can now recommend whether Basic, Premium, or Luxury is a better fit.`,
        prompts: ["Recommend a package", "Show catering services", "Connect me with your team"],
      };
    }

    if (/(contact|call|email|whatsapp|speak)/.test(normalized)) {
      return {
        type: "answer",
        text: `You can call ${contactConfig.phones[0]}, start a live WhatsApp chat with your team, or let me collect the details here and hand the conversation to a human coordinator right now.`,
        prompts: ["Connect me with your team", "Call us", "Ask another question"],
      };
    }

    const serviceAnswer = getServiceSpecificAnswer(query);

    if (serviceAnswer) {
      return {
        type: "answer",
        text: `${serviceAnswer} ${getMissingPlanningPrompt() || "If you want, I can also connect you with the team."}`,
        prompts: [getMissingPlanningPrompt() || "Connect me with your team", "Show package options", "Ask about catering"],
      };
    }

    const match = assistantKeywordResponses.find((entry) => entry.keywords.some((keyword) => normalized.includes(keyword)));

    if (match) {
      return {
        type: "answer",
        text: `${match.answer} ${getMissingPlanningPrompt()}`.trim(),
        prompts: [getMissingPlanningPrompt() || "Connect me with your team", "Recommend a package", "Contact your team"],
      };
    }

    return {
      type: "answer",
      text:
        `I can help with packages, catering menus, services, events we handle, and contact details. ${getMissingPlanningPrompt() || "If you want, I can also connect you with your team now."}`,
      prompts: [getMissingPlanningPrompt() || "Connect me with your team", "Show package options", "Need catering only"],
    };
  };

  const handleLeadReply = (message) => {
    const step = assistantLeadSteps[state.leadStepIndex];

    if (!step) {
      finishLeadFlow();
      return;
    }

    const normalizedValue = step.normalize ? step.normalize(message) : message.trim();

    if (!step.validate(normalizedValue)) {
      appendMessage("assistant", step.error);
      return;
    }

    state.leadData[step.key] = normalizedValue;
    state.leadStepIndex += 1;
    askLeadStep();
  };

  const handleUserMessage = (message) => {
    const cleanedMessage = message.trim();

    if (!cleanedMessage) {
      return;
    }

    appendMessage("user", cleanedMessage);

    if (state.leadMode) {
      handleLeadReply(cleanedMessage);
      return;
    }

    const reply = getAssistantReply(cleanedMessage);

    if (reply.type === "lead") {
      startLeadFlow();
      return;
    }

    pushAssistantMessage(reply.text);
    if (reply.prompts?.length) {
      window.setTimeout(() => updateQuickActions(reply.prompts.slice(0, 4)), 440);
    }
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const message = input.value;
    input.value = "";
    handleUserMessage(message);
  });

  toggle.addEventListener("click", () => {
    if (root.classList.contains("is-open")) {
      closeAssistant();
      return;
    }

    openAssistant();
  });

  closeButton.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    closeAssistant();
  });
  updateQuickActions(assistantQuickPrompts);

  root.addEventListener("click", (event) => {
    const actionButton = event.target.closest("[data-chat-action]");
    const inlineActionLink = event.target.closest(".chat-inline-action");

    if (inlineActionLink?.getAttribute("href") === `tel:+91${contactConfig.phones[0]}`) {
      return;
    }

    if (!actionButton) {
      return;
    }

    if (actionButton.dataset.chatAction === "reset-chat") {
      pushAssistantMessage("Sure. You can ask another question or request another team handoff any time.");
      updateQuickActions(["Show package options", "Need catering only", "Which events do you handle?", "Connect me with your team"]);
    }
  });
};

const initWhatsappForms = () => {
  const forms = document.querySelectorAll("[data-whatsapp-form]");

  forms.forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const formData = new FormData(form);
      const name = (formData.get("name") || "").toString().trim();
      const phone = (formData.get("phone") || "").toString().trim();
      const service = (formData.get("service") || "").toString().trim();
      const packageName = (formData.get("package") || "").toString().trim();
      const guests = (formData.get("guests") || "").toString().trim();
      const date = (formData.get("date") || "").toString().trim();
      const venue = (formData.get("venue") || "").toString().trim();
      const message = (formData.get("message") || "").toString().trim();

      const lines = [
        "Hello, I want to book an event service.",
        `Name: ${name || "-"}`,
        `Phone: ${phone || "-"}`,
        `Service: ${service || "-"}`,
        `Package: ${packageName || "-"}`,
        `Guests: ${guests || "-"}`,
        `Event Date: ${date || "-"}`,
        `Venue: ${venue || "-"}`,
        `Details: ${message || "-"}`,
      ];

      const whatsappUrl = `https://wa.me/918431472107?text=${encodeURIComponent(lines.join("\n"))}`;
      window.location.href = whatsappUrl;
    });
  });
};

const initDatePickers = () => {
  const dateInputs = document.querySelectorAll('input[type="date"]');

  dateInputs.forEach((input) => {
    const openPicker = () => {
      if (typeof input.showPicker === "function") {
        input.showPicker();
      }
    };

    input.addEventListener("focus", openPicker);
    input.addEventListener("click", openPicker);
  });
};

const initNav = () => {
  const navToggle = document.querySelector(".nav-toggle");
  const siteNav = document.querySelector(".site-nav");
  const navClose = document.querySelector(".site-nav-close");
  const navBackdrop = document.querySelector(".site-nav-backdrop");
  const navLinks = document.querySelectorAll(".site-nav a");
  const navDropdowns = document.querySelectorAll(".has-dropdown");

  if (!navToggle || !siteNav) {
    return;
  }

  const closeNav = () => {
    siteNav.classList.remove("is-open");
    navBackdrop?.classList.remove("is-open");
    document.body.classList.remove("nav-open");
    navToggle.setAttribute("aria-expanded", "false");
    navDropdowns.forEach((item) => item.classList.remove("is-open"));
  };

  const openNav = () => {
    siteNav.classList.add("is-open");
    navBackdrop?.classList.add("is-open");
    document.body.classList.add("nav-open");
    navToggle.setAttribute("aria-expanded", "true");
  };

  navToggle.addEventListener("click", () => {
    if (siteNav.classList.contains("is-open")) {
      closeNav();
      return;
    }

    openNav();
  });

  navClose?.addEventListener("click", closeNav);
  navBackdrop?.addEventListener("click", closeNav);
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeNav();
    }
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 860) {
      closeNav();
    }
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 860 && link.classList.contains("dropdown-trigger")) {
        return;
      }

      closeNav();
    });
  });

  navDropdowns.forEach((dropdown) => {
    const trigger = dropdown.querySelector(".dropdown-trigger");

    if (!trigger) {
      return;
    }

    trigger.addEventListener("click", (event) => {
      if (window.innerWidth > 860) {
        return;
      }

      event.preventDefault();
      const willOpen = !dropdown.classList.contains("is-open");
      navDropdowns.forEach((item) => item.classList.remove("is-open"));
      if (willOpen) {
        dropdown.classList.add("is-open");
      }
    });
  });
};

const escapeHtml = (value) =>
  value.replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[character] || character;
  });

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const highlightMatch = (title, query) => {
  if (!query) {
    return escapeHtml(title);
  }

  const terms = query
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .sort((left, right) => right.length - left.length);

  if (!terms.length) {
    return escapeHtml(title);
  }

  const expression = new RegExp(`(${terms.map((term) => escapeRegex(term)).join("|")})`, "ig");
  return escapeHtml(title).replace(expression, "<mark>$1</mark>");
};

const getSearchResults = (query) => {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return [];
  }

  const terms = normalizedQuery.split(/\s+/).filter(Boolean);

  return searchDataset
    .map((item) => {
      let score = 0;

      terms.forEach((term) => {
        if (item.title.toLowerCase().startsWith(term)) {
          score += 12;
        } else if (item.title.toLowerCase().includes(term)) {
          score += 7;
        } else if (item.searchText.includes(term)) {
          score += 3;
        }
      });

      if (!terms.every((term) => item.searchText.includes(term) || item.title.toLowerCase().includes(term))) {
        score = 0;
      }

      return { ...item, score };
    })
    .filter((item) => item.score > 0)
    .sort((left, right) => right.score - left.score || left.title.localeCompare(right.title))
    .slice(0, 8);
};

const initSiteSearch = () => {
  const searchRoots = document.querySelectorAll("[data-search-root]");

  if (!searchRoots.length) {
    return;
  }

  const storageKey = "cs-spice-recent-searches";

  const loadRecentSearches = () => {
    try {
      return JSON.parse(window.localStorage.getItem(storageKey) || "[]");
    } catch (error) {
      return [];
    }
  };

  const saveRecentSearch = (query) => {
    if (!query) {
      return;
    }

    const next = [query, ...loadRecentSearches().filter((item) => item !== query)].slice(0, 4);
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(next));
    } catch (error) {
      // Ignore storage issues and keep search usable.
    }
  };

  searchRoots.forEach((root, instanceIndex) => {
    const input = root.querySelector(".site-search-input");
    const dropdown = root.querySelector(".site-search-dropdown");
    const toggle = root.querySelector(".site-search-toggle");
    const overlay = root.querySelector(".site-search-overlay");
    const closeButton = root.querySelector(".site-search-close");
    const backdrop = root.querySelector(".site-search-backdrop");
    const resultsId = `search-results-${instanceIndex}`;
    let activeIndex = -1;
    let results = [];
    let recentSearches = loadRecentSearches();

    if (!input || !dropdown || !toggle || !overlay || !closeButton || !backdrop) {
      return;
    }

    dropdown.id = resultsId;
    input.setAttribute("aria-controls", resultsId);

    const closeDropdown = () => {
      dropdown.classList.remove("is-open");
      input.setAttribute("aria-expanded", "false");
      activeIndex = -1;
    };

    const openDropdown = () => {
      dropdown.classList.add("is-open");
      input.setAttribute("aria-expanded", "true");
    };

    const openOverlay = () => {
      overlay.hidden = false;
      root.classList.add("is-open");
      toggle.setAttribute("aria-expanded", "true");
      window.requestAnimationFrame(() => {
        overlay.classList.add("is-open");
      });
      window.setTimeout(() => input.focus(), 80);
    };

    const closeOverlay = () => {
      overlay.classList.remove("is-open");
      root.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      closeDropdown();
      window.setTimeout(() => {
        if (!overlay.classList.contains("is-open")) {
          overlay.hidden = true;
        }
      }, 220);
    };

    const renderRecentSearches = () => {
      recentSearches = loadRecentSearches();

      if (!recentSearches.length) {
        dropdown.innerHTML = `
          <div class="site-search-empty">
            <strong>Start typing to search</strong>
            <span>Try menu items, services, or packages to explore the site faster.</span>
          </div>
        `;
        openDropdown();
        return;
      }

      dropdown.innerHTML = `
        <div class="site-search-section-label">Recent Searches</div>
        ${recentSearches
          .map(
            (item, index) => `
              <button
                class="site-search-result"
                type="button"
                role="option"
                aria-selected="${index === activeIndex ? "true" : "false"}"
                data-recent-search="${encodeURIComponent(item)}"
              >
                <span class="site-search-result-title">${highlightMatch(item, "")}</span>
                <span class="site-search-result-category">Recent</span>
              </button>
            `
          )
          .join("")}
      `;
      openDropdown();
    };

    const renderResults = () => {
      if (!input.value.trim()) {
        activeIndex = -1;
        renderRecentSearches();
        return;
      }

      if (!results.length) {
        dropdown.innerHTML = `
          <div class="site-search-empty">
            <strong>No results found</strong>
            <span>Try searching for veg package, catering, or live counters.</span>
          </div>
        `;
        openDropdown();
        return;
      }

      dropdown.innerHTML = results
        .map(
          (result, index) => `
            <button
              class="site-search-result ${index === activeIndex ? "is-active" : ""}"
              type="button"
              role="option"
              aria-selected="${index === activeIndex ? "true" : "false"}"
              data-url="${result.url}"
            >
              <span class="site-search-result-title">${highlightMatch(result.title, input.value.trim())}</span>
              <span class="site-search-result-category">${result.category}</span>
            </button>
          `
        )
        .join("");
      openDropdown();
    };

    const updateResults = () => {
      results = getSearchResults(input.value);
      activeIndex = results.length ? 0 : -1;
      renderResults();
    };

    const openResult = (index) => {
      const target = results[index] || results[0];

      if (!target) {
        return;
      }

      saveRecentSearch(input.value.trim());
      window.location.href = target.url;
    };

    input.addEventListener("input", updateResults);

    input.addEventListener("focus", () => {
      if (input.value.trim()) {
        results = getSearchResults(input.value);
        activeIndex = results.length ? 0 : -1;
        renderResults();
        return;
      }

      renderRecentSearches();
    });

    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        if (!input.value.trim()) {
          event.preventDefault();
          return;
        }

        if (!results.length) {
          results = getSearchResults(input.value);
        }
      }

      if (event.key === "ArrowDown") {
        event.preventDefault();
        activeIndex = results.length ? (activeIndex + 1) % results.length : -1;
        renderResults();
      }

      if (event.key === "ArrowUp") {
        event.preventDefault();
        activeIndex = results.length ? (activeIndex - 1 + results.length) % results.length : -1;
        renderResults();
      }

      if (event.key === "Enter") {
        event.preventDefault();
        saveRecentSearch(input.value.trim());
        openResult(activeIndex);
      }

      if (event.key === "Escape") {
        closeOverlay();
      }
    });

    dropdown.addEventListener("click", (event) => {
      const button = event.target.closest(".site-search-result");

      if (!button) {
        return;
      }

      if (button.dataset.recentSearch) {
        input.value = decodeURIComponent(button.dataset.recentSearch);
        updateResults();
        return;
      }

      saveRecentSearch(input.value.trim());
      window.location.href = button.dataset.url;
    });

    toggle.addEventListener("click", () => {
      if (overlay.hidden) {
        openOverlay();
      } else {
        closeOverlay();
      }
    });

    closeButton.addEventListener("click", closeOverlay);
    backdrop.addEventListener("click", closeOverlay);

    document.addEventListener("click", (event) => {
      if (root.contains(event.target)) {
        return;
      }

      closeOverlay();
    });
  });
};

const initTestimonials = () => {
  const cards = Array.from(document.querySelectorAll(".testimonial-card"));
  const prevButton = document.getElementById("testimonial-prev");
  const nextButton = document.getElementById("testimonial-next");
  const track = document.getElementById("testimonial-track");
  const shell = document.querySelector(".testimonial-shell");

  if (!cards.length || !prevButton || !nextButton) {
    return;
  }

  let dots = [];
  let activeIndex = 0;
  let autoAdvance = null;
  const isSliderMode = () => window.innerWidth <= 980;
  let dotsWrap = shell?.querySelector(".testimonial-dots");

  if (!dotsWrap && shell) {
    dotsWrap = document.createElement("div");
    dotsWrap.className = "testimonial-dots";
    dotsWrap.setAttribute("aria-label", "Testimonial navigation");
    shell.appendChild(dotsWrap);
  }

  if (dotsWrap) {
    dots = cards.map((card, index) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "testimonial-dot";
      dot.setAttribute("aria-label", `Show testimonial ${index + 1}`);
      dot.addEventListener("click", () => {
        setActive(index);
      });
      dotsWrap.appendChild(dot);
      return dot;
    });
  }

  const setActive = (index) => {
    activeIndex = (index + cards.length) % cards.length;
    const sliderMode = isSliderMode();

    cards.forEach((card, cardIndex) => {
      const isVisible = sliderMode ? cardIndex === activeIndex : cardIndex < 3;
      card.classList.toggle("is-active", isVisible);
      card.classList.remove("is-secondary");
      card.setAttribute("aria-hidden", String(sliderMode && !isVisible));
    });

    dots.forEach((dot, dotIndex) => {
      dot.classList.toggle("is-active", sliderMode && dotIndex === activeIndex);
    });

    if (dotsWrap) {
      dotsWrap.hidden = !sliderMode;
    }

    prevButton.hidden = !sliderMode;
    nextButton.hidden = !sliderMode;
    track?.setAttribute("data-slider-mode", sliderMode ? "mobile" : "desktop");
  };

  prevButton.addEventListener("click", () => {
    if (!isSliderMode()) {
      return;
    }

    setActive(activeIndex - 1);
  });

  nextButton.addEventListener("click", () => {
    if (!isSliderMode()) {
      return;
    }

    setActive(activeIndex + 1);
  });

  const syncAutoAdvance = () => {
    if (autoAdvance) {
      window.clearInterval(autoAdvance);
      autoAdvance = null;
    }

    if (isSliderMode()) {
      autoAdvance = window.setInterval(() => {
        setActive(activeIndex + 1);
      }, 4200);
    }
  };

  setActive(0);
  syncAutoAdvance();
  window.addEventListener("resize", () => {
    setActive(activeIndex);
    syncAutoAdvance();
  });
};

renderHeader();
renderFooter();
renderFloatingActions();
renderChatAssistant();
renderServiceGrid();
renderServicePageV2();
renderCollectionPage();
renderPackageMenuPage();
renderBookingSection();
initNav();
initSiteSearch();
initTestimonials();
initServiceCarousel();
initDetailCarousel();
initGalleryCarousel();
initAboutCarousel();
initChatAssistant();
initWhatsappForms();
initDatePickers();

