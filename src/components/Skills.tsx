import { useState, useEffect, useRef } from "react";
import {
  Terminal,
  Code2,
  Server,
  Wrench,
  Bot,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const CALM_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  Icon: React.ComponentType<{ className?: string }>;
  accentColor: string;
  iconBg: string;
  iconBorder: string;
  skills: string[];
  isHighlighted?: boolean;
  highlightBadge?: string;
}

const skillCategories: SkillCategory[] = [
  {
    id: "programming-fundamentals",
    title: "PROGRAMMING & FUNDAMENTALS",
    subtitle: "Core languages and algorithmic problem solving foundations.",
    Icon: Terminal,
    accentColor: "text-tech-blue",
    iconBg: "bg-tech-blue/10",
    iconBorder: "border-tech-blue/20",
    skills: ["C", "Python", "Data Structures", "Advanced Data Structures"],
  },
  {
    id: "web-development",
    title: "WEB DEVELOPMENT",
    subtitle: "Frontend interface engineering and responsive web standards.",
    Icon: Code2,
    accentColor: "text-tech-blue",
    iconBg: "bg-tech-blue/10",
    iconBorder: "border-tech-blue/20",
    skills: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"],
  },
  {
    id: "backend-cloud",
    title: "BACKEND & CLOUD",
    subtitle: "Relational data modeling, authentication pipelines, and cloud services.",
    Icon: Server,
    accentColor: "text-modern-teal",
    iconBg: "bg-modern-teal/10",
    iconBorder: "border-modern-teal/20",
    skills: [
      "Node.js",
      "Express.js",
      "Supabase",
      "Firebase",
      "Google Cloud Console",
    ],
  },
  {
    id: "developer-tools",
    title: "DEVELOPER TOOLS",
    subtitle: "Source control, collaboration repositories, and local editor workflows.",
    Icon: Wrench,
    accentColor: "text-foreground",
    iconBg: "bg-muted/60",
    iconBorder: "border-border",
    skills: ["Git", "GitHub", "VS Code"],
  },
  {
    id: "ai-assisted-development",
    title: "AI-ASSISTED DEVELOPMENT",
    subtitle: "Modern AI tooling used to accelerate scaffolding, debugging, and building.",
    Icon: Bot,
    accentColor: "text-tech-blue",
    iconBg: "bg-tech-blue/15",
    iconBorder: "border-tech-blue/30",
    isHighlighted: true,
    highlightBadge: "Workflow Accelerator",
    skills: [
      "ChatGPT",
      "Gemini",
      "Kimi AI",
      "Lovable",
      "Antigravity",
      "Emergent",
      "UXPilot",
    ],
  },
];

const Skills = () => {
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
      id="skills"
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
          transition={{ duration: 0.45, ease: CALM_EASE }}
          className="text-center mb-12 sm:mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tech-blue/10 border border-tech-blue/20 text-tech-blue text-xs font-semibold uppercase tracking-wider mb-3">
            Technical Foundations
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3 tracking-tight">
            SKILLS
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            Categorized technical stack and tools I actively practice and use across projects.
          </p>
        </motion.div>

        {/* Categorized Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {skillCategories.map((category, index) => {
            const IconComponent = category.Icon;
            return (
              <motion.div
                key={category.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                animate={
                  hasIntersected || prefersReducedMotion
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 18 }
                }
                transition={{
                  duration: 0.45,
                  delay: prefersReducedMotion ? 0 : index * 0.08,
                  ease: CALM_EASE,
                }}
                className={`liquid-glass group relative flex flex-col justify-between rounded-2xl p-6 transition-all duration-250 ease-out hover:-translate-y-1 ${
                  category.isHighlighted
                    ? "bg-white/50 dark:bg-slate-900/60 border border-tech-blue/35 dark:border-tech-blue/30 shadow-[0_12px_36px_rgba(37,99,235,0.12)] dark:shadow-[0_12px_36px_rgba(37,99,235,0.2)] hover:border-tech-blue/50"
                    : "bg-white/40 dark:bg-slate-900/45 border border-white/60 dark:border-white/10 shadow-[0_10px_30px_rgba(31,38,135,0.07)] dark:shadow-[0_10px_30px_rgba(0,0,0,0.35)] hover:border-tech-blue/35"
                } backdrop-blur-md`}
              >
                {/* Header */}
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3.5">
                    <div className="flex items-center gap-3">
                      <div
                        className={`p-2.5 rounded-xl ${category.iconBg} border ${category.iconBorder} transition-transform duration-200 group-hover:scale-105 shrink-0`}
                      >
                        <IconComponent
                          className={`h-4.5 w-4.5 ${category.accentColor}`}
                        />
                      </div>
                      <h3 className="font-poppins font-bold text-foreground text-sm tracking-wide leading-snug">
                        {category.title}
                      </h3>
                    </div>

                    {category.highlightBadge && (
                      <span className="shrink-0 px-2 py-0.5 rounded-full text-[10px] font-semibold tracking-wide uppercase bg-tech-blue/15 text-tech-blue border border-tech-blue/30">
                        {category.highlightBadge}
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-muted-foreground leading-relaxed mb-5 min-h-[2rem]">
                    {category.subtitle}
                  </p>
                </div>

                {/* Skill Pills (Clean, no fake percentages) */}
                <div className="flex flex-wrap gap-2 pt-2 border-t border-border/40">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center px-3 py-1.5 rounded-lg bg-muted/50 dark:bg-slate-800/50 border border-border/70 dark:border-white/10 text-xs font-medium text-foreground/90 transition-all duration-200 hover:bg-tech-blue/10 hover:border-tech-blue/40 hover:text-tech-blue hover:-translate-y-0.5"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
