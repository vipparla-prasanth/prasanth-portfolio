import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import About from "@/components/About";
import Skills from "@/components/Skills";
import AIToolsSection from "@/components/AIToolsSection";
import Projects from "@/components/Projects";
import HowIBuild from "@/components/HowIBuild";
import LearningRoadmap from "@/components/LearningRoadmap";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Achievements from "@/components/Achievements";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import CursorGlow from "@/components/CursorGlow";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground relative selection:bg-tech-blue/20 selection:text-foreground">
      {/* Subtle Ambient Cursor Follower */}
      <CursorGlow />

      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <Hero />

      {/* Impact / Stats Section (Directly Below Hero) */}
      <Stats />

      {/* About Section */}
      <About />

      {/* Skills Section */}
      <Skills />

      {/* AI Tools Section */}
      <AIToolsSection />

      {/* Projects Section */}
      <Projects />

      {/* How I Build Section (AI-Assisted Workflow Timeline) */}
      <HowIBuild />

      {/* Learning Roadmap */}
      <LearningRoadmap />

      {/* Experience */}
      <Experience />

      {/* Education */}
      <Education />

      {/* Achievements */}
      <Achievements />

      {/* Contact */}
      <Contact />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Index;
