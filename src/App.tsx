import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronUp, Sun, Moon, Sparkles, AlertCircle } from "lucide-react";

// Components
import Header from "./components/Header";
import Hero from "./components/Hero";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

export default function App() {
  const [language, setLanguage] = useState<"id" | "en">("id");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [activeSection, setActiveSection] = useState("profile");
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Initialize and track theme classes
  useEffect(() => {
    const savedTheme = localStorage.getItem("higha_portfolio_theme");
    if (savedTheme === "dark") {
      setTheme("dark");
      document.documentElement.classList.add("dark");
    } else {
      setTheme("light");
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleTheme = () => {
    if (theme === "light") {
      setTheme("dark");
      document.documentElement.classList.add("dark");
      localStorage.setItem("higha_portfolio_theme", "dark");
    } else {
      setTheme("light");
      document.documentElement.classList.remove("dark");
      localStorage.setItem("higha_portfolio_theme", "light");
    }
  };

  // Track active section and show/hide scroll to top button
  useEffect(() => {
    const handleScroll = () => {
      // Show/hide scroll top button
      setShowScrollTop(window.scrollY > 400);

      // Section tracking logic
      const sections = ["profile", "education", "experience", "skills", "projects", "contact"];
      const offset = 120; // safe heading scroll threshold

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= offset && rect.bottom >= offset) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div id="portfolio-app-root" className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-300 relative selection:bg-indigo-500 selection:text-white">
      
      {/* Structural Headers with sticky navigation items */}
      <Header
        language={language}
        setLanguage={setLanguage}
        activeSection={activeSection}
      />

      {/* Main Content Modules */}
      <main className="overflow-x-hidden">
        <Hero language={language} />
        
        <Education language={language} />
        
        <Experience language={language} />
        
        <Skills language={language} />
        
        <Projects language={language} />
        
        <Contact language={language} />
      </main>

      {/* Pristine Branded Footer */}
      <footer id="portfolio-footer" className="bg-slate-900 dark:bg-slate-950 text-slate-400 py-12 border-t border-slate-800 text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center border-b border-slate-800 pb-8 mb-8">
            
            <div className="md:col-span-6 space-y-3">
              <div className="flex items-center justify-center sm:justify-start space-x-2.5">
                <div className="w-8 h-8 bg-white text-slate-950 font-bold rounded flex items-center justify-center text-sm">
                  HG
                </div>
                <span className="font-extrabold text-white text-base tracking-tight">
                  Higha Giza Abdilhaq
                </span>
                <span className="text-[10px] bg-slate-800 text-indigo-400 px-2 py-0.5 rounded font-mono">
                  S1_IS_2025
                </span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed text-justify max-w-sm">
                {language === "id"
                  ? "Mahasiswa Sistem Informasi Universitas Muhammadiyah Jember angkatan 2025. Terbuka untuk diskusi akademis, kolaborasi riset, serta pengembangan sistem digital."
                  : "Information Systems undergraduate student at Muhammadiyah University of Jember, class of 2025. Open to academic discussions, collaborative research, and digital system development."}
              </p>
            </div>

            <div className="md:col-span-6 flex flex-wrap justify-center sm:justify-end gap-x-6 gap-y-2 text-xs font-semibold">
              <button
                onClick={() => document.getElementById("profile")?.scrollIntoView({ behavior: "smooth" })}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {language === "id" ? "Profil" : "Profile"}
              </button>
              <button
                onClick={() => document.getElementById("education")?.scrollIntoView({ behavior: "smooth" })}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {language === "id" ? "Pendidikan" : "Education"}
              </button>
              <button
                onClick={() => document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" })}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {language === "id" ? "Pengalaman" : "Experience"}
              </button>
              <button
                onClick={() => document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" })}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {language === "id" ? "Keahlian" : "Skills"}
              </button>
              <button
                onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {language === "id" ? "Proyek" : "Projects"}
              </button>
              <button
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {language === "id" ? "Hubungi Saya" : "Contact"}
              </button>
            </div>

          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500 gap-4">
            <p>
              &copy; {new Date().getFullYear()} Higha Giza Abdilhaq. All rights reserved.
            </p>
            <div className="flex items-center space-x-2 bg-slate-850 py-1.5 px-3 rounded-lg border border-slate-800">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400 mr-1" />
              <span>
                {language === "id"
                  ? "Dirancang secara akademis & profesional"
                  : "Designed with academic and professional dedication"}
              </span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Action Controls on the Bottom Right */}
      <div id="floating-actions" className="fixed bottom-6 right-6 z-40 flex flex-col space-y-3">
        {/* Dark/Light mode toggle */}
        <button
          id="theme-toggle-floating"
          onClick={toggleTheme}
          className="p-3 bg-white dark:bg-slate-800 text-slate-800 dark:text-amber-400 rounded-full border border-slate-200 dark:border-slate-700 shadow-md hover:bg-slate-50 dark:hover:bg-slate-750 transition-colors cursor-pointer"
          title={theme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"}
        >
          {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
        </button>

        {/* Scroll To Top Anchor Button */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              id="scroll-to-top-floating"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="p-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full shadow-md transition-colors cursor-pointer"
              title={language === "id" ? "Kembali ke Atas" : "Scroll to Top"}
            >
              <ChevronUp className="w-5 h-5" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}
