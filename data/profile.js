export const PROFILE = {
  name: "Varun Nanduri",
  monogram: "VN",
  eyebrow: "Senior Product Manager · Hyderabad, India · PSPO I",
  headline: "Shipping high-trust financial, commerce, and AI-assisted systems.",
  subheadline:
    "11+ years across product, analytics, and consulting—including ~6 years of direct product ownership at JPMorganChase and Walmart. Focused on low-friction customer journeys, operational scale, and agent-driven SDLC delivery.",
  email: "varun.nanduri495@gmail.com",
  phone: "+91 99086 54906",
  location: "Hyderabad, India",
  resumePdfPath: "./assets/Varun_Nanduri_AI_Product_Manager.pdf",
  resumePdfLabel: "Varun_Nanduri_AI_Product_Manager.pdf",
  links: [
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/nanduri-varun",
      handle: "in/nanduri-varun"
    }
  ],
  metrics: [
    {
      value: "11+ yrs",
      label: "Total Experience",
      detail: "~6 yrs direct PO/PM at JPMorganChase & Walmart"
    },
    {
      value: "16,000 ATMs",
      label: "Operations Scale",
      detail: "1M+ device messages/day; >40% faster discovery"
    },
    {
      value: "2–3% → 5–7%",
      label: "Mortgage Conversion",
      detail: "+500K automated leads via Chase Agent Express"
    },
    {
      value: "$250M+ GMV",
      label: "Walmart Fulfilment",
      detail: "4 Scrum teams; cut check-in wait by 2.5+ min"
    }
  ],
  domains: [
    "All",
    "Fintech & Banking",
    "AI & Agentic SDLC",
    "Digital Commerce",
    "0→1 & Growth"
  ],
  experience: [
    {
      id: "jpmorgan",
      period: "Jun 2024 — Present",
      duration: "Current",
      company: "JPMorganChase",
      role: "Senior Product Associate",
      location: "Hyderabad",
      impactBadge: ">40% faster discovery · 5–7% conv.",
      domains: ["Fintech & Banking", "AI & Agentic SDLC", "0→1 & Growth"],
      briefSummary:
        "Manage the ATM auto-ticketing & reporting platform (16,000 ATMs, 1M+ messages/day) with AI agents embedded across the Agile SDLC; earlier lifted Chase My Home mortgage conversion from 2–3% to 5–7%.",
      highlights: [
        "Manage roadmap & backlog for ATM auto-ticketing covering 16,000 ATMs and 1M+ device messages/day.",
        "Cut product discovery from ~30 days to 2–2.5 weeks (>40% faster) by deploying AI agents (Claude, ChatGPT) with human review across the SDLC.",
        "Lifted Chase My Home loan application conversion from 2–3% to 5–7% via mobile-first Property Search redesign and REST API restructuring.",
        "Launched Chase Agent Express (0→1 with Home Story), generating 500,000+ automated customer leads."
      ],
      drawer: {
        subtitle: "Two flagship product charters across ATM operations and digital mortgage journeys",
        context:
          "Operates across two high-reliability banking pillars: real-time ATM fleet operations (16,000 devices) and consumer mortgage acquisition on Chase My Home.",
        tracks: [
          {
            title: "Track A · ATM Operations Platform (AI-Agent-Driven Delivery)",
            bullets: [
              "Own roadmap and backlog for an ATM auto-ticketing and reporting platform covering 16,000 ATMs and 1M+ daily device messages.",
              "Embedded AI agents (Claude, ChatGPT) inside Agile sprints across discovery, documentation, user stories, test cases, and defect debugging with structured human review—cutting discovery from ~30 days to 2–2.5 weeks.",
              "Driving product architecture input for modernizing Event Processing and Fault Assessment so Fault Assessment listens to ATM messages and raises tickets directly.",
              "Prioritize production incidents and vulnerability remediation alongside engineering."
            ]
          },
          {
            title: "Track B · Chase My Home (Mortgage Journeys & Integrations)",
            bullets: [
              "Lifted loan application submission conversion from 2–3% to 5–7% by redesigning the Property Search journey mobile-first and restructuring third-party REST API integrations.",
              "Launched Chase Agent Express with vendor partner Home Story, generating 500,000+ automated customer leads.",
              "Increased lead initiations by 4–7% after simplifying mortgage calculators (field removal and consolidation), guided by Adobe Analytics and A/B testing.",
              "Devised a phased vendor migration meeting a hard contract-expiry deadline, deferring customer prefill safely with zero data loss."
            ]
          }
        ],
        outcomes: [
          { label: "Discovery Cycle", value: "30d → 2–2.5w" },
          { label: "Loan Submission", value: "2–3% → 5–7%" },
          { label: "Agent Express Leads", value: "500,000+" },
          { label: "Calculator Lift", value: "+4–7% leads" }
        ]
      }
    },
    {
      id: "walmart",
      period: "Jul 2021 — Jun 2024",
      duration: "3 yrs",
      company: "Walmart Global Tech India",
      role: "Senior Product Manager (May–Jun 2024) · Associate PM",
      location: "Bengaluru / India",
      impactBadge: "$250M+ GMV · -2.5+ min wait",
      domains: ["Digital Commerce", "0→1 & Growth", "Fintech & Banking"],
      briefSummary:
        "Promoted from APM to Senior PM in Online Pickup & Delivery; owned customer & fulfilment features supporting $250M+ annual GMV across 4 Scrum teams while keeping US return fraud losses under $10M.",
      highlights: [
        "Owned mobile-first customer & fulfilment roadmap supporting $250M+ annual GMV across 4 Scrum teams (3 OPD, 1 Returns).",
        "Scoped Store Check-in MVP around customer/driver wait-time calculation, cutting average wait time by at least 2.5 minutes.",
        "Applied real-time transactional & return guardrails with risk/anti-fraud teams, keeping US store fraud/abuse losses under $10M/yr.",
        "Built Tableau & Looker product-performance dashboards with data engineering (Spot Award recipient)."
      ],
      drawer: {
        subtitle: "Online Pickup & Delivery (OPD) and Returns across 4 Scrum teams",
        context:
          "Owned end-to-end mobile-first pickup, substitution, subscription, and risk-guardrail capabilities at Walmart scale, earning promotion to Senior PM in May 2024.",
        tracks: [
          {
            title: "Fulfilment Speed, Capacity & Customer Experience",
            bullets: [
              "Scoped the Store Check-in MVP strictly around customer and driver wait-time calculation (deliberately deferring route/pickup optimization to ship faster), cutting average wait time by 2.5+ minutes.",
              "Delivered wait-time tracking feeding hourly order-capacity planning from order volumes, pickup times, and peak demand.",
              "Automated order-substitution logic and improved the subscriptions experience to reduce delivery friction.",
              "Supplied product data to Data Science teams for ML models and validated metrics with data and operations."
            ]
          },
          {
            title: "Risk Guardrails, AI Ops & Analytics",
            bullets: [
              "Productized real-time transactional guardrails and escalation rules with risk and anti-fraud teams, reducing platform leakage.",
              "Applied return guardrails with Returns product teams, helping hold annual fraud and abuse return losses at US Walmart stores under $10M.",
              "Defined requirements for AI tools flagging abusive or irrational customer language on support calls into leadership monitoring reports.",
              "Built Tableau and Looker product-performance dashboards; received a Spot Award."
            ]
          }
        ],
        outcomes: [
          { label: "Annual GMV Supported", value: "$250M+" },
          { label: "Check-in Wait Reduction", value: "≥ 2.5 min" },
          { label: "Return Fraud Cap", value: "< $10M / yr" },
          { label: "Scrum Teams Led", value: "4 teams" }
        ]
      }
    },
    {
      id: "ness",
      period: "Aug 2020 — Apr 2021",
      duration: "9 mos",
      company: "Ness Digital Engineering",
      role: "Senior Business Analyst (Proxy Product Owner)",
      location: "India",
      impactBadge: "Spot Award · Proxy PO",
      domains: ["0→1 & Growth", "Digital Commerce"],
      briefSummary:
        "Acted as proxy Product Owner for 1 Scrum team—owning backlog prioritization, BRDs, user flows, stakeholder prototypes, test validation, and SQL/Tableau decision dashboards.",
      highlights: [
        "Owned and prioritized Scrum backlog with functional and non-functional acceptance criteria across full Agile delivery.",
        "Built rapid prototypes to validate flows with client stakeholders prior to engineering build.",
        "Wrote positive/negative test cases and built SQL + Tableau dashboards; earned Spot Award for SOP implementation."
      ],
      drawer: {
        subtitle: "Client-facing requirements discovery, prototyping, and Agile ownership",
        context:
          "Served as the primary bridge between external client stakeholders and internal engineering delivery.",
        tracks: [
          {
            title: "Product Ownership & Validation",
            bullets: [
              "Acted as proxy Product Owner for 1 Scrum team, managing backlog prioritization and full Agile sprint ceremonies.",
              "Translated client business needs into structured BRDs, user flows, and clickable validation prototypes before development.",
              "Authored positive and negative test cases to verify release quality and built SQL/Tableau dashboards for business decisions.",
              "Awarded Spot Award for standard operating procedure (SOP) implementation."
            ]
          }
        ],
        outcomes: [
          { label: "Delivery Model", value: "Proxy PO" },
          { label: "Recognition", value: "Spot Award" }
        ]
      }
    },
    {
      id: "taiger",
      period: "Feb 2020 — Aug 2020",
      duration: "7 mos",
      company: "TAIGER / Advantage One",
      role: "NLP Engineer",
      location: "Client assignment",
      impactBadge: "NLP · NER & Funnel Ops",
      domains: ["AI & Agentic SDLC"],
      briefSummary:
        "Built structured/unstructured document text-extraction and named-entity models in object-oriented Python, and diagnosed customer-processing funnel bottlenecks with Python & SQL.",
      highlights: [
        "Developed text-extraction models (pattern ID, classification, named-entity extraction) over customer-processing documents.",
        "Programmed tooling in object-oriented Python and ran testing/validation across the delivery lifecycle.",
        "Analyzed funnel throughput with Python & SQL to recommend workflow improvements to leadership; facilitated Scrum events."
      ],
      drawer: {
        subtitle: "Applied document intelligence and operational throughput analysis",
        context:
          "Hands-on technical foundation in NLP pipelines, Python engineering, and Agile facilitation on client assignment at TAIGER.",
        tracks: [
          {
            title: "NLP Extraction & Workflow Analysis",
            bullets: [
              "Built text-extraction models over structured and unstructured documents covering pattern identification, classification, and NER.",
              "Wrote OOP Python tooling and ran lifecycle testing and validation.",
              "Led Scrum events across multiple concurrent projects and analyzed funnel throughput bottlenecks using Python and SQL."
            ]
          }
        ],
        outcomes: [
          { label: "Core Stack", value: "Python · SQL · NLP" },
          { label: "Scope", value: "Multi-project Scrum" }
        ]
      }
    },
    {
      id: "deloitte",
      period: "Feb 2017 — Jan 2020",
      duration: "3 yrs",
      company: "Deloitte",
      role: "Tax Consultant / Tax Consultant II",
      location: "Hyderabad",
      impactBadge: "0→1 Automation · IRS/CRA",
      domains: ["Fintech & Banking", "0→1 & Growth"],
      briefSummary:
        "Conceived and built a secure document-upload prototype passing extracted client data into enterprise tax software, eliminating manual re-entry for cross-border IRS/CRA filings.",
      highlights: [
        "Built a secure document-upload prototype automating client data entry into enterprise tax software.",
        "Conducted client discovery (surveys, interviews), workflow modeling, and quality reviews to reduce missed tax-benefit errors.",
        "Served as primary liaison with the IRS and CRA on complex cross-border compliance queries."
      ],
      drawer: {
        subtitle: "Cross-border tax operations, client discovery, and internal workflow automation",
        context:
          "Combined high-precision regulatory execution (IRS & CRA) with early product-building instincts to eliminate repetitive manual filing work.",
        tracks: [
          {
            title: "Automation Prototype & Compliance Execution",
            bullets: [
              "Conceived and built a secure document-upload prototype that passed extracted client data directly into enterprise tax software.",
              "Cut errors from missed tax benefits through structured pre-filing review workflows.",
              "Ran client discovery via research, surveys, and interviews, translating financial needs into workflow specs.",
              "Acted as primary liaison with IRS and CRA on complex cross-border compliance matters."
            ]
          }
        ],
        outcomes: [
          { label: "Tenure", value: "3 years (2 roles)" },
          { label: "Focus", value: "IRS / CRA Cross-Border" }
        ]
      }
    },
    {
      id: "fourclover",
      period: "Nov 2014 — Oct 2016",
      duration: "2 yrs",
      company: "Four Clover Realty",
      role: "Business Analyst / Senior Business Analyst",
      location: "India",
      impactBadge: "50+ units sold · Pricing ML",
      domains: ["0→1 & Growth"],
      briefSummary:
        "Owned roadmap and strategy for realty investment products; built property-price regression models, ran A/B tests and sentiment analysis, supporting 50+ unit sales in 18 months.",
      highlights: [
        "Owned investment product roadmap from requirements through launch and post-launch monitoring.",
        "Built regression models for property-price forecasting and appreciation to assess investability and risk.",
        "Delivered asset-performance reporting supporting 50+ unit sales in 18 months alongside A/B testing."
      ],
      drawer: {
        subtitle: "Market analytics, pricing regression modeling, and investment product strategy",
        context:
          "Early analytical foundation combining segmentation, forecasting models, and experiment-driven product positioning.",
        tracks: [
          {
            title: "Investment Product Strategy & Forecasting",
            bullets: [
              "Owned roadmap and strategy for residential and commercial realty investment products end-to-end.",
              "Applied STP (segmentation, targeting, positioning) across primary/secondary market research.",
              "Built regression models for price forecasting, ran campaign sentiment analysis, and used A/B testing on product features.",
              "Built asset-performance reports supporting 50+ unit sales in 18 months."
            ]
          }
        ],
        outcomes: [
          { label: "Sales Supported", value: "50+ units / 18 mos" },
          { label: "Methods", value: "Regression · A/B Testing" }
        ]
      }
    }
  ],
  builds: [
    {
      id: "ai-fieldnotes",
      name: "AI Fieldnotes",
      year: "2026",
      status: "Deployed",
      tag: "AI News Collector · Live Portal",
      domains: ["AI & Agentic SDLC", "0→1 & Growth"],
      summary:
        "Deployed mobile-friendly personal AI news portal that collects curated AI news twice a day from approved publications, built on TypeScript, Cloudflare Workers, D1, and GitHub Actions.",
      stack: ["TypeScript", "Cloudflare Workers", "D1", "GitHub Actions"],
      drawer: {
        subtitle: "Personal AI news collector taken from approved UI design and PRD to deployment",
        context:
          "Built outside work to own the full 0→1 product lifecycle—approved UI design, phased product scope, source curation policy, and agent-directed implementation.",
        tracks: [
          {
            title: "Product & Architecture Highlights",
            bullets: [
              "Authored the PRD, phased product scope, approved publication source policy, and acceptance criteria.",
              "Directed AI coding agents through UI design, build, and automated testing.",
              "Runs automated twice-daily collection on Cloudflare Workers, D1, and GitHub Actions with a mobile-first reading experience."
            ]
          }
        ],
        outcomes: [
          { label: "Collection Cadence", value: "2× daily" },
          { label: "Stack", value: "Workers + D1" }
        ]
      }
    },
    {
      id: "vidita",
      name: "Vidita",
      year: "2026",
      status: "Work in progress",
      tag: "Current Build · AI Prototyping",
      domains: ["AI & Agentic SDLC", "0→1 & Growth"],
      summary:
        "Turns requirements or a business problem into a checked, verified prototype directly inside AI coding tools.",
      stack: ["Product Specs → Prototype", "AI Coding Workflows", "Verification"],
      drawer: {
        subtitle: "Active 0→1 build bridging product requirements and verified prototypes",
        context:
          "Currently in active development—focused on reducing the gap between structured product/business requirements and working, verified software prototypes inside AI coding workflows.",
        tracks: [
          {
            title: "Core Product Focus",
            bullets: [
              "Converts raw business problems or PRDs into structured prototype builds directly inside AI coding tools.",
              "Emphasizes checked, verified prototype output rather than unvalidated code generation."
            ]
          }
        ],
        outcomes: [
          { label: "Stage", value: "Active WIP" },
          { label: "Workflow", value: "Problem → Checked Prototype" }
        ]
      }
    }
  ],
  capabilities: [
    {
      group: "Product & Strategy",
      items: [
        "Product Discovery & Roadmapping",
        "0→1 Launches & MVP Scoping",
        "PRDs, User Stories & Acceptance Criteria",
        "Prioritization & Stakeholder Alignment",
        "Vendor Migration & Partner API Integrations",
        "Risk & Anti-Fraud Guardrails"
      ]
    },
    {
      group: "UX, Flows & Analytics",
      items: [
        "Customer Journey & Funnel Optimization",
        "Low-Friction Form & Calculator UX",
        "Mobile-First Web & App Delivery",
        "A/B Testing & Experiment Design",
        "Adobe Analytics, Tableau & Looker",
        "SQL (Intermediate) & Excel (Strong)"
      ]
    },
    {
      group: "AI Workflows & Delivery",
      items: [
        "AI-Agent-Driven SDLC (Claude, ChatGPT)",
        "Human-in-the-Loop Agent Review",
        "Prompt & Instruction Design",
        "Scrum / Agile (PSPO I, 4+ Teams)",
        "Jira, Confluence, Azure DevOps, Miro",
        "REST APIs, JSON/XML, Python (Exposure)"
      ]
    }
  ],
  education: [
    {
      period: "2023 — 2024",
      credential: "Professional Certificate in Product Management",
      institution: "Indian School of Business (ISB)"
    },
    {
      period: "Credential",
      credential: "Professional Scrum Product Owner I (PSPO I)",
      institution: "Scrum.org"
    },
    {
      period: "2013 — 2015",
      credential: "MBA, Finance",
      institution: "Alliance University"
    },
    {
      period: "2009 — 2013",
      credential: "B.Tech, Electronics & Communication Engineering",
      institution: "JNTU"
    }
  ]
};
