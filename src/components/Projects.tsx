import { useState } from "react";
import {
  Calendar,
  Globe,
  ArrowUpRight,
  QrCode,
  Users,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Layers,
  Laptop,
  BookOpen,
  Server,
  Code,
  ExternalLink,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

type Project = {
  title: string;
  status: "live-deployed" | "live";
  statusLabel: string;
  description: string;
  stack: string[];
  Icon: typeof Globe;
  accent: "blue" | "teal";
  visual: "kits-eos" | "portfolio";
  actionType: "link" | "scroll";
  actionUrl?: string;
  actionText: string;
  hasCaseStudy?: boolean;
};

const projects: Project[] = [
  {
    title: "KITS-EOS",
    status: "live-deployed",
    statusLabel: "LIVE & DEPLOYED",
    description:
      "A centralized event operating system for managing college events and related workflows — uniting authentication, organizer dashboards, QR attendance, registrations, and role-based permissions.",
    stack: ["React", "Tailwind CSS", "Supabase", "Firebase"],
    Icon: Calendar,
    accent: "blue",
    visual: "kits-eos",
    actionType: "link",
    actionUrl: "https://kits-akshar-eos.web.app/",
    actionText: "Visit Live ↗",
    hasCaseStudy: true,
  },
  {
    title: "Portfolio Website",
    status: "live",
    statusLabel: "LIVE",
    description:
      "A personal developer portfolio built with React and Tailwind CSS featuring liquid glassmorphism, responsive architecture, smooth motion, and a focused showcase of real work.",
    stack: ["React", "Tailwind CSS", "Framer Motion"],
    Icon: Globe,
    accent: "teal",
    visual: "portfolio",
    actionType: "scroll",
    actionText: "You're here ↗",
    hasCaseStudy: false,
  },
];

const KitsEosVisual = () => (
  <div className="relative h-48 rounded-xl overflow-hidden border border-white/60 dark:border-white/10 shadow-inner">
    <img
      src="/kits-eos-preview.png"
      alt="KITS Akshar Institute of Technology event operations system homepage"
      className="h-full w-full bg-white object-contain"
      loading="lazy"
    />
  </div>
);

// Clean representation of the current portfolio UI
const PortfolioVisual = () => (
  <div className="relative h-48 rounded-xl border border-white/40 dark:border-white/10 overflow-hidden bg-gradient-to-br from-slate-900/90 via-[#0B1528] to-modern-teal/20 p-4 flex flex-col justify-between shadow-inner">
    <div
      className="absolute inset-0 opacity-20 pointer-events-none"
      style={{
        backgroundImage:
          "radial-gradient(circle at 1px 1px, hsl(var(--foreground) / 0.2) 1px, transparent 0)",
        backgroundSize: "16px 16px",
      }}
    />
    <div className="absolute -top-10 -right-10 w-36 h-36 rounded-full bg-cyan-500/20 blur-2xl pointer-events-none" />
    <div className="absolute -bottom-10 -left-10 w-28 h-28 rounded-full bg-tech-blue/15 blur-2xl pointer-events-none" />

    {/* Header Strip */}
    <div className="relative z-10 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="p-1.5 rounded-lg bg-modern-teal/20 border border-modern-teal/30 text-modern-teal">
          <Globe className="h-3.5 w-3.5" />
        </div>
        <div>
          <span className="text-xs font-bold tracking-wider text-white font-poppins uppercase">
            PORTFOLIO
          </span>
          <span className="hidden sm:inline-block text-[11px] text-slate-300 ml-1.5 font-normal">
            • Personal Portfolio &amp; Showcase
          </span>
        </div>
      </div>
      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-400 text-[10px] font-semibold tracking-wider uppercase">
        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
        LIVE
      </span>
    </div>

    {/* Intentional Live Experience Highlight */}
    <div className="relative z-10 my-auto py-2">
      <div className="flex items-center justify-center mb-2.5">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-white text-xs font-medium shadow-sm">
          <Sparkles className="h-3.5 w-3.5 text-cyan-400 animate-pulse" />
          <span>You're viewing it right now.</span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div className="flex items-center gap-2 p-2 rounded-lg bg-white/5 border border-white/10 backdrop-blur-sm text-slate-200">
          <Layers className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
          <span className="truncate text-[11px] font-medium">Liquid Glassmorphism</span>
        </div>
        <div className="flex items-center gap-2 p-2 rounded-lg bg-white/5 border border-white/10 backdrop-blur-sm text-slate-200">
          <Laptop className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
          <span className="truncate text-[11px] font-medium">Responsive Layout</span>
        </div>
      </div>
    </div>

    {/* Bottom Session Indicator */}
    <div className="relative z-10 flex items-center justify-between pt-2 border-t border-white/10">
      <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-300">
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
        <span>Active Visitor Session</span>
      </div>
      <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
        Current Portfolio
      </span>
    </div>
  </div>
);

// Individual Project Card with subtle 3D parallax tilt (max 2.5 degrees)
const ProjectCard = ({
  project,
  onOpenCaseStudy,
}: {
  project: Project;
  onOpenCaseStudy: () => void;
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    setTilt({
      x: -y * 4.5,
      y: x * 4.5,
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  const Icon = project.Icon;

  return (
    <div
      style={{ perspective: "1000px" }}
      className="h-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        animate={{
          rotateX: tilt.x,
          rotateY: tilt.y,
          y: isHovered ? -4 : 0,
        }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 25,
          mass: 0.5,
        }}
        style={{ transformStyle: "preserve-3d" }}
        className="liquid-glass h-full bg-white/45 dark:bg-slate-900/50 border border-white/60 dark:border-white/10 rounded-2xl p-6 transition-colors duration-300 hover:shadow-xl hover:border-tech-blue/40 backdrop-blur-md group flex flex-col justify-between"
      >
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <div className="flex items-start justify-between gap-2 mb-4">
            <div className="flex items-center gap-3">
              <div
                className={`p-2.5 rounded-xl border ${
                  project.accent === "blue"
                    ? "bg-tech-blue/10 border-tech-blue/20"
                    : "bg-modern-teal/10 border-modern-teal/20"
                } transition-transform duration-200 group-hover:scale-105`}
              >
                <Icon
                  className={`h-5 w-5 ${
                    project.accent === "blue" ? "text-tech-blue" : "text-modern-teal"
                  }`}
                />
              </div>
              <h3 className="text-lg font-bold text-foreground tracking-tight group-hover:text-tech-blue transition-colors">
                {project.title}
              </h3>
            </div>

            {/* Status Indicator */}
            {project.status === "live-deployed" ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wide bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25 shrink-0">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                {project.statusLabel}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wide bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/25 shrink-0">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-500 animate-pulse" />
                {project.statusLabel}
              </span>
            )}
          </div>

          {/* Clean Product Visual */}
          <div className="mb-4 overflow-hidden rounded-xl">
            <div className="transition-transform duration-500 ease-out group-hover:scale-[1.01]">
              {project.visual === "kits-eos" ? (
                <KitsEosVisual />
              ) : (
                <PortfolioVisual />
              )}
            </div>
          </div>

          {/* Description */}
          <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
            {project.description}
          </p>
        </div>

        {/* Bottom Section: Technology Chips + Action Buttons */}
        <div className="mt-auto pt-3 border-t border-border/40 space-y-3">
          <div className="flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <span
                key={s}
                className="px-2.5 py-1 rounded-md bg-muted/60 border border-border/70 text-xs font-medium text-foreground/80 transition-all duration-200 hover:-translate-y-0.5 hover:border-tech-blue/40 hover:bg-tech-blue/10 hover:text-tech-blue"
              >
                {s}
              </span>
            ))}
          </div>

          {/* Action Row */}
          {project.hasCaseStudy ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={onOpenCaseStudy}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-tech-blue/40 bg-tech-blue/10 hover:bg-tech-blue/20 text-tech-blue text-xs font-semibold tracking-wide transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] w-full"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Explore Case Study →</span>
              </button>

              <a
                href={project.actionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-tech-blue hover:bg-[#0B3B82] text-white text-xs font-medium shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] w-full"
              >
                <span>{project.actionText}</span>
              </a>
            </div>
          ) : (
            <div className="pt-1">
              <button
                type="button"
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl glass text-foreground hover:text-tech-blue border border-white/60 dark:border-white/10 hover:bg-white/60 dark:hover:bg-slate-800/60 text-xs sm:text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] w-full"
              >
                <span>{project.actionText}</span>
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

// Case Study Modal Component
const KitsEosCaseStudyModal = ({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="liquid-glass max-w-3xl max-h-[88vh] overflow-y-auto p-6 sm:p-8 bg-white/85 dark:bg-neutral-950/85 border border-white/80 dark:border-white/10 text-foreground backdrop-blur-2xl shadow-2xl rounded-2xl">
        <DialogHeader className="space-y-3 pb-4 border-b border-border/60 dark:border-white/10 text-left">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-tech-blue/20 border border-tech-blue/40 text-tech-blue text-[11px] font-semibold tracking-wider uppercase">
              Project Case Study
            </div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[11px] font-semibold tracking-wider uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              LIVE &amp; DEPLOYED
            </span>
          </div>

          <DialogTitle className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground font-poppins flex items-center gap-3">
            <span>KITS-EOS</span>
          </DialogTitle>
          <DialogDescription className="text-sm sm:text-base text-muted-foreground">
            A centralized event operating system designed for managing college events and related workflows.
          </DialogDescription>
        </DialogHeader>

        {/* Modal Body Content */}
        <div className="space-y-6 pt-4 text-sm leading-relaxed text-muted-foreground">
          {/* PROBLEM */}
          <div className="liquid-glass p-4 sm:p-5 rounded-xl bg-white/55 dark:bg-white/[0.04] border border-white/70 dark:border-white/10 backdrop-blur-md space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-rose-400">
              <span className="w-2 h-2 rounded-full bg-rose-400" />
              Problem
            </div>
            <p className="text-foreground/90">
              College event management frequently becomes fragmented across disconnected spreadsheets, chat message groups, screenshot payment confirmations, and manual attendance checklists. This fragmentation causes duplicate records, bottlenecked on-spot entry queues, missing attendee data, and heavy coordination overhead for student teams and faculty.
            </p>
          </div>

          {/* APPROACH */}
          <div className="liquid-glass p-4 sm:p-5 rounded-xl bg-white/55 dark:bg-white/[0.04] border border-white/70 dark:border-white/10 backdrop-blur-md space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-tech-blue">
              <span className="w-2 h-2 rounded-full bg-tech-blue" />
              Approach
            </div>
            <p className="text-foreground/90">
              Build a centralized, reliable event operating system that unifies every phase of college event execution under one roof — from student registrations and secure authentication to organizer dashboards, QR-based check-ins, and role-based permissions.
            </p>
          </div>

          {/* BUILT (Verified Features) */}
          <div className="liquid-glass p-4 sm:p-5 rounded-xl bg-white/55 dark:bg-white/[0.04] border border-white/70 dark:border-white/10 backdrop-blur-md space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              Features Built
            </div>
            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-lg bg-white/45 dark:bg-white/[0.04] border border-white/60 dark:border-white/10 backdrop-blur-sm space-y-1">
                <p className="font-semibold text-foreground flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-tech-blue" />
                  Event Management
                </p>
                <p className="text-muted-foreground">
                  Full lifecycle management for publishing, updating, and coordinating college events.
                </p>
              </div>
              <div className="p-3 rounded-lg bg-white/45 dark:bg-white/[0.04] border border-white/60 dark:border-white/10 backdrop-blur-sm space-y-1">
                <p className="font-semibold text-foreground flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-tech-blue" />
                  Registration
                </p>
                <p className="text-muted-foreground">
                  Streamlined participant sign-up pipeline with automated tracking and verification.
                </p>
              </div>
              <div className="p-3 rounded-lg bg-white/45 dark:bg-white/[0.04] border border-white/60 dark:border-white/10 backdrop-blur-sm space-y-1">
                <p className="font-semibold text-foreground flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-tech-blue" />
                  Authentication
                </p>
                <p className="text-muted-foreground">
                  Secure access control for students, organizers, and event administrators.
                </p>
              </div>
              <div className="p-3 rounded-lg bg-white/45 dark:bg-white/[0.04] border border-white/60 dark:border-white/10 backdrop-blur-sm space-y-1">
                <p className="font-semibold text-foreground flex items-center gap-1.5">
                  <QrCode className="w-3.5 h-3.5 text-tech-blue" />
                  QR Attendance
                </p>
                <p className="text-muted-foreground">
                  Instant real-time attendee check-in via camera scanning to prevent duplicate entries.
                </p>
              </div>
              <div className="p-3 rounded-lg bg-white/45 dark:bg-white/[0.04] border border-white/60 dark:border-white/10 backdrop-blur-sm space-y-1">
                <p className="font-semibold text-foreground flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-tech-blue" />
                  Role-Based Workflows
                </p>
                <p className="text-muted-foreground">
                  Granular permissions separating student attendees from coordinators and admins.
                </p>
              </div>
              <div className="p-3 rounded-lg bg-white/45 dark:bg-white/[0.04] border border-white/60 dark:border-white/10 backdrop-blur-sm space-y-1">
                <p className="font-semibold text-foreground flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-tech-blue" />
                  Organizer / Coordinator Workflows
                </p>
                <p className="text-muted-foreground">
                  Dedicated control panels to monitor live attendance turnout and participant rosters.
                </p>
              </div>
            </div>
          </div>

          {/* TECHNOLOGY & ARCHITECTURE */}
          <div className="liquid-glass p-4 sm:p-5 rounded-xl bg-white/55 dark:bg-white/[0.04] border border-white/70 dark:border-white/10 backdrop-blur-md space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-cyan-400">
              <Code className="w-3.5 h-3.5 text-cyan-400" />
              Technology Stack
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <div className="p-2.5 rounded-lg bg-white/45 dark:bg-white/[0.04] border border-white/60 dark:border-white/10 backdrop-blur-sm text-center">
                <p className="font-semibold text-foreground text-xs">React</p>
                <p className="text-[10px] text-muted-foreground mt-0.5">Frontend Client</p>
              </div>
              <div className="p-2.5 rounded-lg bg-white/45 dark:bg-white/[0.04] border border-white/60 dark:border-white/10 backdrop-blur-sm text-center">
                <p className="font-semibold text-foreground text-xs">Tailwind CSS</p>
                <p className="text-[10px] text-muted-foreground mt-0.5">Responsive UI</p>
              </div>
              <div className="p-2.5 rounded-lg bg-white/45 dark:bg-white/[0.04] border border-white/60 dark:border-white/10 backdrop-blur-sm text-center">
                <p className="font-semibold text-foreground text-xs">Supabase</p>
                <p className="text-[10px] text-muted-foreground mt-0.5">Database &amp; Schema</p>
              </div>
              <div className="p-2.5 rounded-lg bg-white/45 dark:bg-white/[0.04] border border-white/60 dark:border-white/10 backdrop-blur-sm text-center">
                <p className="font-semibold text-foreground text-xs">Firebase</p>
                <p className="text-[10px] text-muted-foreground mt-0.5">Auth &amp; Hosting</p>
              </div>
            </div>
          </div>

          {/* DEPLOYMENT */}
          <div className="p-4 sm:p-5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-emerald-400">
                <Server className="w-3.5 h-3.5" />
                Live Deployment
              </div>
              <p className="text-xs text-foreground/90 font-mono">
                https://kits-akshar-eos.web.app/
              </p>
              <p className="text-[11px] text-muted-foreground">
                Publicly deployed and accessible on Firebase Hosting infrastructure.
              </p>
            </div>

            <a
              href="https://kits-akshar-eos.web.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-semibold text-xs tracking-wide shadow-md transition-all duration-200 hover:-translate-y-0.5 shrink-0"
            >
              <span>Visit Live ↗</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

const Projects = () => {
  const [caseStudyOpen, setCaseStudyOpen] = useState(false);

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 relative overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <AnimatedSection className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tech-blue/10 border border-tech-blue/20 text-tech-blue text-xs font-semibold uppercase tracking-wider mb-3">
            Featured Works
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3 tracking-tight">
            FEATURED PROJECTS
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto text-sm">
            Projects I've built, deployed, and continue to improve.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-5">
          {projects.map((p, index) => (
            <AnimatedSection key={p.title} delay={index * 0.08}>
              <ProjectCard
                project={p}
                onOpenCaseStudy={() => setCaseStudyOpen(true)}
              />
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.2} className="mt-8">
          <div className="text-center p-5 border border-dashed border-border rounded-xl bg-muted/30">
            <p className="text-sm text-muted-foreground">
              More projects on the way — see my{" "}
              <a
                href="#roadmap"
                className="text-tech-blue hover:underline underline-offset-4 font-medium"
              >
                learning roadmap
              </a>{" "}
              for what's next.
            </p>
          </div>
        </AnimatedSection>
      </div>

      {/* Case Study Modal */}
      <KitsEosCaseStudyModal
        open={caseStudyOpen}
        onOpenChange={setCaseStudyOpen}
      />
    </section>
  );
};

export default Projects;
