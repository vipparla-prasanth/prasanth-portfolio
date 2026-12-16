import { ArrowUp } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";

const NAV_LINKS = [
  { name: "About", id: "about" },
  { name: "Projects", id: "projects" },
  { name: "Workflow", id: "workflow" },
  { name: "Roadmap", id: "roadmap" },
  { name: "Experience", id: "experience" },
  { name: "Education", id: "education" },
  { name: "Contact", id: "contact" },
];

const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="border-t border-border/60 bg-card/40 backdrop-blur-md py-12 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 pb-8 border-b border-border/40">
          {/* Brand & Subtitle */}
          <div>
            <h3 className="text-lg font-bold font-poppins text-foreground tracking-tight uppercase">
              PRASANTH VIPPARLA
            </h3>
            <p className="text-xs sm:text-sm text-tech-blue font-medium mt-1">
              AI/ML Student • AI-Assisted Developer
            </p>
          </div>

          {/* Navigation Links */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {NAV_LINKS.map(({ name, id }) => (
                <li key={name}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(id)}
                    className="text-xs sm:text-sm text-muted-foreground hover:text-tech-blue transition-colors font-medium"
                  >
                    {name}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social: ONLY LINKEDIN */}
          <div className="flex items-center gap-3">
            <a
              href="https://www.linkedin.com/in/prasanth-vipparla/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Connect on LinkedIn"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-white/60 dark:border-white/10 bg-white/40 dark:bg-slate-900/50 hover:bg-[#0A66C2]/10 hover:border-[#0A66C2]/40 text-muted-foreground hover:text-[#0A66C2] transition-all duration-200 text-xs font-semibold shadow-xs"
            >
              <FaLinkedin className="h-4 w-4 text-[#0A66C2]" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        {/* Bottom Strip: Copyright & Back To Top */}
        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground text-center sm:text-left">
            © 2026 Prasanth Vipparla
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-tech-blue transition-colors font-medium cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
