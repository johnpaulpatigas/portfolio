export type SectionId = "home" | "about" | "projects" | "contact";

export interface NavItem {
  id: SectionId;
  label: string;
  number: string;
}

export interface SkillGroup {
  title: string;
  skills: readonly string[];
}

export interface SiteContent {
  name: string;
  initials: string;
  role: string;
  status: string;
  degree: string;
  school: string;
  email: string;
  github: string;
  context: string;
  introduction: string;
  about: string;
  interests: readonly string[];
  skillGroups: readonly SkillGroup[];
  navigation: readonly NavItem[];
}

export const site: SiteContent = {
  name: "John Paul Patigas",
  initials: "JPP",
  role: "Web & software developer",
  status: "Fourth-year BS Information Technology student",
  degree: "Bachelor of Science in Information Technology",
  school: "Cordova Public College",
  email: "johnpaulpatigas@gmail.com",
  github: "https://github.com/johnpaulpatigas",
  context: "Web Development Internship",
  introduction:
    "I build web and Android applications. My recent work includes browser-based face verification and probabilistic simulation.",
  about:
    "I study Information Technology at Cordova Public College. My projects have involved computer vision, Android development, and probabilistic modeling.",
  interests: [
    "Web development",
    "Software development",
    "Android development",
    "Interactive applications",
  ],
  skillGroups: [
    {
      title: "Frontend",
      skills: ["HTML", "CSS", "JavaScript", "TypeScript", "React"],
    },
    {
      title: "Mobile",
      skills: ["Kotlin", "Jetpack Compose", "Android"],
    },
    {
      title: "Backend & systems",
      skills: ["Node.js", "Express", "PostgreSQL"],
    },
    {
      title: "Tools",
      skills: ["Git", "GitHub", "Vite"],
    },
  ],
  navigation: [
    { id: "home", label: "Home", number: "01" },
    { id: "about", label: "About", number: "02" },
    { id: "projects", label: "Projects", number: "03" },
    { id: "contact", label: "Contact", number: "04" },
  ],
};
