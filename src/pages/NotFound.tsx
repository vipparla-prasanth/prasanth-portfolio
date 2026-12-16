import { Link } from "react-router-dom";
import { ArrowLeft, Home } from "lucide-react";
import AnimatedBackground from "@/components/AnimatedBackground";

const NotFound = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden bg-background">
      {/* Ambient background with moving blue orbs */}
      <AnimatedBackground />

      {/* Glassmorphic 404 Container */}
      <div className="relative z-10 w-full max-w-md p-8 sm:p-10 rounded-3xl border border-white/60 dark:border-white/10 bg-white/45 dark:bg-slate-900/60 backdrop-blur-xl shadow-2xl text-center">
        {/* Glow behind 404 text */}
        <div className="inline-block relative mb-4">
          <span className="text-7xl sm:text-8xl font-extrabold font-poppins tracking-tighter bg-gradient-to-r from-tech-blue via-cyan-400 to-tech-blue bg-clip-text text-transparent select-none">
            404
          </span>
          <div className="absolute -inset-4 bg-tech-blue/15 blur-2xl rounded-full -z-10" />
        </div>

        <h1 className="text-xl sm:text-2xl font-bold text-foreground mb-2 tracking-tight">
          Looks like this page doesn't exist.
        </h1>

        <p className="text-xs sm:text-sm text-muted-foreground mb-8 leading-relaxed">
          The link you followed may be broken or the page may have been moved.
        </p>

        {/* Back Home Button */}
        <div className="flex justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-tech-blue hover:bg-[#0B3B82] text-white text-sm font-semibold shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
          >
            <ArrowLeft className="w-4 h-4" />
            <Home className="w-4 h-4" />
            <span>Back Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
