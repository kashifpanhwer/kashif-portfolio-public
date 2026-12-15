/* ------------------------------------------------------------------ */
/*  Kashif Panhwer — portfolio content                                 */
/*  Details are sourced from bykashif.site and the real deployments.   */
/* ------------------------------------------------------------------ */

export const profile = {
  name: "Kashif Panhwer",
  first: "Kashif",
  alias: "Mr Kashif",
  role: "Full-Stack Web Developer",
  specialty: "Full-Stack Web Developer · Three.js 3D Engineer · Cyber Security Specialist",
  age: "16 Years Old",
  location: "Mirpurkhas, Sindh, Pakistan",
  locationShort: "Mirpurkhas, Sindh",
  focus: "Full-Stack + 3D Web",
  email: "kashifpanhwe@gmail.com",
  phoneDisplay: "+92 316 2563671",
  phoneIntl: "923162563671",
  domain: "bykashif.site",
  website: "https://bykashif.site",
  tiktok: "https://www.tiktok.com/@kashifcyberx",
  tiktokHandle: "@kashifcyberx",
} as const;

export function whatsappUrl(message: string) {
  return `https://wa.me/${profile.phoneIntl}?text=${encodeURIComponent(message)}`;
}

export const navItems = [
  { id: "top", label: "Home" },
  { id: "about", label: "About" },
  { id: "gallery", label: "Gallery" },
  { id: "services", label: "Services" },
  { id: "stack", label: "Tools" },
  { id: "contact", label: "Contact" },
] as const;

export const navIds = navItems.map((item) => item.id);

/* ----------------------------- Hero ------------------------------- */

export const heroServiceWords = [
  "Web Development",
  "Three.js 3D",
  "Cyber Security",
  "AI Engineering",
  "E-Commerce",
];

export const marqueeItems = [
  "KASHIF PANHWER",
  "15+ LIVE DEPLOYMENTS",
  "99/100 CORE WEB VITALS",
  "60 FPS ENGINEERED",
  "MIRPURKHAS, SINDH, PAKISTAN",
];

/** Gallery indexes fanned around the wheel; position 3 is the upright card. */
export const heroFanGalleryIndices = [4, 3, 7, 1, 6, 8, 10];
export const heroFanStart = 3;

/* ---------------------------- Gallery ----------------------------- */

export type GalleryCategory = "Portrait" | "Cinematic";

export type GalleryItem = {
  n: string;
  title: string;
  category: GalleryCategory;
  alt: string;
};

export const galleryItems: GalleryItem[] = [
  { n: "01", title: "Midnight Terminal", category: "Cinematic", alt: "Kashif Panhwer in a black jacket lit by cyan monitors" },
  { n: "02", title: "Blue Kurta, Golden Hour", category: "Portrait", alt: "Kashif Panhwer in a navy kurta in warm golden light" },
  { n: "03", title: "Wireframe Mind", category: "Cinematic", alt: "Kashif Panhwer portrait with floating wireframe geometry" },
  { n: "04", title: "Amber & Midnight", category: "Portrait", alt: "Kashif Panhwer in a black jacket against amber and navy light" },
  { n: "05", title: "Monochrome Study", category: "Portrait", alt: "Black and white studio portrait of Kashif Panhwer" },
  { n: "06", title: "Dusk Overlook", category: "Portrait", alt: "Kashif Panhwer outdoors at dusk with city lights behind him" },
  { n: "07", title: "Editorial Beige", category: "Portrait", alt: "Kashif Panhwer in a beige blazer against a textured wall" },
  { n: "08", title: "Studio Navy", category: "Portrait", alt: "Kashif Panhwer in a navy suit in a clean studio frame" },
  { n: "09", title: "Amber Blazer", category: "Portrait", alt: "Kashif Panhwer in an amber blazer on a warm brown backdrop" },
  { n: "10", title: "Signal Room", category: "Cinematic", alt: "Kashif Panhwer surrounded by code screens in cyan light" },
  { n: "11", title: "Editorial Stone", category: "Portrait", alt: "Kashif Panhwer in a light blazer against a stone wall" },
  { n: "12", title: "Emerald Render", category: "Cinematic", alt: "Kashif Panhwer in emerald light with wireframe geometry" },
];

export const galleryFilters = [
  { id: "all", label: "All Works" },
  { id: "Portrait", label: "Portraits" },
  { id: "Cinematic", label: "Cinematic" },
] as const;

export type GalleryFilterId = (typeof galleryFilters)[number]["id"];

/* ----------------------------- About ------------------------------ */

export const aboutParagraphs = [
  "I'm Kashif Panhwer (Mr Kashif) — a Full-Stack Web Developer, Application Architect, Three.js 3D Engineer and Cyber Security Specialist from Mirpurkhas, Sindh, Pakistan. I turn bold ideas into fast, secure and unforgettable digital experiences, crafted locally and shipped worldwide.",
  "From offline-first educational platforms like K-Study Web to luxury storefronts like Vantique Noire Perfumes, every deployment is engineered for speed, security and visual impact — React 19, Next.js 15, TypeScript, Three.js WebGL and hardened backends with Row-Level Security and OWASP Top-10 mitigation.",
  "15+ live web and app deployments are already out in the world — education, e-commerce, food-tech, retail and job discovery. To start a project, message on WhatsApp at +92 316 2563671 or email kashifpanhwe@gmail.com.",
];

export const aboutChips = [
  { label: "Age", value: profile.age },
  { label: "Based in", value: profile.locationShort },
  { label: "Focus", value: profile.focus },
  { label: "Role", value: profile.role },
];

export const statCards = [
  { value: "15+", label: "Projects", to: 15, suffix: "+" },
  { value: "99/100", label: "Core Web Vitals", to: 99, suffix: "/100" },
  { value: "100%", label: "Zero-Trust Security", to: 100, suffix: "%" },
];

export const aboutCards = [
  {
    title: "What I do",
    text: "Full-stack web engineering, Three.js 3D experiences, zero-trust security, AI & GEO optimisation and interface design — one engineer, end to end.",
  },
  {
    title: "How I work",
    text: "You share the scope on WhatsApp, I map the architecture and the timeline, we build in the open, and you watch it go live — simple, clear, no confusion.",
  },
  {
    title: "Why clients choose me",
    text: "One engineer for everything digital, direct replies in under 15 minutes and honest work — every project treated like my own product.",
  },
];

/* ------------------------------ FAQ ------------------------------- */

export const faqs = [
  {
    q: "Who is Kashif Panhwer?",
    a: "Kashif Panhwer (Mr Kashif) is a Full-Stack Web Developer, Application Architect, Three.js 3D Engineer and Cyber Security Specialist from Mirpurkhas, Sindh, Pakistan.",
  },
  {
    q: "What services does Kashif offer?",
    a: "Full-stack web development, Three.js 3D web experiences, cyber security hardening, luxury e-commerce storefronts, AI & GEO optimisation and UI/UX + graphic design — six services, one engineer.",
  },
  {
    q: "Where is Kashif based?",
    a: "Mirpurkhas, Sindh, Pakistan — working remotely with founders and brands worldwide.",
  },
  {
    q: "How many projects has Kashif shipped?",
    a: "15+ live web and app deployments, including K-Study Web, Vantique Noire Perfumes, Apna Kitchen, Naxora and PK77JOB.",
  },
  {
    q: "How can I contact Kashif?",
    a: "Message on WhatsApp at +92 316 2563671 or email kashifpanhwe@gmail.com. The form on this page opens WhatsApp with your brief ready to send.",
  },
  {
    q: "How do I start a project?",
    a: "Use the Start a Project form at the bottom of this page, or message on WhatsApp. Share your scope, features and timeline — you'll get a clear plan and a delivery window.",
  },
];

/* ------------------------- Architecture --------------------------- */

export const technologies = [
  { icon: "react", label: "React 19" },
  { icon: "nextdotjs", label: "Next.js 15" },
  { icon: "typescript", label: "TypeScript" },
  { icon: "nodedotjs", label: "Node.js" },
  { icon: "tailwindcss", label: "Tailwind CSS" },
  { icon: "python", label: "Python" },
  { icon: "postgresql", label: "PostgreSQL" },
  { icon: "mongodb", label: "MongoDB" },
  { icon: "docker", label: "Docker" },
  { icon: "cloudflare", label: "Cloudflare" },
  { icon: "supabase", label: "Supabase" },
  { icon: "firebase", label: "Firebase" },
  { icon: "prisma", label: "Prisma" },
  { icon: "graphql", label: "GraphQL" },
  { icon: "redis", label: "Redis" },
  { icon: "vercel", label: "Vercel" },
  { icon: "linux", label: "Linux" },
  { icon: "git", label: "Git" },
];

export const architectureNodes = [
  { index: "NODE 01", title: "Client Edge UI", sub: "React 19 · Tailwind CSS", icons: ["react", "tailwindcss"] },
  { index: "NODE 02", title: "Zero-Trust API Guard", sub: "Cloudflare · Linux WAF", icons: ["cloudflare", "linux"] },
  { index: "NODE 03", title: "3D & AI Engine", sub: "Next.js 15 · Three.js", icons: ["nextdotjs", "threedotjs"] },
  { index: "NODE 04", title: "Global Edge & DB", sub: "Vercel · PostgreSQL", icons: ["vercel", "postgresql"] },
];

export type CodeTab = {
  id: string;
  tab: string;
  eyebrow: string;
  title: string;
  desc: string;
  file: string;
  badges: string[];
  code: string[];
  compile: string;
};

export const codeTabs: CodeTab[] = [
  {
    id: "core",
    tab: "FULL-STACK CORE",
    eyebrow: "01 · FULL-STACK CORE",
    title: "Next.js 15 & React 19 Server Architecture",
    desc: "High-throughput full-stack applications engineered with React 19 Server Components, strict TypeScript schemas and zero-layout-shift streaming hydration.",
    file: "src/app/api/projects/route.ts",
    badges: ["Next.js 15", "React 19", "TypeScript", "Vercel Edge"],
    code: [
      "export async function GET(req: NextRequest) {",
      '  const origin = req.headers.get("origin") ?? "bykashif.site"; // Whitelist verify',
      '  const payload = await edgeCache.resolve("kashif:projects:v1");',
      "  return NextResponse.json({ success: true, data: payload });",
      "}",
    ],
    compile: "Compiled src/app/api/projects/route.ts successfully · 0 errors · Ready on port 3000",
  },
  {
    id: "webgl",
    tab: "3D & WEBGL",
    eyebrow: "02 · 3D & WEBGL",
    title: "Three.js Scenes That Run At 60 FPS",
    desc: "Interactive product scenes built with Three.js and WebGL — instanced geometry, custom shaders and a render loop tuned for smooth motion on every device.",
    file: "src/scenes/showcase-orb.ts",
    badges: ["Three.js", "WebGL", "GSAP", "60 FPS"],
    code: [
      "const scene = new THREE.Scene();",
      "const camera = new THREE.PerspectiveCamera(45, size.w / size.h, 0.1, 100);",
      "const orb = new THREE.Mesh(geometry, shaderMaterial);",
      "renderer.setAnimationLoop((t) => {",
      "  orb.rotation.y = t * 0.0002; // kinetic presence",
      "  renderer.render(scene, camera);",
      "});",
    ],
    compile: "Compiled src/scenes/showcase-orb.ts successfully · 0 errors · 60 fps on mid-range mobile",
  },
  {
    id: "security",
    tab: "CYBER SECURITY & API GUARD",
    eyebrow: "03 · CYBER SECURITY & API GUARD",
    title: "Zero-Trust Hardening & OWASP Top-10 Defence",
    desc: "Every route is guarded with Row-Level Security, JWT verification, per-user rate limiting and strict Content-Security-Policy headers before a single byte ships.",
    file: "src/middleware/zero-trust.ts",
    badges: ["JWT", "RLS", "CSP", "Rate-Limit"],
    code: [
      "export async function guard(req: NextRequest) {",
      '  const token = await verifyJwt(req.headers.get("authorization"));',
      '  if (!token || !(await limiter.check(token.sub))) return new Response("Too Many Requests", { status: 429 });',
      "  return NextResponse.next({ headers: cspHeaders() }); // RLS + strict CSP",
      "}",
    ],
    compile: "Compiled src/middleware/zero-trust.ts successfully · 0 errors · OWASP Top-10 checks passing",
  },
];

export const architectureMetrics = [
  { label: "Projects Completed", value: "15+", to: 15, suffix: "+" },
  { label: "Core Web Vitals", value: "99/100", to: 99, suffix: "/100" },
  { label: "Zero-Trust Security", value: "100%", to: 100, suffix: "%" },
];

export const capabilityBars = [
  { icon: "nextdotjs", title: "Next.js 15 & React 19", sub: "Full-Stack UI & SSR", value: 98 },
  { icon: "typescript", title: "TypeScript & Node.js", sub: "Type-Safe Backend APIs", value: 96 },
  { icon: "threedotjs", title: "Three.js & WebGL", sub: "60fps 3D Scenes", value: 95 },
  { icon: "cloudflare", title: "Cloudflare & Linux Security", sub: "Zero-Trust CORS & WAF", value: 94 },
  { icon: "tailwindcss", title: "Tailwind CSS & Motion", sub: "Kinetic Interfaces", value: 99 },
  { icon: "postgresql", title: "PostgreSQL, MongoDB & Docker", sub: "Scalable Data & Containers", value: 93 },
];

/* ---------------------------- Projects ---------------------------- */

export type ProjectCategory = "Education" | "E-Commerce" | "Apps & SaaS" | "Portfolio";

export type Project = {
  id: string;
  index: string;
  title: string;
  desc: string;
  cover: string;
  tags: string[];
  category: ProjectCategory;
  live: string;
  caseStudy?: string;
};

export const projects: Project[] = [
  {
    id: "k-study",
    index: "#01",
    title: "K-Study Web (Kashif Tech)",
    desc: "Flagship smart study and English learning web app — 'Better English. Bigger dreams.' — with offline-first capability, device-private progress and native Urdu support.",
    cover: "k-study",
    tags: ["React.js", "Offline PWA", "Urdu Support", "EdTech"],
    category: "Education",
    live: "https://k-studyapp.vercel.app/#",
    caseStudy: "https://bykashif.site/projects/k-study-web",
  },
  {
    id: "vantique",
    index: "#02",
    title: "Vantique Noire Perfumes",
    desc: "Exclusive luxury fragrance storefront showcasing signature scents like Royal Oud, Ocean Breeze, Amber Touch and Midnight, curated mood collections and a seamless shopping experience.",
    cover: "vantique",
    tags: ["Luxury E-Commerce", "React", "Responsive UI", "Brand Storytelling"],
    category: "E-Commerce",
    live: "https://vantique-noire-perfumes.vercel.app/",
    caseStudy: "https://bykashif.site/projects/vantique-noire-perfumes",
  },
  {
    id: "portfolio",
    index: "#03",
    title: "Kashif Official Portfolio",
    desc: "Official creative engineering hub for Kashif Panhwer — interactive visual posters, a 3D hardware circuit hub, an instant WhatsApp project planner and GEO-ready structured content.",
    cover: "portfolio",
    tags: ["Next.js 15", "Three.js & Motion", "Personal Brand", "GEO SEO"],
    category: "Portfolio",
    live: "https://bykashif.site",
  },
  {
    id: "apna-kitchen",
    index: "#04",
    title: "Apna Kitchen Application",
    desc: "Full-stack restaurant and cloud-kitchen application designed for effortless menu discovery, smart cart customisation, live table or delivery ordering and appetising presentation.",
    cover: "apna-kitchen",
    tags: ["Full-Stack App", "FoodTech", "Digital Menu", "Mobile-First"],
    category: "Apps & SaaS",
    live: "https://kashif.zone.id/#/work/kitchen",
    caseStudy: "https://bykashif.site/projects/apna-kitchen-application",
  },
  {
    id: "naxora",
    index: "#05",
    title: "Naxora Luxury Watch Store",
    desc: "High-precision luxury timepiece e-commerce experience built around tactile product detail views, smooth filtering and mobile-first checkout polish.",
    cover: "naxora",
    tags: ["E-Commerce", "Luxury UI/UX", "JavaScript", "Conversion Flow"],
    category: "E-Commerce",
    live: "https://kashif.zone.id/#/work/naxora",
    caseStudy: "https://bykashif.site/projects/naxora-luxury-watch-store",
  },
  {
    id: "pk77",
    index: "#06",
    title: "PK77JOB Discovery Portal",
    desc: "Modern job-discovery and career platform connecting ambitious talent with verified employers through fast role filtering and clean application workflows.",
    cover: "pk77",
    tags: ["Job Portal", "Full-Stack", "Search & Filters", "Web App"],
    category: "Apps & SaaS",
    live: "https://kashif.zone.id/#/work/pk77",
    caseStudy: "https://bykashif.site/projects/pk77job-discovery-portal",
  },
];

export const projectFilters = ["All Systems", "Education", "E-Commerce", "Apps & SaaS", "Portfolio"] as const;

export const serviceOptions = [
  "Full-Stack Web Development",
  "Three.js 3D Experience",
  "Cyber Security Hardening",
  "Luxury E-Commerce Store",
  "AI & GEO Optimisation",
  "UI/UX & Graphic Design",
];

/* ----------------------------- Skills ----------------------------- */

export const skillGroups = [
  {
    title: "Full-Stack Engineering",
    color: "#ec4e39",
    skills: ["React 19", "Next.js 15", "TypeScript", "Tailwind CSS", "Node.js", "PHP / Laravel", "Prisma", "GraphQL"],
  },
  {
    title: "3D & Motion",
    color: "#3b82f6",
    skills: ["Three.js", "WebGL", "GSAP", "Framer Motion", "60 FPS UI"],
  },
  {
    title: "Data & Backend",
    color: "#0f766e",
    skills: ["PostgreSQL", "MongoDB", "Supabase", "Firebase", "Redis"],
  },
  {
    title: "Security & Cloud",
    color: "#7c3aed",
    skills: ["Cloudflare", "Linux WAF", "Vercel", "Docker", "Git"],
  },
  {
    title: "AI & Automation",
    color: "#d97706",
    skills: ["AI / LLM Apps", "RAG Pipelines", "GEO / AI SEO", "Schema.org + llms.txt"],
  },
];

/* ---------------------------- Services ---------------------------- */

export type Service = {
  id: string;
  index: string;
  title: string;
  tag: string;
  desc: string;
  cover: string;
  tags: string[];
};

export const services: Service[] = [
  {
    id: "full-stack",
    index: "#01",
    title: "Full-Stack Web Development",
    tag: "Build",
    desc: "Fast, modern web platforms — portfolios, dashboards and web apps built with React 19, Next.js 15 and TypeScript, backed by type-safe APIs and edge deployment.",
    cover: "cover-web",
    tags: ["React 19", "Next.js 15", "TypeScript"],
  },
  {
    id: "threejs",
    index: "#02",
    title: "Three.js 3D Experiences",
    tag: "3D & Motion",
    desc: "Interactive 3D scenes, product configurators and WebGL visuals tuned to run at 60 FPS — turning a flat page into something people remember.",
    cover: "cover-threejs",
    tags: ["Three.js", "WebGL", "GSAP"],
  },
  {
    id: "security",
    index: "#03",
    title: "Cyber Security Hardening",
    tag: "Zero-Trust",
    desc: "Battle-tested protection for your product: Row-Level Security, JWT verification, OWASP Top-10 mitigation, rate limiting and strict CSP headers.",
    cover: "cover-security",
    tags: ["RLS", "OWASP Top-10", "CSP"],
  },
  {
    id: "ecommerce",
    index: "#04",
    title: "Luxury E-Commerce Stores",
    tag: "Sell Online",
    desc: "High-conversion storefronts with tactile product views, smart filtering and mobile-first checkout — like Vantique Noire Perfumes and Naxora.",
    cover: "cover-ecommerce",
    tags: ["Storefront", "Checkout", "Luxury UI"],
  },
  {
    id: "ai-geo",
    index: "#05",
    title: "AI & GEO Optimisation",
    tag: "Get Found",
    desc: "Be discovered by people and AI assistants: semantic structure, Schema.org, llms.txt and content engineered for Google, ChatGPT, Gemini and Perplexity.",
    cover: "cover-ai",
    tags: ["LLM Ready", "GEO / AEO", "Schema.org"],
  },
  {
    id: "design",
    index: "#06",
    title: "UI/UX & Graphic Design",
    tag: "Design",
    desc: "Clean, branded interfaces and visuals — logos, posters, social creatives and motion that make your product feel premium on every screen.",
    cover: "cover-design",
    tags: ["UI / UX", "Branding", "Motion"],
  },
];

/* --------------------------- Testimonials ------------------------- */

export type Review = {
  id: string;
  name: string;
  date: string; // ISO (yyyy-mm-dd)
  rating: number;
  text: string;
  verified?: boolean;
};

export const seedReviews: Review[] = [
  {
    id: "base-1",
    name: "Ahsan Raza",
    date: "2026-10-29",
    rating: 5,
    verified: true,
    text: "Kashif Panhwer built our luxury e-commerce storefront with unbelievable speed and attention to detail. His React and Three.js animations gave our brand an international feel!",
  },
  {
    id: "base-2",
    name: "Zainab Ali",
    date: "2026-10-25",
    rating: 5,
    verified: true,
    text: "Working with Kashif on our custom web application and AI SEO setup was effortless. Clean backend architecture, top security, and super responsive communication on WhatsApp.",
  },
  {
    id: "base-3",
    name: "Bilal Memon",
    date: "2026-10-19",
    rating: 5,
    verified: true,
    text: "Best Full-Stack Web Developer from Mirpurkhas, Sindh! K-Study Web and Apna Kitchen show just how polished and fast Kashif's applications are.",
  },
];

export function formatReviewDate(iso: string) {
  const date = new Date(`${iso}T12:00:00Z`);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" }).format(date);
}

/* ----------------------------- Footer ----------------------------- */

export const footerNote =
  "© " + new Date().getFullYear() + " Kashif Panhwer · Mirpurkhas, Sindh, Pakistan";
