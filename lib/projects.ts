export type ProjectImage = {
  src: string
  alt: string
  caption: string
}

export type Project = {
  slug: string
  index: string
  title: string
  shortTitle: string
  category: string
  tagline: string
  sector: string
  client: string
  services: string[]
  cover: { src: string; alt: string }
  hero: { src: string; alt: string }
  intro: string
  challenge: string
  approach: string
  outcome: string
  direction: string
  deliverables: string[]
  gallery: ProjectImage[]
}

export const projects: Project[] = [
  {
    slug: "shalom-counseling",
    index: "01",
    title: "Shalom Counseling",
    shortTitle: "Shalom",
    category: "Brand Identity & Strategy",
    tagline: "Complete Brand Identity",
    sector: "Health & Wellbeing",
    client: "Shalom Counseling",
    services: ["Brand Strategy", "Visual Identity", "Print & Stationery", "Brand Guidelines"],
    cover: {
      src: "/work/shalom-cover.webp",
      alt: "Navy Shalom Counseling notebook with gold foil edge and matching pen held against a linen shirt",
    },
    hero: {
      src: "/work/shalom-cover.webp",
      alt: "Shalom Counseling notebook held in warm daylight, showing the Hebrew and English wordmark",
    },
    intro:
      "A complete brand identity for a counseling practice built on trust, calm, and human connection.",
    challenge:
      "Shalom Counseling needed to step into the market with the quiet confidence of an established practice. The challenge was to build a brand that felt professional and credible without becoming clinical or cold — a presence that could put first-time clients at ease before a single conversation took place.",
    approach:
      "We anchored the identity in deep navy and fresh leaf green — colours that balance steadiness with renewal. The Hebrew wordmark שלום carries the name's meaning of peace, finished with a small leaf accent and paired with a clean English lockup. The system extends from stationery and the signature gold-edged notebook to lanyards, apparel, drinkware, and signage, all carrying the line “Together for a greater impact.”",
    outcome:
      "The identity now runs across stationery, branded apparel, drinkware, signage, and the practice's online presence — every touchpoint speaking with one calm, trustworthy voice.",
    direction:
      "A grounded, confident identity that pairs deep navy with leaf green and lets the Hebrew word for peace lead.",
    deliverables: [
      "Brand identity system",
      "Hebrew & English wordmarks",
      "Tagline & messaging",
      "Stationery & print suite",
      "Branded merchandise & apparel",
      "Brand guidelines",
    ],
    gallery: [
      {
        src: "/work/shalom-detail-1.webp",
        alt: "Shalom Counseling logo lockup in white Hebrew and English lettering with a green leaf accent and tagline on a navy panel",
        caption: "Primary logo lockup — Hebrew wordmark, English name, and tagline",
      },
      {
        src: "/work/shalom-detail-2.webp",
        alt: "Navy Shalom Counseling mug with a green interior and the white brand lockup",
        caption: "Branded drinkware in the core navy and leaf green palette",
      },
    ],
  },
  {
    slug: "elora-technologies",
    index: "02",
    title: "Elora Technologies",
    shortTitle: "Elora",
    category: "Technology Branding & Visual Identity",
    tagline: "Technology Branding & Visual Identity",
    sector: "Technology",
    client: "Elora Technologies",
    services: ["Brand Strategy", "Visual Identity", "Brand Merchandise", "Brand Guidelines"],
    cover: {
      src: "/work/elora-cover.webp",
      alt: "Elora Technologies identity system — black hoodie, travel cup, tote bag, lanyard, stationery, polo shirt, and billboard with the orange and white wordmark",
    },
    hero: {
      src: "/work/elora-cover.webp",
      alt: "Elora Technologies brand applications arranged in a grid, from workwear and drinkware to stationery and outdoor advertising",
    },
    intro:
      "A technology brand system engineered to look as advanced as the products it builds.",
    challenge:
      "Technology companies often struggle to look human. Elora needed an identity that could signal technical depth and ambition while remaining clear, modern, and appealing to the people who would actually use its products.",
    approach:
      "We crafted a bold custom wordmark in which the letter O becomes a lens — a nod to focus, vision, and the optics behind technology. Carbon black and signal orange give the brand a confident, high-contrast presence, while the line “Innovate · Build · Grow” sets the tone for everything the company makes.",
    outcome:
      "From the billboard and branded workwear to the lanyard and USB drive, Elora now shows up consistently at every scale — one recognisable wordmark, one unmistakable palette, and a symbol that works on its own.",
    direction:
      "A sharp, high-contrast identity in carbon black and signal orange, built around a wordmark that sees.",
    deliverables: [
      "Brand strategy & positioning",
      "Logo mark & wordmark system",
      "Colour & typography system",
      "Stationery & office collateral",
      "Workwear & branded merchandise",
      "Outdoor advertising & brand guidelines",
    ],
    gallery: [
      {
        src: "/work/elora-detail-1.webp",
        alt: "Elora Technologies primary logo with white lettering and an orange lens-shaped O on a black background",
        caption: "Primary logo system — custom wordmark with the lens-shaped O",
      },
      {
        src: "/work/elora-detail-2.webp",
        alt: "Elora Technologies billboard reading Innovate, Build, Grow against a blue sky with trees below",
        caption: "Outdoor billboard carrying the brand promise — Innovate · Build · Grow",
      },
    ],
  },
  {
    slug: "lingua-language-school",
    index: "03",
    title: "Lingua Language School",
    shortTitle: "Lingua",
    category: "Campaign Design & Print",
    tagline: "Summer Camp Campaign",
    sector: "Education",
    client: "Lingua Language School",
    services: ["Campaign Concept", "Key Visual Design", "Bilingual Typesetting", "Print & Social"],
    cover: {
      src: "/work/lingua-cover.webp",
      alt: "Lingua Language School Summer Camp poster with a green and gold headline, course list, and a smiling student holding a yellow notebook",
    },
    hero: {
      src: "/work/lingua-cover.webp",
      alt: "Lingua Language School Summer Camp poster laid out with headline, courses, and student photograph",
    },
    intro:
      "A bright, bilingual Summer Camp campaign that made Lingua's holiday programme impossible to miss.",
    challenge:
      "Lingua Language School needed one campaign that could promote its Summer Camp to parents across two languages and several channels — print, social, and in-school posters — without losing a friendly, trustworthy tone.",
    approach:
      "We led with colour: deep school green for credibility and warm gold for the energy of summer. The bilingual headline treatment pairs bold condensed type in English with Amharic set at matching weight, so both audiences read the message at a glance. Photography of real students, a clear course list, and a simple registration path keep each poster practical as well as cheerful.",
    outcome:
      "The campaign rolled out as two poster layouts — a full programme poster with a call to register and a second bilingual poster with campus directions — each carrying the same colours, typography, and the “Fluency Matters” promise.",
    direction:
      "A warm, confident education campaign that feels like summer — green and gold, bilingual, and built to be read in seconds.",
    deliverables: [
      "Campaign concept & key visual",
      "Bilingual poster layouts",
      "Course list & typography system",
      "Print-ready artwork",
      "Social media adaptations",
      "Registration call-to-action",
    ],
    gallery: [
      {
        src: "/work/lingua-detail-1.webp",
        alt: "Lingua Language School bilingual Summer Camp poster with English and Amharic headlines and a student reading on a stack of books",
        caption: "Bilingual Summer Camp poster — English and Amharic headlines",
      },
      {
        src: "/work/lingua-detail-2.webp",
        alt: "Lingua Language School Summer Camp flyer with course list, student holding a yellow folder, and registration details",
        caption: "Course list and registration details, led by the green and gold palette",
      },
    ],
  },
  {
    slug: "seman-collection",
    index: "04",
    title: "Seman Collection",
    shortTitle: "Seman",
    category: "Brand Identity, Packaging & Signage",
    tagline: "Fashion Brand Identity",
    sector: "Fashion & Retail",
    client: "Seman Collection",
    services: ["Brand Identity", "Logo Design", "Signage", "Packaging & Print"],
    cover: {
      src: "/work/seman-cover.webp",
      alt: "Seman Collection brand identity — purple monogram on blush backgrounds, a model in a purple satin dress, a T-shirt, a storefront sign, and a shopping bag",
    },
    hero: {
      src: "/work/seman-cover.webp",
      alt: "Seman Collection identity system applied across print, apparel, packaging, and storefront signage",
    },
    intro:
      "An elegant identity for a fashion label that wraps its name in plum satin — refined, feminine, and unmistakably Seman.",
    challenge:
      "Seman Collection wanted a brand that could sit alongside high-end fashion labels while remaining personal and recognisable in a busy retail setting. The identity had to work as beautifully on a fabric label as it would on a shop sign or a shopping bag.",
    approach:
      "We designed a sculpted monogram from interlocking S and C strokes, finished with a serif wordmark that feels editorial and couture. A deep plum palette is paired with soft blush neutrals, giving the brand a rich, tactile quality that echoes the satin and velvet of the collection itself.",
    outcome:
      "The identity now moves across labels, packaging, a storefront sign, apparel, and social — one confident mark, always dressed in plum.",
    direction:
      "A couture-leaning identity in deep plum and blush, led by a sculpted monogram built for fabric, signage, and packaging alike.",
    deliverables: [
      "Brand identity & monogram",
      "Wordmark & typography",
      "Colour palette",
      "Storefront signage",
      "Shopping bag & packaging",
      "Apparel & social applications",
    ],
    gallery: [
      {
        src: "/work/seman-detail-1.webp",
        alt: "Purple Seman Collection monogram and serif wordmark on a warm cream card beside a portrait of a model",
        caption: "Monogram and serif wordmark on the core blush-cream palette",
      },
      {
        src: "/work/seman-detail-2.webp",
        alt: "Round projecting storefront sign for Seman Collection with the purple monogram on cream",
        caption: "Projecting storefront sign — the monogram as a street-level marker",
      },
    ],
  },
  {
    slug: "generation-empowerment-program",
    index: "05",
    title: "Generation Empowerment Program",
    shortTitle: "GEP",
    category: "Community Campaign & Large-Format Print",
    tagline: "Event Banner & Campaign Identity",
    sector: "Community & Youth Development",
    client: "GEP — Generation Empowerment Program",
    services: ["Campaign Identity", "Bilingual Typography", "Large-Format Print", "Event Collateral"],
    cover: {
      src: "/work/gep-cover.webp",
      alt: "Large white GEP event banner staked on a lawn beneath trees, printed with purple GEP logos and partner marks around a central Amharic title",
    },
    hero: {
      src: "/work/gep-cover.webp",
      alt: "Generation Empowerment Program banner photographed on the grass at the event site",
    },
    intro:
      "A bold, pattern-led event banner that turned a youth programme's partner logos into a joyful, unmistakable backdrop.",
    challenge:
      "The Generation Empowerment Program needed a single large-format banner for its outdoor gathering — one that would carry partner logos and programme names in both Amharic and English while still making the programme itself the hero.",
    approach:
      "We treated the banner like a repeating textile: GEP marks, church seals, and partner logotypes are tiled in gentle rotation around a large central Amharic title. A plum and maroon palette on white keeps the many marks calm and legible, while “Generation Empowerment Program” anchors the composition in English.",
    outcome:
      "The result is a lively, legible centrepiece for the event lawn — a design that holds together from a distance and rewards a closer look.",
    direction:
      "A pattern-led event identity that turns many partner marks into one warm, rhythmic backdrop.",
    deliverables: [
      "Banner concept & layout",
      "Bilingual typography",
      "Partner logo lockups",
      "Large-format print artwork",
      "Colour system",
      "Production files",
    ],
    gallery: [
      {
        src: "/work/gep-detail-1.webp",
        alt: "Close view of the GEP banner showing the large purple Amharic programme title and surrounding partner marks",
        caption: "Central Amharic title surrounded by tiled partner marks",
      },
      {
        src: "/work/gep-detail-2.webp",
        alt: "Detail of the GEP banner reading Generation Empowerment Program in English above an Amharic line, with GEP logos below",
        caption: "English programme name paired with the Amharic line",
      },
    ],
  },
  {
    slug: "ethan-diagnostic-clinic",
    index: "06",
    title: "Ethan Diagnostic Medium Clinic",
    shortTitle: "Ethan Diagnostic",
    category: "Outdoor Advertising & Brand Communication",
    tagline: "Outdoor Advertising & Brand Communication",
    sector: "Healthcare",
    client: "Ethan Diagnostic Medium Clinic",
    services: ["Brand Communication", "Campaign Design", "Outdoor Advertising", "Environmental Signage"],
    cover: {
      src: "/work/ethan-cover.webp",
      alt: "Large outdoor billboard for Ethan Diagnostic Medium Clinic on a modern Addis Ababa street at golden hour",
    },
    hero: {
      src: "/work/ethan-cover.webp",
      alt: "Ethan Diagnostic Medium Clinic billboard along an Addis Ababa street at sunset",
    },
    intro:
      "A city-wide outdoor campaign that gave a diagnostic clinic real visibility — and a dependable public face.",
    challenge:
      "For a healthcare provider, being seen is only half the job; being trusted is the other. Ethan Diagnostic needed a communication system that could stand out in a crowded urban landscape while projecting precision, cleanliness, and care to thousands of passers-by every day.",
    approach:
      "We built a confident visual language around deep teal, crisp white, and a simple cross motif. Large, legible headlines communicate the clinic's services from a distance, while a disciplined grid keeps every billboard, poster, and sign consistent. Layouts were designed for real streets, real traffic speeds, and real reading distances.",
    outcome:
      "From main-road billboards to transit shelter posters and the clinic's own facade, the campaign presents one recognisable identity across the city — turning everyday routes into repeated, reliable encounters with the Ethan name.",
    direction:
      "A high-clarity, high-visibility communication system designed to be read at a glance and remembered on the second pass.",
    deliverables: [
      "Campaign concept & messaging",
      "Billboard & poster design",
      "Transit shelter advertising",
      "Clinic facade signage",
      "Print collateral",
      "Production supervision",
    ],
    gallery: [
      {
        src: "/work/ethan-detail-1.webp",
        alt: "Teal and white Ethan Diagnostic poster campaign displayed along a city transit shelter",
        caption: "Transit shelter campaign across the city",
      },
      {
        src: "/work/ethan-detail-2.webp",
        alt: "Modern clinic facade with illuminated Ethan Diagnostic channel-letter signage",
        caption: "Clinic facade signage in teal and white",
      },
    ],
  },
  {
    slug: "the-transformation-journal",
    index: "07",
    title: "The Transformation Journal",
    shortTitle: "Transformation Journal",
    category: "Editorial & Print Design",
    tagline: "Editorial & Print Design",
    sector: "Publishing & Media",
    client: "The Transformation Journal",
    services: ["Editorial Design", "Art Direction", "Print Production", "Cover System"],
    cover: {
      src: "/work/transformation-cover.webp",
      alt: "The Transformation Journal print issues and open spreads arranged on a warm terracotta surface",
    },
    hero: {
      src: "/work/transformation-cover.webp",
      alt: "Open spreads and covers of The Transformation Journal on a terracotta and cream surface",
    },
    intro:
      "An editorial system for a journal about personal and professional growth — built for the pace of slow, considered reading.",
    challenge:
      "The Transformation Journal wanted to feel less like a newsletter and more like a publication of record. The task was to design a print and digital editorial language that could carry long-form stories with authority while remaining warm and inviting.",
    approach:
      "We created a flexible grid with generous margins and bold typographic contrast — oversized serif headlines, disciplined columns, and terracotta blocks that punctuate the reading rhythm. Photography is art-directed as duotone essays, and every cover is built to be recognised on a shelf or a feed.",
    outcome:
      "The system now guides every issue: covers, feature layouts, pull quotes, and print specifications. Readers feel the difference — the journal reads with the weight and care of a considered piece of print design.",
    direction:
      "A typographic editorial system with the weight of a classic journal and the pace of contemporary reading.",
    deliverables: [
      "Editorial grid & typography",
      "Cover design system",
      "Feature & spread layouts",
      "Art direction",
      "Print specifications",
      "Digital issue adaptation",
    ],
    gallery: [
      {
        src: "/work/transformation-detail-1.webp",
        alt: "Transformation Journal magazine cover standing on a warm plaster surface",
        caption: "Cover system — bold masthead and art-directed portrait",
      },
      {
        src: "/work/transformation-detail-2.webp",
        alt: "Close-up of an open journal spread with oversized serif pull quote and duotone photograph",
        caption: "Feature spread — pull quotes, columns, and imagery",
      },
    ],
  },
]

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug)
}

export function getNextProject(slug: string) {
  const currentIndex = projects.findIndex((project) => project.slug === slug)
  if (currentIndex === -1) return projects[0]
  return projects[(currentIndex + 1) % projects.length]
}
