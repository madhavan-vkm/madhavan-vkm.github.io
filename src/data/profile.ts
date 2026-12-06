/**
 * Single source of truth for all profile content on the site.
 *
 * Sources (merged; the latest CV wins where sources disagree):
 *  1. Resume_Latest  — Madhavan_V_Senior_Telecom_Expert_CV.docx (Netherlands, 2026)
 *  2. Resume_Old     — "Madhavan V _ 2026.docx" and "Madhavan V_ Resume_ 2026_old.docx"
 *  3. LinkedIn       — https://www.linkedin.com/in/madhavanvijayakumar/
 *
 * To update the website, edit this file and push to `main`. GitHub Actions rebuilds and redeploys.
 */

export const site = {
  url: "https://madhavan-vkm.github.io",
  name: "Madhavan V",
  displayName: "MADHAVAN V",
  title:
    "Senior Telecom Expert | Packet Core | IN Charging | OSS/BSS Service Assurance | Telecom Security",
  titleParts: [
    "Senior Telecom Expert",
    "Packet Core",
    "IN Charging",
    "OSS/BSS Service Assurance",
    "Telecom Security",
  ],
  tagline:
    "Driving Telecom Operations Excellence, Service Assurance, Network Reliability, and Security across Modern Telecom Networks.",
  description:
    "Madhavan V — Senior Telecom Expert with 18+ years across Packet Core, Ericsson IN Charging, OSS/BSS Service Assurance and Telecom Security for operators across Europe, Africa and Asia.",
  photo: "/images/madhavan-v.jpg",
  photoJpg: "/images/madhavan-v.jpg",
  ogImage: "/images/og-image.jpg",
  locale: "en_GB",
};

export const contact = {
  email: "madhavan.vkm@outlook.com",
  linkedin: "https://www.linkedin.com/in/madhavanvijayakumar/",
  github: "https://github.com/madhavan-vkm",
  location: "Chennai, India",
  mobility:
    "Open to senior telecom roles in the Netherlands and across Europe (Highly Skilled Migrant sponsorship).",
  languages: ["English (fluent)", "Tamil (native)", "Hindi (conversational)", "Malayalam (conversational)"],
};

export const currentRole = {
  designation: "Senior Telecom Expert",
  focus: "OSS Service Assurance & Telecom Security",
  company: "Capgemini Engineering",
};

export const bio = {
  lead:
    "Madhavan V is a Senior Telecom Expert with more than eighteen years in mobile core networks — spanning Packet Core, Intelligent Network (IN) charging, OSS/BSS service assurance and telecom security.",
  paragraphs: [
    "At Capgemini Engineering he leads a team of twelve engineers responsible for Anritsu MasterClaw service assurance and MBSS security hardening for major European operators, including Odido in the Netherlands, Orange in France, Romania and Poland, and Vodafone Greece. His remit covers probe-based monitoring of multi-vendor 2G–5G core networks, 24x7 incident and escalation governance, and keeping operations compliant with operator security baselines and GDPR.",
    "His career has been built at the heart of the network. At Ericsson he integrated and commissioned the Ericsson Charging System (SDP, AIR, OCC) for operators such as MTN South Africa, Grameenphone, Vodafone India, Bharti Airtel and Digicel, delivering subscriber migrations and geo-redundant, virtualised deployments without service impact. At Plintron he planned and optimised the packet core for Lycamobile's European MVNO footprint — launching LTE and HSPA+, deploying PCRF and DPI policy control, and establishing GRX interconnects with KPN, Vodafone Germany, Swisscom and O2 UK. He began his career at Nokia Siemens Networks in circuit-switched core operations for Bharti Airtel.",
    "Madhavan combines design authority — HLD/LLD, methods of procedure and RFP responses — with the operational discipline of running mission-critical networks under strict SLAs. He is now applying automation and AI-assisted operations to telecom service assurance, having reduced manual operational effort by around 20% through Ansible, n8n and AI-driven log analysis.",
  ],
};

export const highlights = [
  { value: "18+", label: "Years in mobile core networks" },
  { value: "12+", label: "Tier-1 operators & MVNOs served" },
  { value: "30%", label: "Reduction in security vulnerabilities" },
  { value: "~20%", label: "Manual effort removed through automation" },
];

export const pillars = [
  {
    title: "CS Core",
    text: "Circuit-switched voice core for GSM/UMTS — MSC/VLR, MGW and HLR on Nokia DX200 and IPA2800: voice call setup, SIM registration and location updates, subscriber authentication, and SS7 signalling analysis (MAP, CAP, SIGTRAN).",
  },
  {
    title: "Packet Core",
    text: "SGSN/GGSN, EPC and 5G Core (SBA, CUPS) — policy control with PCRF/PCEF, DPI and QoS, APN and IP pool design, geo-redundancy and capacity planning.",
  },
  {
    title: "IN Charging",
    text: "Ericsson Charging System (SDP, AIR, OCC) and online charging — real-time voice and data rating, subscriber migration, UAT and CDR validation that protects revenue.",
  },
  {
    title: "OSS/BSS Service Assurance",
    text: "Probe-based monitoring on Anritsu MasterClaw, KPI analytics, 24x7 incident, problem and escalation management under strict operator SLAs.",
  },
  {
    title: "Telecom Security",
    text: "MBSS hardening at OS, application and network level, HMI security and RBAC for privileged access, patch and vulnerability management, GDPR-aligned operations.",
  },
];

export type Role = {
  title: string;
  company: string;
  period: string;
  location?: string;
  summary?: string;
  points: string[];
};

export type Employer = {
  company: string;
  tenure: string;
  roles: Role[];
};

export const experience: Employer[] = [
  {
    company: "Capgemini Engineering",
    tenure: "Jun 2019 – Present",
    roles: [
      {
        title: "Senior Telecom Expert — OSS Service Assurance & Telecom Security",
        company: "Capgemini Engineering",
        period: "Apr 2025 – Present",
        location: "Chennai, India · European operator programmes",
        points: [
          "Leads a team of 12 engineers delivering OSS service assurance and network monitoring on Anritsu MasterClaw for Odido (formerly T-Mobile Netherlands), Orange France, Orange Romania, Orange Poland and Vodafone Greece.",
          "Accountable for integration, deployment and lifecycle operations of probe-based monitoring across multi-vendor 2G, 3G, 4G and 5G core networks.",
          "Directs security hardening against operator MBSS baselines at OS, application and network level; implemented HMI security and role-based access control for privileged access.",
          "Runs 24x7 incident, problem and escalation management with SLA and KPI reporting, keeping operations GDPR-compliant for EU operators; contributes to RFP responses and client governance reviews.",
          "Reduced manual effort by around 20% by automating repetitive tasks with Ansible and n8n and introducing AI-assisted log analysis.",
        ],
      },
      {
        title: "Telecom Solution Lead — OSS Integration & Deployment",
        company: "Capgemini Engineering",
        period: "Apr 2022 – Mar 2025",
        points: [
          "Led OSS integration and deployment programmes for European operators on Anritsu MasterClaw with a team of 10 engineers — from design through QA and release readiness to handover into operations.",
          "Produced KPI analysis and audit reports for customer service reviews; technical point of contact in client governance and Agile/Scrum ceremonies.",
          "Implemented MBSS and HMI cybersecurity controls, reducing identified vulnerabilities by 30%.",
        ],
      },
      {
        title: "Technical Operations Lead — OSS Service Assurance (24x7)",
        company: "Capgemini Engineering",
        period: "Jul 2021 – Mar 2022",
        points: [
          "Led an 18-engineer 24x7 support organisation in a managed-services model, owning SLA compliance and KPI reporting.",
          "Introduced ticket-quality reviews and trend analysis that reduced repeat incidents.",
        ],
      },
      {
        title: "Senior Technical Lead — OSS Service Assurance",
        company: "Capgemini Engineering",
        period: "Jun 2019 – Jun 2021",
        points: [
          "Level-2 escalation point for complex mobile core and signalling faults.",
          "Drove root cause analysis and engineer coaching that improved first-time-fix rates.",
        ],
      },
    ],
  },
  {
    company: "Ericsson",
    tenure: "May 2016 – May 2019",
    roles: [
      {
        title: "Senior Solution Integrator — BSS Charging Systems (IN Voice & Data)",
        company: "Ericsson Global India",
        period: "May 2016 – May 2019",
        points: [
          "Installed, integrated and commissioned the Ericsson Charging System (SDP, AIR, OCC) with mobile core, CRM, billing and mediation platforms over Diameter and SS7.",
          "Delivered subscriber migrations, load balancing, geo-redundancy and virtualised node deployments with no service impact at cutover; authored MOPs and solution design documents.",
          "Protected operator revenue through UAT, business-logic validation and CDR verification for MTN South Africa, Grameenphone, Vodafone India, Bharti Airtel and Digicel.",
          "Contributed to hardware modernisation and security implementation on charging platforms.",
        ],
      },
    ],
  },
  {
    company: "Plintron Global Technologies",
    tenure: "Jun 2012 – May 2016",
    roles: [
      {
        title: "Lead Engineer — Packet Core Network Planning",
        company: "Plintron Global Technologies",
        period: "Jun 2012 – May 2016",
        points: [
          "Owned packet core planning, capacity forecasting and optimisation for Lycamobile (multi-country European MVNO) and Plintron Americas MVNO programmes.",
          "Supported a greenfield data-centre build for Plintron Americas; deployed a new GGSN in Sydney and established geo-redundancy in London.",
          "Implemented PCRF, DPI, APNs and IP pools and integrated Gx/Gy with charging; upgraded the Huawei GGSN 9811.",
          "Delivered LTE and HSPA+ launches and GRX interconnects with KPN, Vodafone Germany, Swisscom and O2 UK.",
        ],
      },
    ],
  },
  {
    company: "Videocon Telecommunications",
    tenure: "Oct 2011 – Jun 2012",
    roles: [
      {
        title: "Senior Engineer — NSS & Packet Core Operations",
        company: "Videocon Telecommunications (via Synergy)",
        period: "Oct 2011 – Jun 2012",
        points: [
          "Operated the Nokia packet core (SGSN, GGSN, firewall, Lawful Interception): fault management, RCA, KPI and PDP-session monitoring, and APN configuration.",
        ],
      },
    ],
  },
  {
    company: "Nokia Siemens Networks",
    tenure: "Aug 2008 – Oct 2011",
    roles: [
      {
        title: "NSS Engineer — Fault Management (CS Core)",
        company: "Nokia Siemens Networks",
        period: "Aug 2008 – Oct 2011",
        points: [
          "Fault management for Bharti Airtel in Mumbai and Maharashtra on Nokia DX200 and IPA2800 MSC and MGW platforms, including SS7 signalling analysis.",
          "Built a strong foundation in GSM/UMTS core systems and network operations.",
        ],
      },
    ],
  },
];

export const projects = [
  {
    category: "Service Assurance",
    title: "Pan-European OSS Service Assurance",
    client: "Odido · Orange France, Romania, Poland · Vodafone Greece",
    text: "Probe-based monitoring on Anritsu MasterClaw across multi-vendor 2G–5G cores, run as a 24x7 managed service with SLA and KPI governance.",
  },
  {
    category: "Telecom Security",
    title: "MBSS Hardening & Privileged Access Control",
    client: "European operator OSS estate",
    text: "OS, application and network hardening against operator MBSS baselines, HMI security and RBAC for privileged access — a 30% reduction in identified vulnerabilities.",
  },
  {
    category: "Automation & AI",
    title: "Automated, AI-assisted Operations",
    client: "Capgemini Engineering",
    text: "Ansible and n8n automation of repetitive operational tasks combined with AI-assisted log analysis, removing around 20% of manual effort.",
  },
  {
    category: "Network Operations",
    title: "24x7 Managed-Services Transformation",
    client: "OSS service assurance operations",
    text: "Led an 18-engineer organisation; introduced ticket-quality reviews and trend analysis to reduce repeat incidents and lift first-time-fix rates.",
  },
  {
    category: "IN Charging",
    title: "Ericsson Charging System Deployments",
    client: "MTN South Africa · Grameenphone · Vodafone India · Bharti Airtel · Digicel",
    text: "SDP, AIR and OCC integration with core, CRM, billing and mediation; zero-impact subscriber migrations, geo-redundancy and virtualised nodes.",
  },
  {
    category: "Packet Core",
    title: "Greenfield Packet Core & Geo-redundancy",
    client: "Plintron Americas · Lycamobile",
    text: "Greenfield data-centre packet core, new GGSN in Sydney, geo-redundant site in London, and a Huawei GGSN 9811 upgrade.",
  },
  {
    category: "Transformation",
    title: "LTE & HSPA+ Launches for a European MVNO",
    client: "Lycamobile (UK & Europe)",
    text: "PCRF and DPI policy control, APN and IP-pool design, Gx/Gy charging integration and GRX interconnects with KPN, Vodafone Germany, Swisscom and O2 UK.",
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Circuit-Switched Core",
    items: ["MSC / VLR", "MGW", "HLR", "Voice call setup", "SIM registration & location update", "Subscriber authentication", "SS7 signalling (MAP, CAP)", "Nokia DX200 & IPA2800"],
  },
  {
    group: "Packet & Mobile Core",
    items: ["SGSN / GGSN", "EPC", "5G Core (SBA, CUPS)", "PCRF / PCEF", "DPI & QoS", "APN & IP pool design", "Geo-redundancy", "Capacity planning"],
  },
  {
    group: "Charging & BSS",
    items: ["Ericsson Charging System (SDP, AIR, OCC)", "Online Charging System (OCS)", "IN charging", "Subscriber migration", "UAT & CDR validation", "Mediation & billing integration"],
  },
  {
    group: "Protocols & Standards",
    items: ["Diameter (Gx, Gy, Ro)", "SS7 / SIGTRAN", "CAP / MAP", "GTP", "RADIUS / AAA", "SIP", "DNS, TCP/IP, REST", "3GPP, ITU-T"],
  },
  {
    group: "OSS & Service Assurance",
    items: ["Anritsu MasterClaw", "Probe-based monitoring", "Kafka", "Grafana / Nagios", "KPI analytics", "Incident & problem management", "SLA governance", "ServiceNow / Jira"],
  },
  {
    group: "Telecom Security",
    items: ["MBSS hardening", "HMI security", "RBAC & privileged access", "Patch & vulnerability management", "VAPT", "GDPR", "ISO 27001 (working knowledge)"],
  },
  {
    group: "Radio & Platforms",
    items: ["2G / 3G / 4G LTE / 5G", "HSPA+ / VoLTE", "Huawei GGSN 9811", "Linux"],
  },
  {
    group: "Cloud, Data & Automation",
    items: ["Microsoft Azure", "VMware", "NFV / SDN", "Microservices", "Ansible", "n8n", "AI-assisted log analysis", "Hadoop / Vertica / Tableau"],
  },
  {
    group: "Leadership & Delivery",
    items: ["People management", "Technical leadership", "HLD / LLD & solution design", "Methods of Procedure (MOPs)", "RFP & network proposals", "Stakeholder & escalation governance", "Agile / Scrum"],
  },
];

export const certifications = [
  { name: "Fortinet Certified Fundamentals in Cybersecurity", issuer: "Fortinet", year: "2026" },
  { name: "Capgemini L2 Industry Certification — Telecommunications", issuer: "Capgemini", year: "2024" },
  { name: "Microsoft Azure Fundamentals (AZ-900)", issuer: "Microsoft", year: "2024" },
  { name: "Scrum Fundamentals Certified (SFC)", issuer: "SCRUMstudy", year: "2023" },
  { name: "Ericsson Charging System — ETCP Professional", issuer: "Ericsson", year: "" },
  { name: "Capgemini Connected Manager", issuer: "Capgemini", year: "" },
  { name: "ISC² Candidate", issuer: "ISC²", year: "Valid to Mar 2027" },
];

export const awards = [
  { name: "Delivery Excellence Award", issuer: "Capgemini Engineering", year: "2026" },
  { name: "WOW Award", issuer: "Capgemini Engineering", year: "2025" },
  { name: "Process Innovation Award", issuer: "Capgemini Engineering", year: "2023" },
  { name: "XtraMile Award", issuer: "Capgemini Engineering", year: "2022" },
  { name: "Spot Award — Best Performer", issuer: "Ericsson", year: "2018" },
];

export const education = [
  { degree: "MBA, Financial Management", school: "University of Madras", period: "2023 – 2024" },
  { degree: "B.Tech, Electronics & Telecommunication Engineering", school: "JRN Rajasthan Vidyapeeth", period: "2009 – 2012" },
  { degree: "Diploma, Electronics & Communication Engineering", school: "ADJ Dharmambal Polytechnic College", period: "2005 – 2008" },
];

export const clients = [
  "Odido (Netherlands)",
  "Orange France",
  "Orange Romania",
  "Orange Poland",
  "Vodafone Greece",
  "Lycamobile (UK & Europe)",
  "MTN South Africa",
  "Grameenphone",
  "Digicel",
  "Vodafone India",
  "Bharti Airtel",
  "Vodafone Idea",
];

export const regions = ["Netherlands", "France", "Romania", "Poland", "Greece", "United Kingdom", "South Africa", "Bangladesh", "Jamaica", "Australia", "India"];
