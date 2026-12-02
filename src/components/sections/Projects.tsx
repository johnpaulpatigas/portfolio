import { projects } from '../../content/projects'
import { ProjectFeature } from '../projects/ProjectFeature'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import styles from './Projects.module.css'

export function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            id="projects-title"
            number="03"
            title="Selected projects"
          />
        </Reveal>

        <div className={styles.list}>
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.04}>
              <ProjectFeature project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
