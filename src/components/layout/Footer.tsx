import { useReducedMotion } from 'motion/react'
import { ArrowUp } from 'lucide-react'
import { site } from '../../content/site'
import { GitHubIcon } from '../ui/GitHubIcon'
import styles from './Footer.module.css'

const currentYear = new Date().getFullYear()

export function Footer() {
  const reduceMotion = useReducedMotion()

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.top}>
          <a className={styles.wordmark} href="#home">
            {site.name}
          </a>
          <button type="button" className={styles.backTop} onClick={handleBackToTop}>
            Back to top
            <ArrowUp size={15} strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>

        <div className={styles.bottom}>
          <span>
            © {currentYear} {site.name}
          </span>
          <a
            className={styles.github}
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <GitHubIcon size={15} strokeWidth={1.8} />
            GitHub
          </a>
        </div>
      </div>
    </footer>
  )
}
