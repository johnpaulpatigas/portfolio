import { Footer } from "./components/layout/Footer";
import { Header } from "./components/layout/Header";
import { About } from "./components/sections/About";
import { Contact } from "./components/sections/Contact";
import { Hero } from "./components/sections/Hero";
import { Projects } from "./components/sections/Projects";
import { site, type SectionId } from "./content/site";
import { useActiveSection } from "./hooks/useActiveSection";
import { useTheme } from "./hooks/useTheme";

const sectionIds: readonly SectionId[] = site.navigation.map((item) => item.id);

function App() {
  const { theme, toggleTheme } = useTheme();
  const activeId = useActiveSection(sectionIds);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header activeId={activeId} theme={theme} onToggleTheme={toggleTheme} />
      <main id="main">
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
