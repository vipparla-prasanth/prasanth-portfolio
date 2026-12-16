import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Download } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ThemeToggle from "./ThemeToggle";

const navItems = [
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Workflow", id: "workflow" },
  { label: "Roadmap", id: "roadmap" },
  { label: "Experience", id: "experience" },
  { label: "Education", id: "education" },
  { label: "Contact", id: "contact" },
];

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
      const sections = navItems.map((item) => item.id);
      const current = sections.find((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 140 && rect.bottom >= 140;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    setActiveSection(sectionId);
    setIsMobileMenuOpen(false);
  };

  const handleDownloadClick = () => {
    window.open(
      "https://docs.google.com/document/d/1uVQc6Wzbl96WpFbselhxotefqf_Qdbrv/edit?usp=drivesdk&ouid=104808087192528440806&rtpof=true&sd=true",
      "_blank"
    );
  };

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 inset-x-0 z-50 pt-2.5 sm:pt-4 px-3 sm:px-6 pointer-events-none"
    >
      <nav
        className={`max-w-6xl mx-auto pointer-events-auto rounded-2xl px-4 sm:px-6 transition-all duration-300 ${
          isScrolled
            ? "py-2 sm:py-2.5 backdrop-blur-2xl bg-white/75 dark:bg-slate-900/85 border border-white/60 dark:border-white/15 shadow-[0_12px_32px_rgba(0,0,0,0.08)] dark:shadow-[0_12px_32px_rgba(0,0,0,0.45)] liquid-glass"
            : "py-2.5 sm:py-3.5 navbar-glass liquid-glass"
        }`}
      >
        <div className="flex items-center justify-between">
          <button
            onClick={() => scrollToSection("hero")}
            className="flex items-center group text-left py-1"
            aria-label="Prasanth Vipparla Home"
          >
            <span className="font-poppins font-bold text-sm sm:text-base md:text-lg text-foreground tracking-tight group-hover:text-tech-blue transition-colors">
              Prasanth Vipparla
            </span>
          </button>

          {/* Desktop */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`relative px-3 py-1.5 rounded-md text-xs xl:text-sm font-medium transition-colors ${
                  activeSection === item.id
                    ? "text-tech-blue font-semibold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    className="absolute inset-0 bg-tech-blue/10 dark:bg-tech-blue/20 rounded-md -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button
              onClick={handleDownloadClick}
              className="hidden md:inline-flex btn-primary text-xs px-4 py-2 group shadow-sm hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
            >
              <Download className="mr-1.5 h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:scale-110" />
              Resume
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden h-9 w-9 p-0"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </Button>
          </div>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden mt-3 pt-3 border-t border-border/50 overflow-hidden"
            >
              <div className="flex flex-col gap-1 pb-2">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`text-left px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      activeSection === item.id
                        ? "text-tech-blue bg-tech-blue/10 font-semibold"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
                <div className="pt-2 mt-1 border-t border-border/40 flex justify-between items-center">
                  <Button
                    onClick={handleDownloadClick}
                    size="sm"
                    className="w-full btn-primary text-xs"
                  >
                    <Download className="mr-1.5 h-3.5 w-3.5" />
                    Resume
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
};

export default Navigation;
