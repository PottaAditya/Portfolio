import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";

import Header from "./components/Header.jsx";
import HomeSection from "./components/HomeSection.jsx";
import AboutSection from "./components/AboutSection.jsx";
import PortofolioSection from "./components/PortofolioSection.jsx";
import ContactSection from "./components/ContactSection.jsx";

import { greetings, languages } from "./data/portfolioData.jsx";

export default function App() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isSingularity, setIsSingularity] = useState(false);
  const [loading, setLoading] = useState(true);
  const [greetIndex, setGreetIndex] = useState(0);
  const [lang, setLang] = useState("EN");
  const [activeSection, setActiveSection] = useState("HOME");
  const [typedText, setTypedText] = useState("");
  const [portofolioTab, setPortofolioTab] = useState("SKILLS");

  const fullPhrase = "JUNIOR BACKEND DEVELOPER";

  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const portofolioRef = useRef(null);
  const contactRef = useRef(null);

  const isAboutInView = useInView(aboutRef, { once: false, amount: 0.25 });

  useEffect(() => {
    const handleMouseMove = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    if (loading) {
      const interval = setInterval(() => {
        setGreetIndex((prev) => (prev + 1) % greetings.length);
      }, 200);
      setTimeout(() => setLoading(false), 1100);
      return () => clearInterval(interval);
    }
  }, [loading]);

  useEffect(() => {
    if (!loading) {
      let i = 0;
      setTypedText("");

      const typingInterval = setInterval(() => {
        if (i < fullPhrase.length) {
          setTypedText(fullPhrase.slice(0, i + 1));
          i++;
        } else {
          clearInterval(typingInterval);
        }
      }, 75);

      return () => clearInterval(typingInterval);
    }
  }, [loading, fullPhrase]);

  useEffect(() => {
    const sections = ["home", "about", "portofolio", "contact"];

    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -40% 0px",
      threshold: 0.1,
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id.toUpperCase());
        }
      });
    };

    const observer = new IntersectionObserver(
      observerCallback,
      observerOptions,
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleScrollTo = (e, id) => {
    e.preventDefault();
    const targetElement = document.getElementById(id);
    if (targetElement) {
      const offset = 90;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: id === "home" ? 0 : offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const handleLangToggle = () => {
    const currentIndex = languages.indexOf(lang);
    const nextIndex = (currentIndex + 1) % languages.length;
    setLang(languages[nextIndex]);
  };

  return (
    <div
      className={`w-full min-h-screen font-sans cursor-none select-none transition-all duration-1000 relative text-slate-300 ${isSingularity ? "bg-gradient-to-tr from-[#020105] via-[#0d071a] to-[#030107]" : "bg-gradient-to-tr from-[#030508] via-[#080d16] to-[#040609]"}`}
    >
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div
          className={`absolute top-[35%] left-1/2 -translate-x-1/2 w-[1000px] h-[600px] rounded-full blur-[140px] opacity-40 mix-blend-screen transition-all duration-1000 animate-pulse ${isSingularity ? "bg-gradient-to-br from-purple-600 via-violet-900 to-transparent" : "bg-gradient-to-br from-cyan-400 via-teal-900 to-transparent"}`}
        />
        <div
          className={`fixed left-[-10%] top-[-10%] h-[120vh] w-1/3 rounded-full blur-[160px] opacity-25 mix-blend-screen transition-all duration-1000 ${isSingularity ? "bg-gradient-to-r from-purple-600 to-violet-900" : "bg-gradient-to-r from-teal-500 to-slate-900"}`}
        />
        <div
          className={`fixed right-[-10%] top-[-10%] h-[120vh] w-1/3 rounded-full blur-[160px] opacity-25 mix-blend-screen transition-all duration-1000 ${isSingularity ? "bg-gradient-to-l from-purple-600 to-violet-900" : "bg-gradient-to-l from-teal-500 to-slate-900"}`}
        />
      </div>

      <div
        className={`hidden md:block fixed top-0 left-0 w-6 h-6 border rounded-full pointer-events-none z-[9999] mix-blend-screen transition-transform duration-[40ms] ease-out ${isSingularity ? "border-purple-500" : "border-cyan-500"}`}
        style={{
          transform: `translate3d(${mousePos.x - 12}px, ${mousePos.y - 12}px, 0)`,
        }}
      />

      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ y: "0%" }}
            exit={{
              y: "-100%",
              borderRadius: ["0% 0% 0% 0%", "0% 0% 50% 50%", "0% 0% 0% 0%"],
            }}
            transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[9999] bg-[#050608] flex items-center justify-center origin-top"
          >
            <motion.h2
              key={greetIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.12 }}
              className="text-4xl font-black italic tracking-widest text-white"
            >
              {greetings[greetIndex]}
            </motion.h2>
          </motion.div>
        )}
      </AnimatePresence>

      <Header
        activeSection={activeSection}
        handleScrollTo={handleScrollTo}
        isSingularity={isSingularity}
        setIsSingularity={setIsSingularity}
      />

      <main className="relative z-10 w-full overflow-x-hidden">
        <HomeSection
          typedText={typedText}
          isSingularity={isSingularity}
          handleScrollTo={handleScrollTo}
        />
        <AboutSection
          aboutRef={aboutRef}
          isAboutInView={isAboutInView}
          isSingularity={isSingularity}
          lang={lang}
          handleLangToggle={handleLangToggle}
        />
        <PortofolioSection
          portofolioRef={portofolioRef}
          portofolioTab={portofolioTab}
          setPortofolioTab={setPortofolioTab}
          isSingularity={isSingularity}
        />
        <ContactSection contactRef={contactRef} />

        <footer className="w-full text-center py-12 border-t border-slate-900/40 font-mono text-[9px] text-slate-600 tracking-widest uppercase px-4 space-y-1">
          <div>© 2026 POTTA ADITYA. ALL RIGHTS RESERVED.</div>
          <div
            className={`font-black tracking-widest text-[8px] opacity-70 transition-colors ${isSingularity ? "text-purple-400" : "text-cyan-400"}`}
          >
            BUILT WITH REACT, TAILWIND CSS & FRAMER MOTION
          </div>
        </footer>
      </main>

      <style>{`.text-stroke-white { -webkit-text-stroke: 1px rgba(255, 255, 255, 0.9); color: transparent; }`}</style>
    </div>
  );
}
