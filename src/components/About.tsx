import { useState, useRef } from "react";
import { Sparkles, Code2, Repeat, Puzzle, Target } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const CALM_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const ABOUT_PRIMARY_TEXT =
  "I'm an AI/ML student interested in turning ideas into working digital products. I use modern web technologies and AI-assisted development workflows to prototype, build, test, and deploy applications while continuously strengthening my programming and software engineering fundamentals.";

const FOCUSED_AREAS = [
  { name: "DSA", tag: "Fundamentals" },
  { name: "Python", tag: "Core Language" },
  { name: "Web Development", tag: "Full-Stack" },
  { name: "AI/ML", tag: "Core Concepts" },
  { name: "Real Projects", tag: "Applied Workflows" },
];

const traits = [
  {
    Icon: Sparkles,
    title: "Curiosity",
    body: "I ask why things work — not just how to make them work.",
  },
  {
    Icon: Code2,
    title: "Learning by building",
    body: "Concepts stick when I ship them into a real project.",
  },
  {
    Icon: Repeat,
    title: "Consistency",
    body: "Small, honest progress every week over sudden bursts.",
  },
  {
    Icon: Puzzle,
    title: "Problem-solving",
    body: "I enjoy breaking hard problems into small, testable pieces.",
  },
];

const About = () => {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [isCardHovered, setIsCardHovered] = useState(false);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-20 px-4 sm:px-6 relative overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: CALM_EASE }}
          className="text-center mb-12 sm:mb-14"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase mb-3 bg-tech-blue/10 text-tech-blue border border-tech-blue/20">
            About Me
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">About</h2>
          <p className="text-muted-foreground max-w-lg mx-auto text-sm">
            A short introduction — what I care about and how I work.
          </p>
        </motion.div>

        {/* Balanced Two-Column Layout (Desktop: Left ≈ 35%, Right ≈ 65%) */}
        <div className="grid grid-cols-1 lg:grid-cols-[35%_1fr] gap-8 lg:gap-10 items-start">
          {/* LEFT: Portrait Card (≈35%) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.6,
              delay: prefersReducedMotion ? 0 : 0.15,
              ease: CALM_EASE,
            }}
            className="flex justify-center w-full"
          >
            <div className="w-full max-w-[320px] sm:max-w-[360px] lg:max-w-none">
              <div
                onMouseEnter={() => setIsCardHovered(true)}
                onMouseLeave={() => setIsCardHovered(false)}
                className="relative overflow-hidden rounded-[24px] cursor-pointer"
                style={{
                  borderRadius: "24px",
                  overflow: "hidden",
                  border: "1px solid rgba(255, 255, 255, 0.65)",
                  boxShadow: isCardHovered
                    ? "0 28px 60px rgba(31, 38, 135, 0.22), 0 0 25px rgba(22, 119, 255, 0.15)"
                    : "0 20px 50px rgba(31, 38, 135, 0.15)",
                  background: "rgba(255, 255, 255, 0.25)",
                  backdropFilter: "blur(14px)",
                  WebkitBackdropFilter: "blur(14px)",
                  transform: isCardHovered ? "translateY(-4px) scale(1.01)" : "translateY(0) scale(1)",
                  transition: "transform 350ms ease, box-shadow 350ms ease",
                }}
              >
                <div className="relative w-full overflow-hidden">
                  <img
                    src="/prasanth-portrait.jpg"
                    alt="Prasanth Vipparla"
                    loading="lazy"
                    className="w-full h-auto block select-none transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    style={{ objectFit: "contain" }}
                  />

                  {/* Subtle blue gradient overlay at bottom */}
                  <div
                    className="absolute inset-x-0 bottom-0 h-1/2 pointer-events-none"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(5,45,110,0.55), rgba(5,45,110,0.08) 45%, transparent 70%)",
                    }}
                  />

                  {/* Elegant Glass Portrait Label */}
                  <div className="absolute bottom-3 sm:bottom-4 inset-x-3 sm:inset-x-4 pointer-events-none">
                    <div className="liquid-glass rounded-xl px-3.5 py-2.5 backdrop-blur-md bg-white/60 dark:bg-slate-900/75 border border-white/65 dark:border-white/15 shadow-sm text-left">
                      <p className="text-sm font-semibold text-slate-900 dark:text-white leading-tight">
                        Prasanth Vipparla
                      </p>
                      <p className="text-[11px] sm:text-xs text-tech-blue dark:text-cyan-300 font-medium leading-tight mt-0.5">
                        AI/ML Student • AI-Assisted Developer
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: About Content Glass Card (≈65%) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.6,
              delay: prefersReducedMotion ? 0 : 0.25,
              ease: CALM_EASE,
            }}
            className="w-full"
          >
            <div className="liquid-glass bg-card/75 dark:bg-slate-900/60 border border-border/80 rounded-2xl p-6 sm:p-8 md:p-9 shadow-sm backdrop-blur-md transition-shadow duration-300 hover:shadow-md space-y-6">
              {/* Primary Personal Bio */}
              <div>
                <p className="text-base sm:text-lg leading-relaxed text-foreground/90 font-normal">
                  {ABOUT_PRIMARY_TEXT}
                </p>
              </div>

              {/* CURRENTLY FOCUSED ON */}
              <div className="pt-2 border-t border-border/50">
                <div className="flex items-center gap-2 mb-3 text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                  <Target className="w-3.5 h-3.5 text-tech-blue" />
                  <span>Currently Focused On</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {FOCUSED_AREAS.map((item) => (
                    <div
                      key={item.name}
                      className="group flex items-center gap-2 px-3 py-1.5 rounded-lg bg-tech-blue/5 hover:bg-tech-blue/10 border border-tech-blue/20 hover:border-tech-blue/35 transition-all duration-200"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-tech-blue/70 group-hover:bg-tech-blue transition-colors" />
                      <span className="text-xs sm:text-sm font-medium text-foreground">
                        {item.name}
                      </span>
                      <span className="text-[10px] text-muted-foreground/80 font-mono hidden sm:inline">
                        • {item.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Four Value Cards */}
              <div className="pt-2 border-t border-border/50 grid sm:grid-cols-2 gap-3">
                {traits.map(({ Icon, title, body }) => (
                  <div
                    key={title}
                    className="flex items-start gap-3 p-3.5 rounded-xl border border-border/60 bg-muted/20 hover:bg-muted/40 hover:border-border transition-colors"
                  >
                    <div className="p-2 rounded-lg bg-tech-blue/10 border border-tech-blue/20 shrink-0 mt-0.5">
                      <Icon className="h-4 w-4 text-tech-blue" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">{title}</p>
                      <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">
                        {body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
