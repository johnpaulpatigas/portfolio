import { useEffect, useState } from "react";
import type { SectionId } from "../content/site";

export function useActiveSection(sectionIds: readonly SectionId[]) {
  const [activeId, setActiveId] = useState<SectionId>(sectionIds[0] ?? "home");

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const probe = window.scrollY + window.innerHeight * 0.38;
      let current = sectionIds[0] ?? "home";

      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (!element) continue;

        const top = element.getBoundingClientRect().top + window.scrollY;
        if (top <= probe) current = id;
      }

      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) {
        current = sectionIds[sectionIds.length - 1] ?? current;
      }

      setActiveId(current);
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [sectionIds]);

  return activeId;
}
