import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { site, type SectionId } from "../../content/site";
import type { Theme } from "../../hooks/useTheme";
import { ThemeToggle } from "../ui/ThemeToggle";
import styles from "./Header.module.css";

interface HeaderProps {
  activeId: SectionId;
  theme: Theme;
  onToggleTheme: () => void;
}

export function Header({ activeId, theme, onToggleTheme }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const drawer = drawerRef.current;
    const focusable = drawer
      ? Array.from(drawer.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"))
      : [];

    focusable[0]?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key !== "Tab" || focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 901px)");
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false);
    };

    media.addEventListener("change", closeOnDesktop);
    return () => media.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <a className={styles.brand} href="#home" aria-label={`${site.name}, back to top`}>
          <span className={styles.brandMark}>JPP / portfolio</span>
          <span className={styles.brandName}>{site.name}</span>
        </a>

        <nav className={styles.nav} aria-label="Primary navigation">
          <ul className={styles.navList}>
            {site.navigation.map((item) => (
              <li key={item.id}>
                <a
                  className={`${styles.navLink} ${activeId === item.id ? styles.navLinkActive : ""}`}
                  href={`#${item.id}`}
                  aria-current={activeId === item.id ? "page" : undefined}
                >
                  <span className={styles.navNumber}>{item.number}</span>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            ref={menuButtonRef}
            type="button"
            className={`iconButton ${styles.menuButton}`}
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {menuOpen ? (
              <X size={19} strokeWidth={1.7} aria-hidden="true" />
            ) : (
              <Menu size={19} strokeWidth={1.7} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          ref={drawerRef}
          className={styles.drawer}
          aria-label="Mobile navigation"
        >
          <ul className={styles.drawerList}>
            {site.navigation.map((item) => (
              <li key={item.id}>
                <a
                  className={`${styles.drawerLink} ${activeId === item.id ? styles.drawerLinkActive : ""}`}
                  href={`#${item.id}`}
                  aria-current={activeId === item.id ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  <span className={styles.navNumber}>{item.number}</span>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
