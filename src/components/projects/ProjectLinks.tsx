import { ArrowUpRight, Eye, type LucideIcon } from "lucide-react";
import type { ProjectLink, ProjectLinkIcon } from "../../content/projects";
import { GitHubIcon } from "../ui/GitHubIcon";
import styles from "./ProjectLinks.module.css";

const icons: Partial<Record<ProjectLinkIcon, LucideIcon>> = {
  arrow: ArrowUpRight,
  eye: Eye,
};

interface ProjectLinksProps {
  links: readonly ProjectLink[];
  projectTitle: string;
}

export function ProjectLinks({ links, projectTitle }: ProjectLinksProps) {
  return (
    <ul className={styles.list}>
      {links.map((link, index) => {
        const Icon = icons[link.icon];

        return (
          <li key={link.href}>
            <a
              className={`button ${index === 0 ? "button--primary" : "button--secondary"} ${styles.link}`}
              href={link.href}
              target={link.newTab ? "_blank" : undefined}
              rel={link.newTab ? "noopener noreferrer" : undefined}
              aria-label={`${link.label} for ${projectTitle}${link.newTab ? " (opens in a new tab)" : ""}`}
            >
              {link.icon === "github" ? (
                <GitHubIcon size={16} strokeWidth={1.8} />
              ) : (
                Icon && <Icon size={16} strokeWidth={1.8} aria-hidden="true" />
              )}
              {link.label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
