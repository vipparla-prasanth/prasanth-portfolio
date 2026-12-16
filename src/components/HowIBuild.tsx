import { useState, useEffect, useRef } from "react";
import {
  Target,
  Search,
  Layout,
  Bot,
  Code2,
  ShieldCheck,
  Rocket,
  RefreshCw,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const CALM_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface WorkflowStep {
  step: string;
  title: string;
  summary: string;
  Icon: React.ComponentType<{ className?: string }>;
}

const steps: WorkflowStep[] = [
  {
    step: "01",
    title: "UNDERSTAND",
    summary: "Understand the problem, requirements and users.",
    Icon: Target,
  },
  {
    step: "02",
    title: "RESEARCH",
    summary: "Research the solution, features and architecture.",
    Icon: Search,
  },
  {
    step: "03",
    title: "DESIGN",
    summary: "Create the interface, experience and interaction flow.",
    Icon: Layout,
  },
  {
    step: "04",
    title: "AI-ASSISTED BUILD",
    summary: "Use AI tools to accelerate implementation.",
    Icon: Bot,
  },
  {
    step: "05",
    title: "REVIEW & REFINE",
    summary: "Review generated code, understand it, modify it, debug it and integrate it.",
    Icon: Code2,
  },
  {
    step: "06",
    title: "TEST",
    summary: "Test workflows, edge cases and usability.",
    Icon: ShieldCheck,
  },
  {
    step: "07",
    title: "DEPLOY",
    summary: "Deploy the application and verify the live product.",
    Icon: Rocket,
  },
  {
    step: "08",
    title: "ITERATE",
    summary: "Improve based on testing, feedback and new requirements.",
    Icon: RefreshCw,
  },
];

const HowIBuild = () => {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [hasIntersected, setHasIntersected] = useState(Boolean(prefersReducedMotion));
  const [activeStep, setActiveStep] = useState<number | null>(null);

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
          observer.disconnect();
        }
      },
      {
        threshold: 0.15,
      }
    );

    observer.observe(currentSection);

    return () => {
      observer.disconnect();
    };
  }, [prefersReducedMotion]);

  return (
    <section
      id="workflow"
      ref={sectionRef}
      className="py-20 px-4 sm:px-6 relative overflow-hidden bg-muted/20"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={
            hasIntersected || prefersReducedMotion
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 16 }
          }
          transition={{ duration: 0.5, ease: CALM_EASE }}
          className="text-center mb-10 sm:mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tech-blue/10 border border-tech-blue/20 text-tech-blue text-xs font-semibold uppercase tracking-wider mb-3">
            Development Process
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3 tracking-tight">
            HOW I BUILD
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            From idea to deployed product — my AI-assisted development workflow.
          </p>
        </motion.div>

        {/* Philosophy Callout Banner */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={
            hasIntersected || prefersReducedMotion
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 14 }
          }
          transition={{ duration: 0.5, delay: prefersReducedMotion ? 0 : 0.1, ease: CALM_EASE }}
          className="liquid-glass max-w-3xl mx-auto mb-12 p-4 sm:p-5 rounded-2xl border border-white/60 dark:border-white/10 bg-white/40 dark:bg-slate-900/50 backdrop-blur-md shadow-sm text-center"
        >
          <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed font-normal">
            <span className="font-semibold text-tech-blue">Workflow Philosophy:</span> AI is a development accelerator within my workflow, while I remain involved in understanding requirements, making decisions, reviewing/modifying code, integrating systems, testing and iterating.
          </p>
        </motion.div>

        {/* DESKTOP TIMELINE (Horizontal Connected Flow Grid) */}
        <div className="hidden lg:block relative">
          {/* Subtle animated connecting line behind the cards */}
          <div
            className="absolute top-[38px] left-[4%] right-[4%] h-[2px] bg-gradient-to-r from-tech-blue/20 via-tech-blue/50 to-tech-blue/20 -z-0 pointer-events-none"
            aria-hidden="true"
          />

          <div className="grid grid-cols-4 gap-5">
            {steps.map((item, index) => {
              const IconComponent = item.Icon;
              const isHovered = activeStep === index;

              return (
                <motion.div
                  key={item.step}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                  animate={
                    hasIntersected || prefersReducedMotion
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 20 }
                  }
                  transition={{
                    duration: 0.45,
                    delay: prefersReducedMotion ? 0 : index * 0.06,
                    ease: CALM_EASE,
                  }}
                  onMouseEnter={() => setActiveStep(index)}
                  onMouseLeave={() => setActiveStep(null)}
                  className={`group relative flex flex-col justify-between rounded-2xl p-5 border transition-all duration-300 ease-out hover:-translate-y-1 ${
                    isHovered
                      ? "border-tech-blue/50 bg-white/60 dark:bg-slate-900/70 shadow-[0_16px_40px_rgba(22,119,255,0.15)] dark:shadow-[0_16px_40px_rgba(22,119,255,0.25)]"
                      : "border-white/60 dark:border-white/10 bg-white/40 dark:bg-slate-900/45 shadow-[0_8px_30px_rgba(31,38,135,0.06)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.3)]"
                  } backdrop-blur-md min-h-[170px]`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-md bg-tech-blue/10 text-tech-blue border border-tech-blue/20">
                        {item.step}
                      </span>
                      <div className="p-2 rounded-xl bg-tech-blue/10 border border-tech-blue/20 group-hover:scale-105 transition-transform duration-200">
                        <IconComponent className="h-4 w-4 text-tech-blue" />
                      </div>
                    </div>

                    <h3 className="font-poppins font-bold text-sm text-foreground tracking-wide uppercase mb-2">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-xs text-muted-foreground leading-relaxed pt-2 border-t border-border/40">
                    {item.summary}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* MOBILE & TABLET TIMELINE (Vertical Connected Timeline) */}
        <div className="lg:hidden relative pl-6 sm:pl-8 border-l-2 border-tech-blue/30 ml-3 sm:ml-4 space-y-6">
          {steps.map((item, index) => {
            const IconComponent = item.Icon;
            return (
              <motion.div
                key={item.step}
                initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
                animate={
                  hasIntersected || prefersReducedMotion
                    ? { opacity: 1, x: 0 }
                    : { opacity: 0, x: -16 }
                }
                transition={{
                  duration: 0.45,
                  delay: prefersReducedMotion ? 0 : index * 0.06,
                  ease: CALM_EASE,
                }}
                className="relative group"
              >
                {/* Timeline Node on Left Line */}
                <div className="absolute -left-[31px] sm:-left-[39px] top-4 h-6 w-6 rounded-full bg-background border-2 border-tech-blue flex items-center justify-center shadow-sm">
                  <span className="text-[9px] font-bold font-mono text-tech-blue">
                    {item.step}
                  </span>
                </div>

                {/* Step Card */}
                <div className="liquid-glass rounded-2xl p-5 border border-white/60 dark:border-white/10 bg-white/45 dark:bg-slate-900/50 backdrop-blur-md shadow-sm transition-all duration-300 hover:border-tech-blue/40">
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <h3 className="font-poppins font-bold text-sm text-foreground tracking-wide uppercase">
                      {item.title}
                    </h3>
                    <div className="p-1.5 rounded-lg bg-tech-blue/10 border border-tech-blue/20">
                      <IconComponent className="h-3.5 w-3.5 text-tech-blue" />
                    </div>
                  </div>

                  <p className="text-xs text-muted-foreground leading-relaxed pt-2 border-t border-border/40">
                    {item.summary}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowIBuild;
