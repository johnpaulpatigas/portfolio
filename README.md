# Developer Portfolio

A single-page portfolio for John Paul Patigas, a fourth-year Information Technology student at Cordova Public College.

It features **Liveness** (browser-based face verification), **MotoFuel** (native Android fuel tracking), and **PFAS Digital Playground** (probabilistic toxicokinetic simulation).

## Live site

[View the deployed portfolio](https://johnpaulpatigas.github.io/portfolio/)

## Screenshots

![Portfolio screenshot 1](public/screenshots/screenshot1.webp)
![Portfolio screenshot 2](public/screenshots/screenshot2.webp)
![Portfolio screenshot 3](public/screenshots/screenshot3.webp)
![Portfolio screenshot 4](public/screenshots/screenshot4.webp)
![Portfolio screenshot 5](public/screenshots/screenshot5.webp)
![Portfolio screenshot 6](public/screenshots/screenshot6.webp)

## Technologies

- React 19 + TypeScript
- Vite 8
- Custom CSS with CSS Modules and design tokens
- Lucide React icons
- Motion for scroll reveals
- Oxlint for linting
- Biome for formatting

## Getting started

Prerequisites: Node.js 18+ and npm.

```bash
git clone https://github.com/johnpaulpatigas/portfolio.git
cd portfolio
npm install
npm run dev
```

Open the local URL printed by Vite (usually <http://localhost:5173>).

## Commands

| Command                | Purpose                                            |
| ---------------------- | -------------------------------------------------- |
| `npm run dev`          | Start the Vite development server                  |
| `npm run typecheck`    | Run strict TypeScript checks                       |
| `npm run lint`         | Run Oxlint                                         |
| `npm run format`       | Format files with Biome                            |
| `npm run format:check` | Check formatting with Biome                        |
| `npm run build`        | Typecheck and build production assets into `dist/` |
| `npm run preview`      | Preview the production build locally               |

## Project structure

```text
src/
├── components/
│   ├── contact/     Contact form
│   ├── layout/      Header and footer
│   ├── projects/    Project presentation components
│   ├── sections/    Hero, About, Projects, Contact
│   └── ui/          Reusable UI primitives
├── content/         Editable site copy and project data
├── hooks/           Theme and active-section hooks
├── index.css        Design tokens, reset, and shared utilities
├── App.tsx           Section composition
└── main.tsx          React entry point
public/
├── fonts/           Self-hosted Instrument Serif files
├── images/          Project preview images
├── favicon.svg
└── og-image.png
```
