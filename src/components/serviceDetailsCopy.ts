export interface ServiceRichContent {
  slug: string;
  heroTitlePrefix: string;
  heroTitleAccent: string;
  heroSubtitle: string;
  painHeading: string;
  painIntro: string;
  pains: string[];
  deliverablesHeading: string;
  deliverables: { title: string; detail: string }[];
  processIntro: string;
  phases: { step: string; when: string; title: string; desc: string }[];
  useCasesHeading: string;
  useCasesIntro: string;
  useCases: { label: string; title: string; desc: string }[];
  stats: { value: string; label: string }[];
  toolsNote: string;
  tools: { name: string; icon: string }[];
  faqs: { q: string; a: string }[];
  featureGrid: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: { title: string; desc: string }[];
  };
  proof: {
    eyebrow: string;
    quote: string;
    attribution: string;
    metrics: { value: string; label: string }[];
  };
  relatedSlugs: string[];
}

export const SERVICE_RICH_CONTENT: Record<string, ServiceRichContent> = {
  "erp-solutions": {
    slug: "erp-solutions",
    heroTitlePrefix: "Run stock, sales, and accounts in one clear",
    heroTitleAccent: "Vault ERP.",
    heroSubtitle:
      "Stop chasing updates across scattered spreadsheets and disconnected apps. See your inventory, staff, and cash flow in one simple view.",
    painHeading: "When teams outgrow spreadsheets, things slip.",
    painIntro:
      "Most businesses start with spreadsheets and separate apps for billing, stock, and payroll. It works until orders grow—then nobody is sure which numbers to trust.",
    pains: [
      "Stock counts in the warehouse don't match what your sales team sees.",
      "End-of-month accounts take days of manual copy-pasting to close.",
      "Managers have to ask three different people just to check daily profit.",
    ],
    deliverablesHeading: "Everything included in your ERP setup",
    deliverables: [
      {
        title: "Live inventory & multi-branch tracking",
        detail:
          "Know what is in stock, what is moving fast, and when to reorder across every store or warehouse.",
      },
      {
        title: "Clean billing & general accounts",
        detail:
          "Every invoice, purchase bill, and tax entry updates your ledger automatically without double entry.",
      },
      {
        title: "Staff attendance & payroll",
        detail:
          "Track shifts, leave, advances, and monthly salaries in a few clicks instead of messy manual sheets.",
      },
      {
        title: "Owner dashboards built for clarity",
        detail:
          "Check daily sales, pending dues, and branch margins from your laptop or phone anytime.",
      },
    ],
    processIntro:
      "Moving your operations into one system should feel calm and organized, never disruptive to daily sales.",
    phases: [
      {
        step: "01",
        when: "Week 1",
        title: "Learn how your business runs",
        desc: "We sit down with your team to see how orders, stock, and accounts actually flow right now—no forced templates.",
      },
      {
        step: "02",
        when: "Weeks 2–4",
        title: "Set up your modules cleanly",
        desc: "We configure Vault ERP around your branches, tax rules, approvals, and user permissions.",
      },
      {
        step: "03",
        when: "Week 5",
        title: "Move your existing data safely",
        desc: "We bring over your customer lists, suppliers, item catalogs, and opening balances without losing a single record.",
      },
      {
        step: "04",
        when: "Week 6+",
        title: "Train your staff & stay close",
        desc: "We walk every department through their daily screen and stick around after launch to answer questions quickly.",
      },
    ],
    useCasesHeading: "Built for real daily operations",
    useCasesIntro:
      "Whether you run five retail stores or a multi-city distribution warehouse, Vault keeps every department looking at the same numbers.",
    useCases: [
      {
        label: "Wholesale & Distribution",
        title: "Track orders from warehouse to delivery",
        desc: "Follow batch numbers, supplier bills, and customer credit limits in one connected screen.",
      },
      {
        label: "Multi-Branch Retail",
        title: "Sync point-of-sale across every store",
        desc: "Transfer stock between branches and see daily cash vs. card totals before closing time.",
      },
      {
        label: "Manufacturing & Assembly",
        title: "Know exact material costs per batch",
        desc: "Track raw materials going in and finished goods coming out without guesswork.",
      },
    ],
    stats: [
      { value: "1 View", label: "For stock, HR & finance" },
      { value: "Hours Saved", label: "On every monthly close" },
    ],
    toolsNote: "Powered by reliable databases and cloud tools you already trust.",
    tools: [
      { name: "Vault ERP Core", icon: "/images/ozyne-logo-mark.png" },
      { name: "PostgreSQL", icon: "/icons/stack/postgres.svg" },
      { name: "Next.js", icon: "/icons/stack/nextjs.svg" },
      { name: "AWS Cloud", icon: "/icons/stack/aws.svg" },
    ],
    faqs: [
      {
        q: "Do we have to stop work while switching to Vault ERP?",
        a: "No. We prepare and test everything alongside your current workflow first, then switch over smoothly on a weekend or quiet morning.",
      },
      {
        q: "Can we control what junior staff vs. managers can see?",
        a: "Yes. Every role gets clear permissions—so warehouse staff only see stock movements, while owners see full margins and reports.",
      },
      {
        q: "What if we already use custom billing or WhatsApp orders?",
        a: "We connect Vault directly with your existing website, POS, or WhatsApp alerts so data flows in without manual typing.",
      },
    ],
    featureGrid: {
      eyebrow: "Inside Vault ERP",
      heading: "From the warehouse floor to the owner desk",
      intro:
        "Adjust stock rules in one branch and see purchase orders, billing, and margins update across every team right away.",
      items: [
        {
          title: "Live stock counts",
          desc: "Check exact item quantities per warehouse or retail store in seconds without calling managers.",
        },
        {
          title: "Low-stock reorder alerts",
          desc: "Get polite warnings before best-selling items run out so suppliers are paid and booked on time.",
        },
        {
          title: "Clean GST & tax billing",
          desc: "Print or email tidy customer invoices with tax breakdowns calculated automatically on every line.",
        },
        {
          title: "Purchase orders & bills",
          desc: "Send supplier orders cleanly, match partial deliveries, and avoid paying the same bill twice.",
        },
        {
          title: "Multi-branch transfers",
          desc: "Move goods between cities or outlets with clear sign-offs so nothing disappears in transit.",
        },
        {
          title: "Staff attendance & salaries",
          desc: "Track shifts, late days, advances, and monthly payslips cleanly instead of sorting attendance registers.",
        },
        {
          title: "Customer dues & credit rules",
          desc: "Flag overdue balances politely and set smart credit limits before releasing new credit orders.",
        },
        {
          title: "Safe data import",
          desc: "Bring over your current Excel item lists, supplier contacts, and opening balances smoothly.",
        },
        {
          title: "Daily owner summary",
          desc: "See sales, cash collected, expenses, and net profit from your phone before dinner every night.",
        },
      ],
    },
    proof: {
      eyebrow: "PROVEN IN MULTI-BRANCH OPERATIONS",
      quote: "“Monthly books that used to take our accounts team five days now close before lunch in one view.”",
      attribution: "— Finance Director at a 14-branch wholesale distributor",
      metrics: [
        { value: "100%", label: "stock synced across warehouses" },
        { value: "5 → 1", label: "days to close monthly accounts" },
        { value: "18+", label: "hours saved per week on manual sheets" },
      ],
    },
    relatedSlugs: ["software-development", "ai-automation", "whatsapp-ai-agents"],
  },

  "software-development": {
    slug: "software-development",
    heroTitlePrefix: "Simple, reliable software shaped around",
    heroTitleAccent: "how you work.",
    heroSubtitle:
      "When off-the-shelf tools force your team into awkward workarounds, we build clean custom portals and tools that fit like a glove.",
    painHeading: "Why ready-made software slows growing teams down.",
    painIntro:
      "Paying for five different subscriptions that don't talk to each other wastes time and causes costly mistakes every week.",
    pains: [
      "Your team spends hours copying numbers from emails and forms into sheets.",
      "Client updates get lost in messy chat threads instead of a clear portal.",
      "Off-the-shelf apps charge per seat for features nobody on your team uses.",
    ],
    deliverablesHeading: "What we build for your business",
    deliverables: [
      {
        title: "Clean internal dashboards & admin tools",
        detail:
          "Screens tailored to your team's daily tasks so new staff learn the ropes in ten minutes.",
      },
      {
        title: "Dedicated customer & vendor portals",
        detail:
          "Give clients one tidy place to check orders, download invoices, or send requests anytime.",
      },
      {
        title: "Smooth links between your current apps",
        detail:
          "Connect your CRM, accounting software, payment gateway, and internal tools automatically.",
      },
      {
        title: "100% ownership of the finished codebase",
        detail:
          "No vendor lock-in or surprise per-user fees as your company grows.",
      },
    ],
    processIntro:
      "You shouldn't have to wait six months to see what your software looks like. We keep every step visual and transparent.",
    phases: [
      {
        step: "01",
        when: "Week 1",
        title: "Map the workflow clearly",
        desc: "We sketch every screen and user action in plain language so everyone agrees before coding starts.",
      },
      {
        step: "02",
        when: "Weeks 2–3",
        title: "Clickable prototype first",
        desc: "You click through the actual screens and buttons early, making tweaks while changes take minutes.",
      },
      {
        step: "03",
        when: "Weeks 4–7",
        title: "Build & share every two weeks",
        desc: "You test real working features on a live preview link every 14 days—never left guessing.",
      },
      {
        step: "04",
        when: "Week 8",
        title: "Launch, handover & peace of mind",
        desc: "We test edge cases thoroughly, hand over full documentation, and stay on call after launch.",
      },
    ],
    useCasesHeading: "Practical software teams rely on daily",
    useCasesIntro:
      "From booking engines to logistics tracking, we build quiet, dependable tools that take weight off your staff.",
    useCases: [
      {
        label: "Operations & Logistics",
        title: "Live dispatch & delivery portals",
        desc: "Assign drivers, track stops, and capture proof of delivery without endless phone calls.",
      },
      {
        label: "Service Companies",
        title: "Self-service client hubs",
        desc: "Let customers upload documents, approve quotes, and track project milestones anytime.",
      },
      {
        label: "Finance & Back Office",
        title: "Automated billing & approval tools",
        desc: "Replace email approval chains with clean one-click sign-offs and clear audit history.",
      },
    ],
    stats: [
      { value: "100%", label: "Code & IP owned by you" },
      { value: "14 Days", label: "Working updates every sprint" },
    ],
    toolsNote: "Engineered with modern, battle-tested stacks easy for any senior team to maintain.",
    tools: [
      { name: "TypeScript", icon: "/icons/stack/typescript.svg" },
      { name: "Go (Golang)", icon: "/icons/stack/go.svg" },
      { name: "PostgreSQL", icon: "/icons/stack/postgres.svg" },
      { name: "Docker", icon: "/icons/stack/docker.svg" },
    ],
    faqs: [
      {
        q: "Can our own developers maintain the software later?",
        a: "Yes. We write clean, readable TypeScript, Go, or Python with full documentation and transfer the full repository to you.",
      },
      {
        q: "Can we start with one core workflow and expand later?",
        a: "Always. Starting focused lets your team start saving time within weeks instead of waiting for a giant build.",
      },
      {
        q: "Will this work alongside software we already pay for?",
        a: "Yes—we integrate cleanly with Stripe, Shopify, Slack, Google Workspace, WhatsApp, and older legacy tools.",
      },
    ],
    featureGrid: {
      eyebrow: "Inside Custom Software",
      heading: "From messy sheets to calm daily control",
      intro:
        "Every button, table, and alert is shaped around how your team actually works—with zero bloated menus nobody touches.",
      items: [
        {
          title: "Tailored team dashboards",
          desc: "Show every staff member only the daily actions they need so onboarding takes minutes, not weeks.",
        },
        {
          title: "Self-service client portals",
          desc: "Let clients check live job progress, download receipts, and send requests without emailing your team.",
        },
        {
          title: "Connect your current apps",
          desc: "Sync orders, invoices, and customer updates smoothly with Stripe, Shopify, WhatsApp, or existing CRMs.",
        },
        {
          title: "Fast filters & search",
          desc: "Find any customer record, shipment, or ticket in a split second—even across years of history.",
        },
        {
          title: "One-click approvals",
          desc: "Replace long forwarded email threads with clear approve/decline notifications and tidy audit logs.",
        },
        {
          title: "Role permissions",
          desc: "Keep sensitive finances and admin settings locked cleanly while giving field staff safe mobile screens.",
        },
        {
          title: "Automatic PDF & Excel exports",
          desc: "Download formatted client statements, packing slips, or monthly summaries anytime with one click.",
        },
        {
          title: "Protected private cloud",
          desc: "Hosted inside accounts your company owns, backed up daily with encrypted sign-in built in.",
        },
        {
          title: "100% source code ownership",
          desc: "Receive clean, readable TypeScript, Go, or Python repositories with zero per-seat vendor traps.",
        },
      ],
    },
    proof: {
      eyebrow: "BUILT FOR REAL INTERNAL WORKFLOWS",
      quote: "“Replacing three messy spreadsheets with one custom portal cut daily order errors down to almost zero.”",
      attribution: "— Operations Lead at a regional freight & logistics team",
      metrics: [
        { value: "14d", label: "sprint updates you can actually test" },
        { value: "100%", label: "full ownership of source code" },
        { value: "4 Apps → 1", label: "central team workspace" },
      ],
    },
    relatedSlugs: ["erp-solutions", "saas-development", "cloud-devops"],
  },

  "web-development": {
    slug: "web-development",
    heroTitlePrefix: "Fast, welcoming websites designed to earn",
    heroTitleAccent: "customer trust.",
    heroSubtitle:
      "First impressions happen in three seconds. We craft fast, clear websites and web apps that explain what you do and turn visitors into inquiries.",
    painHeading: "A slow, confusing website quietly costs you deals.",
    painIntro:
      "If visitors have to hunt around to understand your offer—or wait five seconds for a mobile page to load—they leave before ever reaching out.",
    pains: [
      "Pages feel sluggish on mobile data or shift awkwardly while loading.",
      "Copy sounds vague, leaving buyers unsure why they should pick you.",
      "Updating a headline or adding a case study feels harder than it should.",
    ],
    deliverablesHeading: "What makes our websites perform better",
    deliverables: [
      {
        title: "Instant page loads on phone & desktop",
        detail:
          "Built with Next.js so pages open smoothly around the world and score high on Google Core Web Vitals.",
      },
      {
        title: "Clear structure & readable typography",
        detail:
          "Layouts designed around real buyers—clear headings, honest proof, and obvious next steps.",
      },
      {
        title: "Built-in search visibility (SEO)",
        detail:
          "Clean page structure, metadata, sitemaps, and fast speeds help customers find you naturally on Google.",
      },
      {
        title: "Simple editing & analytics setup",
        detail:
          "Easily swap photos or publish updates while tracking which pages bring real inquiries.",
      },
    ],
    processIntro:
      "From blank page to live domain in clear weekly steps—with zero surprises.",
    phases: [
      {
        step: "01",
        when: "Week 1",
        title: "Shape the story & sitemap",
        desc: "We clarify who you help, organize the pages cleanly, and plan what every visitor needs to see.",
      },
      {
        step: "02",
        when: "Week 2",
        title: "Design every key screen",
        desc: "We design desktop and mobile views together so nothing feels squished on smaller screens.",
      },
      {
        step: "03",
        when: "Weeks 3–4",
        title: "Build with smooth motion",
        desc: "We bring designs to life in Next.js, fine-tune scroll pacing, and test on real iOS and Android devices.",
      },
      {
        step: "04",
        when: "Week 5",
        title: "SEO checks & launch",
        desc: "We connect your domain, SSL, analytics, and forms, then monitor everything closely after launch.",
      },
    ],
    useCasesHeading: "Websites built for serious growth",
    useCasesIntro:
      "Whether you are launching a startup or refreshing an established brand, your site should feel confident and easy to use.",
    useCases: [
      {
        label: "B2B & Tech Companies",
        title: "High-trust company & product sites",
        desc: "Turn complex software into clear visual stories that book qualified strategy calls.",
      },
      {
        label: "Online Stores",
        title: "Fast, friction-free e-commerce",
        desc: "Snappy product browsing and smooth checkout flows designed for mobile shoppers.",
      },
      {
        label: "Service Brands",
        title: "Interactive booking & quote funnels",
        desc: "Let visitors pick what they need and book a time directly instead of waiting days on email.",
      },
    ],
    stats: [
      { value: "< 1s", label: "Typical initial page load" },
      { value: "99+", label: "Google Lighthouse speed target" },
    ],
    toolsNote: "Built on the fastest modern web standards.",
    tools: [
      { name: "Next.js 16", icon: "/icons/stack/nextjs.svg" },
      { name: "React 19", icon: "/icons/stack/react.svg" },
      { name: "Tailwind CSS", icon: "/icons/stack/tailwind.svg" },
      { name: "Vercel", icon: "/icons/stack/vercel.svg" },
    ],
    faqs: [
      {
        q: "Will my team be able to change text and images easily?",
        a: "Yes. We set up a clean editing flow or CMS so you never need a developer just to change a photo or post.",
      },
      {
        q: "Do you help write and tighten the website words too?",
        a: "Yes—good design falls flat without clear words, so we help make every headline and button easy to understand.",
      },
      {
        q: "Is mobile responsiveness tested properly?",
        a: "Every layout is tested on phones, tablets, and wide monitors before we ever call a build finished.",
      },
    ],
    featureGrid: {
      eyebrow: "Inside Web Engineering",
      heading: "From first click to booked strategy call",
      intro:
        "Built so pages load in the blink of an eye on phone signal, explain your offer clearly, and stay effortless to edit later.",
      items: [
        {
          title: "Instant mobile loads",
          desc: "Built on Next.js edge routing so visitors never stare at spinners or jumping layouts on 4G connections.",
        },
        {
          title: "Clear, human page copy",
          desc: "Trim vague fluff so prospects immediately understand what you build, who it helps, and why it matters.",
        },
        {
          title: "Interactive product previews",
          desc: "Let visitors explore features, calculators, and before/after stories right on the page smoothly.",
        },
        {
          title: "Google search ready",
          desc: "Clean semantic structure, fast Core Web Vitals, automatic sitemaps, and clean social share cards.",
        },
        {
          title: "Simple content editing",
          desc: "Update headlines, team bios, or new case studies yourself in minutes without touching code.",
        },
        {
          title: "Smart inquiry routing",
          desc: "Deliver qualified contact forms straight to email, Slack, WhatsApp, and your CRM with zero lost leads.",
        },
        {
          title: "Subtle tactile motion",
          desc: "Smooth transitions that guide attention naturally without ever slowing scrolling or tiring the eye.",
        },
        {
          title: "Multi-language ready",
          desc: "Support English, Urdu, Arabic, or regional storefronts cleanly whenever your team expands abroad.",
        },
        {
          title: "Clean analytics view",
          desc: "See clearly which pages, buttons, and traffic sources turn into real conversations and sales.",
        },
      ],
    },
    proof: {
      eyebrow: "ENGINEERED TO CONVERT SERIOUS VISITORS",
      quote: "“Since launching our new Next.js site, serious inbound demo calls nearly doubled without raising ad spend.”",
      attribution: "— Co-Founder at an international B2B software company",
      metrics: [
        { value: "< 0.8s", label: "first page paint on mobile" },
        { value: "2.1x", label: "more booked discovery calls" },
        { value: "100/100", label: "Core Web Vitals score" },
      ],
    },
    relatedSlugs: ["brand-identity", "digital-marketing", "mobile-development"],
  },

  "mobile-development": {
    slug: "mobile-development",
    heroTitlePrefix: "iOS and Android apps your customers actually enjoy",
    heroTitleAccent: "opening daily.",
    heroSubtitle:
      "Fast, smooth mobile apps with FaceID login, helpful notifications, and offline reliability—built cleanly from a single codebase.",
    painHeading: "Clunky apps get deleted after the first try.",
    painIntro:
      "Users expect your app to feel as responsive as their favorite everyday apps—laggy screens or broken logins break trust immediately.",
    pains: [
      "Building separate iOS and Android apps doubles your time and budget.",
      "Slow loading spinners frustrate people trying to place an order quickly.",
      "App Store and Google Play approvals stall over hidden technical rules.",
    ],
    deliverablesHeading: "What goes into every mobile build",
    deliverables: [
      {
        title: "One codebase for iPhone & Android",
        detail:
          "Reach both App Store and Google Play faster without managing two separate engineering teams.",
      },
      {
        title: "Smooth gestures & native feel",
        detail:
          "Clean navigation, FaceID / fingerprint sign-in, and camera/location features that feel completely natural.",
      },
      {
        title: "Works even on spotty connections",
        detail:
          "Smart local caching keeps key screens readable when Wi-Fi or mobile signal drops briefly.",
      },
      {
        title: "Full Store submission handling",
        detail:
          "We handle screenshots, privacy forms, TestFlight betas, and both store reviews from start to finish.",
      },
    ],
    processIntro:
      "You can install beta builds right on your own phone from week three onward.",
    phases: [
      {
        step: "01",
        when: "Weeks 1–2",
        title: "Plan core screens & thumb flow",
        desc: "We keep every screen uncluttered so customers finish tasks in just a few natural taps.",
      },
      {
        step: "02",
        when: "Weeks 3–6",
        title: "Build & share phone previews",
        desc: "Test working TestFlight and Android builds on your personal phone every two weeks.",
      },
      {
        step: "03",
        when: "Weeks 7–8",
        title: "Notifications, payments & polish",
        desc: "Wire up push alerts, Apple/Google Pay or local gateways, and test battery and speed.",
      },
      {
        step: "04",
        when: "Weeks 9–10",
        title: "Store approval & live rollout",
        desc: "Manage Apple and Google review checklists cleanly so your launch day goes smoothly.",
      },
    ],
    useCasesHeading: "Mobile experiences people keep on their home screen",
    useCasesIntro:
      "From loyal retail shoppers to field teams on the move, mobile makes action instant.",
    useCases: [
      {
        label: "Retail & Hospitality",
        title: "Loyalty, ordering & quick reorders",
        desc: "Saved addresses, one-tap checkout, and friendly alerts when orders are on the way.",
      },
      {
        label: "On-Demand Services",
        title: "Live booking & map tracking",
        desc: "Let customers pick slots, message providers safely, and see arrival updates live.",
      },
      {
        label: "Field & Sales Teams",
        title: "Pocket companion for staff",
        desc: "Capture photos, scan barcodes, and submit daily reports even from warehouse basements.",
      },
    ],
    stats: [
      { value: "iOS + Android", label: "Shipped from one team" },
      { value: "60fps", label: "Smooth native scrolling" },
    ],
    toolsNote: "Built using proven cross-platform and native mobile technologies.",
    tools: [
      { name: "React Native & Expo", icon: "/icons/stack/expo.svg" },
      { name: "SwiftUI", icon: "/icons/stack/swift.svg" },
      { name: "TypeScript", icon: "/icons/stack/typescript.svg" },
      { name: "Figma", icon: "/icons/stack/figma.svg" },
    ],
    faqs: [
      {
        q: "Does one codebase mean the app feels slower than native?",
        a: "No—we build with native navigation, gesture handlers, and native modules where needed so animations stay smooth.",
      },
      {
        q: "Can our mobile app share the same data as our website?",
        a: "Yes. Users can log into the web portal or phone app with the exact same account, cart, and order history.",
      },
      {
        q: "Who helps if Apple or Google asks for changes during review?",
        a: "We manage the whole store submission process and handle any review notes directly on your behalf.",
      },
    ],
    featureGrid: {
      eyebrow: "Inside Mobile Products",
      heading: "From app store download to everyday habit",
      intro:
        "Crafted so ordering, booking, or checking accounts on a phone feels smooth, familiar, and noticeably faster than a mobile browser.",
      items: [
        {
          title: "iPhone & Android together",
          desc: "One well-crafted codebase ships to both the Apple App Store and Google Play without double budgets.",
        },
        {
          title: "FaceID & fingerprint login",
          desc: "Keep accounts protected while letting regular customers sign in within a single comfortable second.",
        },
        {
          title: "Helpful push updates",
          desc: "Notify users politely when orders ship, slots open up, or replies arrive—never spammy blasts.",
        },
        {
          title: "Offline mode built in",
          desc: "Save key screens locally so field staff or commuters keep working smoothly even when signal drops.",
        },
        {
          title: "Fast native payments",
          desc: "Support Apple Pay, saved cards, wallets, or cash-on-delivery with clear two-tap checkout.",
        },
        {
          title: "Camera & barcode tools",
          desc: "Scan IDs, QR tags, delivery slips, or inventory codes directly using the phone camera cleanly.",
        },
        {
          title: "Live order map tracking",
          desc: "Show calm real-time delivery status or appointment progress without customers calling support.",
        },
        {
          title: "Shared account sync",
          desc: "Changes made on your desktop portal or website reflect instantly on mobile in real time.",
        },
        {
          title: "Full store publishing",
          desc: "We prepare app screenshots, TestFlight betas, privacy answers, and guide approval smoothly.",
        },
      ],
    },
    proof: {
      eyebrow: "TRUSTED ON IPHONE & ANDROID",
      quote: "“Our mobile checkout conversion jumped right after switching to the new FaceID & biometric app flow.”",
      attribution: "— Product Director at a luxury retail maison",
      metrics: [
        { value: "54.8%", label: "higher mobile repeat conversion" },
        { value: "60fps", label: "smooth native gestures" },
        { value: "1 Codebase", label: "for iOS App Store & Google Play" },
      ],
    },
    relatedSlugs: ["web-development", "brand-identity", "software-development"],
  },

  "ai-automation": {
    slug: "ai-automation",
    heroTitlePrefix: "Practical AI helpers that handle busywork so your team",
    heroTitleAccent: "focuses on people.",
    heroSubtitle:
      "We wire smart AI workflows directly into your inbox, CRM, and company docs—with clear checks so nothing goes out without your say-so.",
    painHeading: "Smart teams lose hours every day to repetitive copy-paste tasks.",
    painIntro:
      "Most companies want AI to help, not to invent fake answers or embarrass them in front of customers. Reliability comes before hype.",
    pains: [
      "Staff answer the exact same pricing, policy, and order questions fifty times a day.",
      "Incoming leads wait hours for a reply because nobody sorted their message yet.",
      "PDFs, invoices, and reports still have to be read and typed in by hand.",
    ],
    deliverablesHeading: "AI systems built for real business guardrails",
    deliverables: [
      {
        title: "Answers grounded strictly in your own data",
        detail:
          "Your assistant reads only your approved handbooks, catalogs, and policies—never making up random facts.",
      },
      {
        title: "Built-in human approval where it counts",
        detail:
          "Routine questions run automatically, while refunds, big quotes, or tricky requests pause for your quick sign-off.",
      },
      {
        title: "Document & inbox sorting on autopilot",
        detail:
          "Automatically read attached PDFs, extract invoice numbers, summarize calls, and update your CRM.",
      },
      {
        title: "Clear logs of every action taken",
        detail:
          "See exactly what the system replied or updated, making it easy to review and fine-tune.",
      },
    ],
    processIntro:
      "We start with one high-value workflow, test it carefully against real questions, and prove the time saved fast.",
    phases: [
      {
        step: "01",
        when: "Week 1",
        title: "Spot the biggest time leaks",
        desc: "We look at where your team spends repetitive hours and pick one clear automation to launch first.",
      },
      {
        step: "02",
        when: "Week 2",
        title: "Organize your trusted knowledge",
        desc: "We clean and index your FAQs, SOPs, and product sheets so the AI stays accurate and up to date.",
      },
      {
        step: "03",
        when: "Weeks 3–4",
        title: "Test rules & edge cases safely",
        desc: "We run dozens of tricky customer scenarios in a sandbox before letting anything touch live customers.",
      },
      {
        step: "04",
        when: "Week 5",
        title: "Go live with human controls",
        desc: "Launch cleanly with live alerts, Slack/WhatsApp handoffs, and simple weekly improvements.",
      },
    ],
    useCasesHeading: "Helpful ways teams use AI automation today",
    useCasesIntro:
      "No science projects—just dependable workflows that quietly save hours every single week.",
    useCases: [
      {
        label: "Customer Operations",
        title: "24/7 front-desk assistant",
        desc: "Reply accurately in seconds, check order status, and pass tricky questions right to the right agent.",
      },
      {
        label: "Sales Teams",
        title: "Instant lead qualification & notes",
        desc: "Read inquiry emails, draft personalized follow-ups for rep review, and log clean CRM notes automatically.",
      },
      {
        label: "Back Office & Finance",
        title: "Invoice & PDF data entry",
        desc: "Extract line items from supplier bills and push clean entries straight to your ERP or accounting sheet.",
      },
    ],
    stats: [
      { value: "Seconds", label: "Average response speed" },
      { value: "100%", label: "Human oversight rules" },
    ],
    toolsNote: "Powered by leading AI models and safe orchestration frameworks.",
    tools: [
      { name: "LangGraph", icon: "/icons/stack/langgraph.svg" },
      { name: "OpenAI GPT-4o", icon: "/icons/stack/openai.svg" },
      { name: "Claude Sonnet", icon: "/icons/stack/claude.svg" },
      { name: "Qdrant Vector DB", icon: "/icons/stack/qdrant.svg" },
    ],
    faqs: [
      {
        q: "How do you stop the AI from making things up?",
        a: "We lock it strictly to your approved company documents and add clear rules so if it isn't 100% sure, it politely hands off to your staff.",
      },
      {
        q: "Do our private business files train public AI models?",
        a: "Never. We use enterprise API connections with zero training retention so your business data stays yours.",
      },
      {
        q: "Can we turn an automation off or tweak its tone anytime?",
        a: "Yes—you have full control to adjust wording, rules, or pause any step immediately.",
      },
    ],
    featureGrid: {
      eyebrow: "Inside AI Automation",
      heading: "From messy inbox queues to calm overnight flow",
      intro:
        "Give your team reliable digital helpers that read docs, sort leads, and prepare answers—while humans stay in charge of every big decision.",
      items: [
        {
          title: "Strict company facts only",
          desc: "Answers come directly from your approved PDFs, catalogs, and policies—never made-up guesses.",
        },
        {
          title: "Human sign-off gates",
          desc: "Pause automatically before sending refunds, sensitive discounts, or custom quotes so a person checks first.",
        },
        {
          title: "Instant inbox triage",
          desc: "Sort support, sales, and billing emails cleanly by urgency and attach helpful context notes for staff.",
        },
        {
          title: "PDF & invoice extraction",
          desc: "Read supplier bills, IDs, or purchase orders automatically and populate your ERP cleanly without typing.",
        },
        {
          title: "CRM & ERP updates",
          desc: "Keep customer records, deal stages, and ticket notes fresh automatically right after every interaction.",
        },
        {
          title: "Smart fallback to people",
          desc: "Whenever a request sounds frustrated or uncertain, route the full context straight to your live team.",
        },
        {
          title: "Zero model training risk",
          desc: "Run across enterprise API links so none of your private business data trains public models.",
        },
        {
          title: "Readable action logs",
          desc: "Inspect every message read, source checked, and answer drafted in simple everyday audit views.",
        },
        {
          title: "Editable tone & rules",
          desc: "Fine-tune wording, business rules, or pause individual automations anytime in seconds.",
        },
      ],
    },
    proof: {
      eyebrow: "ALREADY RUNNING ACROSS PRODUCTION WORKFLOWS",
      quote: "“The agents close routine requests overnight that used to sit in team inboxes for two weeks.”",
      attribution: "— Head of Operations at a regional distribution network",
      metrics: [
        { value: "88.4%", label: "handled automatically (from 24%)" },
        { value: "< 12s", label: "average response speed" },
        { value: "14 → 2", label: "hours of manual admin per week" },
      ],
    },
    relatedSlugs: ["whatsapp-ai-agents", "erp-solutions", "software-development"],
  },

  "digital-marketing": {
    slug: "digital-marketing",
    heroTitlePrefix: "Marketing that connects creative, search, and",
    heroTitleAccent: "real sales.",
    heroSubtitle:
      "Traffic means very little if it doesn't turn into conversations and revenue. We align your landing pages, SEO, and campaigns under one roof.",
    painHeading: "Clicks without conversions just burn ad spend.",
    painIntro:
      "Too many teams run ads pointing to generic homepages, with no clear picture of which campaigns actually pay for themselves.",
    pains: [
      "Ads bring visitors who bounce quickly because the page doesn't match the promise.",
      "SEO takes forever when nobody fixes technical speed or writes helpful content.",
      "Monthly marketing reports show impressions instead of real leads and sales.",
    ],
    deliverablesHeading: "How we turn attention into pipeline",
    deliverables: [
      {
        title: "Dedicated high-converting landing pages",
        detail:
          "Custom campaign pages built specifically for each audience instead of dumping clicks on a busy homepage.",
      },
      {
        title: "Search optimization that compounds",
        detail:
          "Clean site structure, fast speeds, and honest articles that bring qualified buyers from Google organically.",
      },
      {
        title: "Clear ad creative & messaging tests",
        detail:
          "Fresh visuals and headlines tested weekly to lower cost per lead without guesswork.",
      },
      {
        title: "Plain-English revenue dashboards",
        detail:
          "See exactly which channel, keyword, and ad turned into real booked calls or orders.",
      },
    ],
    processIntro:
      "Because we also design and engineer pages in-house, improvements go live in days instead of waiting weeks on separate agencies.",
    phases: [
      {
        step: "01",
        when: "Week 1",
        title: "Audit leaks & buyer intent",
        desc: "Review your current funnel, search rankings, and ad history to stop wasted spend immediately.",
      },
      {
        step: "02",
        when: "Week 2",
        title: "Tighten pages & tracking",
        desc: "Launch dedicated landing pages and clean conversion tracking so every dollar is measured.",
      },
      {
        step: "03",
        when: "Weeks 3–4",
        title: "Launch search & paid loops",
        desc: "Roll out targeted Google, Meta, or LinkedIn campaigns alongside helpful SEO content.",
      },
      {
        step: "04",
        when: "Monthly",
        title: "Double down on winners",
        desc: "Cut underperforming ads quickly and shift budget into the messages bringing real customers.",
      },
    ],
    useCasesHeading: "Built to grow demand predictably",
    useCasesIntro:
      "Whether launching a new SaaS product or scaling local lead generation, every click has a clear job.",
    useCases: [
      {
        label: "B2B & SaaS",
        title: "Demo & strategy call funnels",
        desc: "Pair sharp LinkedIn or search ads with proof-driven landing pages that fill calendars.",
      },
      {
        label: "E-Commerce",
        title: "Product launches & seasonal pushes",
        desc: "Fast collection pages, clear creative hooks, and clean retargeting that brings buyers back.",
      },
      {
        label: "Growing Local Brands",
        title: "Rank higher where buyers search",
        desc: "Win local Google searches and turn mobile clicks straight into WhatsApp chats or bookings.",
      },
    ],
    stats: [
      { value: "1 Team", label: "For design, code & ads" },
      { value: "100%", label: "Tracked to real inquiries" },
    ],
    toolsNote: "Powered by fast web pages and clean measurement.",
    tools: [
      { name: "Next.js 16", icon: "/icons/stack/nextjs.svg" },
      { name: "Vercel", icon: "/icons/stack/vercel.svg" },
      { name: "Figma", icon: "/icons/stack/figma.svg" },
      { name: "ClickHouse", icon: "/icons/stack/clickhouse.svg" },
    ],
    faqs: [
      {
        q: "How fast can we launch our first improved campaign?",
        a: "Usually within two weeks—because our designers, writers, and developers work side by side.",
      },
      {
        q: "Do we keep ownership of our ad accounts and analytics?",
        a: "Yes, always. Every pixel, domain, and ad account stays directly in your company's name.",
      },
      {
        q: "Can you work alongside our internal social or sales team?",
        a: "Yes—we plug right into your CRM or WhatsApp so qualified leads land cleanly with your reps.",
      },
    ],
    featureGrid: {
      eyebrow: "Inside Growth Systems",
      heading: "From first impression to measurable demand",
      intro:
        "Designers, writers, and campaign strategists working as one team so your ads, search pages, and offers reinforce each other.",
      items: [
        {
          title: "Dedicated campaign pages",
          desc: "Send paid clicks to fast, focused pages written for the exact problem that visitor searched for.",
        },
        {
          title: "Compound search growth",
          desc: "Fix crawl health, speed, and build honest answers that rank cleanly for high-intent buyer terms.",
        },
        {
          title: "Weekly ad creative loops",
          desc: "Test fresh headlines, static ads, and short motion cuts continuously to trim wasted ad budget.",
        },
        {
          title: "Retargeting that helps",
          desc: "Follow up thoughtfully with case studies and FAQs instead of nagging visitors across the web.",
        },
        {
          title: "Full-funnel attribution",
          desc: "Connect website forms and WhatsApp chats back to exact campaigns so ROI is never guesswork.",
        },
        {
          title: "Clear lead scoring",
          desc: "Highlight serious buyers cleanly in your inbox so sales teams call top prospects back fast.",
        },
        {
          title: "Conversion rate tune-ups",
          desc: "Review heatmaps and drop-off points monthly to make checkout and booking forms shorter and clearer.",
        },
        {
          title: "Email welcome paths",
          desc: "Greet new subscribers or leads with helpful setup guides that warm up trust naturally.",
        },
        {
          title: "100% account ownership",
          desc: "Every pixel, domain, and ad account stays securely under your company login from day one.",
        },
      ],
    },
    proof: {
      eyebrow: "MEASURED ON REAL PIPELINE, NOT VANITY CLICKS",
      quote: "“For the first time we could see which landing page and keyword brought actual booked strategy calls.”",
      attribution: "— Growth Lead at a cross-border SaaS platform",
      metrics: [
        { value: "3.2x", label: "return on tracked campaign spend" },
        { value: "-41%", label: "drop in cost per qualified call" },
        { value: "14 Days", label: "to launch refreshed ad & page loop" },
      ],
    },
    relatedSlugs: ["content-creation", "web-development", "pr-management"],
  },

  "saas-development": {
    slug: "saas-development",
    heroTitlePrefix: "Take your software product from first idea to",
    heroTitleAccent: "paying subscribers.",
    heroSubtitle:
      "We help founders launch reliable subscription software—complete with team logins, Stripe billing, customer dashboards, and clean room to scale.",
    painHeading: "A prototype isn't enough when real paying customers sign up.",
    painIntro:
      "Early shortcuts in permissions, billing, or database structure often force a painful rebuild right when growth starts picking up.",
    pains: [
      "Customer accounts risk seeing someone else's data if permissions aren't isolated cleanly.",
      "Upgrades, trials, failed cards, and seat limits turn into manual billing headaches.",
      "Slow onboarding makes excited signups drop off before seeing value.",
    ],
    deliverablesHeading: "Everything a modern SaaS needs at launch",
    deliverables: [
      {
        title: "Private workspaces & team roles",
        detail:
          "Every customer company gets its own isolated space with safe invites, admin roles, and smooth SSO login.",
      },
      {
        title: "Automated subscriptions & usage billing",
        detail:
          "Monthly plans, annual discounts, free trials, and metered seats wired cleanly through Stripe.",
      },
      {
        title: "Welcoming first-run onboarding",
        detail:
          "Guided setup checklists that get brand-new users to their first aha moment in minutes.",
      },
      {
        title: "Owner analytics & health views",
        detail:
          "Track active teams, feature adoption, and monthly recurring revenue from your internal console.",
      },
    ],
    processIntro:
      "Ship a focused Version 1 into real users' hands quickly without cutting corners that hurt later.",
    phases: [
      {
        step: "01",
        when: "Weeks 1–2",
        title: "Nail the core workflow & plans",
        desc: "Scope the essential features customers will happily pay for today—trimming bloat from day one.",
      },
      {
        step: "02",
        when: "Weeks 3–4",
        title: "Design intuitive product screens",
        desc: "Build a crisp UI system that feels calm even as users manage complex data.",
      },
      {
        step: "03",
        when: "Weeks 5–8",
        title: "Accounts, billing & core engine",
        desc: "Ship working sprints every two weeks with automated tests protecting key customer flows.",
      },
      {
        step: "04",
        when: "Weeks 9–10",
        title: "Beta launch & user feedback loop",
        desc: "Onboard founding customers smoothly and refine rough edges based on real usage.",
      },
    ],
    useCasesHeading: "Built for founders shipping B2B & AI SaaS",
    useCasesIntro:
      "From niche industry tools to AI-powered analytics suites, we build products built to retain subscribers.",
    useCases: [
      {
        label: "B2B Platforms",
        title: "Workflow tools teams pay monthly for",
        desc: "Replace messy industry spreadsheets with sleek multi-user web tools customers rely on daily.",
      },
      {
        label: "AI Products",
        title: "Turn custom AI workflows into products",
        desc: "Add credit tracking, saved workspaces, and friendly controls around powerful LLM pipelines.",
      },
      {
        label: "Data & Analytics",
        title: "Live customer reporting suites",
        desc: "Stream millions of events into crisp charts with instant filters and exportable PDFs.",
      },
    ],
    stats: [
      { value: "Day 1", label: "Ready for paid Stripe plans" },
      { value: "Zero", label: "Vendor lock-in on your IP" },
    ],
    toolsNote: "Built on trusted infrastructure made for multi-customer scale.",
    tools: [
      { name: "Next.js 16", icon: "/icons/stack/nextjs.svg" },
      { name: "PostgreSQL", icon: "/icons/stack/postgres.svg" },
      { name: "Stripe", icon: "/icons/stack/stripe.svg" },
      { name: "Redis", icon: "/icons/stack/redis.svg" },
    ],
    faqs: [
      {
        q: "Can you build a lean MVP first and expand after we raise or get users?",
        a: "Yes. We design clean foundations so adding features in Phase 2 builds straight onto Version 1 instead of throwing code away.",
      },
      {
        q: "Do you handle user authentication, emails, and Stripe webhooks?",
        a: "Everything comes wired up cleanly—from passwordless magic links to upgrade invoices and dunning alerts.",
      },
      {
        q: "What happens if we need ongoing product engineers after launch?",
        a: "You can keep working with our sprint pod or hand the clean repository smoothly over to an in-house hire.",
      },
    ],
    featureGrid: {
      eyebrow: "Inside SaaS Builds",
      heading: "From first signup to recurring annual plans",
      intro:
        "Everything required for real multi-company software—built cleanly once so growth never triggers an expensive rebuild.",
      items: [
        {
          title: "Private team workspaces",
          desc: "Give each client company its own safe data wall, custom branding, and clear member invites.",
        },
        {
          title: "Stripe billing built in",
          desc: "Handle free trials, monthly/yearly switches, team seat counts, and automatic receipts out of the box.",
        },
        {
          title: "Fast guided onboarding",
          desc: "Walk first-time signups cleanly from empty screen to finished value inside their very first visit.",
        },
        {
          title: "Magic links & SSO",
          desc: "Let users sign in smoothly with Google, Microsoft, passwordless links, or enterprise SSO.",
        },
        {
          title: "Usage limits & quotas",
          desc: "Meter AI credits, API calls, storage, or seats reliably without blocking fast requests.",
        },
        {
          title: "Webhooks & public APIs",
          desc: "Give technical buyers clean API keys so they integrate your product into their own workflow.",
        },
        {
          title: "Live customer health console",
          desc: "See which teams are thriving, who stalled during setup, and monthly recurring revenue clearly.",
        },
        {
          title: "Fast team audit logs",
          desc: "Record important settings changes and downloads cleanly so enterprise buyers feel safe signing up.",
        },
        {
          title: "Room to grow smoothly",
          desc: "Clean TypeScript and PostgreSQL structure ready for dedicated enterprise hires whenever you scale.",
        },
      ],
    },
    proof: {
      eyebrow: "READY FOR REAL SUBSCRIBERS FROM DAY ONE",
      quote: "“We went from wireframes to our first paying annual customer workspace in just eight weeks.”",
      attribution: "— Founder at a B2B telemetry & billing startup",
      metrics: [
        { value: "250M+", label: "events tracked smoothly per month" },
        { value: "8 Wks", label: "kickoff to live Stripe checkout" },
        { value: "100%", label: "isolated tenant workspaces" },
      ],
    },
    relatedSlugs: ["software-development", "ai-automation", "cloud-devops"],
  },

  "cloud-devops": {
    slug: "cloud-devops",
    heroTitlePrefix: "Keep your apps fast, safe, and",
    heroTitleAccent: "always online.",
    heroSubtitle:
      "Never worry about traffic spikes, stressful Friday deployments, or surprise server bills. We automate releases and keep your cloud calm.",
    painHeading: "Fragile servers turn small updates into stressful nights.",
    painIntro:
      "When deployments depend on one person clicking around a dashboard manually, errors happen easily—and fixing downtime costs real revenue.",
    pains: [
      "Releasing a simple code fix breaks another part of the app unexpectedly.",
      "Sudden traffic spikes crash the site or slow checkouts to a crawl.",
      "Nobody gets warned when servers fill up—customers spot outages first.",
    ],
    deliverablesHeading: "Peace of mind for your production systems",
    deliverables: [
      {
        title: "One-click automated testing & releases",
        detail:
          "Every update goes through automated checks and preview links before reaching real users cleanly.",
      },
      {
        title: "Global edge speed & traffic protection",
        detail:
          "Smart caching and firewall rules block bad bots while serving legitimate users fast worldwide.",
      },
      {
        title: "Automatic scaling & daily backups",
        detail:
          "Servers grow smoothly during busy campaigns and tested database backups run every single day.",
      },
      {
        title: "Instant alerts & clear health metrics",
        detail:
          "Catch slow queries or spikes early inside Slack before your customers ever notice a hiccup.",
      },
    ],
    processIntro:
      "We tidy up your infrastructure cleanly with zero interruption to your live users.",
    phases: [
      {
        step: "01",
        when: "Days 1–4",
        title: "Health & cost checkup",
        desc: "Spot single points of failure, slow bottlenecks, and wasted cloud resources right away.",
      },
      {
        step: "02",
        when: "Week 2",
        title: "Automate clean deployments",
        desc: "Set up Docker containers and safe preview pipelines so updates ship calmly anytime.",
      },
      {
        step: "03",
        when: "Week 3",
        title: "Lock down backups & security",
        desc: "Add firewall protection, automated encrypted database snapshots, and strict secret management.",
      },
      {
        step: "04",
        when: "Week 4",
        title: "Live alerts & documentation",
        desc: "Wire clear uptime monitors and hand your team plain recovery runbooks anyone can follow.",
      },
    ],
    useCasesHeading: "When solid cloud engineering pays for itself",
    useCasesIntro:
      "Built for teams scaling past fragile single servers or cutting unnecessary monthly cloud spend.",
    useCases: [
      {
        label: "High-Traffic Launches",
        title: "Handle big spikes without blinking",
        desc: "Stay lightning-fast through flash sales, press features, and seasonal rushes.",
      },
      {
        label: "Compliance & Enterprise",
        title: "Clean security & backup hygiene",
        desc: "Pass enterprise security questionnaires with strict network isolation and audit logs.",
      },
      {
        label: "Cost Optimization",
        title: "Stop overpaying for idle servers",
        desc: "Right-size containers, caching, and edge routing so bills stay lean and predictable.",
      },
    ],
    stats: [
      { value: "99.98%", label: "Target production uptime" },
      { value: "0", label: "Manual late-night uploads" },
    ],
    toolsNote: "Managed across proven global cloud and edge platforms.",
    tools: [
      { name: "AWS Cloud", icon: "/icons/stack/aws.svg" },
      { name: "Cloudflare", icon: "/icons/stack/cloudflare.svg" },
      { name: "Docker", icon: "/icons/stack/docker.svg" },
      { name: "Vercel", icon: "/icons/stack/vercel.svg" },
    ],
    faqs: [
      {
        q: "Can you clean up our existing AWS or DigitalOcean setup without downtime?",
        a: "Yes. We build and verify the clean environment alongside your current setup, then shift traffic safely.",
      },
      {
        q: "Will we still control our own AWS or Cloudflare accounts?",
        a: "100%. Everything lives inside accounts you own, with clear permissions and zero hidden middlemen.",
      },
      {
        q: "Do you help reduce huge surprise cloud bills?",
        a: "Often cutting idle databases, bloated logs, and unoptimized bandwidth saves more than the setup costs.",
      },
    ],
    featureGrid: {
      eyebrow: "Inside Cloud & DevOps",
      heading: "From fragile servers to calm automatic releases",
      intro:
        "Keep every deployment predictable, protect data from threats, and eliminate wasteful monthly infrastructure spend.",
      items: [
        {
          title: "Zero-downtime releases",
          desc: "Ship new code cleanly in the background while active visitors never experience a dropped session.",
        },
        {
          title: "Preview links per update",
          desc: "Inspect every upcoming change on a real shareable URL before merging into your live site.",
        },
        {
          title: "Smart auto-scaling",
          desc: "Spin up fresh server capacity automatically during spikes and shrink right back down afterward.",
        },
        {
          title: "Firewall & bot shielding",
          desc: "Stop credential stuffing, scrapers, and traffic floods at the edge before they touch your servers.",
        },
        {
          title: "Encrypted daily backups",
          desc: "Snapshot databases automatically and test restores regularly so recovery stays boring and reliable.",
        },
        {
          title: "Cloud cost cleanups",
          desc: "Spot oversized instances, unused volumes, and wasteful egress charges right in your first week.",
        },
        {
          title: "Global edge caching",
          desc: "Serve static pages and media within milliseconds from nodes near users in Europe, US, and Asia.",
        },
        {
          title: "Clear Slack alerts",
          desc: "Know immediately if an endpoint slows down or memory climbs before customers ever notice.",
        },
        {
          title: "Plain recovery playbooks",
          desc: "Deliver clear step-by-step documentation inside your own repo so your team owns everything.",
        },
      ],
    },
    proof: {
      eyebrow: "CALM DEPLOYMENTS AT ENTERPRISE SCALE",
      quote: "“Our team used to dread releasing on Fridays—now updates deploy automatically in four minutes.”",
      attribution: "— CTO at a multi-region financial platform",
      metrics: [
        { value: "99.98%", label: "verified annual uptime" },
        { value: "-35%", label: "trimmed monthly cloud waste" },
        { value: "4 Min", label: "automated test-to-live release" },
      ],
    },
    relatedSlugs: ["saas-development", "software-development", "web-development"],
  },

  "brand-identity": {
    slug: "brand-identity",
    heroTitlePrefix: "A distinct, memorable look that stays consistent",
    heroTitleAccent: "everywhere you show up.",
    heroSubtitle:
      "We shape logos, typography, color systems, and reusable UI components so your product, website, and decks feel unmistakably yours.",
    painHeading: "A generic look makes great work easy to overlook.",
    painIntro:
      "When your website, app, and pitch deck each use slightly different colors and fonts, buyers hesitate—because polish signals reliability.",
    pains: [
      "Your current logo blurs cleanly on dark backgrounds or small app icons.",
      "Every new page or social post feels reinvented from scratch.",
      "Customers compare you on price because nothing visually sets you apart.",
    ],
    deliverablesHeading: "Everything you get in your brand kit",
    deliverables: [
      {
        title: "Versatile logos & marks",
        detail:
          "Clean primary wordmarks, compact icons, light/dark variations, and crisp SVG/PNG files ready for web and print.",
      },
      {
        title: "Balanced colors & readable fonts",
        detail:
          "Tested color pairings with strong contrast so every headline and button reads effortlessly.",
      },
      {
        title: "Practical design guidelines",
        detail:
          "Simple do's and don'ts anyone on your marketing or product team can follow immediately.",
      },
      {
        title: "Ready-to-use Figma UI kit",
        detail:
          "Reusable buttons, cards, and social templates so your whole team ships cohesive visuals faster.",
      },
    ],
    processIntro:
      "No vague moodboards that take months—we move from clear brand direction to practical finished assets.",
    phases: [
      {
        step: "01",
        when: "Week 1",
        title: "Define voice & stand-out angle",
        desc: "Explore what makes your company different from look-alike competitors in your market.",
      },
      {
        step: "02",
        when: "Week 2",
        title: "Explore logo & visual directions",
        desc: "Review distinct creative directions shown on real mockups—websites, phone screens, and cards—not just floating marks.",
      },
      {
        step: "03",
        when: "Week 3",
        title: "Refine colors, type & system",
        desc: "Lock in the winning look, tune spacing and legibility, and stress-test across dark and light surfaces.",
      },
      {
        step: "04",
        when: "Week 4",
        title: "Package everything for launch",
        desc: "Deliver clean Figma libraries, pitch deck slides, social headers, and ready-to-export logo files.",
      },
    ],
    useCasesHeading: "When a fresh identity unlocks confidence",
    useCasesIntro:
      "From day-one startups preparing to raise to established firms stepping upmarket.",
    useCases: [
      {
        label: "New Launches",
        title: "Look credible from day one",
        desc: "Show up to enterprise buyers and investors looking like a category leader.",
      },
      {
        label: "Rebrands",
        title: "Catch your look up to your product",
        desc: "Modernize an outdated logo without losing the trust you have already earned.",
      },
      {
        label: "Product Teams",
        title: "Unify web, mobile & marketing",
        desc: "Give designers and engineers one shared Figma library so everything feels cohesive.",
      },
    ],
    stats: [
      { value: "100%", label: "Ready-to-use vector assets" },
      { value: "3–4 Wks", label: "Concept to complete kit" },
    ],
    toolsNote: "Crafted neatly inside shared Figma libraries your team keeps.",
    tools: [
      { name: "Figma", icon: "/icons/stack/figma.svg" },
      { name: "Tailwind CSS", icon: "/icons/stack/tailwind.svg" },
      { name: "Next.js 16", icon: "/icons/stack/nextjs.svg" },
      { name: "Ozyne Studio", icon: "/images/ozyne-logo-mark.png" },
    ],
    faqs: [
      {
        q: "What if we already have a logo and just need a cleaner system around it?",
        a: "No problem—we can gently refine your current mark and build crisp colors, fonts, and Figma components around it.",
      },
      {
        q: "Do we get all editable source files?",
        a: "Yes. You receive full Figma files plus organized SVG, PNG, and PDF exports for every light and dark background.",
      },
      {
        q: "Can you roll the new brand straight onto our website next?",
        a: "Yes—our web engineers and designers work together so your new brand goes live seamlessly.",
      },
    ],
    featureGrid: {
      eyebrow: "Inside Brand Identity",
      heading: "From primary mark to everyday product system",
      intro:
        "Thoughtful typography, balanced contrast, and flexible assets built to look sharp across websites, mobile icons, and print.",
      items: [
        {
          title: "Primary mark & wordmark",
          desc: "Distinct vector logos tested at 16px favicon size all the way up to tradeshow signage.",
        },
        {
          title: "High-contrast color rules",
          desc: "Clear pairings engineered for crisp readability across both light white and dark emerald backgrounds.",
        },
        {
          title: "Practical font pairings",
          desc: "Confident display headers matched with effortless reading body type—zero squinting or fancy fluff.",
        },
        {
          title: "Shared Figma library",
          desc: "Buttons, forms, badges, and cards wired nicely so your product and marketing stay aligned.",
        },
        {
          title: "Pitch deck & slide layouts",
          desc: "Ready-to-edit investor and client sales templates that look intentional from cover to close.",
        },
        {
          title: "Social headers & avatars",
          desc: "Coordinated LinkedIn, X, YouTube, and email signatures ready for immediate launch day rollout.",
        },
        {
          title: "Light & dark lockups",
          desc: "Clean monochrome, full-color, and inverted SVG/PNG exports organized clearly in folders.",
        },
        {
          title: "Simple brand manual",
          desc: "Concise everyday rules explaining spacing, tone, and imagery so anyone on your team gets it right.",
        },
        {
          title: "Ready for engineering",
          desc: "CSS color tokens and typography scales handed smoothly directly to developers.",
        },
      ],
    },
    proof: {
      eyebrow: "IDENTITIES DESIGNED FOR ENTERPRISE TRUST",
      quote: "“The new visual system gave our team confidence walking into enterprise pitches twice our size.”",
      attribution: "— Managing Partner at an AI & ERP consultancy",
      metrics: [
        { value: "+42%", label: "rise in inbound salon & buyer inquiries" },
        { value: "1 System", label: "across web, decks & social assets" },
        { value: "3–4 Wks", label: "from direction to full Figma kit" },
      ],
    },
    relatedSlugs: ["web-development", "content-creation", "digital-marketing"],
  },

  "content-creation": {
    slug: "content-creation",
    heroTitlePrefix: "Product films, visuals, and words that make what you do",
    heroTitleAccent: "immediately clear.",
    heroSubtitle:
      "People buy what they understand quickly. We create sharp launch videos, UI motion demos, and plain-English product copy that turns complex tools into clear stories.",
    painHeading: "Great products stall when nobody can explain them simply.",
    painIntro:
      "Long walls of technical text lose busy buyers fast—showing your product in clear action does more in thirty seconds than five paragraphs.",
    pains: [
      "Prospects visit your page and still aren't quite sure what your product looks like inside.",
      "Stock photos make your company look identical to a dozen competitors.",
      "New feature releases go unnoticed because nobody had visuals ready for launch day.",
    ],
    deliverablesHeading: "Visuals and copy ready to ship everywhere",
    deliverables: [
      {
        title: "4K product walkthrough & launch videos",
        detail:
          "Crisp screen motion and pacing that show buyers how fast your software works in under 60 seconds.",
      },
      {
        title: "Custom UI visuals & product mockups",
        detail:
          "Bespoke feature graphics tailored to your product instead of generic stock illustrations.",
      },
      {
        title: "Short-form clips for LinkedIn & socials",
        detail:
          "Square and vertical cuts sized for founders and brand channels to share effortlessly.",
      },
      {
        title: "Human, jargon-free product messaging",
        detail:
          "Headlines, captions, and explainer scripts written for real humans—never robotic buzzwords.",
      },
    ],
    processIntro:
      "Tight, focused sprints so your next release lands with visuals ready on day one.",
    phases: [
      {
        step: "01",
        when: "Days 1–3",
        title: "Pick the core message",
        desc: "Identify the exact problem and transformation buyers care about most—no fluff.",
      },
      {
        step: "02",
        when: "Week 1",
        title: "Script & visual storyboard",
        desc: "Outline each scene, caption, and screen transition clearly before animation begins.",
      },
      {
        step: "03",
        when: "Week 2",
        title: "Motion, polish & sound",
        desc: "Animate real product interactions cleanly with smooth typography and crisp pacing.",
      },
      {
        step: "04",
        when: "Week 3",
        title: "Export in every format",
        desc: "Receive lightweight web loops, crisp 4K MP4s, and social cuts ready to publish everywhere.",
      },
    ],
    useCasesHeading: "Content that works across sales and launches",
    useCasesIntro:
      "From homepage hero loops to founder announcements, make every feature easy to grasp.",
    useCases: [
      {
        label: "Product Launches",
        title: "Stop-the-scroll release films",
        desc: "Turn big updates into crisp 45-second stories customers happily share.",
      },
      {
        label: "Website Hero & Demos",
        title: "Show, don't just tell",
        desc: "Show real product screens moving smoothly right above the fold without heavy page bloat.",
      },
      {
        label: "Sales Follow-Ups",
        title: "Clear decks & leave-behinds",
        desc: "Give champions inside large companies visuals they can show their boss in two minutes.",
      },
    ],
    stats: [
      { value: "4K", label: "Crisp delivery for every screen" },
      { value: "2–3 Wks", label: "Script to finished cuts" },
    ],
    toolsNote: "Produced alongside our design and web team for instant web integration.",
    tools: [
      { name: "Figma", icon: "/icons/stack/figma.svg" },
      { name: "Next.js 16", icon: "/icons/stack/nextjs.svg" },
      { name: "Vercel", icon: "/icons/stack/vercel.svg" },
      { name: "Ozyne Studio", icon: "/images/ozyne-logo-mark.png" },
    ],
    faqs: [
      {
        q: "Do we need a finished product before making a launch video?",
        a: "No—we can animate straight from clean Figma prototypes so your launch video is ready the day code ships.",
      },
      {
        q: "Are web animations lightweight enough not to slow our site down?",
        a: "Yes. We optimize exports carefully so videos play cleanly without hurting page load speed.",
      },
      {
        q: "Can we get silent captions and vertical clips for LinkedIn?",
        a: "Yes—we include captioned square and vertical cuts built for silent mobile feeds.",
      },
    ],
    featureGrid: {
      eyebrow: "Inside Content & Motion",
      heading: "From raw feature specs to stories buyers remember",
      intro:
        "Show the real value behind your software in under a minute—with crisp UI motion and clear, human language.",
      items: [
        {
          title: "45s hero launch films",
          desc: "Turn complex software updates into rhythmic visual stories viewers watch straight through to the end.",
        },
        {
          title: "Clean UI zoom walkthroughs",
          desc: "Highlight real buttons, inputs, and live charts cleanly instead of blurry full-screen recordings.",
        },
        {
          title: "Plain-English scripts",
          desc: "Write natural narration and crisp on-screen captions that skip stiff corporate clichés.",
        },
        {
          title: "Silent-feed social cuts",
          desc: "Export square and vertical variations with crisp typography designed specifically for LinkedIn & Instagram.",
        },
        {
          title: "Lightweight web loops",
          desc: "Serve smooth inline feature previews that load quickly right inside SaaS landing pages.",
        },
        {
          title: "Bespoke product graphics",
          desc: "Illustrated system diagrams and sleek interface cards crafted specifically around your UI.",
        },
        {
          title: "Subtle sound design",
          desc: "Polished pacing cues and clean voiceover polish for high-impact keynote or launch moments.",
        },
        {
          title: "Slide & sales leave-behinds",
          desc: "Turn product value points into clear visual leave-behinds sales champs share internally.",
        },
        {
          title: "Source files included",
          desc: "Receive final 4K masters plus reusable templates whenever future updates roll out.",
        },
      ],
    },
    proof: {
      eyebrow: "EXPLAIN COMPLEX PRODUCTS IN 45 SECONDS",
      quote: "“One clean product walkthrough video answered every question prospects used to ask in ten emails.”",
      attribution: "— Head of Product at a logistics automation company",
      metrics: [
        { value: "4K", label: "crisp launch & social cuts included" },
        { value: "45s", label: "to explain the full workflow clearly" },
        { value: "2–3 Wks", label: "from script to final edits" },
      ],
    },
    relatedSlugs: ["brand-identity", "digital-marketing", "pr-management"],
  },

  "pr-management": {
    slug: "pr-management",
    heroTitlePrefix: "Build real credibility so right buyers & partners",
    heroTitleAccent: "already know your name.",
    heroSubtitle:
      "We help founders plan product announcements, sharpen press stories, and connect authentically with publications that reach your market.",
    painHeading: "Great work deserves more than staying a best-kept secret.",
    painIntro:
      "Cold outreach converts much harder when prospects Google your company and find zero third-party mentions, stories, or leadership voice.",
    pains: [
      "Big milestones, funding, or client wins pass quietly without organized coverage.",
      "Founders don't have time to draft press notes, op-eds, or media pitches themselves.",
      "Search results for your brand lack trusted publications and clear authority.",
    ],
    deliverablesHeading: "Structured communications that build lasting trust",
    deliverables: [
      {
        title: "Press kits & clear company narratives",
        detail:
          "Ready-to-send media folders with founder bios, crisp product facts, and approved photography.",
      },
      {
        title: "Curated tech & business media outreach",
        detail:
          "Targeted, personal pitches sent to journalists covering your actual industry—never noisy spam blasts.",
      },
      {
        title: "Founder articles & thought leadership",
        detail:
          "Human-sounding essays and commentary capturing your hard-won lessons in your authentic voice.",
      },
      {
        title: "Milestone & launch planning",
        detail:
          "Coordinate embargoes, partner quotes, and social rollouts cleanly around big company news.",
      },
    ],
    processIntro:
      "Steady, thoughtful storytelling that compounds your reputation month after month.",
    phases: [
      {
        step: "01",
        when: "Weeks 1–2",
        title: "Sharpen your angle & press kit",
        desc: "Pull out the real human stories, proof points, and trends editors actually want to cover.",
      },
      {
        step: "02",
        when: "Weeks 3–4",
        title: "Build curated media lists",
        desc: "Research specific writers and podcasts whose readers match your buyers.",
      },
      {
        step: "03",
        when: "Ongoing",
        title: "Pitch stories & ghostwrite columns",
        desc: "Land interviews, guest features, and launch stories while prepping founders cleanly for every chat.",
      },
      {
        step: "04",
        when: "Monthly",
        title: "Amplify coverage everywhere",
        desc: "Turn published press into trust badges, sales follow-ups, and stronger search authority.",
      },
    ],
    useCasesHeading: "When thoughtful PR opens bigger doors",
    useCasesIntro:
      "Earned credibility makes sales, hiring, and partnerships noticeably easier.",
    useCases: [
      {
        label: "Funding & Expansion",
        title: "Announce major milestones properly",
        desc: "Share new markets, big partnerships, or launches with coordinated media coverage.",
      },
      {
        label: "Founder Positioning",
        title: "Become the go-to voice in your niche",
        desc: "Consistent industry commentary that brings inbound invitations and warm leads.",
      },
      {
        label: "Enterprise Trust",
        title: "Win Google searches on your brand",
        desc: "Ensure buyers researching you see credible publications and strong momentum.",
      },
    ],
    stats: [
      { value: "Targeted", label: "Personal outreach—zero spam" },
      { value: "Compounding", label: "Lasting search & brand trust" },
    ],
    toolsNote: "Paired seamlessly with your brand, web, and content channels.",
    tools: [
      { name: "Ozyne Studio", icon: "/images/ozyne-logo-mark.png" },
      { name: "Next.js 16", icon: "/icons/stack/nextjs.svg" },
      { name: "Figma", icon: "/icons/stack/figma.svg" },
      { name: "ClickHouse", icon: "/icons/stack/clickhouse.svg" },
    ],
    faqs: [
      {
        q: "How do you capture our founder's real voice instead of sounding generic?",
        a: "We start with quick 20-minute voice interviews—turning your real stories and opinions into clean drafts to approve.",
      },
      {
        q: "Do we approve every pitch and article before anyone sees it?",
        a: "Yes. Nothing ever goes out externally until you have read and signed off on it.",
      },
      {
        q: "Can PR support our launch campaigns and SEO together?",
        a: "Yes—our PR, digital marketing, and content teams align calendars so every feature reinforces the rest.",
      },
    ],
    featureGrid: {
      eyebrow: "Inside PR Management",
      heading: "From quiet milestones to respected industry authority",
      intro:
        "Earn genuine third-party trust with honest founder commentary, sharp news angles, and thoughtful journalist relationships.",
      items: [
        {
          title: "Ready-to-send press kits",
          desc: "Organize company facts, clean photography, founder bios, and product screenshots in one link.",
        },
        {
          title: "20-minute founder interviews",
          desc: "Chat naturally with our editors once a month and receive polished drafts sounding distinctly like you.",
        },
        {
          title: "Hand-picked media outreach",
          desc: "Write personal notes to the exact reporters who write about your space—never automated spam.",
        },
        {
          title: "Launch & milestone timing",
          desc: "Coordinate funding news, major partnerships, and major releases so announcements actually land.",
        },
        {
          title: "Podcast & event prep",
          desc: "Sharpen clear talking points and crisp stories before interviews so every appearance flows smoothly.",
        },
        {
          title: "Thought-leadership drafts",
          desc: "Turn real customer lessons into clear op-eds and industry guest articles.",
        },
        {
          title: "Brand search authority",
          desc: "Build credible third-party coverage buyers find cleanly whenever researching your company on Google.",
        },
        {
          title: "Full review control",
          desc: "Approve every single word, quote, and pitch before it ever leaves your inbox.",
        },
        {
          title: "Aligned with web & socials",
          desc: "Turn published features into clean trust strips, sales follow-ups, and LinkedIn momentum.",
        },
      ],
    },
    proof: {
      eyebrow: "EARNED AUTHORITY THAT OPENS DOORS",
      quote: "“Prospects now arrive on calls having already read our story and seen our name in industry press.”",
      attribution: "— CEO at a fintech infrastructure studio",
      metrics: [
        { value: "100%", label: "personal pitches—zero spam blasts" },
        { value: "Tier-1", label: "tech & business media readiness" },
        { value: "20 Min", label: "interview to polished draft article" },
      ],
    },
    relatedSlugs: ["content-creation", "digital-marketing", "brand-identity"],
  },

  "whatsapp-ai-agents": {
    slug: "whatsapp-ai-agents",
    heroTitlePrefix: "Sell, book, and support customers right inside",
    heroTitleAccent: "WhatsApp.",
    heroSubtitle:
      "Reply to customers naturally in seconds—fluent in English, Urdu, and Arabic—while checking live orders and handing complex chats smoothly to your staff.",
    painHeading: "Missed WhatsApp messages mean lost sales.",
    painIntro:
      "Customers message you on WhatsApp because it feels personal and immediate. When replies wait hours, buyers move right on to someone else.",
    pains: [
      "Potential buyers ask about pricing or stock at night and hear back the next afternoon.",
      "Support agents drown in simple 'Where is my order?' chats all day long.",
      "Important customer promises live inside personal phones where management can't track them.",
    ],
    deliverablesHeading: "A polite, helpful WhatsApp assistant on the official API",
    deliverables: [
      {
        title: "Fluent in English, Urdu & Roman Urdu / Arabic",
        detail:
          "Understands how people actually text—complete with natural greetings, product questions, and voice notes.",
      },
      {
        title: "Live order, catalog & booking lookups",
        detail:
          "Checks real-time stock, confirms delivery status, or books calendar appointments straight inside the chat.",
      },
      {
        title: "Instant human handoff whenever needed",
        detail:
          "When a buyer wants to negotiate, complain, or speak to a person, your team steps right in cleanly.",
      },
      {
        title: "Synced cleanly with your CRM & ERP",
        detail:
          "Every confirmed order, lead detail, and chat summary logs into Vault ERP or your CRM automatically.",
      },
    ],
    processIntro:
      "Go live safely on your verified WhatsApp Business number in just a few weeks.",
    phases: [
      {
        step: "01",
        when: "Week 1",
        title: "Review real customer chats",
        desc: "Read your top 50 real customer messages so we design replies that match how your brand actually talks.",
      },
      {
        step: "02",
        when: "Week 2",
        title: "Connect official WhatsApp API & catalog",
        desc: "Verify your business profile cleanly and wire up live order, product, or booking tools.",
      },
      {
        step: "03",
        when: "Week 3",
        title: "Test languages & edge cases",
        desc: "Test tricky spelling, mixed English/Urdu chats, and safe handoff triggers before customers see it.",
      },
      {
        step: "04",
        when: "Week 4",
        title: "Go live with shared team inbox",
        desc: "Launch seamlessly so staff see every ongoing chat and jump in with a single click anytime.",
      },
    ],
    useCasesHeading: "Turn WhatsApp into your highest-converting channel",
    useCasesIntro:
      "Serve thousands of conversations cleanly without losing that warm, human touch.",
    useCases: [
      {
        label: "D2C & Retail",
        title: "Browse catalog & track deliveries",
        desc: "Answer sizing, stock, and cash-on-delivery questions instantly while capturing confirmed orders.",
      },
      {
        label: "Clinics, Salons & Real Estate",
        title: "24/7 appointment booking",
        desc: "Share available slots, book visits, and send polite reminders so no-shows drop sharply.",
      },
      {
        label: "B2B & Distribution",
        title: "Quick dealer & retailer reorders",
        desc: "Let regular shop owners reorder stock or check pending invoices right in WhatsApp.",
      },
    ],
    stats: [
      { value: "24/7", label: "Instant polite replies" },
      { value: "3+ Langs", label: "English, Urdu & Arabic" },
    ],
    toolsNote: "Built on Official WhatsApp Business Cloud with enterprise AI safety.",
    tools: [
      { name: "WhatsApp Cloud API", icon: "/icons/stack/whatsapp.svg" },
      { name: "OpenAI GPT-4o", icon: "/icons/stack/openai.svg" },
      { name: "LangGraph", icon: "/icons/stack/langgraph.svg" },
      { name: "Vault ERP", icon: "/images/ozyne-logo-mark.png" },
    ],
    faqs: [
      {
        q: "Does it sound like a stiff, annoying menu bot ('Press 1 for Sales')?",
        a: "Not at all. Customers type normally in their own words—in English, Urdu, or Roman Urdu—and get clear, polite answers.",
      },
      {
        q: "Is using an official WhatsApp API safe from number bans?",
        a: "Yes. We build strictly on Meta's official WhatsApp Cloud API so your business number stays verified and compliant.",
      },
      {
        q: "Can a human jump into any conversation?",
        a: "Anytime. One click pauses the AI on that chat so your team handles VIP deals or sensitive requests directly.",
      },
    ],
    featureGrid: {
      eyebrow: "Inside WhatsApp AI",
      heading: "From unread chat queues to booked orders on WhatsApp",
      intro:
        "Meet buyers in the app they already trust most—with polite, natural replies day or night and clean control for your team.",
      items: [
        {
          title: "Official Meta Cloud API",
          desc: "Built safely on WhatsApp's verified business infrastructure so your number stays healthy and compliant.",
        },
        {
          title: "English, Urdu & Roman Urdu",
          desc: "Understands mixed casual phrasing, spelling variations, and Arabic greetings without awkward scripts.",
        },
        {
          title: "Live order & stock answers",
          desc: "Check real inventory, pricing tiers, or courier status directly inside the conversation.",
        },
        {
          title: "Calendar & visit booking",
          desc: "Show open slots, book clinic or sales calls cleanly, and send friendly reminders automatically.",
        },
        {
          title: "Voice note understanding",
          desc: "Listen cleanly to customer voice messages on WhatsApp and reply with clear text or confirmation.",
        },
        {
          title: "One-click human takeover",
          desc: "Staff see every chat live in one inbox and pause the AI instantly whenever a person steps in.",
        },
        {
          title: "CRM & ERP logging",
          desc: "Save confirmed orders, phone numbers, and buyer preferences straight into Vault ERP or your CRM.",
        },
        {
          title: "Safe guardrails always on",
          desc: "If a buyer asks something sensitive or outside policy, it escalates smoothly to your team.",
        },
        {
          title: "Daily summary metrics",
          desc: "See chats handled, orders captured, and top customer questions every morning at a glance.",
        },
      ],
    },
    proof: {
      eyebrow: "LIVE ACROSS ENGLISH, URDU & ARABIC CHATS",
      quote: "“Our WhatsApp desk replies politely at 2 AM in both Urdu and English and books confirmed visits automatically.”",
      attribution: "— Operations Lead at a multi-clinic healthcare group",
      metrics: [
        { value: "24/7", label: "instant replies on official WhatsApp API" },
        { value: "3+ Langs", label: "English, Urdu & Arabic support" },
        { value: "< 5s", label: "average customer wait time" },
      ],
    },
    relatedSlugs: ["ai-automation", "erp-solutions", "digital-marketing"],
  },
};
