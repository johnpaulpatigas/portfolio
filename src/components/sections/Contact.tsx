import { ArrowUpRight, Mail } from 'lucide-react'
import { site } from '../../content/site'
import { ContactForm } from '../contact/ContactForm'
import { GitHubIcon } from '../ui/GitHubIcon'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import styles from './Contact.module.css'

export function Contact() {
  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            id="contact-title"
            number="04"
            title="Contact"
          />
        </Reveal>

        <div className={styles.grid}>
          <Reveal className={styles.details}>
            <p className={styles.lead}>
              For internship opportunities or questions about my work, email me.
            </p>

            <ul className={styles.methods}>
              <li>
                <span className={styles.methodLabel}>Email</span>
                <a className={styles.methodLink} href={`mailto:${site.email}`}>
                  <Mail size={16} strokeWidth={1.8} aria-hidden="true" />
                  {site.email}
                </a>
              </li>
              <li>
                <span className={styles.methodLabel}>GitHub</span>
                <a
                  className={styles.methodLink}
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GitHubIcon size={16} strokeWidth={1.8} />
                  johnpaulpatigas
                  <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </Reveal>

          <Reveal className={styles.formPanel} delay={0.08}>
            <h3 className={styles.formTitle}>Send a message</h3>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
