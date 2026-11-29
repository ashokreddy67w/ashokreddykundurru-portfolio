// Every URL here was checked to load publicly. Never add a Vercel dashboard or preview-only link.
export type Shot = { src: string; alt: string; caption: string; width: number; height: number };
export type ProjectLink = { kind: "live" | "demo" | "github"; label: string; href: string };

export type Project = {
  slug: string;
  name: string;
  tier: "flagship" | "featured" | "secondary";
  when: string;
  oneLine: string;
  role: string;
  commits: string | null; // code authorship note, backed by git history; null when not tracked
  shots: Shot[];
  intro: string;
  problem: string;
  contribution: string[];
  features: string[];
  stack: string[];
  challenges: { title: string; body: string }[];
  links: ProjectLink[];
  linkNote: string | null; // shown when there is no public link
  status?: "coming-soon"; // planned or in development: never shown as built or deployed
  category?: string;
  plan?: Plan;
  // Live projects only: what works today, known limits, and what is planned but not live.
  currentStatus?: { working: string[]; limitations: string[]; planned: string[] };
  outcome?: string; // past products, e.g. "Sold — July 2026"; shown where the date or a screenshot would be
};

export type Plan = {
  vision: string;
  useCases: { title: string; items: string[] }[];
  architecture: { layer: string; detail: string }[];
  workflow: string[];
  roadmap: { phase: string; items: string; state: "in-progress" | "next" | "later" }[];
  current: string;
};

const desktop = (src: string, alt: string, caption: string): Shot => ({ src, alt, caption, width: 1440, height: 900 });

export const projects: Project[] = [
  {
    slug: "emas-attendance",
    name: "EMAS Attendance",
    tier: "flagship",
    when: "Jul 2026 – now",
    oneLine: "Employee management and attendance for office, remote and field teams",
    role: "Co-Founder",
    commits: "All code written by me",
    shots: [
      desktop("/shots/emas-site.jpg", "EMAS product website hero", "emasattendance.com, the live product site"),
      desktop("/shots/emas-features.jpg", "EMAS feature overview", "Features: attendance, leave, GPS, shifts, roles"),
      desktop("/shots/emas-how.jpg", "EMAS how it works", "Onboarding flow from organization setup to attendance review"),
    ],
    intro:
      "EMAS is the attendance and workforce management SaaS I co-founded, and I write its code. Employees check in from their phone, managers see who's in, and HR gets clean records and leave approvals.",
    problem:
      "A lot of teams still track attendance on spreadsheets, paper registers and WhatsApp. Nobody can say for sure who checked in, where, or when, and every branch does it a bit differently.",
    contribution: [
      "Product vision, planning docs and roadmap",
      "Backend API and database design",
      "Web app, Android and iOS apps",
      "Auth, roles and tenant isolation",
      "Deployment and the public product site",
    ],
    features: [
      "Check-in and check-out with break tracking, work-from-home and outdoor-duty states",
      "GPS and field attendance, validated against configurable geofences",
      "Leave requests with manager and HR approval and a full status history",
      "Shift scheduling and attendance policies across departments and branches",
      "Employees, departments, branches and designations in one place",
      "Role-based views for employees, HR, organization admins and company owners",
      "Android and iOS apps from the same codebase",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "FastAPI", "Python", "PostgreSQL", "Redis", "Capacitor"],
    challenges: [
      {
        title: "Keeping companies apart",
        body: "Company scoping lives in Postgres row-level security, set by the server on every transaction. If a filter is missing, the query returns nothing instead of another company's rows.",
      },
      {
        title: "GPS is messy",
        body: "Accuracy varies by phone and indoors it can be far off. The server makes the geofence decision, not the app, and every attempt is logged for review.",
      },
      {
        title: "Sessions inside a mobile wrapper",
        body: "Cookies, CSRF protection and rotating refresh tokens have to behave the same in the Capacitor apps as in the browser.",
      },
    ],
    links: [{ kind: "live", label: "Visit live product", href: "https://emasattendance.com/" }],
    linkNote: null,
  },
  {
    slug: "qr-restaurant-ordering",
    name: "QR Restaurant Ordering SaaS",
    tier: "featured",
    when: "Mar 2026",
    oneLine: "Multi-restaurant ordering: customers scan a table QR, restaurants run orders, tables and billing",
    role: "Full-stack developer",
    commits: null,
    shots: [
      desktop("/shots/qr-demo.jpg", "QR restaurant platform role picker", "The demo: pick a role to explore its screens"),
      desktop("/shots/qr-owner.jpg", "Restaurant owner dashboard", "Restaurant owner dashboard (demo data)"),
    ],
    intro:
      "A multi-restaurant ordering platform. Customers scan the QR code on their table to browse the menu and order; restaurants manage menus, tables, kitchen orders and billing; a platform admin onboards and verifies restaurants.",
    problem: "Small restaurants lose time to paper order slips and waiting staff. Ordering from the table, straight to the kitchen, takes that friction out.",
    contribution: [
      "Designed the four-role product: platform admin, restaurant owner, staff and customer",
      "Built the clickable frontend prototype (23 screens across desktop, tablet and mobile)",
      "Built the Spring Boot backend for authentication and restaurant onboarding",
    ],
    features: [
      "Platform admin: verify restaurants, review onboarding, approve, reject or suspend",
      "Restaurant owner: menu, tables and QR codes, billing, reports and theme",
      "Staff: kitchen display board, floor view with a table map, per-table orders",
      "Customer: scan, browse the menu, add to cart, place an order and track it",
      "Separate JWT logins for platform admins and restaurant owners",
      "Email OTP verification, password reset and an activity log",
    ],
    stack: ["React", "Vite", "Tailwind CSS", "Java", "Spring Boot", "Spring Security", "JWT", "PostgreSQL"],
    challenges: [
      {
        title: "Two kinds of users, two auth realms",
        body: "Platform admins and restaurant owners have different permissions and different login flows, so they get separate JWT filters and security configs instead of one shared role flag.",
      },
      {
        title: "One product, four screen sizes",
        body: "Owners work on desktop, staff on tablets, customers on their phones. Each role's screens were designed for the device it is actually used on.",
      },
    ],
    links: [
      { kind: "demo", label: "Try demo", href: "https://qr-restaurant-saas-figma-demo.vercel.app/" },
      { kind: "github", label: "Backend on GitHub", href: "https://github.com/ashokreddy67w/qr-restaurant-saas-backend" },
      { kind: "github", label: "Frontend on GitHub", href: "https://github.com/ashokreddy67w/qr-restaurant-saas-figma-demo" },
    ],
    linkNote: "The demo is a frontend prototype with mocked data.",
  },
  {
    slug: "ai-support-agent",
    name: "AI Support & Resolution Agent",
    tier: "featured",
    when: "Sep 2026 – now",
    oneLine: "AI-powered product support and resolution, starting from a photo",
    role: "Co-Founder",
    commits: null,
    shots: [
      {
        src: "/shots/ai-support-agent.jpg",
        alt: "AI Support & Resolution Agent overview: the guided support screen on a laptop, with on-device product recognition, label text extraction, a guided support journey, a drafted support request and case tracking",
        caption: "AI Support & Resolution Agent: identify, investigate, resolve",
        width: 1672,
        height: 941,
      },
    ],
    intro:
      "An independent AI-powered product support and resolution platform I co-founded, in active development. It helps customers identify their product from a photo, look into the problem and reach support without repeatedly answering basic product questions.",
    problem:
      "Support conversations often waste time asking customers, “Which model do you have?”\n\nCustomers struggle to find model numbers, read product labels, or explain exactly what they're seeing.\n\nAI Support & Resolution Agent starts with a photo instead. It recognises the type of product and reads the label for the brand, model and serial number. Anything it can't see clearly is left for the customer to fill in, not guessed.\n\n**Less back-and-forth. Better product identification. More informed support conversations.**",
    contribution: [
      "Product design and the full customer support journey",
      "On-device recognition: the MobileCLIP-S0 vision encoder on ONNX Runtime, matched against precomputed label embeddings",
      "Label OCR and parsing for brand, model and serial number",
      "Camera capture, the case workflow and the privacy rules for session data",
    ],
    features: [
      "Recognises the product type from a photo, on the device, with MobileCLIP-S0",
      "Reads the brand, model and serial number from the label with Tesseract.js OCR",
      "Fills in only what the photo actually showed; brands come from the label and are never guessed",
      "Take a photo with the camera or upload one, then check and correct every detail",
      "Guided support journey: possible causes to check and a drafted support email",
      "A case timeline that follows the request through to a resolution",
      "Privacy-focused: photos are processed in the browser and never uploaded",
    ],
    stack: ["Next.js", "React", "TypeScript", "MobileCLIP-S0", "ONNX Runtime", "Tesseract.js"],
    challenges: [
      {
        title: "Knowing when not to answer",
        body: "A wrong model number is worse than no answer. Only what the photo actually showed is filled in, brands are read from the label and never guessed, and the customer checks every detail before anything is sent.",
      },
      {
        title: "Real AI, no uploads",
        body: "Recognition runs entirely in the browser: the vision model and the OCR engine download once, then each photo is analysed on the device and never leaves it. MobileCLIP's 8-bit weights gave near-random results in testing, so it runs at full precision.",
      },
    ],
    currentStatus: {
      working: [
        "Live at ai-support-agent-teal.vercel.app, in active development",
        "On-device product recognition and label reading; photos are never uploaded",
        "The guided support request: photo and problem, detail check, assistant steps and a case timeline",
      ],
      limitations: [
        "Recognition chooses from a fixed list of 18 product types and reads only clearly printed label text, so the customer always checks the result",
        "The first analysis downloads about 80 MB (the vision model and OCR engine); later analyses are fast while the browser keeps them cached",
        "Contacting support teams isn't connected yet: the sent email and company replies are illustrative and follow one prepared script",
        "The investigation matches keywords; it doesn't understand language",
        "A case exists only in the visitor's browser tab: no accounts, and nothing is stored on a server",
      ],
      planned: [
        "Product manual investigation",
        "Warranty investigation",
        "Evidence-based troubleshooting grounded in the photos",
        "Manufacturer communication, case tracking and resolution management with real support teams",
      ],
    },
    links: [{ kind: "live", label: "Try it live", href: "https://ai-support-agent-teal.vercel.app/" }],
    linkNote: null,
  },
  {
    slug: "smartliv-abhee",
    name: "SmartLiv & ABHEE",
    tier: "featured",
    when: "Jun – Oct 2026",
    oneLine: "Smart home brand websites and a switchboard design tool",
    role: "Designer & developer",
    commits: null,
    shots: [
      desktop("/shots/smartliv-site.jpg", "SmartLiv website hero", "smartliv.io"),
      desktop("/shots/abhee.jpg", "ABHEE Smart Home Systems website", "abheesmarthomesystems.com"),
      { src: "/shots/smartliv-designer.jpg", alt: "SmartLiv switchboard designer", caption: "The switchboard designer tool", width: 1280, height: 800 },
    ],
    intro:
      "Work for two smart home businesses: the SmartLiv brand website, the ABHEE Smart Home Systems website, and a switchboard designer that lets customers plan every room and download one PDF for the installer.",
    problem: "Smart home buyers need to see what's possible and then pin down exact switch layouts. Both used to happen over calls and sketches.",
    contribution: ["Designed and built both websites", "Built the switchboard designer end to end", "Deployment and ongoing updates"],
    features: [
      "SmartLiv: cinematic product site with scene demos and consultation booking",
      "ABHEE: services, products and project galleries with WhatsApp contact",
      "Designer: rooms, a 240-icon switch catalogue, fan and regulator rules",
      "Designer: one combined PDF, generated in the browser",
      "Designer: projects saved locally, with JSON import and export",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Vite", "Vitest"],
    challenges: [
      {
        title: "No backend for the designer",
        body: "Projects live in the browser and PDFs are generated client-side, so the tool is just static files: nothing to run, secure or pay for.",
      },
      {
        title: "Layout rules that match real hardware",
        body: "A fan regulator takes two switch places and sockets take two. The layout logic had to model the physical board, not just a grid of icons.",
      },
    ],
    links: [
      { kind: "live", label: "Visit SmartLiv", href: "https://smartliv.io/" },
      { kind: "live", label: "Visit ABHEE", href: "https://www.abheesmarthomesystems.com/" },
      { kind: "github", label: "View GitHub", href: "https://github.com/ashokreddy67w/smartliv-website" },
    ],
    linkNote: null,
  },
  {
    slug: "ai-assistant",
    name: "AI Assistant",
    tier: "secondary",
    when: "Jun 2025 – Jul 2026",
    oneLine: "AI voice assistant that answered calls for restaurants, hotels and hostels",
    role: "Built the product from scratch",
    outcome: "Sold — July 2026",
    commits: null,
    shots: [],
    intro:
      "Started in June 2025 during my final year of college, AI Assistant was an AI-powered voice assistant I built from scratch. It automatically answered incoming calls and spoke naturally with callers, handled customer enquiries, and collected booking details for restaurants, hotels and hostels. I sold the product in July 2026.",
    problem:
      "Restaurants, hotels and hostels take customer enquiries and booking requests over the phone.\n\nAI Assistant answered those calls automatically and spoke naturally with callers, like a real person: it handled their enquiries and collected their booking details.",
    contribution: ["Built the product from scratch", "Started it in June 2025, during my final year of college", "Sold the product in July 2026"],
    features: [
      "Answered incoming calls automatically",
      "Spoke naturally with callers, like a real person",
      "Handled customer enquiries",
      "Collected booking details for restaurants, hotels and hostels",
    ],
    stack: [],
    challenges: [],
    links: [],
    linkNote: "Sold in July 2026, so there is no public link or demo. It is no longer an active product of mine.",
  },
];

export type ClientSite = { name: string; kind: string; place: string; href: string; shot: string; stack: string[]; summary: string };

export const clientSites: ClientSite[] = [
  {
    name: "ABHEE Smart Home Systems",
    kind: "Smart home installer",
    place: "Andhra Pradesh",
    href: "https://www.abheesmarthomesystems.com/",
    shot: "/shots/abhee.jpg",
    stack: ["Next.js", "TypeScript", "Tailwind"],
    summary: "Services, products and project galleries, with WhatsApp booking.",
  },
  {
    name: "SmartLiv",
    kind: "Smart home brand",
    place: "smartliv.io",
    href: "https://smartliv.io/",
    shot: "/shots/smartliv-site.jpg",
    stack: ["Next.js", "Framer Motion", "Tailwind"],
    summary: "A cinematic brand site with scene demos and consultation booking.",
  },
  {
    name: "ABHEE Car Shopee",
    kind: "Car audio & accessories",
    place: "Guntur",
    href: "https://abhee-car-shopee-tirupati.vercel.app/",
    shot: "/shots/carshopee.jpg",
    stack: ["Next.js", "TypeScript", "Tailwind"],
    summary: "Services, products and brands, with quote, call and WhatsApp actions and a verified map pin.",
  },
  {
    name: "Dr. Uma's Skin, Hair & Laser",
    kind: "Dermatology clinic",
    place: "Guntur",
    href: "https://drumaguntur.vercel.app/",
    shot: "/shots/druma.jpg",
    stack: ["Next.js", "TypeScript", "Tailwind"],
    summary: "Doctor profile, treatments, reviews and one-tap calling and directions.",
  },
  {
    name: "Dr. Indira's Skin & Hair Clinic",
    kind: "Dermatology clinic",
    place: "Guntur",
    href: "https://dr-indira-skin-hair-clinic.vercel.app/",
    shot: "/shots/indira.jpg",
    stack: ["Next.js", "TypeScript", "Tailwind"],
    summary: "Services, clinic hours and appointment booking over phone and WhatsApp.",
  },
  {
    name: "Vennela Dental Clinic",
    kind: "Dental clinic",
    place: "Kukatpally, Hyderabad",
    href: "https://vennela-dental-kbhp.vercel.app/",
    shot: "/shots/vennela.jpg",
    stack: ["Next.js", "TypeScript", "Tailwind"],
    summary: "Treatments, facilities, clinic hours and call or online booking.",
  },
  {
    name: "Smart Pearls Pre School",
    kind: "Pre-school",
    place: "Madhapur, Hyderabad",
    href: "https://smartpearl.vercel.app/",
    shot: "/shots/smartpearl.jpg",
    stack: ["Next.js", "TypeScript", "Tailwind"],
    summary: "Programs, activities, a gallery and visit enquiries for parents.",
  },
  {
    name: "PureProtein",
    kind: "Plant-based food brand",
    place: "Soya products",
    href: "https://pureprotein.vercel.app/",
    shot: "/shots/pureprotein.jpg",
    stack: ["HTML", "CSS"],
    summary: "A light, fast product site for fresh tofu, soya milk and curd.",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
