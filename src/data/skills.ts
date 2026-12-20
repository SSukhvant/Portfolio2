import { CurrentlyBuildingItem } from '../types';
import { projectsData } from './projects';
export const skillsRecord = {
 frontend: ["React","Next.js","TypeScript","JavaScript","HTML","CSS","Tailwind CSS","Material UI","Bootstrap","React Query","WordPress","Shopify"],
 backend: ["Node.js","Express.js","REST APIs","Authentication","Webhooks","Razorpay","Stripe"],
 database: ["PostgreSQL","MongoDB","Supabase","MySQL","Firebase","Neon","Prisma","SQL","NeDB"],
 ai: ["LLM APIs","AI Agents","MCP","RAG","Prompt Engineering","Gemini"],
 tools: ["Git","GitHub","Linux / Bash","Docker","Vite","Postman","GitHub Actions","Playwright","Vercel","Kubernetes","Terraform"]
};
export const skillToProjectsMap: Record<string,{id:string;title:string}[]> = Object.fromEntries(Object.values(skillsRecord).flat().map(skill=>[skill,projectsData.filter(p=>p.stack.includes(skill)).map(({id,title})=>({id,title}))]));
export const currentlyBuildingList: CurrentlyBuildingItem[] = [
 {id:"mydocslab",title:"MyDocsLab",status:"Live / Improving",description:"Enhancing invoicing workflows, product usability and production quality.",tech:["Next.js","Supabase","Razorpay"]},
 {id:"workpulse",title:"WorkPulse",status:"In Progress",description:"Developing job discovery, publication workflows and listing maintenance.",tech:["Next.js","Neon","Prisma"]},
 {id:"orin",title:"ORIN & AI Research",status:"Active Testing",description:"Improving portfolio-grounded AI responses and exploring agent workflows.",tech:["React","Gemini","AI Agents","MCP"]}
];
export const socialsData = {
  email: "sukhvantsingh2@gmail.com",
  github: "https://github.com/SSukhvant",
  linkedin: "https://www.linkedin.com/in/sukhvantsingh",
  location: "Global / Remote",
  resumePath: "/resume.pdf"
};
