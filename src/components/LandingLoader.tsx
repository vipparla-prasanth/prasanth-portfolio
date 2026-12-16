import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const CALM_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const WELCOME_WORD = "WELCOME";

type LoaderPhase =
  | "loading"
  | "complete"
  | "cursor"
  | "welcome"
  | "expanding"
  | "revealing"
  | "done";

// Precise progress-to-status mapping
const getLoadingStatus = (pct: number): string => {
  if (pct >= 100) return "READY";
  if (pct >= 91) return "ALMOST READY";
  if (pct >= 71) return "BUILDING INTERFACE";
  if (pct >= 46) return "PREPARING EXPERIENCE";
  if (pct >= 21) return "LOADING PROJECTS";
  return "INITIALIZING PORTFOLIO";
};

// Milestones ensuring every status message is comfortably readable for 1.1 - 1.4 seconds
const PROGRESS_MILESTONES = [
  { t: 0, pct: 0 },
  { t: 1300, pct: 20 },
  { t: 2700, pct: 45 },
  { t: 4100, pct: 70 },
  { t: 5200, pct: 90 },
  { t: 5800, pct: 100 },
];

const LandingLoader = () => {
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<LoaderPhase>("loading");
  const [progress, setProgress] = useState(0);
  const [typedWelcome, setTypedWelcome] = useState("");
  const [cursorVisible, setCursorVisible] = useState(true);

  // If prefers-reduced-motion is true, finish immediately with minimal fade
  useEffect(() => {
    if (prefersReducedMotion) {
      const timer = setTimeout(() => {
        setPhase("done");
      }, 250);
      return () => clearTimeout(timer);
    }
  }, [prefersReducedMotion]);

  // Smooth, readable progress calculation (0% -> 100% across ~5.8 seconds)
  useEffect(() => {
    if (prefersReducedMotion) return;

    const startTime = performance.now();
    const totalDuration = 5800; // 5.8s for slow, intentional progress

    let frameId: number;

    const updateProgress = (currentTime: number) => {
      const elapsed = currentTime - startTime;

      if (elapsed >= totalDuration) {
        setProgress(100);
        // 100% HOLD: hold "LOADING... 100%" and "READY" for 1.1s so user clearly perceives it
        setTimeout(() => {
          setPhase("complete");
        }, 1100);
        return;
      }

      // Find current milestone segment
      let segmentIndex = 0;
      for (let i = 0; i < PROGRESS_MILESTONES.length - 1; i++) {
        if (elapsed >= PROGRESS_MILESTONES[i].t && elapsed <= PROGRESS_MILESTONES[i + 1].t) {
          segmentIndex = i;
          break;
        }
      }

      const currentMilestone = PROGRESS_MILESTONES[segmentIndex];
      const nextMilestone = PROGRESS_MILESTONES[segmentIndex + 1];

      const segmentDuration = nextMilestone.t - currentMilestone.t;
      const segmentElapsed = elapsed - currentMilestone.t;
      const rawRatio = Math.min(Math.max(segmentElapsed / segmentDuration, 0), 1);

      // Smooth sine easing within the segment
      const easedRatio = 0.5 - 0.5 * Math.cos(rawRatio * Math.PI);
      const calculatedPct = currentMilestone.pct + easedRatio * (nextMilestone.pct - currentMilestone.pct);

      setProgress(Math.min(Math.round(calculatedPct), 99));
      frameId = requestAnimationFrame(updateProgress);
    };

    frameId = requestAnimationFrame(updateProgress);

    // Guaranteed safety fallback timeout: loader never gets permanently stuck
    const fallbackTimeout = setTimeout(() => {
      setProgress(100);
      setPhase("done");
    }, 18000);

    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(fallbackTimeout);
    };
  }, [prefersReducedMotion]);

  // Cinematic sequence state machine with intentional, calm pacing
  useEffect(() => {
    if (prefersReducedMotion) return;

    if (phase === "complete") {
      // Transition from 100% / READY into blinking cursor: 450ms smooth transition
      const t1 = setTimeout(() => {
        setPhase("cursor");
      }, 450);
      return () => clearTimeout(t1);
    }

    if (phase === "cursor") {
      // Let the cursor blink 2-3 times (~1100ms at 450ms interval) before typing WELCOME
      const t2 = setTimeout(() => {
        setPhase("welcome");
      }, 1100);
      return () => clearTimeout(t2);
    }

    if (phase === "welcome") {
      // Type "WELCOME" character by character: 200ms per character (~1.4s total)
      let index = 0;
      const typeInterval = setInterval(() => {
        index++;
        setTypedWelcome(WELCOME_WORD.slice(0, index));
        if (index >= WELCOME_WORD.length) {
          clearInterval(typeInterval);
          // WELCOME HOLD: hold "WELCOME|" on screen for 1050ms before expanding
          setTimeout(() => {
            setPhase("expanding");
          }, 1050);
        }
      }, 200);

      return () => clearInterval(typeInterval);
    }

    if (phase === "expanding") {
      // Loading pill expands into full-screen transition over 1.5s using CALM_EASE
      const t3 = setTimeout(() => {
        setPhase("revealing");
      }, 1500);
      return () => clearTimeout(t3);
    }

    if (phase === "revealing") {
      // Full-screen glass layer fades out gently over 1150ms, revealing Hero underneath
      const t4 = setTimeout(() => {
        setPhase("done");
      }, 1150);
      return () => clearTimeout(t4);
    }
  }, [phase, prefersReducedMotion]);

  // Calm cursor blink interval (~450ms on / off)
  useEffect(() => {
    if (phase === "cursor" || phase === "welcome") {
      const blink = setInterval(() => {
        setCursorVisible((v) => !v);
      }, 450);
      return () => clearInterval(blink);
    }
  }, [phase]);

  if (phase === "done") return null;

  const isExpanding = phase === "expanding" || phase === "revealing";
  const statusText = getLoadingStatus(progress);

  return (
    <AnimatePresence>
      <motion.div
        key="landing-loader-root"
        initial={{ opacity: 1 }}
        animate={{ opacity: phase === "revealing" ? 0 : 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1.15, ease: CALM_EASE }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-[#f8fbff] dark:bg-[#090e17] overflow-hidden select-none pointer-events-auto"
      >
        {/* Subtle Atmospheric Blue Glass Bubbles / Orbs in Background */}
        <div
          className="absolute inset-0 pointer-events-none overflow-hidden z-0"
          aria-hidden="true"
        >
          {/* Top-left orb */}
          <motion.div
            animate={{
              x: [0, 30, -20, 0],
              y: [0, -25, 20, 0],
            }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-16 -left-16 w-80 h-80 rounded-full bg-[#1677FF]/10 dark:bg-[#1677FF]/18 blur-[90px]"
          />

          {/* Bottom-right orb */}
          <motion.div
            animate={{
              x: [0, -35, 25, 0],
              y: [0, 30, -25, 0],
            }}
            transition={{ duration: 16, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-20 -right-20 w-96 h-96 rounded-full bg-[#0b5ed7]/10 dark:bg-[#0b5ed7]/22 blur-[100px]"
          />

          {/* Center ambient orb */}
          <motion.div
            animate={{
              scale: [1, 1.15, 0.95, 1],
              opacity: [0.06, 0.12, 0.06],
            }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[440px] h-[440px] rounded-full bg-sky-400/10 dark:bg-sky-500/15 blur-[110px]"
          />
        </div>

        {/* Top-Left Branding: Prasanth Vipparla (Typography only, no logo, no monogram) */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={
            isExpanding
              ? { opacity: 0, y: -8 }
              : { opacity: 1, y: 0 }
          }
          transition={{ duration: 0.6, ease: CALM_EASE }}
          className="fixed top-6 left-6 sm:top-8 sm:left-10 z-[101] pointer-events-none"
        >
          <span className="font-poppins font-bold text-base sm:text-lg text-foreground/90 tracking-tight">
            Prasanth Vipparla
          </span>
        </motion.div>

        {/* Central Loading Pill & Expansion Container */}
        <div className="relative z-10 flex items-center justify-center">
          <motion.div
            initial={{ scale: 0.96, opacity: 0 }}
            animate={
              isExpanding
                ? {
                    scaleX: 25,
                    scaleY: 25,
                    borderRadius: "0px",
                    opacity: 1,
                  }
                : {
                    scale: 1,
                    scaleX: 1,
                    scaleY: 1,
                    borderRadius: "28px",
                    opacity: 1,
                  }
            }
            transition={{
              duration: isExpanding ? 1.5 : 0.5,
              ease: CALM_EASE,
            }}
            style={{ transformOrigin: "center center" }}
            className="relative w-[88vw] max-w-[420px] h-[100px] sm:h-[110px] flex items-center justify-center overflow-hidden border border-white/45 dark:border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.08)] dark:shadow-[0_20px_60px_rgba(0,0,0,0.4)] backdrop-blur-[20px] bg-white/55 dark:bg-slate-900/65"
          >
            {/* Subtle moving blue highlight along the glass container */}
            {!isExpanding && (
              <div
                className="absolute inset-0 rounded-[28px] overflow-hidden pointer-events-none"
                aria-hidden="true"
              >
                <motion.div
                  animate={{ x: ["-100%", "200%"] }}
                  transition={{ duration: 3.2, repeat: Infinity, ease: "linear" }}
                  className="w-1/2 h-full bg-gradient-to-r from-transparent via-tech-blue/12 dark:via-tech-blue/20 to-transparent skew-x-12"
                />
              </div>
            )}

            {/* Content inside Pill: LOADING... & Progress + Dynamic Status OR WELCOME Typing */}
            <motion.div
              animate={{ opacity: isExpanding ? 0 : 1 }}
              transition={{ duration: 0.5 }}
              className="relative z-10 w-full h-full flex items-center justify-center px-6 sm:px-8"
            >
              {(phase === "loading" || phase === "complete") && (
                <div className="w-full flex flex-col justify-center gap-2 sm:gap-2.5">
                  {/* Top Line: LOADING... and Percentage */}
                  <div className="flex items-center justify-between w-full">
                    <span className="font-poppins font-semibold text-xs sm:text-sm tracking-[0.22em] uppercase text-foreground/85">
                      LOADING...
                    </span>
                    <span className="font-mono font-bold text-xs sm:text-sm text-tech-blue tabular-nums">
                      {progress}%
                    </span>
                  </div>

                  {/* Secondary Line: Clear, highly readable dynamic status */}
                  <div className="h-5 flex items-center justify-center overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={statusText}
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        transition={{ duration: 0.38, ease: CALM_EASE }}
                        className="text-xs sm:text-[13px] font-medium tracking-[0.14em] uppercase text-foreground/90 dark:text-foreground/90 select-none text-center"
                      >
                        {statusText}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                </div>
              )}

              {phase === "cursor" && (
                <div className="flex items-center justify-center w-full">
                  <span
                    className={`text-2xl sm:text-3xl font-light text-tech-blue transition-opacity duration-150 ${
                      cursorVisible ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    |
                  </span>
                </div>
              )}

              {(phase === "welcome" || phase === "expanding" || phase === "revealing") && (
                <div className="flex items-center justify-center w-full tracking-[0.22em] sm:tracking-[0.26em] text-foreground font-poppins font-bold text-xl sm:text-2xl md:text-3xl">
                  <span>{typedWelcome}</span>
                  <span
                    className={`text-tech-blue font-light ml-0.5 transition-opacity duration-150 ${
                      cursorVisible ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    |
                  </span>
                </div>
              )}
            </motion.div>

            {/* Subtle integrated progress line at the bottom of the pill */}
            {(phase === "loading" || phase === "complete") && !isExpanding && (
              <div className="absolute inset-x-0 bottom-0 h-[2.5px] bg-tech-blue/15 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-tech-blue to-[#0b5ed7] transition-all duration-120 ease-out shadow-[0_0_8px_rgba(22,119,255,0.6)]"
                  style={{ width: `${progress}%` }}
                />
              </div>
            )}
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default LandingLoader;
