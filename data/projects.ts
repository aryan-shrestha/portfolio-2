export interface Project {
  slug: string;
  title: string;
  year: string;
  summary: string;
  services: string[];
  tags: string[];
  heroImage: string;
  gallery: string[];
  liveUrl?: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    slug: "data-to-insights",
    title: "Data to Insights",
    year: "2026",
    summary: "DataToInsights connects to your data sources, intelligently profiles datasets, automates data quality checks, and enforces governance and lineage guardrails",
    services: ["AI integration", "Data Visualization", "External data connectors"],
    tags: ["Fintech", "Web Application"],
    heroImage: "/images/data-to-insights.png",
    gallery: [
      "/images/data-to-insights-2.png",
      "/images/data-to-insights-3.png",
    ],
    liveUrl: "https://www.datatoinsights.ai/",
    featured: true,
  },
  {
    slug: "bevlytics",
    title: "Bevlytics",
    year: "2025",
    summary: "Bevlytics leverages Semantic AI—an advanced technology combining machine learning (ML), natural language processing (NLP), and knowledge graphs—to transform raw distributor and point-of-sale (POS) data into meaningful insights that drive growth and strategic execution.",
    services: ["AI Integration", "AWS Lambda", "Python", "Snowflake"],
    tags: ["Web3", "Marketing Site"],
    heroImage: "/images/bevlytics.png",
    gallery: [
      "/images/bevlytics-2.png",
      "/images/bevlytics-3.png",
    ],
    liveUrl: "https://www.bevlytics.ai/",
    featured: true,
  },
  {
    slug: "napa-valley-weddings",
    title: "Napa Valley Weddings",
    year: "2025",
    summary: "Napa Valley Weddings is a wedding planning website that helps couples plan their dream wedding in Napa Valley.",
    services: ["Web Application", "Database Management", "CMS"],
    tags: ["Architecture", "Portfolio"],
    heroImage: "/images/napa-valley-weddings.png",
    gallery: [
      "/images/napa-valley-weddings-2.png",
      "/images/napa-valley-weddings-3.png",
    ],
    liveUrl: "https://www.napavalleyweddings.com/",
    featured: true,
  },
  
];
