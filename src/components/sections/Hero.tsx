import { ArrowRight, ArrowUpRight } from "lucide-react";
import { site } from "../../content/site";
import { GitHubIcon } from "../ui/GitHubIcon";
import { Reveal } from "../ui/Reveal";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section id="home" className={`section ${styles.hero}`} aria-labelledby="hero-title">
      <div className={`container ${styles.grid}`}>
        <Reveal className={styles.copy}>
          <span className="eyebrow">{site.context}</span>
          <h1 id="hero-title" className={styles.name}>
            {site.name}
          </h1>
          <p className={styles.role}>{site.role}</p>
          <p className={styles.introduction}>{site.introduction}</p>

          <div className={styles.actions}>
            <a className="button button--primary" href="#projects">
              View projects
              <ArrowUpRight size={17} strokeWidth={1.8} aria-hidden="true" />
            </a>
            <a className="button button--secondary" href="#contact">
              Contact me
              <ArrowRight size={17} strokeWidth={1.8} aria-hidden="true" />
            </a>
          </div>

          <a
            className={`text-link ${styles.github}`}
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <GitHubIcon size={16} strokeWidth={1.8} />
            GitHub profile
            <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
          </a>
        </Reveal>

        <Reveal className={styles.portraitWrap} delay={0.08}>
          <figure className={styles.portrait}>
            <span className={styles.monogram} aria-hidden="true">
              {site.initials}
            </span>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
