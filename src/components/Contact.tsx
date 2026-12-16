import { useState } from "react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Send, CheckCircle, Clock, Loader2, ExternalLink } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { toast } from "@/hooks/use-toast";
import AnimatedSection from "./AnimatedSection";

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: "Please enter your name" })
    .max(80, { message: "Name must be under 80 characters" }),
  email: z
    .string()
    .trim()
    .email({ message: "Please enter a valid email" })
    .max(200, { message: "Email is too long" }),
  message: z
    .string()
    .trim()
    .min(10, { message: "Message should be at least 10 characters" })
    .max(1500, { message: "Message must be under 1500 characters" }),
});

type Errors = Partial<Record<"name" | "email" | "message", string>>;

const getFormspreeErrorMessage = (payload: unknown): string | undefined => {
  if (typeof payload !== "object" || payload === null) return undefined;

  const body = payload as Record<string, unknown>;
  if (typeof body.error === "string") return body.error;

  if (Array.isArray(body.errors)) {
    const messages = body.errors.flatMap((error: unknown) => {
      if (typeof error !== "object" || error === null) return [];
      const message = (error as Record<string, unknown>).message;
      return typeof message === "string" ? [message] : [];
    });

    if (messages.length > 0) return messages.join(" ");
  }

  return undefined;
};

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof Errors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = contactSchema.safeParse(formData);
    if (!parsed.success) {
      const fieldErrors: Errors = {};
      parsed.error.issues.forEach((issue) => {
        const path = issue.path[0] as keyof Errors;
        if (path && !fieldErrors[path]) fieldErrors[path] = issue.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("https://formspree.io/f/xdezdeda", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(parsed.data),
      });
      if (!response.ok) {
        const responseBody: unknown = await response.json().catch(() => null);
        const errorMessage = getFormspreeErrorMessage(responseBody);
        throw new Error(
          errorMessage ?? `Formspree rejected the message (HTTP ${response.status}).`,
        );
      }

      setShowSuccess(true);
      toast({
        title: "Message sent",
        description: "Thanks for reaching out — I'll get back to you soon.",
      });
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setShowSuccess(false), 4000);
    } catch (error) {
      toast({
        title: "Something went wrong",
        description:
          error instanceof Error
            ? error.message
            : "Couldn't send your message. Please try again in a moment.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 relative overflow-hidden bg-muted/20">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <AnimatedSection className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tech-blue/10 border border-tech-blue/20 text-tech-blue text-xs font-semibold uppercase tracking-wider mb-3">
            Get In Touch
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3 tracking-tight">
            LET'S CONNECT
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto text-sm sm:text-base leading-relaxed">
            Interested in discussing a project, internship opportunity, or collaboration?
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-5 gap-6">
          {/* LEFT: Quick Action CTAs & Direct Info */}
          <AnimatedSection direction="left" className="lg:col-span-2">
            <div className="liquid-glass bg-card/60 dark:bg-slate-900/50 border border-white/70 dark:border-white/10 rounded-2xl p-6 sm:p-7 h-full backdrop-blur-xl flex flex-col justify-between space-y-6">
              <div>
                <h3 className="text-base font-bold text-foreground mb-2">Direct Outreach</h3>
                <p className="text-xs sm:text-sm text-muted-foreground mb-6 leading-relaxed">
                  Feel free to email me or connect on LinkedIn and GitHub.
                </p>

                {/* Actionable CTAs */}
                <div className="space-y-3">
                  {/* Primary CTA: Email Me */}
                  <a
                    href="mailto:prasanthv865@gmail.com"
                    className="flex items-center justify-between p-3.5 rounded-xl bg-tech-blue hover:bg-[#0B3B82] text-white shadow-md shadow-blue-500/20 transition-all duration-200 hover:-translate-y-0.5 group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-white/15">
                        <Mail className="h-4 w-4 text-white" />
                      </div>
                      <div className="text-left">
                        <div className="text-xs font-semibold text-white">Email Me</div>
                        <div className="text-[11px] text-white/80 font-mono truncate">
                          prasanthv865@gmail.com
                        </div>
                      </div>
                    </div>
                    <Send className="w-4 h-4 text-white/80 transition-transform group-hover:translate-x-0.5" />
                  </a>

                  {/* Secondary CTA: LinkedIn */}
                  <a
                    href="https://www.linkedin.com/in/prasanth-vipparla/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="liquid-glass flex items-center justify-between p-3.5 rounded-xl bg-white/60 dark:bg-slate-800/60 border border-white/70 dark:border-white/10 hover:border-[#0A66C2]/40 hover:bg-[#0A66C2]/10 transition-all duration-200 hover:-translate-y-0.5 group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-[#0A66C2]/15 text-[#0A66C2]">
                        <FaLinkedin className="h-4 w-4" />
                      </div>
                      <div className="text-left">
                        <div className="text-xs font-semibold text-foreground group-hover:text-[#0A66C2] transition-colors">
                          LinkedIn
                        </div>
                        <div className="text-[11px] text-muted-foreground font-mono">
                          /in/prasanth-vipparla
                        </div>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-[#0A66C2] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>

                  <a
                    href="https://github.com/vipparla-prasanth"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="liquid-glass flex items-center justify-between p-3.5 rounded-xl bg-white/55 dark:bg-slate-800/50 border border-white/70 dark:border-white/10 hover:border-foreground/30 hover:bg-white/75 dark:hover:bg-slate-800/70 transition-all duration-200 hover:-translate-y-0.5 group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-foreground/10 text-foreground">
                        <FaGithub className="h-4 w-4" />
                      </div>
                      <div className="text-left">
                        <div className="text-xs font-semibold text-foreground transition-colors">
                          GitHub
                        </div>
                        <div className="text-[11px] text-muted-foreground font-mono">
                          /vipparla-prasanth
                        </div>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>

              <div className="pt-4 border-t border-border/40 flex items-center gap-2 text-xs text-muted-foreground">
                <Clock className="h-3.5 w-3.5 text-tech-blue" />
                <span>Typically replies within 24–48 hours</span>
              </div>
            </div>
          </AnimatedSection>

          {/* RIGHT: Contact Form */}
          <AnimatedSection direction="right" className="lg:col-span-3">
            <div className="liquid-glass bg-card/60 dark:bg-slate-900/50 border border-white/70 dark:border-white/10 rounded-2xl p-6 sm:p-7 h-full backdrop-blur-xl">
              <h3 className="text-base font-bold text-foreground mb-4">Send a Direct Message</h3>
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-xs font-medium text-foreground mb-1.5">
                    Your name
                  </label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleInputChange}
                    maxLength={80}
                    className={`bg-background/80 ${errors.name ? "border-destructive focus-visible:ring-destructive/20" : "border-border focus-visible:ring-tech-blue/20"}`}
                    placeholder="e.g. Alex Smith"
                    aria-invalid={!!errors.name}
                  />
                  {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-medium text-foreground mb-1.5">
                    Email address
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    maxLength={200}
                    className={`bg-background/80 ${errors.email ? "border-destructive focus-visible:ring-destructive/20" : "border-border focus-visible:ring-tech-blue/20"}`}
                    placeholder="you@company.com"
                    aria-invalid={!!errors.email}
                  />
                  {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-medium text-foreground mb-1.5">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    maxLength={1500}
                    className={`bg-background/80 min-h-[120px] ${errors.message ? "border-destructive focus-visible:ring-destructive/20" : "border-border focus-visible:ring-tech-blue/20"}`}
                    placeholder="Tell me a bit about your project, internship opportunity, or idea…"
                    aria-invalid={!!errors.message}
                  />
                  {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message}</p>}
                </div>

                <Button
                  type="submit"
                  className="btn-primary w-full text-xs sm:text-sm py-2.5 group"
                  disabled={isSubmitting}
                >
                  {showSuccess ? (
                    <>
                      <CheckCircle className="mr-2 h-4 w-4" />
                      Message sent successfully
                    </>
                  ) : isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Sending…
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default Contact;
