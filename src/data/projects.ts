import { Project } from '../types';

export const projectsData: Project[] = [
  {
    "id": "invoice-builder-saas",
    "title": "MyDocsLab",
    "slug": "invoice-builder-saas",
    "category": "Full Stack",
    "featured": true,
    "tagline": "Live SaaS · Invoicing and business document management",
    "stack": [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Razorpay",
      "Tailwind CSS",
      "React Query",
      "Playwright",
      "Vercel"
    ],
    "description": "An independent SaaS product for freelancers and small businesses to create invoices, manage business and customer records, share documents and track receivables.",
    "features": [
      "Invoice builder with taxes, discounts, PDF export and shareable links",
      "Reusable business and customer profiles, signatures and notes",
      "Analytics for paid, pending and overdue invoices",
      "Free and Professional plans with Razorpay subscription billing",
      "Role-based administration, support inbox and notifications"
    ],
    "architectureSummary": "Next.js App Router ↔ Supabase Auth / PostgreSQL ↔ Razorpay billing ↔ PDF rendering",
    "liveUrl": "https://mydocslab.com",
    "caseStudy": {
      "overview": "An independent SaaS product for freelancers and small businesses to create invoices, manage business and customer records, share documents and track receivables.",
      "problem": "Small businesses need a single workspace for invoicing and tracking receivables.",
      "approach": "Built an integrated invoice workflow with reusable records, subscription entitlements and operational dashboards.",
      "architecture": "Next.js App Router ↔ Supabase Auth / PostgreSQL ↔ Razorpay billing ↔ PDF rendering",
      "keyFeatures": [
        "Invoice builder with taxes, discounts, PDF export and shareable links",
        "Reusable business and customer profiles, signatures and notes",
        "Analytics for paid, pending and overdue invoices",
        "Free and Professional plans with Razorpay subscription billing",
        "Role-based administration, support inbox and notifications"
      ],
      "technology": [
        {
          "category": "Technology",
          "items": [
            "Next.js",
            "React",
            "TypeScript",
            "Supabase",
            "PostgreSQL",
            "Razorpay",
            "Tailwind CSS",
            "React Query",
            "Playwright",
            "Vercel"
          ]
        }
      ],
      "challenges": "Maintaining reliable billing state, document ownership and separate staging and production environments.",
      "outcome": "Released a live invoicing SaaS with ongoing product improvements."
    }
  },
  {
    "id": "workpulse",
    "title": "WorkPulse",
    "slug": "workpulse",
    "category": "Full Stack",
    "featured": true,
    "tagline": "Job discovery and career publication platform",
    "stack": [
      "Next.js",
      "React",
      "TypeScript",
      "Neon",
      "PostgreSQL",
      "Prisma",
      "Better Auth",
      "Tailwind CSS",
      "Vercel"
    ],
    "description": "A career platform that publishes job opportunities and directs candidates to employer application pages. Development continues on publication and staff workflows.",
    "features": [
      "Public job discovery and direct employer application links",
      "Staff authentication and role-based access",
      "Scheduled job expiry and application-link checks",
      "Neon PostgreSQL with Prisma data access"
    ],
    "architectureSummary": "Next.js ↔ Better Auth ↔ Prisma ↔ Neon PostgreSQL",
    "liveUrl": "https://workpulse-ten-mu.vercel.app",
    "caseStudy": {
      "overview": "A career platform that publishes job opportunities and directs candidates to employer application pages. Development continues on publication and staff workflows.",
      "problem": "Job seekers need relevant listings and reliable application destinations.",
      "approach": "Developed a publication workflow with controlled staff access and automated listing maintenance.",
      "architecture": "Next.js ↔ Better Auth ↔ Prisma ↔ Neon PostgreSQL",
      "keyFeatures": [
        "Public job discovery and direct employer application links",
        "Staff authentication and role-based access",
        "Scheduled job expiry and application-link checks",
        "Neon PostgreSQL with Prisma data access"
      ],
      "technology": [
        {
          "category": "Technology",
          "items": [
            "Next.js",
            "React",
            "TypeScript",
            "Neon",
            "PostgreSQL",
            "Prisma",
            "Better Auth",
            "Tailwind CSS",
            "Vercel"
          ]
        }
      ],
      "challenges": "Keeping listings current and validating external application destinations.",
      "outcome": "A deployed platform under active development."
    }
  },
  {
    "id": "ai-saas-platform",
    "title": "ORIN — Personal AI Assistant",
    "slug": "ai-saas-platform",
    "category": "AI Engineering",
    "featured": true,
    "tagline": "Context-aware conversational portfolio assistant",
    "stack": [
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "Gemini",
      "Vite",
      "Tailwind CSS"
    ],
    "description": "A personal AI assistant that helps recruiters explore my professional background, technical skills, experience and projects through conversation.",
    "features": [
      "Portfolio-grounded answers with source navigation",
      "Gemini integration with model and local knowledge fallbacks",
      "Conversation context and suggested questions",
      "Animated intelligence core with light and dark themes"
    ],
    "architectureSummary": "React interface ↔ Express API ↔ Gemini / local portfolio knowledge",
    "githubUrl": "https://github.com/SSukhvant/Portfolio2",
    "liveUrl": "https://sukhvant.vercel.app",
    "caseStudy": {
      "overview": "A personal AI assistant that helps recruiters explore my professional background, technical skills, experience and projects through conversation.",
      "problem": "Recruiters need a convenient way to explore relevant professional information.",
      "approach": "Connected structured portfolio records to a conversational interface with fallback responses.",
      "architecture": "React interface ↔ Express API ↔ Gemini / local portfolio knowledge",
      "keyFeatures": [
        "Portfolio-grounded answers with source navigation",
        "Gemini integration with model and local knowledge fallbacks",
        "Conversation context and suggested questions",
        "Animated intelligence core with light and dark themes"
      ],
      "technology": [
        {
          "category": "Technology",
          "items": [
            "React",
            "TypeScript",
            "Node.js",
            "Express.js",
            "Gemini",
            "Vite",
            "Tailwind CSS"
          ]
        }
      ],
      "challenges": "Keeping answers grounded in recorded information and managing API availability.",
      "outcome": "Integrated a working AI assistant into the public portfolio."
    }
  },
  {
    "id": "freelance-client-systems",
    "title": "Client Platforms & Websites",
    "slug": "freelance-client-systems",
    "category": "Client Platforms",
    "featured": false,
    "tagline": "Web development for businesses, travel, NGOs and commerce",
    "stack": [
      "React",
      "Next.js",
      "WordPress",
      "Shopify",
      "HTML",
      "CSS",
      "Bootstrap",
      "Material UI"
    ],
    "description": "Selected professional and freelance web development work across business websites, e-commerce, travel and nonprofit organizations.",
    "features": [
      "Responsive websites and reusable frontend components",
      "WordPress and Shopify customization",
      "API integration and CRUD workflows"
    ],
    "architectureSummary": "Frontend applications ↔ CMS / commerce platforms ↔ APIs",
    "caseStudy": {
      "overview": "Selected professional and freelance web development work across business websites, e-commerce, travel and nonprofit organizations.",
      "problem": "Clients require websites suited to their business needs.",
      "approach": "Delivered responsive interfaces and integrated existing platforms where appropriate.",
      "architecture": "Frontend applications ↔ CMS / commerce platforms ↔ APIs",
      "keyFeatures": [
        "Responsive websites and reusable frontend components",
        "WordPress and Shopify customization",
        "API integration and CRUD workflows"
      ],
      "technology": [
        {
          "category": "Technology",
          "items": [
            "React",
            "Next.js",
            "WordPress",
            "Shopify",
            "HTML",
            "CSS",
            "Bootstrap",
            "Material UI"
          ]
        }
      ],
      "challenges": "Adapting implementation to different client requirements and timelines.",
      "outcome": "Delivered client web projects across multiple industries."
    }
  }
];
