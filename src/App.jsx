import { Analytics } from "@vercel/analytics/react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import { About, Expertise, Highlights } from "./components/Sections";
import Work from "./components/Work";
import { Contact, Credentials, Experience, Footer, Toolkit } from "./components/MoreSections";
import { navLinks } from "./data/portfolio";
import { useActiveSection, useRevealOnScroll } from "./hooks";

const sectionIds = navLinks.map((l) => l.id);

export default function Portfolio() {
  useRevealOnScroll();
  const active = useActiveSection(sectionIds);

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Navbar active={active} />
      <main id="main">
        <Hero />
        <Highlights />
        <About />
        <Expertise />
        <Work />
        <Experience />
        <Toolkit />
        <Credentials />
        <Contact />
      </main>
      <Footer />
      <Analytics />
    </>
  );
}
