import { Award, CheckCircle, ExternalLink, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import AnimatedSection from "./AnimatedSection";

const achievements = [
  {
    title: "AI & ML Certification",
    issuer: "Pantech.ai",
    description:
      "Foundational certification in Artificial Intelligence and Machine Learning covering core concepts and practical applications.",
    date: "2024",
    type: "Professional",
    link: "https://drive.google.com/file/d/1Xu2lUqAdAxpHG0neQ25rmwSkwj96at-D/view?usp=drivesdk",
    hasLink: true,
  },
  {
    title: "MS Word Mastery",
    issuer: "Mindluster",
    description:
      "Complete mastery certification in Microsoft Word — advanced formatting, document creation, and productivity features.",
    date: "2024",
    type: "Technical",
    link: "https://drive.google.com/file/d/1O2169AK16Ir6kRBEyCy9cLn__AOGqYOh/view?usp=drivesdk",
    hasLink: true,
  },
  {
    title: "C Programming",
    issuer: "College – Syllabus Based",
    description:
      "Academic certification covering C fundamentals: loops, conditions, functions, pointers, and dynamic memory allocation.",
    date: "2025",
    type: "Academic",
    link: "",
    hasLink: false,
  },
];

const Achievements = () => {
  return (
    <section id="achievements" className="py-20 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">Certifications</h2>
          <p className="text-muted-foreground max-w-lg mx-auto text-sm">
            Courses I've completed along the way.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-4">
          {achievements.map((a, index) => (
            <AnimatedSection key={a.title} delay={index * 0.06}>
              <div className="liquid-glass group h-full flex flex-col bg-card/60 dark:bg-slate-900/50 border border-white/70 dark:border-white/10 rounded-xl p-5 backdrop-blur-xl transition-all duration-300 hover:shadow-md hover:-translate-y-1 hover:border-white/80 dark:hover:border-white/20 relative overflow-hidden">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-tech-blue/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="flex items-start gap-3 mb-3">
                  <div className="p-2 rounded-lg bg-tech-blue/10 border border-tech-blue/20 transition-transform duration-300 group-hover:scale-105">
                    <Award className="h-4 w-4 text-tech-blue" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-foreground leading-tight">{a.title}</h3>
                    <p className="text-xs text-tech-blue mt-0.5">{a.issuer}</p>
                  </div>
                </div>

                {/* Certificate placeholder ribbon */}
                <div className="mb-3 h-16 rounded-lg border border-dashed border-border bg-gradient-to-br from-tech-blue/5 to-modern-teal/5 flex items-center justify-center">
                  <Award className="h-6 w-6 text-muted-foreground/40" />
                </div>

                <div className="flex items-center gap-1.5 mb-3">
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-muted text-muted-foreground border border-border/60">
                    {a.date}
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-modern-teal/10 border border-modern-teal/20 text-modern-teal">
                    {a.type}
                  </span>
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed flex-grow">{a.description}</p>

                <div className="flex items-center justify-between mt-4 pt-3 border-t border-border/60">
                  <div className="flex items-center gap-1 text-modern-teal text-xs">
                    <CheckCircle className="h-3.5 w-3.5" />
                    <span className="font-medium">Verified</span>
                  </div>
                  {a.hasLink ? (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-7 text-xs text-tech-blue hover:text-tech-blue hover:bg-tech-blue/10"
                      onClick={() => window.open(a.link, "_blank")}
                    >
                      View
                      <ExternalLink className="h-3 w-3 ml-1" />
                    </Button>
                  ) : (
                    <div className="flex items-center text-muted-foreground text-[11px]">
                      <Lock className="h-3 w-3 mr-1" />
                      On request
                    </div>
                  )}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
