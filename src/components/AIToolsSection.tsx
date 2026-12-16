import React, { useState } from "react";
import { useReducedMotion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import {
  SiGooglegemini,
  SiElevenlabs,
} from "react-icons/si";
import { RiOpenaiFill } from "react-icons/ri";
import { RotateCw, Sparkles } from "lucide-react";

export interface AITool {
  id: string;
  name: string;
  role: string;
  howIUseIt: string;
  renderLogo: () => React.ReactNode;
}

const LovableLogo = () => (
  <svg viewBox="0 0 121 122" className="w-10 h-10 object-contain" fill="none" aria-hidden="true">
    <mask
      id="lovable-card-mask"
      style={{ maskType: "alpha" }}
      maskUnits="userSpaceOnUse"
      x="0"
      y="0"
      width="121"
      height="122"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M36.0687 0C55.9888 0 72.1373 16.1551 72.1373 36.0835V49.7975H84.141C104.061 49.7975 120.21 65.9526 120.21 85.8809C120.21 105.809 104.061 121.964 84.141 121.964H0V36.0835C0 16.1551 16.1485 0 36.0687 0Z"
        fill="url(#lovable-card-gradient)"
      />
    </mask>
    <g mask="url(#lovable-card-mask)">
      <ellipse cx="52.7381" cy="65.1011" rx="81.3729" ry="81.1923" fill="#4B73FF" />
      <ellipse cx="61.6734" cy="20.547" rx="104.216" ry="81.1923" fill="#FF66F4" />
      <ellipse cx="78.6659" cy="5.26802" rx="81.3729" ry="71.3042" fill="#FF0105" />
      <ellipse cx="63.121" cy="20.5275" rx="48.9374" ry="48.8288" fill="#FE7B02" />
    </g>
    <defs>
      <linearGradient id="lovable-card-gradient" x1="40.4527" y1="21.4331" x2="76.9327" y2="121.971" gradientUnits="userSpaceOnUse">
        <stop offset="0.025" stopColor="#FF8E63" />
        <stop offset="0.56" stopColor="#FF7EB0" />
        <stop offset="0.95" stopColor="#4B73FF" />
      </linearGradient>
    </defs>
  </svg>
);

const KimiLogo = () => (
  <svg viewBox="0 0 24 24" className="w-10 h-10 fill-foreground object-contain" aria-hidden="true">
    <path d="M21.765.351C22.998.351 24 1.353 24 2.586S22.998 4.82 21.765 4.82h-1.974c-.15 0-.26-.12-.26-.26V2.586A2.237 2.237 0 0 1 21.765.35M9.41 13.388l8.447-8.377c.16-.16.07-.471-.14-.471h-4.55s-.1.02-.14.06l-9.099 9.029c-.14.14-.35.02-.35-.21V4.81c0-.15-.1-.27-.221-.27H.22c-.12 0-.22.12-.22.27v18.57c0 .15.1.27.22.27h3.137c.12 0 .22-.12.22-.27v-3.79c0-.08.03-.16.08-.21l2.826-2.796c.07-.07.16-.08.241-.03l7.546 5.551a8.9 8.9 0 0 0 4.018 1.493c.12.01.23-.11.23-.27V19.76c0-.14-.08-.25-.19-.26a5.8 5.8 0 0 1-2.355-.942l-6.533-4.73c-.14-.09-.15-.32-.03-.441" />
  </svg>
);

export const aiToolsData: AITool[] = [
  {
    id: "chatgpt",
    name: "ChatGPT",
    role: "AI Assistant",
    howIUseIt:
      "AI-assisted development, debugging, planning and problem solving.",
    renderLogo: () => <RiOpenaiFill className="w-10 h-10 text-[#10A37F]" />,
  },
  {
    id: "gemini",
    name: "Gemini",
    role: "Research & Development",
    howIUseIt:
      "AI-assisted research and development workflows.",
    renderLogo: () => <SiGooglegemini className="w-10 h-10 text-[#8E75B2]" />,
  },
  {
    id: "kimi",
    name: "Kimi AI",
    role: "Research & Reasoning",
    howIUseIt:
      "AI-assisted research, reasoning, and long-context exploration.",
    renderLogo: () => <KimiLogo />,
  },
  {
    id: "lovable",
    name: "Lovable",
    role: "Rapid Prototyping",
    howIUseIt:
      "AI-assisted web application prototyping and development.",
    renderLogo: () => <LovableLogo />,
  },
  {
    id: "antigravity",
    name: "Antigravity",
    role: "Agentic IDE",
    howIUseIt:
      "AI-assisted development workflow and project implementation.",
    renderLogo: () => (
      <img
        src="/tools/antigravity.svg"
        alt="Antigravity"
        className="h-6 w-auto max-w-[120px] object-contain dark:invert"
        loading="lazy"
      />
    ),
  },
  {
    id: "emergent",
    name: "Emergent",
    role: "App Exploration",
    howIUseIt:
      "Exploration of AI-assisted development workflows and application building.",
    renderLogo: () => (
      <img
        src="/tools/emergent.png"
        alt="Emergent"
        className="w-10 h-10 rounded-xl object-contain shadow-sm"
        loading="lazy"
      />
    ),
  },
  {
    id: "uxpilot",
    name: "UXPilot",
    role: "UI/UX Exploration",
    howIUseIt:
      "Used for UI/design exploration.",
    renderLogo: () => (
      <img
        src="/tools/uxpilot_icon.png"
        alt="UXPilot"
        className="w-10 h-10 rounded-xl object-contain shadow-sm"
        loading="lazy"
      />
    ),
  },
  {
    id: "elevenlabs",
    name: "ElevenLabs",
    role: "Voice & Audio Media",
    howIUseIt:
      "Used for promotional video/audio content for KITS-EOS.",
    renderLogo: () => <SiElevenlabs className="w-10 h-10 text-foreground" />,
  },
  {
    id: "gamma",
    name: "Gamma",
    role: "Visual Content",
    howIUseIt:
      "Used for presentation/content creation.",
    renderLogo: () => (
      <img
        src="/tools/gamma.svg"
        alt="Gamma"
        className="w-10 h-10 object-contain"
        loading="lazy"
      />
    ),
  },
];

interface AIToolCardProps {
  tool: AITool;
}

export const AIToolCard: React.FC<AIToolCardProps> = ({ tool }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleMouseEnter = () => {
    setIsFlipped(true);
  };

  const handleMouseLeave = () => {
    setIsFlipped(false);
  };

  const handleClick = () => {
    setIsFlipped((prev) => !prev);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setIsFlipped((prev) => !prev);
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={isFlipped}
      aria-label={`${tool.name}. ${
        isFlipped ? "How I use it: " + tool.howIUseIt : "Click or hover to reveal how I use it."
      }`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      className="group relative h-[190px] sm:h-[185px] w-full [perspective:1000px] cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-tech-blue rounded-2xl"
    >
      {prefersReducedMotion ? (
        /* Reduced motion: accessible crossfade */
        <div className="liquid-glass relative w-full h-full rounded-2xl border border-white/60 dark:border-white/10 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md p-4 transition-all duration-200 hover:border-tech-blue/40 hover:shadow-md">
          {!isFlipped ? (
            <div className="flex flex-col items-center justify-center text-center h-full">
              <div className="h-12 w-12 rounded-xl bg-muted/40 border border-border/70 flex items-center justify-center p-2 mb-3">
                {tool.renderLogo()}
              </div>
              <h3 className="text-sm font-semibold text-foreground tracking-tight">{tool.name}</h3>
              <p className="text-[11px] text-muted-foreground mt-0.5">{tool.role}</p>
            </div>
          ) : (
            <div className="flex flex-col justify-between h-full text-left">
              <div>
                <p className="text-[10px] font-bold tracking-wider uppercase text-tech-blue mb-1.5 flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  HOW I USE IT
                </p>
                <h4 className="text-xs font-semibold text-foreground mb-1">{tool.name}</h4>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {tool.howIUseIt}
                </p>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Standard: Smooth 3D Card Flip */
        <div
          className="relative w-full h-full [transform-style:preserve-3d] transition-transform duration-500 ease-out"
          style={{
            transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
          }}
        >
          {/* Card Front: Logo & Tool Name */}
          <div
            className="liquid-glass absolute inset-0 w-full h-full [backface-visibility:hidden] [-webkit-backface-visibility:hidden] rounded-2xl border border-white/60 dark:border-white/10 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md p-4 flex flex-col items-center justify-center text-center shadow-sm group-hover:border-tech-blue/40 group-hover:shadow-md transition-all duration-300"
            style={{ transform: "rotateY(0deg)" }}
          >
            <div className="h-12 w-12 rounded-xl bg-muted/40 border border-border/70 flex items-center justify-center p-2 mb-3 group-hover:scale-105 group-hover:border-tech-blue/40 group-hover:shadow-sm transition-all duration-300">
              {tool.renderLogo()}
            </div>
            <h3 className="text-sm font-semibold text-foreground tracking-tight">{tool.name}</h3>
            <p className="text-[11px] text-muted-foreground mt-0.5">{tool.role}</p>
          </div>

          {/* Card Back: HOW I USE IT + Concise Truthful Description */}
          <div
            className="absolute inset-0 w-full h-full [backface-visibility:hidden] [-webkit-backface-visibility:hidden] rounded-2xl border border-tech-blue/40 bg-slate-900/90 text-slate-100 p-4 flex flex-col justify-between text-left shadow-lg backdrop-blur-lg"
            style={{ transform: "rotateY(180deg)" }}
          >
            <div>
              <div className="flex items-center justify-between gap-1 border-b border-white/10 pb-1.5 mb-2">
                <span className="text-[10px] font-bold tracking-wider uppercase text-tech-blue font-mono flex items-center gap-1">
                  <Sparkles className="w-2.5 h-2.5" />
                  HOW I USE IT
                </span>
                <span className="text-[10px] text-slate-400 font-medium truncate">
                  {tool.name}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-slate-300">
                {tool.howIUseIt}
              </p>
            </div>

            <div className="pt-2 flex items-center justify-between text-[10px] text-slate-400 border-t border-white/10">
              <span className="font-mono text-[9px] uppercase tracking-wider text-tech-blue/80">Workflow</span>
              <span className="inline-flex items-center gap-1 text-[9px]">
                <RotateCw className="h-2.5 w-2.5" />
                flip
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const AIToolGrid = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {aiToolsData.map((tool, index) => (
        <AnimatedSection key={tool.id} delay={index * 0.04}>
          <AIToolCard tool={tool} />
        </AnimatedSection>
      ))}
    </div>
  );
};

const AIToolsSection = () => {
  return (
    <section id="ai-tools" className="py-20 px-4 sm:px-6 relative overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <AnimatedSection className="text-center mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tech-blue/10 border border-tech-blue/20 text-xs font-semibold uppercase tracking-wider text-tech-blue mb-3">
            Signature Toolkit
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3 tracking-tight">
            AI TOOLS
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-sm leading-relaxed mb-4">
            AI tools I actively explore and integrate into my development workflow to plan, build, debug, and accelerate web projects.
          </p>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-card border border-border/80 text-[11px] text-muted-foreground shadow-xs">
            <RotateCw className="h-3 w-3 text-tech-blue" />
            <span className="hidden sm:inline">Hover or click a card to see how I use it</span>
            <span className="sm:hidden">Tap a card to see how I use it</span>
          </div>
        </AnimatedSection>

        <AIToolGrid />
      </div>
    </section>
  );
};

export default AIToolsSection;
