import { Button } from "@/components/ui/button";
import { Download, MessageCircle, Rocket } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const CallToAction = () => {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDownloadClick = () => {
    window.open('https://docs.google.com/document/d/1uVQc6Wzbl96WpFbselhxotefqf_Qdbrv/edit?usp=drivesdk&ouid=104808087192528440806&rtpof=true&sd=true', '_blank');
  };

  return (
    <section className="py-24 px-6 bg-light-grey">
      <div className="max-w-4xl mx-auto text-center">
        <AnimatedSection>
          <div className="mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-dark-navy">
              Let's Build Something Amazing Together
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Ready to transform your ideas into innovative AI-powered solutions? 
              Let's collaborate and create something extraordinary.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {[
            { icon: MessageCircle, title: "Consultation", desc: "Discuss your project requirements", color: "text-tech-blue" },
            { icon: Rocket, title: "Development", desc: "Build cutting-edge solutions", color: "text-modern-teal" },
            { icon: Download, title: "Delivery", desc: "Get your project delivered", color: "text-tech-blue" }
          ].map((item, index) => (
            <AnimatedSection key={index} delay={index * 0.1}>
              <div className="card-clean text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
                <div className="mb-4">
                  <item.icon className={`h-10 w-10 mx-auto ${item.color} transition-transform duration-200 group-hover:scale-110`} />
                </div>
                <h3 className="text-lg font-bold mb-2 text-dark-navy">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.3}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              className="btn-primary text-base px-8 py-3 group"
              onClick={() => scrollToSection('contact')}
            >
              <MessageCircle className="mr-2 h-5 w-5 transition-transform group-hover:scale-110" />
              Start a Project
            </Button>
            <Button 
              className="btn-outlined text-base px-8 py-3 group"
              onClick={handleDownloadClick}
            >
              <Download className="mr-2 h-5 w-5 transition-transform group-hover:-translate-y-0.5" />
              Download Resume
            </Button>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.4} className="mt-12">
          <div className="inline-block p-5 border border-tech-blue/30 rounded-xl bg-tech-blue/5 transition-all duration-200 hover:bg-tech-blue/10">
            <p className="text-tech-blue font-medium">
              💡 Available for freelance projects and full-time opportunities
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default CallToAction;
