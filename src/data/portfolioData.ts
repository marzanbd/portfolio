import { ExperienceItem, ExpertisePillar, ProjectItem, SocialLink } from '../types';

export const PROFILE_DATA = {
  fullName: 'MD ABDULLAH AL MARZAN',
  shortName: 'MARZAN.',
  badgeText: 'SYSTEM INTEGRATION • CLOUD & DEVOPS • FULL-STACK',
  headline: 'System Integration & Cloud DevOps Engineer | Full-Stack Developer',
  heroSubheadline:
    'Engineering Resilient Systems, Cloud Infrastructure & Scalable Web Applications.',
  officialBio:
    'Systems-focused IT Engineer and Full-Stack Developer specializing in System Integration, Cloud & DevOps, and Scalable Web Applications. Hands-on experience configuring Linux and Windows Server infrastructures, designing network topologies, and managing containerized deployments with Docker, Kubernetes, and AWS. Passionate about building reliable backend systems with Node.js, TypeScript, and React while maintaining real-time observability through Prometheus, Grafana, and Zabbix.',
  shortHeroIntro:
    'Hands-on engineer bridging bare-metal Linux & Windows Server infrastructures, containerized AWS & Kubernetes deployments, and type-safe Node.js, TypeScript & React applications with real-time telemetry.',
  coordinates: 'LAT 22.65° N / LON 89.78° E — KHULNA, BANGLADESH | EMERGING ENGINEER',
  location: 'Bagerhat, 9320 / Khulna, Bangladesh',
  email: 'marjanabdullah23@gmail.com',
  phone: '+880 1981948274',
  whatsappUrl: 'https://wa.me/8801981948274',
  githubUrl: 'https://github.com/johnsmith68268-prog',
  linkedinUrl: 'https://www.linkedin.com/in/md-abdullah-al-marjan-20954a233/',
  portraitUrl: '/marzan-portrait.jpg',
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'GitHub',
    handle: 'johnsmith68268-prog',
    url: 'https://github.com/johnsmith68268-prog',
  },
  {
    label: 'LinkedIn',
    handle: 'md-abdullah-al-marjan',
    url: 'https://www.linkedin.com/in/md-abdullah-al-marjan-20954a233/',
  },
  {
    label: 'WhatsApp',
    handle: '+880 1981948274',
    url: 'https://wa.me/8801981948274',
    copyValue: '+8801981948274',
  },
  {
    label: 'Email',
    handle: 'marjanabdullah23@gmail.com',
    url: 'mailto:marjanabdullah23@gmail.com',
    copyValue: 'marjanabdullah23@gmail.com',
  },
];

export const IDENTITY_BENTO = {
  mindset: {
    tag: '01 // ENGINEERING MINDSET',
    title: 'Bridging Infrastructure, Automation & Code',
    description:
      'As an emerging hands-on engineer, I reject artificial hype in favor of verifiable system architecture. I unify three critical layers into a single workflow: physical & virtualized server administration (System Integration), automated container orchestration & observability (Cloud DevOps), and clean, type-safe application engineering (Full-Stack).',
    keyMetrics: [
      { label: 'CORE FOCUS', value: 'Infra + DevOps + Code' },
      { label: 'OBSERVABILITY', value: 'Prometheus & Grafana' },
      { label: 'RUNTIME', value: 'Linux / Docker / Node.js' },
    ],
  },
  education: {
    tag: '02 // ACADEMIC FOUNDATION',
    degree: 'Diploma in Computer Science & Technology (CST)',
    institution: 'Khulna Polytechnic Institute',
    period: '12/2024 – Present',
    status: '4th Semester Ongoing',
    focus: 'Operating Systems, Network Topologies, Data Structures & Enterprise Server Architecture.',
  },
  certifications: {
    tag: '03 // VERIFIED CREDENTIALS',
    items: [
      {
        title: 'IBM DevOps Professional Certificate',
        issuer: 'IBM',
        code: 'DEVOPS-PRO // VERIFIED',
        focus: 'CI/CD, Containers, Kubernetes, Microservices & Cloud Native Practices',
      },
      {
        title: 'Google IT Support Professional Certificate',
        issuer: 'Google',
        code: 'IT-INFRA // VERIFIED',
        focus: 'Linux/Windows Systems, Networking Protocols, Directory Services & Security',
      },
    ],
  },
};

export const EXPERTISE_PILLARS: ExpertisePillar[] = [
  {
    id: 'pillar-01',
    number: 'PILLAR 01',
    title: 'System Integration & Infrastructure',
    subtitle: 'Enterprise server administration, hybrid directory services, and segmented network topologies.',
    metricsLabel: 'SYS_INTEGRATION :: BARE_METAL & VM',
    items: [
      {
        name: 'Linux Server Administration & Automation',
        detail: 'Systemd services, SSH hardening, permissions, shell automation & package management.',
      },
      {
        name: 'Windows Server (AD, DNS/DHCP, GPO)',
        detail: 'Active Directory Domain Services, Group Policy enforcement, identity & DNS/DHCP scopes.',
      },
      {
        name: 'Network Architecture & Topology',
        detail: 'Cisco Packet Tracer simulations, VLAN segmentation, inter-VLAN routing & subnetting.',
      },
      {
        name: 'Multi-Node Virtualization Labs',
        detail: 'VirtualBox enterprise sandboxes testing cross-platform Linux & Windows server clusters.',
      },
    ],
    constellationPoints: [
      [15, 25],
      [45, 15],
      [78, 30],
      [62, 68],
      [25, 72],
    ],
  },
  {
    id: 'pillar-02',
    number: 'PILLAR 02',
    title: 'Cloud & DevOps Engineering',
    subtitle: 'Containerized deployments, automated CI/CD pipelines, and real-time infrastructure telemetry.',
    metricsLabel: 'CLOUD_DEVOPS :: CONTAINERS & TELEMETRY',
    items: [
      {
        name: 'Cloud Infrastructure & Deployment',
        detail: 'AWS Core Services, VPC network isolation, security groups & hybrid cloud connectivity.',
      },
      {
        name: 'Containerization & Orchestration',
        detail: 'Multi-stage Docker builds, Docker Compose & Kubernetes pod/service orchestration.',
      },
      {
        name: 'CI/CD & Version Control Workflows',
        detail: 'Git branching strategies, GitHub Actions pipelines & automated build/release checks.',
      },
      {
        name: 'Observability & Monitoring',
        detail: 'Prometheus metrics scraping, Grafana dashboards, Zabbix alerting & Netdata diagnostics.',
      },
      {
        name: 'Scripting & Automation',
        detail: 'Bash & Python scripting for log rotation, health probes & infrastructure tasks.',
      },
    ],
    constellationPoints: [
      [12, 60],
      [38, 22],
      [65, 18],
      [88, 52],
      [54, 78],
    ],
  },
  {
    id: 'pillar-03',
    number: 'PILLAR 03',
    title: 'Full-Stack Development (Core)',
    subtitle: 'Scalable backend runtimes, RESTful service architectures, and responsive type-safe interfaces.',
    metricsLabel: 'FULL_STACK :: RUNTIME & DATA LAYER',
    items: [
      {
        name: 'Backend Runtime & Frameworks',
        detail: 'High-concurrency Node.js & Express.js server architectures with clean middleware pipelines.',
      },
      {
        name: 'Frontend & Type Safety',
        detail: 'Modular React component systems engineered with strict TypeScript type contracts.',
      },
      {
        name: 'API & Data Layer',
        detail: 'RESTful API design, Firebase Auth JWT security, Firestore real-time sync & schema design.',
      },
    ],
    constellationPoints: [
      [20, 30],
      [52, 20],
      [82, 42],
      [48, 75],
    ],
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: 'exp-01',
    index: '01',
    role: 'Full-Stack Developer',
    company: 'Pran Sanctuary',
    period: '12/2025 – Present',
    location: 'Khulna, Bangladesh',
    tag: 'PRODUCTION FULL-STACK',
    highlights: [
      'Engineered dynamic web platforms using React, TypeScript, and Node.js.',
      'Implemented secure user authentication and state management with Firebase Auth.',
      'Optimized real-time database operations and backend data flow for seamless performance.',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'Firebase Auth', 'Firestore'],
  },
  {
    id: 'exp-02',
    index: '02',
    role: 'Backend Developer',
    company: 'MA TRADING',
    period: 'Previous Tenure',
    location: 'Bangladesh',
    tag: 'CORE API & BACKEND',
    highlights: [
      'Developed core backend architecture for an online trading platform using Node.js.',
      'Designed and managed scalable RESTful APIs for real-time data exchange between services.',
      'Collaborated with frontend teams to integrate user-facing trading components.',
    ],
    stack: ['Node.js', 'Express.js', 'RESTful APIs', 'System Architecture'],
  },
  {
    id: 'exp-03',
    index: '03',
    role: 'AI Data Evaluator & Bengali Language Specialist',
    company: 'AI Evaluation & Localization',
    period: 'Previous Tenure',
    location: 'Remote',
    tag: 'AI LOGIC & LOCALIZATION',
    highlights: [
      'Evaluated AI model reasoning, code snippets, and technical logic to improve system accuracy.',
      'Refined English-to-Bengali technical localizations ensuring natural phrasing and precision.',
    ],
    stack: ['Code Evaluation', 'Algorithmic Logic', 'Technical Localization', 'QA'],
  },
];

export const SELECTED_PROJECTS: ProjectItem[] = [
  {
    id: 'proj-01',
    index: 'PROJECT 01',
    category: 'SYSTEM INTEGRATION',
    title: 'Enterprise Multi-OS Server & Network Lab',
    summary:
      'Multi-node enterprise home lab engineered in VirtualBox uniting Linux Server and Windows Server Active Directory (DNS, DHCP, Group Policy & user authentication) alongside Cisco Packet Tracer VLAN routing and firewall topology models.',
    architectureNotes: [
      'Configured Windows Server Active Directory Domain Controller managing centralized DNS zones, DHCP address pools, and organizational Group Policy Objects (GPO).',
      'Integrated Linux Server nodes into the cross-platform enterprise subnet for file services, SSH bastion access, and automated health checks.',
      'Modeled multi-VLAN network segmentation, trunking, and firewall ACL rules in Cisco Packet Tracer to validate end-to-end packet routing.',
    ],
    technologies: ['Linux Server', 'Windows Server AD', 'Cisco Packet Tracer', 'VirtualBox', 'DNS/DHCP/GPO'],
    diagramType: 'multi-os-lab',
    metrics: [
      { label: 'TOPOLOGY', value: 'Multi-VLAN + AD Domain' },
      { label: 'NODES', value: 'Linux + WinServer Cluster' },
    ],
  },
  {
    id: 'proj-02',
    index: 'PROJECT 02',
    category: 'CLOUD & DEVOPS',
    title: 'Containerized Infrastructure & Telemetry Stack',
    summary:
      'Real-time observability and container monitoring platform tracking Docker container and cloud node health, CPU, memory, and network I/O via Prometheus and Grafana dashboards, reinforced by Zabbix alerting and Netdata diagnostics.',
    architectureNotes: [
      'Deployed containerized microservices and exporter agents across Docker and AWS instances with isolated virtual networking.',
      'Configured Prometheus time-series scraping intervals paired with custom Grafana visualization panels for CPU, memory, and I/O saturation.',
      'Integrated Zabbix threshold triggers and Netdata per-second diagnostics for proactive incident detection.',
    ],
    technologies: ['Docker', 'AWS', 'Prometheus', 'Grafana', 'Zabbix', 'Netdata'],
    diagramType: 'telemetry-stack',
    metrics: [
      { label: 'TELEMETRY', value: 'Real-Time Time-Series' },
      { label: 'STACK', value: 'Prom + Grafana + Zabbix' },
    ],
  },
  {
    id: 'proj-03',
    index: 'PROJECT 03',
    category: 'FULL-STACK',
    title: 'Pran Sanctuary Web Platform & Real-Time Auth Engine',
    summary:
      'Modern full-stack web platform built with React, TypeScript, and Node.js featuring protected identity workflows via Firebase Auth and low-latency real-time database operations.',
    architectureNotes: [
      'Architected a type-safe React + TypeScript frontend with protected route guards and token-verified session persistence.',
      'Integrated Firebase Authentication for multi-provider sign-in and role-verified access control.',
      'Engineered Node.js backend endpoints and optimized real-time database listeners to minimize payload overhead.',
    ],
    technologies: ['Node.js', 'React', 'TypeScript', 'Firebase Auth', 'Firestore', 'REST APIs'],
    diagramType: 'pran-sanctuary',
    metrics: [
      { label: 'AUTH ENGINE', value: 'Firebase JWT + RBAC' },
      { label: 'DATA FLOW', value: 'Real-Time Sync' },
    ],
  },
  {
    id: 'proj-04',
    index: 'PROJECT 04',
    category: 'BACKEND ARCHITECTURE',
    title: 'MA Trading Core API Service',
    summary:
      'High-throughput, scalable server-side application and RESTful API integration engine engineered in Node.js and Express.js to power real-time online trading workflows.',
    architectureNotes: [
      'Designed modular Express.js routing and controller layers to handle concurrent order and market-data requests.',
      'Standardized RESTful payload schemas, validation middleware, and structured error handling for frontend consumers.',
      'Tuned server response pipelines and connection pooling for consistent low-latency execution.',
    ],
    technologies: ['Node.js', 'Express.js', 'RESTful APIs', 'Server Optimization'],
    diagramType: 'ma-trading',
    metrics: [
      { label: 'ARCHITECTURE', value: 'Modular REST Engine' },
      { label: 'RUNTIME', value: 'Node.js + Express' },
    ],
  },
];

