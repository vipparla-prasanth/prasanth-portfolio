import {
  Check,
  CheckCircle2,
  ArrowRight,
  ArrowDown,
  Sparkles,
  Target,
  Terminal,
  Code2,
  Wrench,
  Boxes,
  Cpu,
  Server,
  Briefcase,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

type RoadmapStatus =
  | "COMPLETED"
  | "CURRENT"
  | "PRACTICAL"
  | "COMPLETED / PRACTICAL"
  | "NEXT"
  | "GOAL";

type TagType = "completed" | "in-progress" | "future" | "tech";

type RoadmapItem = {
  id: string;
  year: string;
  title: string;
  status: RoadmapStatus;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  tags: { label: string; type: TagType }[];
  featuredMilestone?: string;
  action?: {
    label: string;
    url: string;
  };
};

const statusConfig: Record<
  RoadmapStatus,
  {
    badgeClass: string;
    nodeBorder: string;
    nodeBg: string;
    nodeIcon: React.ComponentType<{ className?: string }>;
  }
> = {
  COMPLETED: {
    badgeClass: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/25",
    nodeBorder: "border-emerald-500/40",
    nodeBg: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    nodeIcon: Check,
  },
  CURRENT: {
    badgeClass: "bg-tech-blue/10 text-tech-blue border-tech-blue/25",
    nodeBorder: "border-tech-blue/50 shadow-md shadow-blue-500/20 ring-2 ring-tech-blue/20",
    nodeBg: "bg-tech-blue/15 text-tech-blue",
    nodeIcon: Sparkles,
  },
  PRACTICAL: {
    badgeClass: "bg-modern-teal/10 text-modern-teal border-modern-teal/25",
    nodeBorder: "border-modern-teal/40",
    nodeBg: "bg-modern-teal/10 text-modern-teal",
    nodeIcon: Wrench,
  },
  "COMPLETED / PRACTICAL": {
    badgeClass: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/25",
    nodeBorder: "border-emerald-500/50 shadow-sm shadow-emerald-500/20 ring-2 ring-emerald-500/20",
    nodeBg: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
    nodeIcon: CheckCircle2,
  },
  NEXT: {
    badgeClass: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/25",
    nodeBorder: "border-indigo-500/35",
    nodeBg: "bg-indigo-500/10 text-indigo-500 dark:text-indigo-400",
    nodeIcon: ArrowRight,
  },
  GOAL: {
    badgeClass: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/25",
    nodeBorder: "border-amber-500/40 shadow-sm shadow-amber-500/15 ring-2 ring-amber-500/15",
    nodeBg: "bg-amber-500/10 text-amber-500 dark:text-amber-400",
    nodeIcon: Target,
  },
};

const roadmapData: RoadmapItem[] = [
  {
    id: "prog-foundations",
    year: "2025",
    title: "PROGRAMMING FOUNDATIONS",
    status: "COMPLETED",
    description:
      "Started my programming journey with C and built the fundamentals needed for software development.",
    icon: Terminal,
    tags: [
      { label: "C Programming", type: "completed" },
      { label: "Programming Fundamentals", type: "completed" },
      { label: "Problem-Solving Basics", type: "completed" },
    ],
  },
  {
    id: "cs-foundations",
    year: "2026",
    title: "COMPUTER SCIENCE FOUNDATIONS",
    status: "CURRENT",
    description:
      "Strengthening core computer science fundamentals through Data Structures, Advanced Data Structures, and problem solving.",
    icon: Boxes,
    tags: [
      { label: "Data Structures", type: "completed" },
      { label: "Advanced Data Structures", type: "completed" },
      { label: "Problem Solving", type: "in-progress" },
    ],
  },
  {
    id: "web-dev",
    year: "2025 — 2026",
    title: "WEB DEVELOPMENT",
    status: "PRACTICAL",
    description:
      "Explored modern web development by building and deploying real applications.",
    icon: Code2,
    tags: [
      { label: "HTML", type: "completed" },
      { label: "CSS", type: "completed" },
      { label: "JavaScript", type: "completed" },
      { label: "React", type: "completed" },
      { label: "Tailwind CSS", type: "completed" },
      { label: "Node.js", type: "in-progress" },
      { label: "Express.js", type: "in-progress" },
    ],
  },
  {
    id: "ai-assisted-dev",
    year: "2025 — 2026",
    title: "AI-ASSISTED DEVELOPMENT",
    status: "PRACTICAL",
    description:
      "Explored how AI tools can accelerate development, design, debugging, and project workflows.",
    icon: Sparkles,
    tags: [
      { label: "AI-assisted coding", type: "completed" },
      { label: "AI-assisted UI development", type: "completed" },
      { label: "AI-assisted debugging", type: "completed" },
      { label: "AI-assisted project workflows", type: "completed" },
    ],
  },
  {
    id: "kits-eos-milestone",
    year: "2026",
    title: "BUILDING REAL PRODUCTS",
    status: "COMPLETED / PRACTICAL",
    featuredMilestone: "KITS-EOS",
    description:
      "Built and deployed KITS-EOS, a full-stack event operating system for college event management.",
    icon: CheckCircle2,
    tags: [
      { label: "React", type: "tech" },
      { label: "Tailwind CSS", type: "tech" },
      { label: "Supabase", type: "tech" },
      { label: "Firebase", type: "tech" },
    ],
    action: {
      label: "View KITS-EOS ↗",
      url: "https://kits-akshar-eos.web.app/",
    },
  },
  {
    id: "python-aiml",
    year: "NEXT",
    title: "PYTHON & AI/ML",
    status: "NEXT",
    description:
      "I know Python fundamentals and want to strengthen Python, learn its ecosystem, and progress into practical machine learning.",
    icon: Cpu,
    tags: [
      { label: "Intermediate Python", type: "future" },
      { label: "Python Libraries", type: "future" },
      { label: "Machine Learning Fundamentals", type: "future" },
      { label: "Practical ML Projects", type: "future" },
    ],
  },
  {
    id: "software-engineering",
    year: "NEXT",
    title: "SOFTWARE ENGINEERING",
    status: "NEXT",
    description:
      "Building stronger software engineering foundations for larger and more reliable applications.",
    icon: Server,
    tags: [
      { label: "Backend Development", type: "future" },
      { label: "REST APIs", type: "future" },
      { label: "Testing & Debugging", type: "future" },
      { label: "System Design Fundamentals", type: "future" },
      { label: "Security & Performance Basics", type: "future" },
      { label: "Cloud Fundamentals", type: "future" },
    ],
  },
  {
    id: "industry-readiness",
    year: "GOAL",
    title: "INDUSTRY READINESS",
    status: "GOAL",
    description:
      "Preparing to turn my project experience and technical foundations into real-world industry experience.",
    icon: Briefcase,
    tags: [
      { label: "Stronger DSA", type: "future" },
      { label: "Technical Interview Preparation", type: "future" },
      { label: "Resume & Portfolio", type: "future" },
      { label: "Internship Applications", type: "future" },
      { label: "Industrial Experience", type: "future" },
    ],
  },
];

const renderTagPrefix = (type: TagType) => {
  switch (type) {
    case "completed":
      return (
        <span className="text-emerald-500 font-bold text-xs" aria-hidden="true">
          ✓
        </span>
      );
    case "in-progress":
      return (
        <span className="text-tech-blue font-bold text-xs" aria-hidden="true">
          ↗
        </span>
      );
    case "future":
      return (
        <span className="text-indigo-400 font-bold text-xs" aria-hidden="true">
          →
        </span>
      );
    case "tech":
      return null;
  }
};

const LearningRoadmap = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="roadmap" className="py-20 px-4 sm:px-6 relative overflow-hidden">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <AnimatedSection className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tech-blue/10 border border-tech-blue/20 text-tech-blue text-xs font-semibold uppercase tracking-wider mb-3">
            Trajectory &amp; Growth
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3 tracking-tight">
            LEARNING ROADMAP
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto text-sm sm:text-base">
            Where I've been, what I'm learning, and what's next.
          </p>
        </AnimatedSection>

        {/* Chronological Vertical Timeline */}
        <div className="relative">
          {/* Subtle Vertical Spine Line */}
          <div
            aria-hidden="true"
            className="absolute left-4 sm:left-6 top-4 bottom-8 w-px bg-gradient-to-b from-emerald-500/50 via-tech-blue/40 to-indigo-500/30"
          />

          <div className="space-y-6 sm:space-y-8">
            {roadmapData.map((item, index) => {
              const cfg = statusConfig[item.status];
              const StatusIcon = cfg.nodeIcon;
              const isCurrent = item.status === "CURRENT";

              return (
                <div key={item.id}>
                  {/* Subtle Forward Horizon Divider before NEXT phase */}
                  {index === 5 && (
                    <div className="relative pl-12 sm:pl-16 py-3 my-2">
                      <div className="absolute left-4 sm:left-6 -translate-x-1/2 top-1/2 -translate-y-1/2 flex items-center justify-center">
                        <div className="h-6 w-6 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-400 flex items-center justify-center">
                          <ArrowDown className="h-3 w-3 animate-pulse" />
                        </div>
                      </div>
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold uppercase tracking-wider">
                        <span>Forward Roadmap • Next Horizons</span>
                      </div>
                    </div>
                  )}

                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.65,
                      ease: [0.22, 1, 0.36, 1],
                      delay: prefersReducedMotion ? 0 : index * 0.06,
                    }}
                    className="relative pl-12 sm:pl-16"
                  >
                    {/* Timeline Node Indicator */}
                    <div
                      aria-hidden="true"
                      className={`absolute left-4 sm:left-6 -translate-x-1/2 top-4 h-8 w-8 rounded-full border ${cfg.nodeBorder} ${cfg.nodeBg} flex items-center justify-center transition-all duration-300 backdrop-blur-md`}
                    >
                      {isCurrent ? (
                        <span className="h-2.5 w-2.5 rounded-full bg-tech-blue animate-pulse shadow-sm shadow-tech-blue" />
                      ) : (
                        <StatusIcon className="h-4 w-4" />
                      )}
                    </div>

                    {/* Glassmorphism Roadmap Card */}
                    <div className="liquid-glass bg-white/45 dark:bg-slate-900/50 border border-white/60 dark:border-white/10 rounded-2xl p-5 sm:p-6 backdrop-blur-md transition-all duration-300 hover:shadow-xl hover:border-tech-blue/40 group">
                      {/* Top Header Row: Year / Phase + Status Badge */}
                      <div className="flex items-center justify-between gap-2 mb-2.5 flex-wrap">
                        <span className="text-xs font-mono font-semibold tracking-wider text-muted-foreground uppercase">
                          {item.year}
                        </span>

                        <div className="flex items-center gap-2">
                          {item.featuredMilestone && (
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-tech-blue/15 text-tech-blue border border-tech-blue/25">
                              {item.featuredMilestone}
                            </span>
                          )}
                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold tracking-wide border ${cfg.badgeClass}`}
                          >
                            <StatusIcon className="h-3 w-3 shrink-0" />
                            <span>{item.status}</span>
                          </span>
                        </div>
                      </div>

                      {/* Title */}
                      <h3 className="text-base sm:text-lg font-bold text-foreground tracking-tight group-hover:text-tech-blue transition-colors mb-2">
                        {item.title}
                      </h3>

                      {/* Description */}
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-4">
                        {item.description}
                      </p>

                      {/* Learning Milestones / Tags */}
                      <div className="flex flex-wrap gap-2 pt-2 border-t border-border/40">
                        {item.tags.map((tag) => (
                          <span
                            key={tag.label}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-all duration-200 hover:-translate-y-0.5 ${
                              tag.type === "tech"
                                ? "bg-tech-blue/10 border border-tech-blue/25 text-tech-blue"
                                : "bg-muted/60 dark:bg-slate-800/60 border border-border/70 text-foreground/85"
                            }`}
                          >
                            {renderTagPrefix(tag.type)}
                            <span>{tag.label}</span>
                          </span>
                        ))}
                      </div>

                      {/* Action Link (KITS-EOS) */}
                      {item.action && (
                        <div className="mt-4 pt-3 border-t border-border/40 flex items-center justify-between">
                          <a
                            href={item.action.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-tech-blue hover:bg-[#0B3B82] text-white text-xs font-semibold shadow-sm shadow-blue-500/20 hover:shadow-md hover:shadow-blue-500/30 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
                          >
                            <span>{item.action.label}</span>
                          </a>
                          <span className="text-[11px] text-muted-foreground font-mono">
                            Live Project Deployment
                          </span>
                        </div>
                      )}
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LearningRoadmap;
