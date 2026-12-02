import type { Project } from "../../content/projects";
import { TagList } from "../ui/TagList";
import { ProjectLinks } from "./ProjectLinks";
import styles from "./ProjectFeature.module.css";

interface ProjectFeatureProps {
  project: Project;
}

export function ProjectFeature({ project }: ProjectFeatureProps) {
  const titleId = `project-${project.id}-title`;

  return (
    <article className={`${styles.article} ${styles[project.id]}`} aria-labelledby={titleId}>
      <div className={styles.header}>
        <span className={styles.number} aria-hidden="true">
          {project.number}
        </span>
        <div className={styles.heading}>
          <span className={styles.eyebrow}>{project.eyebrow}</span>
          <h3 id={titleId} className={styles.title}>
            {project.title}
          </h3>
        </div>
        <p className={styles.contribution}>{project.contribution}</p>
      </div>

      <div className={styles.body}>
        <div className={styles.text}>
          <p className={styles.description}>{project.description}</p>

          <ul className={styles.highlights}>
            {project.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>

          <TagList items={project.tags} label={`${project.title} technologies`} />
          <ProjectLinks links={project.links} projectTitle={project.title} />
        </div>

        <figure className={styles.media}>
          <div className={styles.mediaFrame}>
            <img
              className={styles.image}
              src={project.preview.src}
              alt={project.preview.alt}
              width={project.preview.width}
              height={project.preview.height}
              loading="lazy"
              decoding="async"
            />
          </div>
          <figcaption className={styles.caption}>{project.preview.caption}</figcaption>
        </figure>
      </div>
    </article>
  );
}
