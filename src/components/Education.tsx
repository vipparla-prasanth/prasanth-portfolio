import { GraduationCap, Calendar, BookOpen } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const primaryRelevantLearning = [
  "Programming",
  "Data Structures",
  "Advanced Data Structures",
  "AI/ML",
  "Web Development",
];

const education = [
  {
    degree: "B.Tech — Artificial Intelligence & Machine Learning",
    institution: "KITS Akshar Institute of Technology",
    location: "Guntur, Andhra Pradesh",
    period: "2025 — Present",
    status: "Pursuing",
    grade: "",
    description:
      "Focusing on computer science fundamentals, algorithmic problem solving, and modern web application development alongside AI/ML concepts.",
    relevantLearning: primaryRelevantLearning,
  },
  {
    degree: "Intermediate (MPC)",
    institution: "NRI Arts and Sciences Jr. College",
    location: "Guntur, Andhra Pradesh",
    period: "2023 – 2025",
    status: "Completed",
    grade: "81%",
    description:
      "Mathematics, Physics, and Chemistry foundation with consistent academic performance.",
    relevantLearning: null,
  },
  {
    degree: "Secondary Education",
    institution: "Bharatiya Vidya Bhavan's Vidyashram",
    location: "Guntur, Andhra Pradesh",
    period: "2011 – 2023",
    status: "Completed",
    grade: "61%",
    description:
      "Built a foundation in core subjects and discovered an early passion for technology and computing.",
    relevantLearning: null,
  },
];

const Education = () => {
  return (
    <section id="education" className="py-20 px-4 sm:px-6 relative overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <AnimatedSection className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tech-blue/10 border border-tech-blue/20 text-tech-blue text-xs font-semibold uppercase tracking-wider mb-3">
            Academic Background
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3 tracking-tight">
            EDUCATION
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto text-sm">
            Formal academics and foundational learning track.
          </p>
        </AnimatedSection>

        <div className="space-y-4">
          {education.map((edu, index) => (
            <AnimatedSection key={index} delay={index * 0.06}>
              <div className="liquid-glass bg-card/75 dark:bg-slate-900/50 border border-white/60 dark:border-white/10 rounded-2xl p-5 md:p-6 backdrop-blur-md transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 hover:border-tech-blue/30">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base md:text-lg font-bold text-foreground mb-1">
                      {edu.degree}
                    </h3>
                    <p className="text-sm text-tech-blue font-medium">{edu.institution}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{edu.location}</p>
                  </div>
                  <div className="flex flex-wrap md:flex-col md:items-end gap-2 shrink-0">
                    <div className="inline-flex items-center gap-1.5 text-xs text-muted-foreground bg-muted/60 border border-border/60 px-2.5 py-1 rounded-full">
                      <Calendar className="h-3 w-3" />
                      {edu.period}
                    </div>
                    {edu.grade && (
                      <div className="inline-flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full font-medium">
                        {edu.grade}
                      </div>
                    )}
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${
                        edu.status === "Pursuing"
                          ? "bg-tech-blue/10 border-tech-blue/20 text-tech-blue"
                          : "bg-muted text-muted-foreground border-border"
                      }`}
                    >
                      {edu.status}
                    </span>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed mt-3">
                  {edu.description}
                </p>

                {/* Relevant Learning Chips */}
                {edu.relevantLearning && (
                  <div className="mt-4 pt-3.5 border-t border-border/50">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-foreground/80 mb-2 uppercase tracking-wide">
                      <BookOpen className="w-3.5 h-3.5 text-tech-blue" />
                      <span>Relevant Learning</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {edu.relevantLearning.map((item) => (
                        <span
                          key={item}
                          className="px-2.5 py-1 rounded-lg bg-tech-blue/5 border border-tech-blue/20 text-xs font-medium text-foreground/90 hover:bg-tech-blue/10 transition-colors"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.2} className="text-center mt-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 border border-border/80 rounded-full bg-card/60 backdrop-blur-md text-xs text-muted-foreground">
            <GraduationCap className="h-3.5 w-3.5 text-tech-blue" />
            Continuous Learner &amp; Student Builder
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Education;
