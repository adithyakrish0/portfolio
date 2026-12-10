/**
 * Edit this file to change the projects list.
 * Each project is one object. Components read from here, so you never
 * have to touch components/ to add, remove or reorder a project.
 */

export type ProjectMedia = {
  type: "video" | "gif";
  /** Path inside /public, for example "/demos/document-agent.mp4". */
  src: string;
  /** Optional poster image for videos, for example "/demos/document-agent.png". */
  poster?: string;
  /** Alt text for GIFs and videos. Required for accessibility. */
  alt: string;
};

export type Project = {
  slug: string;
  title: string;
  /** One short line: the problem it solves. */
  problem: string;
  /** Exactly three short feature bullets. */
  bullets: readonly [string, string, string];
  stack: readonly string[];
  /** Live demo URL. Empty string = button shows disabled "Coming soon". */
  liveUrl: string;
  /** GitHub repository URL. Empty string = disabled button. */
  repoUrl: string;
  /** Demo video or GIF. null = placeholder slot. */
  media: ProjectMedia | null;
};

export const projects: readonly Project[] = [
  {
    slug: "lakeview-clinic",
    title: "Lakeview Clinic Operations Dashboard",
    problem:
      "A clinic loses hours each week cleaning spreadsheets before anyone can see how the week went.",
    bullets: [
      "Upload a CSV or Excel export and get clean, charted data in one step",
      "Automated cleaning: duplicate rows, blank cells and mixed date formats handled",
      "AI executive summary that names the trends and the next action",
    ],
    stack: ["Next.js", "Supabase", "Gemini"],
    liveUrl: "https://lakeview-clinic-dashboard.vercel.app",
    repoUrl: "https://github.com/adithyakrish0/lakeview-clinic-dashboard",
    media: null, // TODO: { type: "video", src: "/demos/lakeview.mp4", alt: "..." }
  },
  {
    slug: "document-agent",
    title: "Document Agent (RAG)",
    problem:
      "People dig through long PDFs for one answer, and a chatbot that guesses is worse than no chatbot.",
    bullets: [
      "Upload many PDFs at once; every answer shows the exact page it came from",
      "Keeps conversation memory, and refuses when the answer is not in the documents",
      "Voice input for hands-free questions",
    ],
    stack: ["Next.js", "Supabase pgvector", "Gemini"],
    liveUrl: "https://rag-document-agent.vercel.app",
    repoUrl: "https://github.com/adithyakrish0/rag-document-agent",
    media: null, // TODO: { type: "gif", src: "/demos/document-agent.gif", alt: "..." }
  },
  {
    slug: "student-enquiry-automation",
    title: "Student Enquiry Automation",
    problem:
      "Enquiries arrive as messy WhatsApp and email text, and good leads go cold before anyone replies.",
    bullets: [
      "Turns raw messages into a structured lead and a fit score",
      "Drafts a reply for the team and tracks the lead on a Kanban pipeline",
      "Follow-up reminders so no enquiry is forgotten",
    ],
    stack: ["Next.js", "Supabase", "Gemini"],
    liveUrl: "", // Coming soon — no public deployment yet.
    repoUrl: "https://github.com/adithyakrish0/enquiry-automation",
    media: null, // TODO
  },
];
