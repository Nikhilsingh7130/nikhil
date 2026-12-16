// ============ EDIT YOUR CONTENT HERE — no component changes needed ============
export const profile = {
  name: "Nikhil Singh",
  brand: "Nikhil",
  roles: ["Full Stack Developer", "Backend Enthusiast", "Problem Solver"],
  tagline: "CSE AIML student, KIET Group of Institutions",
  avatar: "/port_pfp_2.jpg",            // later: put avatar.jpg in /public and set "/avatar.jpg"
  banner: "",                        // optional: "/banner.jpg" replaces the built-in night-sky banner
  avatarCaption: "Fueled by chai and clean code",
  email: "nikhilsingh01042005@gmail.com",
  callUrl: "",                       // optional cal.com link -> shows "Book an intro call"
  githubUser: "Nikhilsingh7130",
  about: [
    "I am a **computer science** student who enjoys building **practical web applications** and exploring backend development, cloud technologies, and automation.",
    "I enjoy problem-solving, building useful products, and learning new technologies.",
  ],
  quote: "All the power is within you. You can do anything and everything.",
  quoteImage: "",                    // optional character/illustration, e.g. "/quote.png"
  quoteCaption: "",
};
export const socials = [
  { label: "GitHub", href: "https://github.com/Nikhilsingh7130", icon: "github" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/nikhil-singh-8aba4a31b/", icon: "in" },
  // { label: "Twitter", href: "https://x.com/...", icon: "x" },
];
export const experience = [
  { title: "Coding Evaluation Expert", org: "Outlier AI", period: "", location: "Remote",
    points: ["Evaluated AI-generated coding responses for quality, correctness, and logical reasoning.",
      "Identified bugs, errors, and inefficient implementations; reviewed solutions against requirements.",
      "Provided structured feedback to improve response quality."] },
];
export type Project = {
  title: string; status: "Live" | "Building"; tagline: string; description: string;
  stack: string[]; tags: string[]; live?: string; github?: string; images?: string[];
};
// To add a project: copy one object, edit it, drop screenshots in /public/projects and list them in `images`.
export const projects: Project[] = [
  { title: "Calorie Tracker", status: "Live", tagline: "A simple way to log meals and watch your nutrition.",
    description: "Full-stack calorie tracking app for meal logging and nutrition monitoring, with food search, calorie computation, and a progress dashboard.",
    stack: ["React", "Node.js", "REST API", "Vercel", "Git", "GitHub"], tags: ["Full Stack", "Web App", "Health"],
    live: "https://calorie-tracker-app-tau.vercel.app/", github: "https://github.com/Nikhilsingh7130", images: [] },
  { title: "Patternly DSA", status: "Live", tagline: "A practice studio for learning DSA by pattern.",
    description: "Web-based DSA practice studio for learning and revising data structures and algorithm problems, with a clean, responsive interface.",
    stack: ["HTML", "CSS", "JavaScript", "Cloudflare Pages", "Git", "GitHub"], tags: ["DSA", "Web App", "Education"],
    live: "https://patternly-dsa.pages.dev/", github: "https://github.com/Nikhilsingh7130", images: [] },
];
export const skills: { name: string; group: "Frontend" | "Backend" | "Tools" }[] = [
  { name: "HTML", group: "Frontend" }, { name: "CSS", group: "Frontend" }, { name: "JavaScript", group: "Frontend" },
  { name: "React", group: "Frontend" }, { name: "GSAP", group: "Frontend" },
  { name: "Node.js", group: "Backend" }, { name: "MySQL", group: "Backend" }, { name: "SQL", group: "Backend" },{ name: "Go", group: "Backend" },
  { name: "C++", group: "Backend" }, { name: "Java", group: "Backend" },
  { name: "Git", group: "Tools" }, { name: "GitHub", group: "Tools" }, { name: "AWS", group: "Tools" },
  { name: "Google Cloud", group: "Tools" }, { name: "Power BI", group: "Tools" }, { name: "Tableau", group: "Tools" },
];
// Visitor notes you approve manually. Add { name, note, date } objects here.
export const notes: { name: string; note: string; date: string }[] = [];
