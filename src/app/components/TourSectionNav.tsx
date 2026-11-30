"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";

const sections = [
  { id: "overview", label: "Overview" },
  { id: "itinerary", label: "Itinerary" },
  { id: "route-map", label: "Route map" },
  { id: "inclusions", label: "Inclusions" },
  { id: "faq", label: "FAQ" },
  { id: "booking", label: "Prices & enquiry" },
] as const;

type SectionId = (typeof sections)[number]["id"];

function isSectionId(value: string): value is SectionId {
  return sections.some((section) => section.id === value);
}

export function TourSectionNav() {
  const [activeSection, setActiveSection] = useState<SectionId>("overview");
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function updateFromUrl() {
      const sectionId = window.location.hash.slice(1);
      if (isSectionId(sectionId)) setActiveSection(sectionId);
    }

    updateFromUrl();
    window.addEventListener("hashchange", updateFromUrl);
    window.addEventListener("popstate", updateFromUrl);

    return () => {
      window.removeEventListener("hashchange", updateFromUrl);
      window.removeEventListener("popstate", updateFromUrl);
    };
  }, []);

  useEffect(() => {
    const nav = navRef.current;
    const activeLink = nav?.querySelector<HTMLAnchorElement>(`a[href="#${activeSection}"]`);
    if (!nav || !activeLink) return;

    const centeredPosition = activeLink.offsetLeft - (nav.clientWidth - activeLink.offsetWidth) / 2;
    nav.scrollTo({ left: Math.max(0, centeredPosition), behavior: "smooth" });
  }, [activeSection]);

  function handleNavigation(event: MouseEvent<HTMLAnchorElement>, sectionId: SectionId) {
    event.preventDefault();

    const section = document.getElementById(sectionId);
    if (!section) return;

    setActiveSection(sectionId);
    window.history.pushState(null, "", `#${sectionId}`);

    const navHeight = navRef.current?.clientHeight ?? 48;
    const targetTop = section.getBoundingClientRect().top + window.scrollY - navHeight - 12;
    window.scrollTo({ top: targetTop, behavior: "smooth" });
  }

  return (
    <nav className="sticky top-0 z-30 border-y border-slate-200 bg-white/95 px-4 shadow-sm backdrop-blur" aria-label="Tour page sections">
      <div
        ref={navRef}
        className="mx-auto flex max-w-7xl gap-2 overflow-x-auto py-2 text-sm font-bold [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {sections.map((section) => {
          const isActive = activeSection === section.id;

          return (
            <a
              key={section.id}
              href={`#${section.id}`}
              onClick={(event) => handleNavigation(event, section.id)}
              aria-current={isActive ? "location" : undefined}
              className={`whitespace-nowrap rounded-full px-4 py-2 transition-colors ${
                isActive
                  ? "bg-brand-terracotta text-white shadow-sm"
                  : "text-slate-700 hover:bg-orange-50 hover:text-brand-terracotta"
              }`}
            >
              {section.label}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
