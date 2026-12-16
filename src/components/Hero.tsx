import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ChevronDown, Download, Eye } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const CALM_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const FULL_NAME = "Prasanth Vipparla";

const ROLES = [
  "Second-Year AI & ML Student",
  "AI-Assisted Developer",
  "Building & Exploring",
];

const Hero = () => {
  const prefersReducedMotion = useReducedMotion();

  // Name typing animation (runs once on mount)
  const [displayedName, setDisplayedName] = useState(prefersReducedMotion ? FULL_NAME : "");
  const [isNameComplete, setIsNameComplete] = useState(prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayedName(FULL_NAME);
      setIsNameComplete(true);
      return;
    }

    let currentIndex = 0;
    const nameInterval = setInterval(() => {
      currentIndex++;
      setDisplayedName(FULL_NAME.slice(0, currentIndex));
      if (currentIndex >= FULL_NAME.length) {
        clearInterval(nameInterval);
        setIsNameComplete(true);
      }
    }, 55);

    return () => clearInterval(nameInterval);
  }, [prefersReducedMotion]);

  // Dynamic role typewriter (Type -> Pause -> Backspace -> Repeat)
  const [roleIndex, setRoleIndex] = useState(0);
  const [roleText, setRoleText] = useState(prefersReducedMotion ? ROLES[0] : "");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      setRoleText(ROLES[roleIndex]);
      return;
    }

    const currentRole = ROLES[roleIndex];
    let timer: NodeJS.Timeout;

    if (!isDeleting) {
      if (roleText.length < currentRole.length) {
        timer = setTimeout(() => {
          setRoleText(currentRole.slice(0, roleText.length + 1));
        }, 55);
      } else {
        // Pause at complete phrase
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, 2200);
      }
    } else {
      if (roleText.length > 0) {
        timer = setTimeout(() => {
          setRoleText(currentRole.slice(0, roleText.length - 1));
        }, 32);
      } else {
        // Completed deletion, switch to next phrase
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
        timer = setTimeout(() => {}, 280);
      }
    }

    return () => clearTimeout(timer);
  }, [roleText, isDeleting, roleIndex, prefersReducedMotion]);

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleDownloadClick = () => {
    window.open(
      "https://docs.google.com/document/d/1uVQc6Wzbl96WpFbselhxotefqf_Qdbrv/edit?usp=drivesdk&ouid=104808087192528440806&rtpof=true&sd=true",
      "_blank"
    );
  };

  return (
    <section
      id="hero"
      className="hero-layered-bg relative min-h-[96vh] flex items-center justify-center overflow-hidden pt-28 sm:pt-32 pb-16 px-4 sm:px-6"
    >
      {/* Animated Floating Blue Orbs (Behind content) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        {/* Upper-left orb */}
        <div className="floating-orb animate-orb-1 top-12 left-[-3rem] sm:left-[6%] w-64 h-64 sm:w-80 sm:h-80 opacity-70" />
        
        {/* Upper-right orb */}
        <div className="floating-orb animate-orb-2 top-16 right-[-4rem] sm:right-[8%] w-72 h-72 sm:w-96 sm:h-96 opacity-65" />
        
        {/* Middle-left orb */}
        <div className="floating-orb animate-orb-3 top-[44%] left-[-5rem] sm:left-[10%] w-56 h-56 sm:w-72 sm:h-72 opacity-60" />
        
        {/* Lower-left orb */}
        <div className="floating-orb animate-orb-4 bottom-16 left-[-2rem] sm:left-[14%] w-64 h-64 sm:w-84 sm:h-84 opacity-55" />
        
        {/* Lower-right orb */}
        <div className="floating-orb animate-orb-5 bottom-12 right-[-3rem] sm:right-[12%] w-68 h-68 sm:w-88 sm:h-88 opacity-70" />
      </div>

      {/* Subtle background tech grid */}
      <div className="absolute inset-0 opacity-[0.035] dark:opacity-[0.06] pointer-events-none z-0" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      {/* Hero Glass Content Container */}
      <div className="relative z-10 w-full max-w-3xl mx-auto">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: CALM_EASE }}
          className="glass liquid-glass hero-name-panel rounded-3xl p-6 sm:p-10 md:p-12 text-center"
        >
          {/* Status Badges */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-6">
            <div className="liquid-glass inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-strong text-xs font-medium text-foreground tracking-tight shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[#1677FF] opacity-75 animate-ping" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#1677FF]" />
              </span>
              <span>Open to internships &amp; industrial experience</span>
            </div>

            {/* Subtle secondary status/context indicator */}
            <div className="liquid-glass inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-tech-blue/10 dark:bg-tech-blue/15 border border-tech-blue/25 text-tech-blue dark:text-cyan-400 text-xs font-medium tracking-tight shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-tech-blue dark:bg-cyan-400 animate-pulse" />
              <span>Currently building KITS-EOS</span>
            </div>
          </div>

          {/* Name with Typing Animation */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-poppins font-bold text-[#14213D] dark:text-white tracking-tight mb-4 min-h-[1.2em]">
            <span>{displayedName}</span>
            {!isNameComplete && (
              <span
                className="inline-block w-[3px] h-[0.9em] bg-[#1677FF] ml-1.5 align-middle animate-pulse"
                aria-hidden="true"
              />
            )}
          </h1>

          {/* Dynamic Role Typewriter */}
          <div className="min-h-[2.2rem] flex items-center justify-center mb-6">
            <p className="text-lg sm:text-xl md:text-2xl font-semibold font-poppins text-[#1677FF] dark:text-[#3B9CFF] tracking-tight">
              <span>{roleText}</span>
              <span
                className="inline-block w-[2px] h-[1.1em] bg-[#1677FF] dark:bg-[#3B9CFF] ml-1.5 align-middle animate-pulse rounded-full"
                aria-hidden="true"
              />
            </p>
          </div>

          {/* Short Honest Description */}
          <p className="text-sm sm:text-base text-[#5F718A] dark:text-slate-300 leading-relaxed max-w-2xl mx-auto mb-6 font-normal">
            AI &amp; ML student exploring modern development through AI-assisted building,
            real-world projects, and hands-on experimentation. Currently focused on
            strengthening technical fundamentals, building meaningful products, and
            preparing for industrial experience.
          </p>

          {/* Compact technology/workflow line */}
          <div className="liquid-glass inline-flex items-center justify-center flex-wrap gap-2 text-xs font-medium text-muted-foreground/85 mb-8 px-3.5 py-1.5 rounded-xl bg-white/40 dark:bg-slate-800/40 border border-white/60 dark:border-white/10 backdrop-blur-sm shadow-xs">
            <span>C</span>
            <span className="text-muted-foreground/40">•</span>
            <span>Python</span>
            <span className="text-muted-foreground/40">•</span>
            <span>React</span>
            <span className="text-muted-foreground/40">•</span>
            <span>Supabase</span>
            <span className="text-muted-foreground/40">•</span>
            <span>AI Tools</span>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3.5 justify-center items-center">
            {/* Primary Blue Button */}
            <Button
              onClick={() => scrollToSection("projects")}
              className="w-full sm:w-auto px-6 py-2.5 bg-[#1677FF] hover:bg-[#0B3B82] text-white font-medium text-sm rounded-xl shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98]"
            >
              <Eye className="mr-2 h-4 w-4" />
              View Projects
            </Button>

            {/* Secondary Glass Button */}
            <Button
              onClick={handleDownloadClick}
              variant="outline"
              className="liquid-glass w-full sm:w-auto px-6 py-2.5 glass text-[#14213D] dark:text-white hover:text-[#1677FF] dark:hover:text-[#3B9CFF] font-medium text-sm rounded-xl border border-white/60 dark:border-white/20 hover:bg-white/60 dark:hover:bg-slate-800/60 transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98]"
            >
              <Download className="mr-2 h-4 w-4" />
              Resume
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Down arrow link to about section */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 0.6 } : { opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ delay: 1, duration: 0.5, ease: CALM_EASE }}
        className="absolute bottom-4 sm:bottom-6 left-1/2 transform -translate-x-1/2 z-10"
      >
        <Button
          variant="ghost"
          size="sm"
          className="text-muted-foreground hover:text-foreground hover:bg-transparent p-2 transition-transform hover:translate-y-0.5"
          onClick={() => scrollToSection("about")}
          aria-label="Scroll to About section"
        >
          <ChevronDown className="h-5 w-5" />
        </Button>
      </motion.div>
    </section>
  );
};

export default Hero;
