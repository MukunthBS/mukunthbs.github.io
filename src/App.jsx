import React, { useEffect, useRef, useState } from "react";
import "./App.css";
import AboutMe from "./components/AboutMe";
import Experience from "./components/Experience";
import Works from "./components/Works";
import TechStack from "./components/TechStack";
import Contact from "./components/Contact";
import SocialLinks from "./components/SocialLinks";

const sections = [
  { id: "who-i-am", content: <AboutMe /> },
  { id: "where-i-worked", content: <Experience /> },
  { id: "what-i-built", content: <Works /> },
  { id: "what-i-use", content: <TechStack /> },
];

const navIds = [...sections.map((s) => s.id), "where-i-am"];

function App() {
  const heroRef = useRef(null);
  const [showBar, setShowBar] = useState(false);
  const [activeId, setActiveId] = useState(null);

  // As the first screen scrolls away, its content fades and shrinks
  // (via --hero-progress) and the slim top bar takes over.
  useEffect(() => {
    let frame = null;
    const update = () => {
      frame = null;
      const progress = Math.min(window.scrollY / (window.innerHeight * 0.8), 1);
      heroRef.current?.style.setProperty("--hero-progress", progress);
      setShowBar(progress > 0.85);
    };
    const onScroll = () => {
      if (frame === null) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, []);

  // Highlights the section currently in view, and fades sections in once.
  useEffect(() => {
    const targets = navIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const activeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    targets.forEach((el) => {
      activeObserver.observe(el);
      revealObserver.observe(el);
    });
    return () => {
      activeObserver.disconnect();
      revealObserver.disconnect();
    };
  }, []);

  // On phones the top bar scrolls sideways; keep the active link in view.
  // Scrolls only the bar itself, never the page.
  useEffect(() => {
    const bar = document.querySelector(".top-bar-nav");
    const link = bar?.querySelector(".top-bar-link.active");
    if (!bar || !link || bar.scrollWidth <= bar.clientWidth) return;
    const target = link.offsetLeft - (bar.clientWidth - link.offsetWidth) / 2;
    bar.scrollTo({ left: target, behavior: "smooth" });
  }, [activeId]);

  const navLinks = (className) =>
    navIds.map((id) => (
      <a
        key={id}
        href={`#${id}`}
        className={`${className} ${activeId === id ? "active" : ""}`}
      >
        {id}
      </a>
    ));

  return (
    <>
      <header className={`top-bar ${showBar ? "visible" : ""}`}>
        <a href="#top" className="top-bar-name">
          Mukunth Balaramachandran Srinivasan
        </a>
        <nav className="top-bar-nav" aria-label="Sections">
          {navLinks("top-bar-link")}
        </nav>
      </header>

      <header className="hero" id="top" ref={heroRef}>
        <div className="hero-inner">
          <h1 className="name">Mukunth Balaramachandran Srinivasan</h1>
          <div className="tagline">University of Utah</div>
          <nav className="nav" aria-label="Sections">
            {navLinks("nav-link")}
          </nav>
        </div>
        <a href="#who-i-am" className="scroll-hint" aria-label="Scroll down">
          <i className="fa-solid fa-chevron-down"></i>
        </a>
        <SocialLinks className="hero-links" />
      </header>

      <main>
        {sections.map(({ id, content }) => (
          <section key={id} id={id} className="page-section">
            <h2 className="section-title">{id}</h2>
            {content}
          </section>
        ))}
      </main>

      <footer id="where-i-am" className="footer">
        <Contact />
      </footer>
    </>
  );
}

export default App;
