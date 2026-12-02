import { site } from '../../content/site'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { TagList } from '../ui/TagList'
import styles from './About.module.css'

export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            id="about-title"
            number="02"
            title="About"
          />
        </Reveal>

        <div className={styles.grid}>
          <Reveal className={styles.profile}>
            <p className={styles.lead}>{site.about}</p>

            <dl className={styles.facts}>
              <div className={styles.fact}>
                <dt>Currently</dt>
                <dd>{site.status}</dd>
              </div>
              <div className={styles.fact}>
                <dt>Degree</dt>
                <dd>{site.degree}</dd>
              </div>
              <div className={styles.fact}>
                <dt>School</dt>
                <dd>{site.school}</dd>
              </div>
            </dl>

            <div className={styles.interests}>
              <h3>Areas of interest</h3>
              <ul>
                {site.interests.map((interest) => (
                  <li key={interest}>{interest}</li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal className={styles.capabilities} delay={0.08}>
            <h3>Technical capabilities</h3>
            <p className={styles.hint}>Skills shown are drawn from the projects on this page.</p>

            <ul className={styles.skillGroups}>
              {site.skillGroups.map((group) => (
                <li key={group.title} className={styles.skillGroup}>
                  <h4>{group.title}</h4>
                  <TagList items={group.skills} label={`${group.title} skills`} />
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
