import { Link } from "react-router-dom";
import { ArrowRight, ArrowRightCircle, BookOpen, Briefcase, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const skillBridgeData = [
  {
    subject: "C Programming",
    college: "Basic syntax, loops, functions, pointers",
    industry: "Memory management, optimization, system programming",
    bridge: "Data Structures & Algorithms",
    nextStep: "Competitive Coding (LeetCode, Codeforces)"
  },
  {
    subject: "Database Management (DBMS)",
    college: "ER diagrams, normalization, SQL queries",
    industry: "Query optimization, indexing, real-time databases",
    bridge: "Advanced SQL & NoSQL",
    nextStep: "Backend Development, Database Administration"
  },
  {
    subject: "Computer Networks",
    college: "OSI model, protocols, IP addressing",
    industry: "Cloud infrastructure, security, DevOps",
    bridge: "Cloud Computing & Networking",
    nextStep: "AWS/Azure Certification, Network Security"
  },
  {
    subject: "Operating Systems",
    college: "Process management, scheduling, memory",
    industry: "Linux administration, containerization, orchestration",
    bridge: "Linux & DevOps Tools",
    nextStep: "Docker, Kubernetes, CI/CD Pipelines"
  },
  {
    subject: "Software Engineering",
    college: "SDLC, UML diagrams, testing basics",
    industry: "Agile methodology, CI/CD, code reviews",
    bridge: "Agile & Project Management",
    nextStep: "Scrum Master, Product Management"
  },
  {
    subject: "Mathematics & Statistics",
    college: "Calculus, probability, linear algebra",
    industry: "Machine learning, data analysis, predictive modeling",
    bridge: "Applied Statistics & ML",
    nextStep: "Data Science, AI/ML Engineering"
  }
];

const SkillBridge = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24">
        {/* Hero Section */}
        <section className="py-16 md:py-24 bg-gradient-hero relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-glow opacity-50" />
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-slow" />
          
          <div className="container px-4 relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <span className="text-primary text-sm font-medium uppercase tracking-wider mb-4 block">
                Screen 4: Skill Bridge
              </span>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                Bridge the{" "}
                <span className="text-gradient">Theory-to-Industry</span>{" "}
                Gap
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                Transform what you learn in class into job-ready skills. See exactly how each subject connects to real career opportunities.
              </p>
            </div>
          </div>
        </section>

        {/* Legend */}
        <section className="py-8 border-b border-border/50">
          <div className="container px-4">
            <div className="flex flex-wrap items-center justify-center gap-8">
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded bg-secondary" />
                <span className="text-sm text-muted-foreground">What College Teaches</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded bg-primary/20" />
                <span className="text-sm text-muted-foreground">What Industry Needs</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded bg-accent/20" />
                <span className="text-sm text-muted-foreground">Bridge Skills</span>
              </div>
            </div>
          </div>
        </section>

        {/* Skill Bridge Cards */}
        <section className="py-16 md:py-24">
          <div className="container px-4">
            <div className="max-w-6xl mx-auto space-y-8">
              {skillBridgeData.map((item, index) => (
                <div 
                  key={index}
                  className="bg-gradient-card border border-border/50 rounded-2xl p-6 md:p-8 hover:border-primary/30 transition-all duration-300 hover:shadow-card-hover"
                >
                  {/* Subject Header */}
                  <h3 className="font-display text-xl md:text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
                    <BookOpen className="w-6 h-6 text-primary" />
                    {item.subject}
                  </h3>

                  {/* Three Column Layout */}
                  <div className="grid md:grid-cols-3 gap-6 mb-6">
                    {/* College */}
                    <div className="bg-secondary/50 rounded-xl p-5">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center">
                          <BookOpen className="w-4 h-4 text-muted-foreground" />
                        </div>
                        <h4 className="font-semibold text-foreground text-sm">College Syllabus</h4>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.college}</p>
                    </div>

                    {/* Arrow */}
                    <div className="hidden md:flex items-center justify-center">
                      <div className="flex flex-col items-center gap-2">
                        <ArrowRightCircle className="w-10 h-10 text-primary animate-pulse" />
                        <span className="text-xs text-muted-foreground">Transform</span>
                      </div>
                    </div>

                    {/* Industry */}
                    <div className="bg-primary/10 rounded-xl p-5 border border-primary/20">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                          <Briefcase className="w-4 h-4 text-primary" />
                        </div>
                        <h4 className="font-semibold text-foreground text-sm">Industry Needs</h4>
                      </div>
                      <p className="text-sm text-foreground/80 leading-relaxed">{item.industry}</p>
                    </div>
                  </div>

                  {/* Bridge & Next Step */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-accent/10 rounded-xl p-4 border border-accent/20">
                      <div className="flex items-center gap-2 mb-2">
                        <Zap className="w-4 h-4 text-accent" />
                        <span className="text-sm font-semibold text-accent">Skill to Learn</span>
                      </div>
                      <p className="text-foreground font-medium">{item.bridge}</p>
                    </div>
                    <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <ArrowRight className="w-4 h-4 text-primary" />
                        <span className="text-sm font-semibold text-primary">Career Path</span>
                      </div>
                      <p className="text-foreground font-medium">{item.nextStep}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="text-center mt-16">
              <Link to="/internships">
                <Button variant="hero" size="xl">
                  Find Internship Opportunities
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default SkillBridge;
