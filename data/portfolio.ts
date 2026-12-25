export type SkillGroup = {
  name: string;
  /** Leave `logo` out for skills that have no mark of their own. */
  items: { name: string; logo?: string }[];
};

/** One phase of the delivery process, and what was actually produced in it. */
export type ProcessStep = {
  phase: string;
  did: string;
  artifact?: string;
};

export type Metric = {
  value: string;
  label: string;
};

export type Project = {
  /** Case address on the page: /#case-<slug>. */
  slug: string;
  title: string;
  /** One or two sentences for the home page and the top of the case page. */
  summary: string;
  /** "nov" puts the project under Work; everything else goes in Other projects. */
  group?: "nov";
  /** Image for the home page and case page. Falls back to previewUrl. */
  cover?: string;
  /** Context under the title in the case: who it was for, or what kind of work.
      Left out when it would only repeat the role or the problem. */
  subtitle?: string;
  /** What it is, in a sentence or two. The case shows it only when there is no problem. */
  description: string;
  bullets: string[];
  tags: string[];
  liveUrl: string;
  repoUrl: string;
  previewUrl: string;
  screenshots?: string[];
  kind: "Web App" | "Game" | "Data";
  gameUrl?: string;

  // Case-study fields. Present on the documented projects; the modal degrades
  // gracefully to a short overview when they are absent.
  problem?: string;
  solution?: string;
  role?: string;
  method?: string;
  hardPart?: { title: string; body: string };
  metrics?: Metric[];
  process?: ProcessStep[];
  diagram?: "tempus" | "sigma" | "sipp";
  /** Who uses the system. */
  usedBy?: string;
  /** Alt text for `screenshots`, in the same order. Not shown on screen. */
  captions?: string[];
  /** Shown when a project cannot simply be opened in a browser. */
  access?: string;
  /** The screens hold made-up data: this line sits above the gallery, and its viewer
   *  marks every screen as fictional. */
  fictionalData?: string;
  /** Only for the Selected work panels on the home page. */
  feature?: {
    /** Short label above the title, such as the system's internal name. */
    label: string;
    /** One line on what changed for the people using it. */
    headline: string;
    /** What the work covered, as short words under the figure. */
    scope: string[];
    /** A phone screenshot laid over the main one. */
    phone?: { src: string; width: number; height: number };
  };
};

export const portfolio = {
  name: "Rosidah Rahmati",
  brand: "KakRos",
  role: "Software Engineer",
  /** The hero has no tagline: the name is the heading and this photo says the rest. */
  /** One photo, twice. `wide` is for laptops: a medium shot (head to mid
   *  thigh, eyes on the upper third) for the photo panel on the right.
   *  `tall` is for phones, where it fills the screen behind the name. */
  heroPhoto: {
    wide: { src: "/photos/at-nov-medium.bd11dcdc.webp", width: 1215, height: 1430 },
    tall: { src: "/photos/at-nov-tall.ae345a2e.webp", width: 1125, height: 1600 },
    alt: "Rosidah in her NOV work uniform at the NOV XL Systems office.",
  },
  email: "rosidah.career@gmail.com",
  cv: "/Rosidah-Rahmati-CV.pdf",
  education: {
    title: "Informatics, Diponegoro University",
    period: "Aug 2022 to Mar 2026",
    gpa: "3.85",
  },
  social: {
    github: "https://github.com/byochiram",
    linkedin: "https://www.linkedin.com/in/rosidah-rahmati/",
  },
  /** Tools only, each one used in a project shown on the page. Practices such
   *  as requirements and user training show in the cases instead. */
  skills: [
    {
      name: "Languages",
      items: [
        { name: "PHP", logo: "/logos/php.svg" },
        { name: "JavaScript", logo: "/logos/javascript.svg" },
        { name: "TypeScript", logo: "/logos/typescript.svg" },
        { name: "Python", logo: "/logos/python.svg" },
        { name: "SQL", logo: "/logos/sql.svg" },
      ],
    },
    {
      name: "Frameworks",
      items: [
        { name: "Laravel", logo: "/logos/laravel.svg" },
        { name: "React", logo: "/logos/react.svg" },
        { name: "Next.js", logo: "/logos/next-js.svg" },
        { name: "Django", logo: "/logos/django.svg" },
        { name: "Express", logo: "/logos/express-js.svg" },
      ],
    },
    {
      name: "UI & design",
      items: [
        { name: "Tailwind CSS", logo: "/logos/tailwind-css.svg" },
        { name: "Bootstrap", logo: "/logos/bootstrap.svg" },
        { name: "Figma", logo: "/logos/figma.svg" },
      ],
    },
    {
      name: "Databases",
      items: [
        { name: "MySQL", logo: "/logos/mysql.svg" },
        { name: "PostgreSQL", logo: "/logos/postgresql.svg" },
        { name: "SQLite", logo: "/logos/sqlite.svg" },
        { name: "Supabase", logo: "/logos/supabase.svg" },
      ],
    },
    {
      name: "APIs & tests",
      items: [
        { name: "REST APIs", logo: "/logos/rest-api.svg" },
        { name: "Postman", logo: "/logos/postman.svg" },
        { name: "Pest", logo: "/logos/pest.svg" },
        { name: "Midtrans", logo: "/logos/midtrans.png" },
        { name: "Duitku", logo: "/logos/duitku.png" },
      ],
    },
    {
      name: "Data",
      items: [
        { name: "Pandas", logo: "/logos/pandas.svg" },
        { name: "scikit-learn", logo: "/logos/scikit-learn.svg" },
        { name: "Streamlit", logo: "/logos/streamlit.svg" },
        { name: "Power BI", logo: "/logos/power-bi.svg" },
      ],
    },
    {
      name: "Deployment",
      items: [
        { name: "Git", logo: "/logos/git.svg" },
        { name: "Docker", logo: "/logos/docker.svg" },
        { name: "Nginx", logo: "/logos/nginx.svg" },
        { name: "Vercel", logo: "/logos/vercel.svg" },
        { name: "Oracle Cloud", logo: "/logos/oracle-cloud.svg" },
      ],
    },
  ] satisfies SkillGroup[],
  projects: [
    {
      slug: "quality-inspection",
      title: "Quality Inspection",
      group: "nov",
      summary:
        "Inspectors fill in every check on a tablet or phone, and each sheet still prints like its paper original.",
      subtitle: "QAAPP, for the Quality team at NOV XL Systems",
      feature: {
        label: "QAAPP · Quality team",
        headline: "Inspectors fill in every check on a tablet or phone, and each sheet still prints like its paper original.",
        scope: ["Inspection forms", "Link to production", "Sign-off and change log", "Paper-identical print", "Rules in the database"],
        phone: { src: "/projects/quality/joint-form-phone.dad32e3c.webp", width: 760, height: 1645 },
      },
      description:
        "An inspection system that replaces the Quality team's paper forms. Inspectors record every joint, connector and protector on a tablet or phone, an admin checks the sheet, and each sheet still prints like the paper original.",
      bullets: [
        "Job orders, joints and protectors come from the production database over a read-only connection, so inspectors only enter what they measure",
        "Both ends of a joint side by side, with Accept and Reject, laid out for tablets and phones",
        "Each sheet prints and exports in the layout of its paper form, so the paper archive keeps working",
        "Sign-off by initials, with an extra check on the forms that require one, and a change log of who changed what, when and why",
        "Key rules enforced in the database, so a bug in the app cannot bypass them",
        "Choice lists and value ranges that admins can change without new code",
      ],
      tags: ["Laravel", "React", "TypeScript", "PostgreSQL"],
      liveUrl: "#",
      repoUrl: "#",
      previewUrl: "/projects/quality/dashboard.76165094.webp",
      screenshots: [
        "/projects/quality/dashboard.76165094.webp",
        "/projects/quality/job-orders.ad358062.webp",
        "/projects/quality/bjo-detail.11189fb7.webp",
        "/projects/quality/joint-form.89347b32.webp",
        "/projects/quality/joint-form-phone.dad32e3c.webp",
        "/projects/quality/change-log.62643a22.webp",
      ],
      captions: [
        "Dashboard: drafts to continue, sheets waiting for a check, and what each shift filled in.",
        "Job orders pulled from production, filtered by number, customer, process or status.",
        "One job order: its forms, the progress of each, and the sheet behind it.",
        "Filling in a joint: both ends side by side. Values that came from production are marked.",
        "The same form on a phone.",
        "Change log: every correction with who made it, when and why.",
      ],
      kind: "Web App",
      role: "End to end, from requirements to handover",
      problem:
        "Inspection ran on paper, with a different form for each kind of check, each with its own measurements and accepted ranges. Job order and joint data that already existed in the production system was copied by hand, two shifts worked on the same job orders, and a correction on paper left no clear trace.",
      solution:
        "One app for the whole inspection, from finding the job order to the printed sheet:",
      metrics: [{ value: "24", label: "paper forms, now one app" }],
      hardPart: {
        title: "Production data did not mean what it seemed to",
        body: "A column named after protectors actually pointed to a different table. Trusting the name would have put the wrong protector number on an inspection sheet, with no error to warn anyone. So I traced what each column links to instead of guessing from its name, and added a test that fails if a column the app reads is renamed or removed.",
      },
      process: [
        {
          phase: "Learn the inspection",
          did: "Asked how each form is filled in, what is measured by hand, what already exists in production and which forms depend on each other, then watched inspections on the floor.",
        },
        {
          phase: "Turn 24 forms into data",
          did: "Each paper form became fields, choice lists and accepted ranges, stored as data rather than hard-coded.",
        },
        {
          phase: "Connect to production",
          did: "Read job orders, joints and protectors from the production database with an account that cannot write.",
        },
        {
          phase: "Build the sheets",
          did: "Forms for tablets and phones, sign-off by initials, the change log, and printing in each paper form's layout.",
        },
        {
          phase: "Test against real cases",
          did: "Turned real inspection cases into automated tests (Pest).",
        },
        {
          phase: "Hand over",
          did: "Trained 7 Quality staff across 2 shifts and handed the app over to the team.",
        },
      ],
      access: "Shown with permission. Names, customers and job orders in the screens are fictional.",
      fictionalData: "Shown with permission. Names, customers and job orders are fictional.",
    },
    {
      slug: "production-tracking",
      title: "Production System",
      group: "nov",
      summary:
        "New and rebuilt modules in a production system operators use every shift.",
      subtitle: "PRODUCE, for the production team at NOV XL Systems",
      feature: {
        label: "PRODUCE · Production team",
        headline: "New and rebuilt modules in a system operators use every shift.",
        scope: ["Job Operation (new)", "Tracking Hours", "Connectors", "Rework and scrap", "Operator form"],
      },
      description:
        "New features for the threading and welding production system. Operators record work per joint on tablets beside the machines, and supervisors follow hours, progress and rejects per job order.",
      bullets: [
        "Job Operation (new): the operations of each job order, and for each one whether its hours come from operator start and stop or from quantity times cycle time",
        "Tracking Hours (rebuilt): a recap per job order and per operation, with reject status and Excel export",
        "Connectors: the threading and welding flows, with checks for duplicate numbers and a tracking view",
        "Rework and scrap: a decision for each rejected joint, with the output recalculated and every pass kept in the history",
        "Operator form: rebuilt for the tablets beside the machines",
      ],
      tags: ["Python", "Django", "PostgreSQL", "Bootstrap"],
      liveUrl: "#",
      repoUrl: "#",
      previewUrl: "/projects/production/tracking-hours.79ac5bbc.webp",
      screenshots: [
        "/projects/production/tracking-hours.79ac5bbc.webp",
        "/projects/production/job-operation.6e58964d.webp",
        "/projects/production/connector-tracking.88e67b26.webp",
        "/projects/production/operator-form.fc1b0e30.webp",
        "/projects/production/rework-scrap.a2559f67.webp",
        "/projects/production/finish-shift.e332f841.webp",
      ],
      captions: [
        "Tracking Hours: total hours of a job order, split by operation and by how they were recorded.",
        "Job Operation: the operations of a job order and how each one records its hours.",
        "Connector Tracking: each connector from threading to welding onto the pipe.",
        "Operator form on a tablet: order, operation and joint first, then start and stop.",
        "A shift record with several passes, rework and scrap. Each pass keeps its history.",
        "Finish page: hours from the records against booked hours, with the difference to explain.",
      ],
      kind: "Web App",
      role: "Joined the team on a live system",
      problem:
        "Operators record every shift in this system, and its hours feed reports for management. The operation code was typed by hand, hours counted by quantity times cycle time had no place in the totals, and several rules lived only in people's heads.",
      metrics: [{ value: "5", label: "modules added or rebuilt" }],
      hardPart: {
        title: "One new concept, felt in every menu",
        body: "Replacing that hand-typed code with operations that follow each job order's routing document reached the operator form, the ERP export, the dashboard, the hours recap, the efficiency (OEE) report and the XL100 forms. Old records had to keep working, so before release I ran the OEE report with the old and the new code on a backup copy of the live database and compared every shift.",
      },
      process: [
        {
          phase: "Follow a job order",
          did: "Traced a job order from its operations to the efficiency (OEE) report, to see which records feed each figure.",
        },
        {
          phase: "Ask before changing",
          did: "Several rules were not written down, so I asked operators, leadmen and production staff what each page should do.",
        },
        {
          phase: "Add Job Operation",
          did: "Operations that follow each job order's routing document, and for each one whether hours come from start and stop or from quantity times cycle time.",
        },
        {
          phase: "Rework, scrap and connectors",
          did: "A decision for each rejected joint, with output recalculated and every pass kept, and connector flows for threading and welding.",
        },
        {
          phase: "Compare old and new",
          did: "Ran the OEE report with the old and the new code on a backup copy of the live database, and released only when every shift matched.",
        },
      ],
      access: "Shown with permission. Names, customers and job orders in the screens are fictional.",
      fictionalData: "Shown with permission. Names, customers and job orders are fictional.",
    },
    {
      slug: "tempus-auctions",
      title: "Tempus Auctions",
      summary:
        "Online watch auctions with bidding, payment and shipping. My thesis project, designed and built alone.",
      cover: "/projects/tempus/preview-2.3fc352dc.webp",
      subtitle: "Thesis project for PT Tempus Collective Indonesia",
      description:
        "An online auction platform for Tempus Collective, built as my undergraduate thesis. It adds bidding to a shop that only sold at fixed prices.",
      bullets: [
        "Separate access for guests, bidders, admins and a superadmin",
        "Bid validation and email verification",
        "Winner invoices paid through Duitku, with shipping cost quoted from RajaOngkir",
      ],
      tags: ["Laravel", "PHP", "MySQL", "Duitku", "RajaOngkir", "Blade", "Tailwind CSS"],
      liveUrl: "https://auctions.kakros.id/",
      repoUrl: "https://github.com/byochiram/watch-auction-system",
      previewUrl: "/projects/tempus/preview-1.7459e355.webp",
      screenshots: [
        "/projects/tempus/preview-1.7459e355.webp",
        "/projects/tempus/preview-2.3fc352dc.webp",
        "/projects/tempus/preview-3.77479d3b.webp",
        "/projects/tempus/preview-4.207dd4a1.webp",
        "/projects/tempus/preview-5.22dbfc1f.webp",
        "/projects/tempus/preview-6.4ce33564.webp",
        "/projects/tempus/preview-7.b74e587a.webp",
        "/projects/tempus/preview-8.e1c550d6.webp",
        "/projects/tempus/preview-9.f8f893b8.webp",
      ],
      kind: "Web App",
      problem:
        "Tempus sold collectible watches at fixed prices on WooCommerce, and some sales went through Instagram DMs outside the system. Fixed prices do not suit collectibles, whose value depends on rarity, condition and demand.",
      solution:
        "An auction platform where buyers set the price through bidding. It covers the full flow: scheduling a lot, bidding, winner payment and shipping.",
      role: "Solo project: requirements, design, development and testing",
      method: "ICONIX Process",
      hardPart: {
        title: "Auction closing and payment rules",
        body:
          "Two rules protect the auction. If a bid arrives in the final minutes, the closing time is extended so other bidders can respond. If the winner does not pay the invoice within 24 hours, the lot is rescheduled instead of going to the runner-up, and the winner cannot bid for one week.",
      },
      access:
        "Live demo. Payments use the Duitku sandbox, so no real money is charged.",
      metrics: [
        { value: "17", label: "use cases" },
        { value: "161", label: "black-box tests, all passed" },
      ],
      process: [
        {
          phase: "Requirements gathering",
          did: "Walked the live WooCommerce store and the Instagram channel to see how selling actually worked, then interviewed the owner to confirm the flow and pin down the auction rules.",
          artifact: "AS-IS and TO-BE activity diagrams",
        },
        {
          phase: "Requirements analysis",
          did: "Turned the interview into functional requirements, then modelled the domain and mapped 17 use cases across guest, bidder, admin and superadmin.",
          artifact: "Domain model, use case diagram",
        },
        {
          phase: "Preliminary design",
          did: "Traced each use case through its success and failure paths. The payment timeout and suspension rules were defined at this stage.",
          artifact: "Robustness diagrams",
        },
        {
          phase: "Detailed design",
          did: "Specified object interactions and the database structure, and drew the screens before writing them.",
          artifact: "Sequence diagram, class diagram, 25 GUI storyboards",
        },
        {
          phase: "Implementation",
          did: "Built it in Laravel with Blade: catalog and lot detail, email-verified registration, bidding with anti-sniping, payment through a gateway, and shipping cost from a courier API.",
        },
        {
          phase: "Testing",
          did: "Ran 161 black-box test scenarios across all 17 use cases. All returned the expected result.",
          artifact: "Black-box test report",
        },
      ],
      diagram: "tempus",
    },
    {
      slug: "mall-tenant",
      title: "Mall Tenant Management",
      summary:
        "Units, leases, invoices and payments for a shopping mall, with seven user roles.",
      cover: "/projects/mall/preview-4.339c3d6a.webp",
            description:
        "A management system for the tenant side of a shopping mall: units and floors, lease contracts and renewals, invoicing, payments with uploaded proof, and automated reminders.",
      bullets: [
        "Tenant directory with contacts, documents, notes and unit assignments",
        "Floor plan with per-unit area, rate per m², and occupancy status",
        "Lease contracts with renewal and termination, service charge and revenue share",
        "Invoicing with bulk generation, payment verification, and an aging report",
        "Each staff role sees only its own work, and tenants have their own portal",
        "Every payment linked to its invoice and proof, and every change written to an activity log",
      ],
      tags: ["React", "Express", "PostgreSQL", "Prisma", "JWT", "Nginx"],
      liveUrl: "https://mall.kakros.id/",
      repoUrl: "https://github.com/byochiram/mall-tenant-app",
      previewUrl: "/projects/mall/preview-1.83d54668.webp",
      screenshots: [
        "/projects/mall/preview-1.83d54668.webp",
        "/projects/mall/preview-2.433a6f47.webp",
        "/projects/mall/preview-3.2706030e.webp",
        "/projects/mall/preview-4.339c3d6a.webp",
        "/projects/mall/preview-5.bbaa47db.webp",
        "/projects/mall/preview-6.c02653e5.webp",
        "/projects/mall/preview-7.602b4753.webp",
        "/projects/mall/preview-8.9cfd6141.webp",
        "/projects/mall/preview-9.cd7b5e63.webp",
        "/projects/mall/preview-10.c04deaea.webp",
        "/projects/mall/preview-11.af8a9a84.webp",
      ],
      kind: "Web App",
      problem:
        "Mall tenancy is often managed in spreadsheets and chat. Lease renewals are noticed late, invoices are prepared by hand, and payment proof arrives as photos that are not linked to any invoice.",
      solution:
        "One system where every unit, lease, invoice and payment is linked, with reminders sent on time:",
      role: "Solo project: React front end and Express API",
      hardPart: {
        title: "Payment proof that disappeared",
        body:
          "The first version ran on free tiers (Vercel, Render and Neon). The API server slept when idle, and every redeploy wiped the uploaded payment proof, so an invoice could lose the evidence that it was paid. I moved everything to one VPS with persistent storage, where uploads stay and there is no cold start.",
      },
      metrics: [{ value: "7", label: "roles, checked on every endpoint" }],
      process: [
        {
          phase: "Data modelling",
          did: "Modelled the tenancy data before writing endpoints: floors and units, tenants and contacts, leases and renewals, invoices and line items, payments, notifications and logs.",
          artifact: "Prisma schema, 17 models",
        },
        {
          phase: "API design",
          did: "Split the server into modules by area instead of one route file: auth, tenant, unit, contract, billing, payment, notification, dashboard, upload, activity log and tenant portal.",
          artifact: "11 Express modules",
        },
        {
          phase: "Implementation",
          did: "Built JWT authentication with hashed passwords and seven roles checked on every endpoint. Leasing staff cannot access finance, and tenants only see their own unit. Added request validation, payment proof upload and a nightly job for reminder emails.",
          artifact: "React client, Express API, role guards",
        },
        {
          phase: "Testing",
          did: "Wrote integration tests for auth, billing, contracts, tenants, units and notifications.",
          artifact: "Jest test suites",
        },
        {
          phase: "Deployment",
          did: "Moved from free tiers to one Tencent Cloud VPS, so uploads persist and the API never sleeps.",
          artifact: "Tencent Cloud VPS, mall.kakros.id",
        },
      ],
    },
    {
      slug: "kasirapp",
      title: "KasirApp",
      summary:
        "Point of sale with a full stock history and payments confirmed by the gateway.",
      cover: "/projects/kasir/preview-3.b3eb7c71.webp",
            description:
        "A point of sale system for a shop: transactions and printed receipts, stock with a full history, customers with points, purchase orders, expenses and profit reports. QRIS and virtual account payments are confirmed through a payment gateway.",
      bullets: [
        "Cashier screen with barcode scan, keyboard shortcuts, and an 80mm printable receipt",
        "Every stock movement recorded with before and after values and who made it",
        "Purchase orders from draft to received, updating stock and cost price on arrival",
        "QRIS and virtual account payments through Midtrans",
        "Two roles, checked on every API route",
      ],
      tags: ["Next.js", "TypeScript", "SQLite", "Tailwind CSS", "Midtrans", "Docker"],
      liveUrl: "https://kasir.kakros.id/",
      repoUrl: "https://github.com/byochiram/kasir-pos",
      previewUrl: "/projects/kasir/preview-1.72be57eb.webp",
      screenshots: [
        "/projects/kasir/preview-1.72be57eb.webp",
        "/projects/kasir/preview-2.e8f290e5.webp",
        "/projects/kasir/preview-3.b3eb7c71.webp",
        "/projects/kasir/preview-4.80cdeb1e.webp",
        "/projects/kasir/preview-5.ef337e50.webp",
        "/projects/kasir/preview-6.e0bf0a23.webp",
        "/projects/kasir/preview-7.cd60c465.webp",
        "/projects/kasir/preview-8.2f59efb5.webp",
        "/projects/kasir/preview-9.908fc143.webp",
      ],
      kind: "Web App",
      problem:
        "A shop that records sales by hand cannot easily check which stock moved, whether the cash matches sales, or whether the day was profitable after cost price. Non-cash payments can also be marked as paid with no proof that the money arrived.",
      solution:
        "A point of sale where the server, not the browser, decides every amount and every stock change:",
      role: "Solo project: from database to receipt printing",
      hardPart: {
        title: "Confirming payments",
        body:
          "The browser never sends a calculated amount: the server works out every total from the raw discount and the store's tax setting. QRIS and virtual account payments count as paid only when Midtrans confirms them through a signed webhook, and the cashier screen also checks in case the webhook is late. Both paths first check whether the payment is already recorded, so points are never added twice.",
      },
      access:
        "Live demo with sample accounts (credentials are in the repository README). Payments use the Midtrans sandbox, so no real money is charged.",
    },
    {
      slug: "sigma",
      title: "SiGMA",
      summary:
        "Study plan approval for academic advisors. First place in the course capstone.",
      cover: "/projects/sigma/preview-5.04033e55.webp",
      subtitle: "Capstone for the Software Project course",
      description:
        "A semester study plan (IRS) system for a university, built as a team capstone. I built the academic advisor side: approving study plans and handling revision and cancellation requests.",
      bullets: [
        "Academic advisor module for reviewing student study plans",
        "Approving study plans, allowing revisions and cancellations, and a recap per student",
        "Filters, status tracking, validation rules and PDF printing of each student's history",
      ],
      tags: ["Laravel", "PHP", "MySQL", "Blade", "Tailwind CSS", "Bootstrap"],
      liveUrl: "https://sigma.kakros.id/",
      repoUrl: "https://github.com/byochiram/SigmaPPL",
      previewUrl: "/projects/sigma/preview-1.ab48cb1e.webp",
      screenshots: [
        "/projects/sigma/preview-1.ab48cb1e.webp",
        "/projects/sigma/preview-2.ce73bd1e.webp",
        "/projects/sigma/preview-3.e8dda98f.webp",
        "/projects/sigma/preview-4.83378a1d.webp",
        "/projects/sigma/preview-5.04033e55.webp",
        "/projects/sigma/preview-6.a389b060.webp",
        "/projects/sigma/preview-7.28e92a52.webp",
        "/projects/sigma/preview-8.7fc7ad09.webp",
        "/projects/sigma/preview-9.173e1c29.webp",
        "/projects/sigma/preview-10.030fb602.webp",
        "/projects/sigma/preview-11.ec3811ea.webp",
        "/projects/sigma/preview-12.6749ce79.webp",
        "/projects/sigma/preview-13.bc69bb93.webp",
        "/projects/sigma/preview-14.4a9eaa03.webp",
      ],
      kind: "Web App",
      problem:
        "Each semester, UNDIP students submit an IRS (study plan) within fixed deadlines: two weeks for revisions and four for cancellations. Academic advisors must approve each plan, grant revision and cancellation requests, track who has not submitted, and keep IRS history per student. Doing this by hand for a whole cohort is slow.",
      solution:
        "A web system for the full study plan cycle, shared by students and advisors. My part, the advisor side:",
      role:
        "Team project: I built the academic advisor module",
      method: "ICONIX Process",
      hardPart: {
        title: "Approving a whole cohort",
        body:
          "Advisors handle many students, so approving plans one by one is slow. Routine cases can be approved in bulk, and the recap shows which students have not submitted yet.",
      },
      metrics: [
        { value: "1st", label: "place among the capstone teams" },
      ],
      process: [
        {
          phase: "Requirements gathering",
          did: "The team wrote the existing IRS rules (submission windows, revision and cancellation periods) into a specification.",
          artifact: "Business process, SRS",
        },
        {
          phase: "Requirements analysis",
          did: "Split the system between student and advisor actors; my four requirements covered approval, permissions, recap and advisee history.",
          artifact: "Use case diagram, domain model",
        },
        {
          phase: "Preliminary design",
          did: "Worked each advisor use case through its success and failure paths before building.",
          artifact: "Robustness diagrams",
        },
        {
          phase: "Detailed design",
          did: "Specified the interactions and screens for the advisor module.",
          artifact: "Sequence diagram, class diagram, storyboards",
        },
        {
          phase: "Implementation",
          did: "Built the advisor module in Laravel: approval queue with filters and bulk actions, revision and cancellation permissions, cohort recap, and PDF export.",
        },
      ],
      diagram: "sigma",
    },
    {
      slug: "sipp",
      title: "SIPP",
      summary:
        "Training registration for civil servants at BPSDMD Central Java. Internal system.",
      cover: "/projects/sipp/preview-2.66cfd044.webp",
      subtitle: "For BPSDMD Central Java, the provincial civil service training agency",
      description:
        "An internal system that BPSDMD staff use to register civil servants across Central Java for training, check their identity and issue certificates.",
      bullets: [
        "Training schedules and participant lists for the admin team",
        "Certificates generated from the participant data",
        "Dashboard and user management",
      ],
      tags: ["Laravel", "PHP", "MySQL", "Blade", "Bootstrap"],
      liveUrl: "#",
      repoUrl: "#",
      previewUrl: "/projects/sipp/preview-1.f2031cd7.webp",
      screenshots: [
        "/projects/sipp/preview-1.f2031cd7.webp",
        "/projects/sipp/preview-2.66cfd044.webp",
        "/projects/sipp/preview-3.7e384583.webp",
        "/projects/sipp/preview-4.9bc45ed3.webp",
      ],
      kind: "Web App",
      problem:
        "BPSDMD Central Java runs training for civil servants across the province, but registration ran on an old plain-PHP system. Participant data was typed by hand, which was slow and caused errors that carried over into certificates.",
      solution:
        "A new admin system in Laravel for training management, participant checks, certificates and a dashboard.",
      role: "Developer, admin side of the system",
      hardPart: {
        title: "Identity checks through the MANTRA API",
        body:
          "Instead of relying on typed data, the system validates each civil servant's identity through the government MANTRA API at registration. Certificates can only be generated after the training date has passed.",
      },
      metrics: [
        { value: "28", label: "use cases" },
        { value: "144", label: "black-box tests before handover" },
      ],
      process: [
        {
          phase: "Requirements gathering",
          did: "Studied the old PHP system already in use and confirmed with the training administrators what they needed it to do.",
          artifact: "Requirement list",
        },
        {
          phase: "Design",
          did: "Restructured the flow into 28 use cases and designed a simpler database to replace the old structure.",
          artifact: "Use cases, database design",
        },
        {
          phase: "Implementation",
          did: "Built the admin system in Laravel: training management, participant validation through the MANTRA API, certificate generation, dashboard analytics and user management.",
        },
        {
          phase: "Testing",
          did: "Ran 144 black-box scenarios across the use cases before handing the system over to the agency.",
          artifact: "Black-box test report",
        },
      ],
      diagram: "sipp",
      access:
        "Internal government system, not open to the public. The screenshots are the only view, and the names and participant data in them are fictional.",
      fictionalData: "Names and participant data in these screens are fictional.",
    },
    {
      slug: "todo-app",
      title: "Todo App",
      summary:
        "A task list that works offline and installs like an app.",
            description:
        "A task app with priorities, categories, deadlines, drag-and-drop ordering, search and undo. It runs entirely on the device, works offline, and installs like a native app.",
      bullets: [
        "Priorities, categories, and deadlines down to the time of day",
        "Drag and drop to reorder, with undo after a delete",
        "Search, filter by state or category, and export to JSON",
      ],
      tags: ["React", "Vite", "PWA", "JavaScript"],
      liveUrl: "https://todo-app-bmg.pages.dev/",
      repoUrl: "https://github.com/byochiram/todo-app",
      previewUrl: "/projects/todo/preview-1.7647dccf.webp",
      screenshots: ["/projects/todo/preview-1.7647dccf.webp"],
      kind: "Web App",
      problem:
        "Most task apps are either too basic or require an account and cloud sync. I wanted useful features while keeping the data on the device.",
      solution:
        "A task app that keeps everything on the device, still works with no connection, and installs to the home screen.",
      role: "Solo project: front end only",
      hardPart: {
        title: "Drag and drop and undo without libraries",
        body:
          "I wrote drag and drop and undo as custom hooks instead of using libraries: one tracks the drag state and drop position, the other keeps the last deleted item so it can be restored. The only dependencies are React and the router.",
      },
      process: [
        {
          phase: "Scope",
          did: "Keeping the data on the device (localStorage) removed the need for accounts, a server and a database, and made offline use the default.",
          artifact: "localStorage as the store",
        },
        {
          phase: "Structure",
          did: "Split state into custom hooks (todos, drag and drop, undo) so the page components only handle layout.",
          artifact: "useTodos, useDragDrop, useUndo",
        },
        {
          phase: "Implementation",
          did: "Built the task features on top of that: priority and category, deadline with time, search and filters, JSON export, and a light and dark theme.",
          artifact: "React + Vite app",
        },
        {
          phase: "Offline",
          did: "Added a service worker and manifest so it installs to the home screen and keeps working with no connection, then shipped it to Cloudflare Pages.",
          artifact: "Installable PWA",
        },
      ],
    },
    {
      slug: "ring-runner",
      title: "Pesawat Ring Runner",
      summary:
        "Fly a plane through gates above a 3D city. First made in C++ and OpenGL for a graphics course, then rebuilt for the browser.",
            description:
        "A flight game over a procedural city: steer a plane through every gate, each one scoring a point and speeding the game up. Originally a C++/OpenGL model for a computer graphics course, rebuilt in Three.js so it runs from a link.",
      bullets: [
        "Fly through gates. Each gate scores a point and speeds up the game",
        "Target gate glows cyan, turns green the moment you are lined up",
        "Keyboard, mouse drag and touch, with scroll or pinch to zoom",
        "Three.js bundled locally, so the whole game runs offline",
      ],
      tags: ["Three.js", "WebGL", "JavaScript", "C++"],
      liveUrl: "/games/ring-runner/index.html",
      repoUrl: "https://github.com/byochiram/pesawat-ring-runner",
      previewUrl: "/projects/ring-runner/preview-1.a0e9af57.webp",
      screenshots: ["/projects/ring-runner/preview-1.a0e9af57.webp"],
      gameUrl: "/games/ring-runner/index.html",
      kind: "Game",
      problem:
        "The original coursework was a C++ and OpenGL program that has to be compiled on Windows to run, so it could not be shown easily.",
      solution:
        "Rebuilt the scene in Three.js as a game that runs in any browser.",
      role: "Coursework, Computer Graphics",
      hardPart: {
        title: "Keeping the city at 60 fps",
        body:
          "Drawing each building as its own mesh caused thousands of draw calls per frame and low frame rates on phones. Merging the buildings into combined geometry reduced this to a few draw calls. The plane moves with eased velocity, the camera follows behind it, and the target gate turns green when the plane is lined up.",
      },
      process: [
        {
          phase: "Original build",
          did: "Modelled the plane and the city in C++ with OpenGL and GLUT for the computer graphics course, working directly with vertices, transforms and the fixed-function pipeline.",
        },
        {
          phase: "Port",
          did: "Rebuilt the same scene in Three.js so it runs in a browser.",
        },
        {
          phase: "Make it a game",
          did: "Added gates to fly through, a score that increases the speed, a fail state, and a best score kept between runs.",
        },
        {
          phase: "Performance",
          did: "Merged the building geometry so the city renders in a few draw calls instead of thousands, which keeps it smooth on phones.",
        },
        {
          phase: "Ship",
          did: "Bundled Three.js locally and added a service worker so the game needs no network at all once loaded.",
        },
      ],
    },
    {
      slug: "number-games",
      title: "Number Games",
      summary:
        "Nine small games about numbers, logic and memory.",
            description:
        "Nine small number games in one app: quick arithmetic, patterns, matching, logic, guessing, Sudoku and memory.",
      bullets: [
        "Nine games that share one start, pause and end flow, so a new game only adds its own rules",
        "Touch and keyboard controls, sound, and timers that stop when you leave a game",
        "Works offline after the first visit and can be installed as an app",
        "Sound files load only when a game needs them, so the first visit stays light",
      ],
      tags: ["JavaScript", "PWA", "Service Worker", "HTML", "CSS"],
      liveUrl: "/games/number-games/index.html",
      repoUrl: "https://github.com/byochiram/number-games",
      previewUrl: "/projects/number-games/preview-1.e83bcb33.webp",
      screenshots: ["/projects/number-games/preview-1.e83bcb33.webp"],
      gameUrl: "/games/number-games/index.html",
      kind: "Game",
      role: "Personal project",
    },
    {
      slug: "guess-country",
      title: "Guess Country",
      summary:
        "Guess the country from clues revealed one at a time.",
            description:
        "Guess the country from clues that appear one at a time: geography, culture, history, food and landmarks.",
      bullets: [
        "Accepts local and English names, such as Brasil and Brazil",
        "A shuffled deck of countries, with attempts, score, streak and best score",
        "All clues are stored in the game, so it needs no outside service",
        "Works offline and can be installed as an app",
      ],
      tags: ["JavaScript", "PWA", "Game Logic", "Web Audio"],
      liveUrl: "/games/guess-country/index.html",
      repoUrl: "https://github.com/byochiram/guess-country",
      previewUrl: "/projects/guess-country/preview-1.7764d401.webp",
      screenshots: ["/projects/guess-country/preview-1.7764d401.webp"],
      gameUrl: "/games/guess-country/index.html",
      kind: "Game",
      role: "Personal project",
    },
    {
      slug: "flappy-bird",
      title: "Flappy Bird",
      summary:
        "Canvas arcade game with touch and keyboard controls.",
            description:
        "A Flappy Bird-style arcade game drawn on a canvas, with sound effects made in code, a score, and a speed that rises as you play.",
      bullets: [
        "Mouse, touch and keyboard controls, on computers and phones",
        "Runs at the same speed on 60 Hz and 144 Hz screens",
        "Pauses drawing when the tab is hidden, to save battery",
        "Works offline and can be installed as an app",
      ],
      tags: ["Canvas", "JavaScript", "PWA", "Web Audio"],
      liveUrl: "/games/flappy-bird/index.html",
      repoUrl: "https://github.com/byochiram/flappy-bird",
      previewUrl: "/projects/flappy-bird/preview-1.a0939274.webp",
      screenshots: ["/projects/flappy-bird/preview-1.a0939274.webp"],
      gameUrl: "/games/flappy-bird/index.html",
      kind: "Game",
      role: "Personal project",
    },
    {
      slug: "pcos-diagnosis",
      title: "PCOS Diagnosis",
      summary:
        "Estimates PCOS risk from eleven clinical indicators and shows which ones weigh most. Educational group project, not a diagnosis.",
            description:
        "A model that estimates PCOS risk from eleven clinical indicators, with a Power BI dashboard comparing the indicators between patients with and without PCOS.",
      bullets: [
        "Feature importance shown with each prediction, so it can be explained",
        "A medical disclaimer on every screen: an educational tool, not a diagnosis",
        "Power BI dashboard profiling follicle count, weight gain and hair growth",
      ],
      tags: ["Python", "scikit-learn", "XGBoost", "Streamlit", "Power BI"],
      liveUrl: "https://pcos-diagnosis.streamlit.app/",
      repoUrl: "https://github.com/byochiram/pcos-diagnosis",
      previewUrl: "/projects/pcos/preview-1.84315ed1.webp",
      screenshots: [
        "/projects/pcos/preview-1.84315ed1.webp",
        "/projects/pcos/preview-2.9539355d.webp",
        "/projects/pcos/preview-3.614c887f.webp",
        "/projects/pcos/preview-4.f22ae742.webp",
      ],
      kind: "Data",
      problem:
        "Only about one third of the patients in the dataset have PCOS. A model trained on it without correction can predict \"no\" for everyone and still look accurate.",
      solution:
        "A risk model judged on how well it finds actual PCOS cases, not only on overall accuracy:",
      role: "Group project, coursework",
      hardPart: {
        title: "Handling class imbalance",
        body:
          "With a 67/33 split, always predicting \"not PCOS\" gives 67% accuracy but finds no actual cases. Balancing the training data with SMOTE fixed this. On the same test set, XGBoost had the better F1 score (0.882 vs 0.865) and precision (0.938 vs 0.842), while Random Forest had higher recall (0.889 vs 0.833).",
      },
      metrics: [
        { value: "541", label: "patients" },
        { value: "11", label: "clinical features" },
        { value: "0.88", label: "F1 score (XGBoost)" },
      ],
      process: [
        {
          phase: "Data understanding",
          did: "Profiled the Kaggle PCOS dataset and found the class imbalance early (about two negatives for each positive).",
          artifact: "Exploratory analysis",
        },
        {
          phase: "Feature selection",
          did: "Reduced 40+ columns to the 11 clinical indicators with the most signal.",
          artifact: "11 selected features",
        },
        {
          phase: "Modelling",
          did: "Applied SMOTE to the training split only, then trained Random Forest and XGBoost and compared them on the same held-out test set.",
          artifact: "Two candidate models",
        },
        {
          phase: "Explainability",
          did: "Exposed feature importance in the app so a prediction can be traced back to the indicators behind it, and put a medical disclaimer on every screen.",
          artifact: "Feature importance view",
        },
        {
          phase: "Dashboard",
          did: "Built a Power BI dashboard of the same data (diagnosis split, follicle count, weight gain and hair growth per group) to show the patterns without running the model.",
          artifact: "Power BI dashboard",
        },
      ],
    },
    {
      slug: "student-lifestyle",
      title: "Student Lifestyle Clustering",
      summary:
        "Two lifestyle types found among 2,000 students. Group project.",
            description:
        "K-Means clustering of the daily habits of 2,000 students (study, sleep, social and physical hours) with GPA and stress. It finds two types: academically focused and balanced.",
      bullets: [
        "K-Means over the lifestyle features, mapped to 2D with PCA",
        "Move the sliders and see which type you land in, live",
        "Batch mode: upload a CSV, cluster everyone, download the result",
      ],
      tags: ["Python", "scikit-learn", "K-Means", "Streamlit", "Power BI"],
      liveUrl: "https://student-lifestyle-clustering.streamlit.app/",
      repoUrl: "https://github.com/byochiram/student-lifestyle-clustering",
      previewUrl: "/projects/student/preview-1.77932b1d.webp",
      screenshots: [
        "/projects/student/preview-1.77932b1d.webp",
        "/projects/student/preview-2.b55c8705.webp",
        "/projects/student/preview-3.9dadeaa4.webp",
        "/projects/student/preview-4.77c4b1a0.webp",
        "/projects/student/preview-5.be47ff6d.webp",
      ],
      kind: "Data",
      problem:
        "Advice for students is often the same for everyone, but students do not share one lifestyle. The data has no labels for student types, so the groups have to be discovered.",
      solution:
        "Let the data find the groups, then describe each one in plain terms:",
      role: "Group project, coursework",
      hardPart: {
        title: "Stress and GPA",
        body:
          "We expected stress to lower grades, but the data shows the opposite: average GPA rises with stress level (2.82 low, 3.02 moderate, 3.26 high), and so do study hours (5.5 to 8.4 per day). The clusters show the same split. The academically focused group studies 8.75 hours a day with a 3.34 GPA and higher stress; the active and balanced group studies 6.37 hours, exercises almost twice as much, and has a 2.92 GPA with little stress. In this data, stress reflects effort rather than poor performance.",
      },
      metrics: [
        { value: "2,000", label: "students" },
        { value: "7", label: "lifestyle features" },
        { value: "51%", label: "in high stress" },
      ],
      process: [
        {
          phase: "Data understanding",
          did: "Profiled seven daily-habit features (study, extracurricular, sleep, social and physical hours, GPA and stress) before clustering.",
          artifact: "Exploratory analysis",
        },
        {
          phase: "Preparation",
          did: "Scaled the features so hours and GPA sit on comparable ranges, since K-Means measures plain distance and would otherwise let the largest numbers decide the clusters.",
          artifact: "Scaled feature set",
        },
        {
          phase: "Clustering",
          did: "Fitted K-Means, then reduced the data to two dimensions with PCA to visualise the clusters.",
          artifact: "K-Means model, PCA map",
        },
        {
          phase: "Interpretation",
          did: "Described each cluster in plain terms based on its averages.",
          artifact: "Cluster profiles",
        },
        {
          phase: "Delivery",
          did: "Built a Streamlit app with sliders for one student and CSV upload for many, plus a Power BI dashboard relating stress to GPA and study hours.",
          artifact: "Streamlit app, Power BI dashboard",
        },
      ],
    },
    {
      slug: "customer-segment",
      title: "Predict Customer Segment",
      summary:
        "Sorts new prospects into four customer segments. Group project.",
            description:
        "A Random Forest that sorts customers into segments A to D from nine demographic and behavioural fields, built around an automotive company entering a new market with 2,627 unlabelled prospects.",
      bullets: [
        "Bulk mode: upload a CSV of prospects and download them classified",
        "Segment profiles by age, work experience and family size",
      ],
      tags: ["Python", "scikit-learn", "Random Forest", "Streamlit", "Power BI"],
      liveUrl: "https://predict-customer-segment.streamlit.app/",
      repoUrl: "https://github.com/byochiram/customer-segmentation",
      previewUrl: "/projects/segment/preview-1.97797c39.webp",
      screenshots: [
        "/projects/segment/preview-1.97797c39.webp",
        "/projects/segment/preview-2.60426bc2.webp",
        "/projects/segment/preview-3.020522f1.webp",
        "/projects/segment/preview-4.bb8b5dd4.webp",
        "/projects/segment/preview-5.7dcb50bb.webp",
        "/projects/segment/preview-6.dc990c9c.webp",
      ],
      kind: "Data",
      problem:
        "An automotive company entering a new market already sorts its existing customers into four segments. The prospects in the new market have no segment, so marketing cannot target them.",
      solution:
        "Learn the segments from existing customers and apply them to the new market:",
      role: "Group project, coursework",
      hardPart: {
        title: "Working with 54% accuracy",
        body:
          "The Random Forest reaches 54% accuracy on the holdout set: about twice the 25% of a random guess, but far from certain. For that reason the app shows the probability of every segment, not just the top one. A prospect at 45% B and 40% C needs different handling from one at 95% B. The accuracy is displayed next to each prediction.",
      },
      metrics: [
        { value: "8,068", label: "labelled customers" },
        { value: "2,627", label: "new prospects" },
        { value: "4", label: "segments" },
      ],
      process: [
        {
          phase: "Framing",
          did: "Treated the question (which of four segments a new prospect belongs to) as multi-class classification, since the segments already existed.",
          artifact: "Problem definition",
        },
        {
          phase: "Data understanding",
          did: "Profiled the nine features across 8,068 labelled customers and checked segment balance, age spread and profession mix before modelling.",
          artifact: "Exploratory analysis",
        },
        {
          phase: "Modelling",
          did: "Trained a Random Forest over the labelled set and evaluated it on a holdout split, so the accuracy shown in the app is measured on data the model never saw.",
          artifact: "Random Forest classifier",
        },
        {
          phase: "Delivery",
          did: "Built two ways to use it: one prospect at a time with per-segment probabilities, or a CSV of prospects in and a classified CSV out.",
          artifact: "Streamlit app, bulk prediction",
        },
        {
          phase: "Dashboard",
          did: "Added a Power BI dashboard of the customer base (segment split, age groups, profession and spending score).",
          artifact: "Power BI dashboard",
        },
      ],
    },
  ] satisfies Project[],
  /** The Alibaba Cloud certification was valid until Nov 2026. */
  awards: [
    { title: "Alibaba Cloud Certified Associate", issuer: "Alibaba Cloud", image: "/certificates/alibaba-aca.cad9bf0c.webp" },
    { title: "Next Generation ECS and OSS Technologies", issuer: "Alibaba Cloud · Apsara Conference", image: "/certificates/apsara-2021.24dbd04f.webp" },
    { title: "Database Design", issuer: "Oracle Academy", image: "/certificates/oracle-db-design.48ce2693.webp" },
    { title: "Database Programming with SQL", issuer: "Oracle Academy", image: "/certificates/oracle-db-sql.adae0bf4.webp" },
  ],
};

const projects: Project[] = portfolio.projects;

export const findProject = (slug: string) => projects.find((project) => project.slug === slug);

export const workProjects = projects.filter((project) => project.group === "nov");

/** Other projects shown on the page, strongest first. The rest stay in the data
 *  (their case links still open) and on GitHub; add a slug here to show one again. */
const shownOther: [slug: string, context: string][] = [
  ["tempus-auctions", "Thesis"],
  ["sipp", "BPSDMD Central Java"],
  ["sigma", "Capstone, 1st place"],
  ["kasirapp", "Solo project"],
  ["mall-tenant", "Solo project"],
  ["ring-runner", "Coursework · Game"],
  ["pcos-diagnosis", "Coursework · Data"],
];
/** `context` is the short "where it came from" in the project index. */
export const otherProjects = shownOther.map(([slug, context]) => {
  const project = findProject(slug);
  if (!project) throw new Error(`Unknown project: ${slug}`);
  return { ...project, context };
});

/** Everything on the page, in page order: "Next project" in a case follows it. */
export const listedProjects = [...workProjects, ...otherProjects];
