export const siteConfig = {
  name: "Apex Creative Agency",
  shortName: "Apex",
  legalName: "Apex Creative Agency",
  tagline: "We make ideas matter.",
  description:
    "Apex Creative Agency is an independent creative and branding studio in Addis Ababa, Ethiopia. We combine strategy, creativity, and technology to build brands and digital experiences that move businesses forward.",
  location: "Addis Ababa, Ethiopia",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://apexcreativeagency.com",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@apexcreativeagency.com",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "251900000000",
  linkedinUrl:
    process.env.NEXT_PUBLIC_LINKEDIN_URL ?? "https://www.linkedin.com/company/apex-creative-agency",
} as const

export const whatsappLink = `https://wa.me/${siteConfig.whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(
  "Hello Apex Creative Agency, I would like to discuss a project.",
)}`

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Partners", href: "#partners" },
  { label: "Contact", href: "#contact" },
] as const

export type Service = {
  id: string
  number: string
  title: string
  summary: string
  deliverables: string[]
  image: { src: string; alt: string }
}

export const services: Service[] = [
  {
    id: "brand-identity",
    number: "01",
    title: "Brand Identity & Strategy",
    summary:
      "We define the strategic core of your brand — positioning, personality, and narrative — then translate it into a distinctive identity system. From naming and messaging to visual language and guidelines, we build brands made to be recognised, remembered, and trusted.",
    deliverables: [
      "Brand strategy & positioning",
      "Naming & messaging",
      "Logo & identity system",
      "Brand guidelines",
    ],
    image: { src: "/work/shalom-cover.webp", alt: "Shalom Counseling brand identity notebook" },
  },
  {
    id: "graphic-design",
    number: "02",
    title: "Graphic Design & Art Direction",
    summary:
      "Editorial layouts, campaign key visuals, print collateral, and packaging — art-directed with an editorial eye and produced to a high standard across every printed and on-screen surface.",
    deliverables: [
      "Campaign key visuals",
      "Print & editorial design",
      "Packaging & collateral",
      "Art direction",
    ],
    image: {
      src: "/work/lingua-cover.webp",
      alt: "Lingua Language School Summer Camp campaign poster",
    },
  },
  {
    id: "video-motion",
    number: "03",
    title: "Commercial Video & Motion Design",
    summary:
      "Motion is where a brand comes alive. We concept, direct, and design commercial films, social content, and motion identities that tell your story with clarity and momentum.",
    deliverables: [
      "Commercial & brand films",
      "Motion identities",
      "Social video & reels",
      "Animation & 3D",
    ],
    image: { src: "/work/ethan-detail-1.webp", alt: "Ethan Diagnostic Clinic transit poster campaign" },
  },
  {
    id: "ai-marketing",
    number: "04",
    title: "AI-Powered Digital Marketing",
    summary:
      "We pair creative strategy with modern AI workflows to produce more relevant content, faster — from campaign concepts and ad creative to always-on content systems that learn and improve.",
    deliverables: [
      "Content strategy",
      "AI-assisted creative production",
      "Paid social & ad creative",
      "Performance reporting",
    ],
    image: { src: "/work/elora-detail-2.webp", alt: "Elora Technologies outdoor billboard" },
  },
  {
    id: "web-design",
    number: "05",
    title: "Web Design & Development",
    summary:
      "We design and build fast, accessible, conversion-focused websites that look as sharp as your brand and are engineered to perform — from first wireframe to launch.",
    deliverables: [
      "UX & interface design",
      "Design systems",
      "Next.js development",
      "CMS & performance",
    ],
    image: { src: "/work/elora-cover.webp", alt: "Elora Technologies brand identity system" },
  },
]

export const budgets = [
  { id: "under-1k", label: "Under $1,000" },
  { id: "1k-5k", label: "$1,000 – $5,000" },
  { id: "5k-15k", label: "$5,000 – $15,000" },
  { id: "15k-plus", label: "$15,000+" },
  { id: "not-sure", label: "Not sure yet" },
] as const

export const processStages = [
  {
    id: "discover",
    number: "01",
    title: "Discover",
    summary:
      "We begin by listening. Through stakeholder conversations, market review, and audience research, we build a clear picture of where your brand stands today and where it needs to go.",
    deliverables: ["Discovery workshop", "Stakeholder interviews", "Market & audience review"],
  },
  {
    id: "strategize",
    number: "02",
    title: "Strategize",
    summary:
      "Insight becomes direction. We define positioning, audiences, messaging, and creative territories — aligning your team around a strategy that guides every design decision that follows.",
    deliverables: ["Brand strategy", "Positioning & messaging", "Creative direction", "Project roadmap"],
  },
  {
    id: "create",
    number: "03",
    title: "Create",
    summary:
      "This is where ideas take shape. We design, iterate, and refine — identity systems, campaigns, films, and digital experiences — testing every detail against the strategy.",
    deliverables: ["Design concepts", "Identity & campaign systems", "Prototypes", "Refinement & revisions"],
  },
  {
    id: "deliver",
    number: "04",
    title: "Deliver",
    summary:
      "We prepare everything you need to launch with confidence: final assets, guidelines, training, and support — so your team can apply the work consistently from day one.",
    deliverables: ["Final assets & guidelines", "Handover & training", "Launch support", "Ongoing partnership"],
  },
]

export const benefits = [
  {
    number: "01",
    title: "Strategic creativity",
    description:
      "Every design decision is tied to a business objective. Beautiful work is the minimum; work that works is the goal.",
  },
  {
    number: "02",
    title: "Quality-driven execution",
    description:
      "We hold a high bar for craft at every level — from a single letterform to an entire campaign.",
  },
  {
    number: "03",
    title: "Clear communication",
    description:
      "No jargon and no surprises. You always know where the project stands, what comes next, and why.",
  },
  {
    number: "04",
    title: "Attention to detail",
    description:
      "The small things compound. We sweat the grid, the kerning, the loading state, and the handover.",
  },
  {
    number: "05",
    title: "Long-term creative thinking",
    description:
      "We build systems, not one-offs — so your brand stays consistent and grows with you.",
  },
]

export const partners = [
  {
    id: "elora",
    name: "Elora Technologies",
    lines: ["ELORA", "TECHNOLOGIES"],
    note: "Technology",
    relationship: "Brand identity & visual system",
  },
  {
    id: "ethan",
    name: "Ethan Diagnostic Clinic",
    lines: ["ETHAN", "DIAGNOSTIC CLINIC"],
    note: "Healthcare",
    relationship: "Brand communication & outdoor advertising",
  },
  {
    id: "beles",
    name: "Beles Production",
    lines: ["BELES", "PRODUCTION"],
    note: "Media & production",
    relationship: "Creative collaboration",
  },
  {
    id: "lingua",
    name: "Lingua Language School",
    lines: ["LINGUA", "LANGUAGE SCHOOL"],
    note: "Education",
    relationship: "Summer camp campaign & print design",
  },
] as const
