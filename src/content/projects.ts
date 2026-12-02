export type ProjectId = 'liveness' | 'motofuel' | 'pfas'

export type ProjectLinkIcon = 'github' | 'arrow' | 'eye'

export interface ProjectLink {
  label: string
  href: string
  icon: ProjectLinkIcon
  newTab?: boolean
}

export interface ProjectPreview {
  src: string
  alt: string
  width: number
  height: number
  caption: string
}

export interface Project {
  id: ProjectId
  number: string
  title: string
  eyebrow: string
  description: string
  highlights: readonly string[]
  tags: readonly string[]
  contribution: string
  preview: ProjectPreview
  links: readonly ProjectLink[]
}

export const projects: readonly Project[] = [
  {
    id: 'liveness',
    number: '01',
    title: 'Liveness',
    eyebrow: 'Browser-based face verification',
    description:
      'An active liveness detection and face verification platform with a JavaScript SDK. Blink and head-turn challenges, landmark tracking, and face descriptor matching run in the browser with MediaPipe and TensorFlow.js, supported by a dashboard for API keys and verification logs.',
    highlights: ['Active liveness challenges', 'Face feature matching', 'SaaS dashboard, API and SDK'],
    tags: ['React', 'TypeScript', 'JavaScript', 'Node.js', 'Express', 'PostgreSQL', 'MediaPipe', 'TensorFlow.js'],
    contribution: 'Primary contributor in a three-person repository',
    preview: {
      src: '/images/liveness-preview.webp',
      alt: 'Liveness Cloud landing page presenting client-side biometric face verification for developers',
      width: 1200,
      height: 750,
      caption: 'Live platform screenshot · liveness.cloud',
    },
    links: [
      { label: 'Live website', href: 'https://liveness.cloud', icon: 'arrow', newTab: true },
      { label: 'GitHub repository', href: 'https://github.com/johnpaulpatigas/liveness', icon: 'github', newTab: true },
    ],
  },
  {
    id: 'motofuel',
    number: '02',
    title: 'MotoFuel',
    eyebrow: 'Native Android · fuel tracking',
    description:
      'A native Android app for logging refuels by odometer and tracking motorcycle fuel economy over time. Its on-device engine combines recursive least squares estimation with CUSUM change detection, so partial tank fill-ups still produce useful efficiency estimates.',
    highlights: ['Odometer-based fuel log', 'RLS efficiency estimation', 'Compose analytics and history'],
    tags: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Room', 'Hilt'],
    contribution: 'Solo-authored Android application',
    preview: {
      src: '/images/motofuel-preview.svg',
      alt: 'Illustrative vector study of the MotoFuel Android dashboard, clearly not an application screenshot',
      width: 900,
      height: 1100,
      caption: 'Illustrative interface study · no public screenshots available',
    },
    links: [
      { label: 'GitHub repository', href: 'https://github.com/johnpaulpatigas/motofuel', icon: 'github', newTab: true },
      { label: 'Interface study', href: '/images/motofuel-preview.svg', icon: 'eye', newTab: true },
    ],
  },
  {
    id: 'pfas',
    number: '03',
    title: 'PFAS Digital Playground',
    eyebrow: 'Scientific simulation platform',
    description:
      'An interactive tool for probabilistic toxicokinetic modeling of PFAS exposure among Filipino women. Monte Carlo, Latin Hypercube Sampling, and hybrid sampling run in a Web Worker while the interface exposes parameter distributions, compound references, multiple charts, cohort comparison, and CSV/JSON exports.',
    highlights: ['Monte Carlo + Latin Hypercube Sampling', 'One-compartment toxicokinetics', 'Sensitivity analysis and exports'],
    tags: ['React 19', 'TypeScript', 'Vite', 'Zustand', 'Recharts', 'KaTeX', 'Web Workers', 'Tailwind CSS'],
    contribution: 'Solo-authored research-oriented application',
    preview: {
      src: '/images/pfas-preview.webp',
      alt: 'PFAS playground live demo showing parameter controls, sampling engine options, and results panels',
      width: 1200,
      height: 750,
      caption: 'Live playground screenshot · GitHub Pages demo',
    },
    links: [
      { label: 'GitHub repository', href: 'https://github.com/johnpaulpatigas/pfas-digital-playground', icon: 'github', newTab: true },
      {
        label: 'Live demo',
        href: 'https://johnpaulpatigas.github.io/pfas-digital-playground/',
        icon: 'arrow',
        newTab: true,
      },
    ],
  },
]
