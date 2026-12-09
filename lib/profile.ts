/**
 * Edit this file to change your personal details and contact links.
 * Everything on the page that is about YOU comes from here.
 */

export type Profile = {
  name: string;
  firstLine: string;
  role: string;
  pitch: string;
  bio: string;
  location: string;
  status: string;
  /** Used for meta tags and Open Graph URLs. Change after you deploy. */
  siteUrl: string;
  metaDescription: string;
  /** TODO: replace with your real email address. */
  email: string;
  /** TODO: replace with your LinkedIn profile URL. */
  linkedinUrl: string;
  githubUrl: string;
  /** TODO: drop resume.pdf into /public and set this to "/resume.pdf". Empty = disabled button. */
  resumeUrl: string;
};

export const profile: Profile = {
  name: "Adithyakrishnan",
  firstLine: "AI agents and automations for real business work.",
  role: "AI Automation & Agent Developer",
  pitch:
    "I build AI agents and automations that replace manual business work, shipped fast with agentic IDEs.",
  bio: "Final-year B.Tech AI & ML student in Trivandrum, Kerala. I plan the work, direct AI agents inside Google Antigravity, Claude and Freebuff, then review and test the code before it ships.",
  location: "Trivandrum, Kerala, India",
  status: "Open to AI automation and AI agent roles",
  siteUrl: "https://adithyakrish0.vercel.app", // TODO: set to your real Vercel URL
  metaDescription:
    "Adithyakrishnan is a final-year B.Tech AI & ML student who builds AI agents and automations with Next.js, Supabase and Gemini — shipped fast with agentic IDEs.",
  email: "you@example.com", // TODO: replace with your real email
  linkedinUrl: "https://www.linkedin.com/in/YOUR-LINKEDIN-HANDLE", // TODO: replace with your LinkedIn
  githubUrl: "https://github.com/adithyakrish0",
  resumeUrl: "", // TODO: set to "/resume.pdf" after adding the file to /public
};

export type SkillGroup = {
  label: string;
  items: readonly string[];
};

export const skills: readonly SkillGroup[] = [
  {
    label: "Build",
    items: ["Next.js", "TypeScript", "Supabase / Postgres", "API integrations"],
  },
  {
    label: "AI",
    items: ["RAG", "Prompt engineering", "Gemini", "Agents", "Automation"],
  },
  {
    label: "Agentic IDEs",
    items: ["Antigravity", "Claude", "Freebuff"],
  },
];

export type WorkPrinciple = {
  title: string;
  body: string;
};

export const principles: readonly WorkPrinciple[] = [
  {
    title: "I direct the agents, I do not hand over the thinking",
    body: "I plan the build, split it into small steps, and use agentic IDEs to write the code. I read the diff and test each step before it ships, so the result is something I can explain line by line.",
  },
  {
    title: "I test against real services",
    body: "Every feature runs against a real Supabase project, real files and real Gemini calls. If a test only passes with a mock, it is not finished.",
  },
  {
    title: "I ship with safeguards on",
    body: "Rate limits on AI routes, per-user session isolation, upload size and file type checks, and keys in environment variables only. No secrets in the repo, no tracking scripts.",
  },
];
