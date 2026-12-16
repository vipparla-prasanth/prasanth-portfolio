import { useState, useEffect, useRef } from "react";
import { Layers, GraduationCap, Bot, Clock } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const CALM_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface StatItem {
  id: string;
  number: string;
  value: string;
  label: string;
  subtext: string;
  Icon: React.ComponentType<{ className?: string }>;
  accentColor: string;
  iconBg: string;
  iconBorder: string;
}

const statsData: StatItem[] = [
  {
    id: "major-project",
    number: "01",
    value: "KITS-EOS",
    label: "Major Project",
    subtext: "Full-stack campus event & operations platform deployed with Supabase.",
    Icon: Layers,
    accentColor: "text-tech-blue",
    iconBg: "bg-tech-blue/10",
    iconBorder: "border-tech-blue/20",
  },
  {
    id: "academic-track",
    number: "02",
    value: "AI & ML",
    label: "Academic Track",
    subtext: "Second-year B.Tech student studying core algorithms and CS foundations.",
    Icon: GraduationCap,
    accentColor: "text-tech-blue",
    iconBg: "bg-tech-blue/10",
    iconBorder: "border-tech-blue/20",
  },
  {
    id: "development-style",
    number: "03",
    value: "AI-Assisted",
    label: "Development",
    subtext: "Accelerated prototyping, code comprehension, and modern UI engineering.",
    Icon: Bot,
    accentColor: "text-modern-teal",
    iconBg: "bg-modern-teal/10",
    iconBorder: "border-modern-teal/20",
  },
  {
    id: "building-since",
    number: "04",
    value: "2025",
    label: "Building Since",
    subtext: "Continuous hands-on project shipping, testing, and tool exploration.",
    Icon: Clock,
    accentColor: "text-modern-teal",
    iconBg: "bg-modern-teal/10",
    iconBorder: "border-modern-teal/20",
  },
];

const Stats = () => {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [hasIntersected, setHasIntersected] = useState(Boolean(prefersReducedMotion));

  useEffect(() => {
    if (prefersReducedMotion) {
      setHasIntersected(true);
      return;
    }

    const currentSection = sectionRef.current;
    if (!currentSection) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setHasIntersected(true);
          observer.disconnect(); // Trigger strictly once per visit
        }
      },
      {
        threshold: 0.25,
      }
    );

    observer.observe(currentSection);

    return () => {
      observer.disconnect();
    };
  }, [prefersReducedMotion]);

  return (
    <section
      id="stats"
      ref={sectionRef}
      className="py-10 sm:py-14 px-4 sm:px-6 relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {statsData.map((item, index) => {
            const IconComponent = item.Icon;
            return (
              <motion.div
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                animate={
                  hasIntersected || prefersReducedMotion
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 18 }
                }
                transition={{
                  duration: 0.5,
                  delay: prefersReducedMotion ? 0 : index * 0.1,
                  ease: CALM_EASE,
                }}
                className="liquid-glass group relative flex flex-col justify-between rounded-2xl p-5 sm:p-6 bg-white/45 dark:bg-slate-900/50 border border-white/60 dark:border-white/10 backdrop-blur-md shadow-[0_8px_30px_rgba(31,38,135,0.06)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.3)] transition-all duration-300 hover:-translate-y-1 hover:border-tech-blue/40 hover:shadow-[0_16px_40px_rgba(22,119,255,0.12)] dark:hover:shadow-[0_16px_40px_rgba(0,0,0,0.5)]"
              >
                {/* Header: Number & Category Icon */}
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="font-mono text-xs font-semibold tracking-wider text-muted-foreground/60">
                    {item.number}
                  </span>
                  <div
                    className={`p-2 rounded-xl ${item.iconBg} border ${item.iconBorder} transition-transform duration-200 group-hover:scale-105 shrink-0`}
                  >
                    <IconComponent className={`h-4 w-4 ${item.accentColor}`} />
                  </div>
                </div>

                {/* Primary Metric Value */}
                <div className="mb-1.5">
                  <h3 className="font-poppins font-bold text-xl sm:text-2xl text-foreground tracking-tight group-hover:text-tech-blue transition-colors duration-200">
                    {item.value}
                  </h3>
                </div>

                {/* Small Uppercase Label */}
                <p className="text-[11px] font-semibold tracking-wider uppercase text-tech-blue dark:text-cyan-300 mb-2">
                  {item.label}
                </p>

                {/* Short Supporting Text */}
                <p className="text-xs text-muted-foreground leading-relaxed pt-2 border-t border-border/40">
                  {item.subtext}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Stats;
