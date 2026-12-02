export type ProjectId = "liveness" | "motofuel" | "pfas";

export type ProjectLinkIcon = "github" | "arrow" | "eye";

export interface ProjectLink {
  label: string;
  href: string;
  icon: ProjectLinkIcon;
  newTab?: boolean;
}

export interface ProjectPreview {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
}

export interface Project {
  id: ProjectId;
  number: string;
  title: string;
  eyebrow: string;
  description: string;
  highlights: readonly string[];
  tags: readonly string[];
  contribution: string;
  preview: ProjectPreview;
  links: readonly ProjectLink[];
}

export const projects: readonly Project[] = [
  {
    id: "liveness",
    number: "01",
    title: "Liveness",
    eyebrow: "Browser-based face verification",
    description:
      "A face verification platform with active liveness checks and a JavaScript SDK. MediaPipe and TensorFlow.js run blink and head-turn challenges, track facial landmarks, and compare face descriptors in the browser. The dashboard manages API keys and verification logs.",
    highlights: [
      "Active liveness challenges",
      "Face feature matching",
      "SaaS dashboard, API and SDK",
    ],
    tags: [
      "React",
      "TypeScript",
      "JavaScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "MediaPipe",
      "TensorFlow.js",
    ],
    contribution: "Primary contributor in a three-person repository",
    preview: {
      src: `${import.meta.env.BASE_URL}images/liveness-preview.webp`,
      alt: "Liveness Cloud landing page presenting client-side biometric face verification for developers",
      width: 1200,
      height: 750,
      caption: "Live platform screenshot · liveness.cloud",
    },
    links: [
      { label: "Live website", href: "https://liveness.cloud", icon: "arrow", newTab: true },
      {
        label: "GitHub repository",
        href: "https://github.com/johnpaulpatigas/liveness",
        icon: "github",
        newTab: true,
      },
    ],
  },
  {
    id: "motofuel",
    number: "02",
    title: "MotoFuel",
    eyebrow: "Native Android · fuel tracking",
    description:
      "A native Android app for logging refuels by odometer and tracking motorcycle fuel economy. It estimates efficiency on the device with recursive least squares, so partial fill-ups can still inform the estimate.",
    highlights: [
      "Odometer-based fuel log",
      "RLS efficiency estimation",
      "Compose analytics and history",
    ],
    tags: ["Kotlin", "Jetpack Compose", "Material 3", "Room", "Hilt"],
    contribution: "Solo-authored Android application",
    preview: {
      src: `${import.meta.env.BASE_URL}images/motofuel-preview.svg`,
      alt: "MotoFuel Android dashboard showing fuel efficiency, trip metrics, and recent refuels",
      width: 900,
      height: 1100,
      caption: "MotoFuel dashboard preview",
    },
    links: [
      {
        label: "GitHub repository",
        href: "https://github.com/johnpaulpatigas/motofuel",
        icon: "github",
        newTab: true,
      },
      {
        label: "Preview",
        href: `${import.meta.env.BASE_URL}images/motofuel-preview.svg`,
        icon: "eye",
        newTab: true,
      },
    ],
  },
  {
    id: "pfas",
    number: "03",
    title: "PFAS Digital Playground",
    eyebrow: "Scientific simulation platform",
    description:
      "An interactive tool for modeling PFAS exposure among Filipino women with probabilistic toxicokinetics. Monte Carlo, Latin Hypercube, and hybrid sampling run in a Web Worker. Users can adjust parameter distributions, consult compound references, compare cohorts, view charts, and export CSV or JSON results.",
    highlights: [
      "Monte Carlo + Latin Hypercube Sampling",
      "One-compartment toxicokinetics",
      "Sensitivity analysis and exports",
    ],
    tags: [
      "React 19",
      "TypeScript",
      "Vite",
      "Zustand",
      "Recharts",
      "KaTeX",
      "Web Workers",
      "Tailwind CSS",
    ],
    contribution: "Solo-authored research-oriented application",
    preview: {
      src: `${import.meta.env.BASE_URL}images/pfas-preview.webp`,
      alt: "PFAS playground live demo showing parameter controls, sampling engine options, and results panels",
      width: 1200,
      height: 750,
      caption: "Live playground screenshot · GitHub Pages demo",
    },
    links: [
      {
        label: "GitHub repository",
        href: "https://github.com/johnpaulpatigas/pfas-digital-playground",
        icon: "github",
        newTab: true,
      },
      {
        label: "Live demo",
        href: "https://johnpaulpatigas.github.io/pfas-digital-playground/",
        icon: "arrow",
        newTab: true,
      },
    ],
  },
];
