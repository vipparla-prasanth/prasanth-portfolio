import { Rocket, Sparkles, Briefcase, CheckCircle2 } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const projectExperiences = [
  {
    title: "KITS-EOS",
    period: "2026",
    role: "Project Experience",
    summary:
      "Built and deployed a centralized event management platform for college event workflows.",
    highlights: [
      "Designed and deployed a full-stack event operating system",
      "Integrated Supabase database with authentication, registrations, and QR attendance",
      "Created role-based coordinator and organizer management interfaces",
    ],
    tags: ["React", "Tailwind CSS", "Supabase", "Firebase", "Live Product"],
    Icon: Rocket,
    isCurrent: false,
  },
  {
    title: "AI-ASSISTED DEVELOPMENT",
    period: "2025 — Present",
    role: "Applied Engineering Workflow",
    summary:
      "Exploring and applying AI-assisted development workflows across web application design, implementation, debugging and deployment.",
    highlights: [
      "Accelerated prototyping, scaffolding, and responsive UI implementation using AI tooling",
      "Manual code review, debugging, security audits, and systems integration",
      "Iterative testing and deploying functional applications to production infrastructure",
    ],
    tags: ["Agentic Workflows", "Prompting", "Debugging", "Code Integration"],
    Icon: Sparkles,
    isCurrent: true,
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-20 px-4 sm:px-6 relative overflow-hidden bg-muted/20">
      <div className="max-w-4xl mx-auto">
        <AnimatedSection className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tech-blue/10 border border-tech-blue/20 text-tech-blue text-xs font-semibold uppercase tracking-wider mb-3">
            Practical Work
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3 tracking-tight">
            PROJECT EXPERIENCE
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto text-sm">
            Honest, project-based engineering experience built through real software.
          </p>
        </AnimatedSection>

        {/* Project Experience Cards */}
        <div className="space-y-5 mb-8">
          {projectExperiences.map((exp, index) => {
            const Icon = exp.Icon;
            return (
              <AnimatedSection key={exp.title} delay={index * 0.08}>
                <div className="liquid-glass bg-card/75 dark:bg-slate-900/50 border border-white/60 dark:border-white/10 rounded-2xl p-6 sm:p-7 backdrop-blur-md transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 hover:border-tech-blue/30">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-tech-blue/10 border border-tech-blue/20 text-tech-blue shrink-0">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-foreground tracking-tight">
                          {exp.title}
                        </h3>
                        <p className="text-xs text-tech-blue font-medium">{exp.role}</p>
                      </div>
                    </div>

                    <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-muted/60 border border-border/70 text-muted-foreground self-start sm:self-auto">
                      {exp.period}
                    </span>
                  </div>

                  <p className="text-sm font-medium text-foreground/90 leading-relaxed mb-4">
                    "{exp.summary}"
                  </p>

                  <ul className="space-y-2 mb-4">
                    {exp.highlights.map((h, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-xs sm:text-sm text-muted-foreground leading-normal"
                      >
                        <CheckCircle2 className="w-4 h-4 text-tech-blue shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 pt-3 border-t border-border/40">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-tech-blue/5 border border-tech-blue/20 text-xs font-medium text-foreground/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            );
          })}
        </div>

        {/* SEEKING CARD */}
        <AnimatedSection delay={0.2}>
          <div className="rounded-2xl p-6 sm:p-7 border border-tech-blue/30 bg-gradient-to-br from-tech-blue/10 via-card/80 to-transparent backdrop-blur-md shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-tech-blue/20 text-tech-blue border border-tech-blue/30">
                  <Briefcase className="w-3.5 h-3.5" />
                  SEEKING
                </div>
                <h3 className="text-base sm:text-lg font-bold text-foreground">
                  Internship / Industrial Experience
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground max-w-xl leading-relaxed">
                  Open to opportunities where I can apply my programming fundamentals, problem-solving skills, and AI-assisted workflows to real production environments while learning from senior engineers.
                </p>
              </div>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-tech-blue hover:bg-[#0B3B82] text-white text-xs sm:text-sm font-medium shadow-md shadow-blue-500/20 hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 shrink-0"
              >
                <span>Get in Touch</span>
              </a>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Experience;
