export interface ServiceItem {
  id: string;
  category: 'software' | 'marketing' | 'design';
  title: string;
  description: string;
  iconName: string;
  metrics: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  client: string;
  category: string;
  image: string;
  tags: string[];
  metrics: string;
}

export interface CareerItem {
  id: string;
  title: string;
  department: string;
  type: string;
  location: string;
  experience: string;
}

export const COMPANY_DETAILS = {
  name: "TechnoSoft Solutions Pvt. Ltd.",
  email: "info@technosoft.in",
  phone: "+91 88158 00927",
  address: "TechnoSoft IT Park, Sector 5, Tech Zone, India",
  stats: [
    { label: "Global Clients", value: 150, suffix: "+" },
    { label: "Enterprise Apps Built", value: 320, suffix: "+" },
    { label: "Client Retention Rate", value: 98, suffix: "%" },
    { label: "Tech Awards Won", value: 14, suffix: "" }
  ]
};

export const SERVICES: ServiceItem[] = [
  {
    id: "web-dev",
    category: "software",
    title: "Custom Web Application Development",
    description: "Architecting resilient, high-concurrency micro-frontend web applications built with Next.js and scalable cloud runtimes.",
    iconName: "Code",
    metrics: "99.99% Uptime Guaranteed"
  },
  {
    id: "uiux-design",
    category: "design",
    title: "Product UI/UX Strategy & Systems",
    description: "User-centric design systems, iterative wireframing, and high-fidelity interactive visual prototypes tailored for enterprise SaaS.",
    iconName: "Layout",
    metrics: "40% Higher Conversion Rate"
  },
  {
    id: "digital-marketing",
    category: "marketing",
    title: "Performance & Growth Marketing",
    description: "Data-driven SEO strategies, programmatically optimized Google Ads, and full-funnel customer acquisition campaigns.",
    iconName: "TrendingUp",
    metrics: "3.5x Average ROI"
  },
  {
    id: "cloud-ops",
    category: "software",
    title: "DevOps & Cloud Architecture",
    description: "Automated CI/CD pipelines, container orchestration via Docker and Kubernetes, and AWS infrastructure hardening.",
    iconName: "Cloud",
    metrics: "Zero Downtime Deployments"
  }
];

export const PORTFOLIO: PortfolioItem[] = [
  {
    id: "fintech-portal",
    title: "Omni-Channel Banking Suite",
    client: "Apex Financial",
    category: "Enterprise Software",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
    tags: ["React", "TypeScript", "AWS", "Tailwind CSS"],
    metrics: "$2B+ Monthly Volume Processed"
  },
  {
    id: "ai-analytics",
    title: "Predictive Health Insights Engine",
    client: "BioVita Health",
    category: "AI & Cloud",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800",
    tags: ["Next.js", "Python", "Docker", "Node.js"],
    metrics: "85% Faster Diagnostic Processing"
  }
];

export const CAREERS: CareerItem[] = [
  {
    id: "sde-3",
    title: "Senior Full Stack Engineer (Next.js & Node)",
    department: "Engineering",
    type: "Full-Time",
    location: "Hybrid / Remote",
    experience: "5+ Years"
  },
  {
    id: "lead-designer",
    title: "Lead UI/UX Product Designer",
    department: "Design",
    type: "Full-Time",
    location: "On-Site",
    experience: "4+ Years"
  }
];

