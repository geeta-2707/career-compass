import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Code, Briefcase, Trophy, ChevronRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const yearData = [
  {
    year: "1st Year",
    title: "Explore & Build Basics",
    icon: BookOpen,
    color: "primary",
    focus: "Foundation & Self-Discovery",
    tasks: [
      "Complete career aptitude assessment",
      "Explore different domains and industries",
      "Build strong fundamentals in your field",
      "Start learning one programming language",
      "Join student clubs and communities"
    ],
    skills: ["Basic Coding", "Communication", "Time Management", "Self-awareness"],
    outcome: "Clear understanding of your interests and strengths"
  },
  {
    year: "2nd Year",
    title: "Build Skills & Mini Projects",
    icon: Code,
    color: "accent",
    focus: "Skill Development & Practice",
    tasks: [
      "Learn industry-relevant technologies",
      "Complete 2-3 mini projects",
      "Build your portfolio/GitHub",
      "Start competitive coding/DSA",
      "Attend workshops and webinars"
    ],
    skills: ["Technical Skills", "Problem Solving", "Project Building", "Collaboration"],
    outcome: "Strong portfolio with demonstrable skills"
  },
  {
    year: "3rd Year",
    title: "Internships & Advanced Skills",
    icon: Briefcase,
    color: "primary",
    focus: "Real-World Experience",
    tasks: [
      "Apply and secure internships",
      "Work on industry-level projects",
      "Build professional network",
      "Master interview preparation",
      "Develop soft skills intensively"
    ],
    skills: ["Industry Tools", "Professional Communication", "Leadership", "Interview Skills"],
    outcome: "Real work experience and industry connections"
  },
  {
    year: "Final Year",
    title: "Placements & Career Launch",
    icon: Trophy,
    color: "accent",
    focus: "Career Kickoff",
    tasks: [
      "Crack placement interviews",
      "Negotiate job offers",
      "Complete final projects",
      "Build thought leadership",
      "Plan career growth path"
    ],
    skills: ["Negotiation", "Decision Making", "Career Planning", "Personal Branding"],
    outcome: "Dream job offer and clear career trajectory"
  }
];

const Roadmap = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24">
        {/* Hero Section */}
        <section className="py-16 md:py-24 bg-gradient-hero relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-glow opacity-50" />
          <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse-slow" />
          
          <div className="container px-4 relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <span className="text-primary text-sm font-medium uppercase tracking-wider mb-4 block">
                Screen 3: Year-wise Roadmap
              </span>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                Your 4-Year{" "}
                <span className="text-gradient">Career Blueprint</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                No more last-minute panic. Follow a calm, step-by-step plan that builds your career progressively from Day 1.
              </p>
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-16 md:py-24">
          <div className="container px-4">
            <div className="max-w-5xl mx-auto">
              {/* Timeline container */}
              <div className="relative">
                {/* Vertical line */}
                <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-primary opacity-30 transform md:-translate-x-1/2" />

                {/* Year cards */}
                {yearData.map((item, index) => {
                  const Icon = item.icon;
                  const isLeft = index % 2 === 0;
                  const isAccent = item.color === "accent";

                  return (
                    <div 
                      key={index}
                      className={`relative flex items-start gap-8 mb-16 last:mb-0 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                    >
                      {/* Timeline node */}
                      <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 z-10">
                        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg ${isAccent ? 'bg-accent text-accent-foreground' : 'bg-primary text-primary-foreground'}`}>
                          <Icon className="w-8 h-8" />
                        </div>
                      </div>

                      {/* Content card */}
                      <div className={`ml-24 md:ml-0 md:w-[calc(50%-4rem)] ${isLeft ? 'md:pr-8' : 'md:pl-8'}`}>
                        <div className="bg-gradient-card border border-border/50 rounded-2xl p-8 hover:border-primary/30 transition-all duration-300 hover:shadow-card-hover">
                          {/* Header */}
                          <div className="flex items-center gap-3 mb-4">
                            <span className={`px-4 py-1 rounded-full text-sm font-semibold ${isAccent ? 'bg-accent/20 text-accent' : 'bg-primary/20 text-primary'}`}>
                              {item.year}
                            </span>
                            <span className="text-muted-foreground text-sm">{item.focus}</span>
                          </div>

                          <h3 className="font-display text-2xl font-bold text-foreground mb-4">
                            {item.title}
                          </h3>

                          {/* Tasks */}
                          <div className="mb-6">
                            <h4 className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-3">What To Do</h4>
                            <ul className="space-y-2">
                              {item.tasks.map((task, i) => (
                                <li key={i} className="flex items-start gap-3 text-sm text-foreground/80">
                                  <CheckCircle2 className={`w-4 h-4 mt-0.5 flex-shrink-0 ${isAccent ? 'text-accent' : 'text-primary'}`} />
                                  {task}
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Skills */}
                          <div className="mb-6">
                            <h4 className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-3">Skills to Develop</h4>
                            <div className="flex flex-wrap gap-2">
                              {item.skills.map((skill, i) => (
                                <span key={i} className={`px-3 py-1 text-xs rounded-full ${isAccent ? 'bg-accent/10 text-accent' : 'bg-primary/10 text-primary'}`}>
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Outcome */}
                          <div className={`p-4 rounded-xl ${isAccent ? 'bg-accent/10' : 'bg-primary/10'}`}>
                            <div className="flex items-center gap-2">
                              <Trophy className={`w-4 h-4 ${isAccent ? 'text-accent' : 'text-primary'}`} />
                              <span className={`text-sm font-medium ${isAccent ? 'text-accent' : 'text-primary'}`}>Expected Outcome</span>
                            </div>
                            <p className="text-sm text-foreground/80 mt-1">{item.outcome}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* CTA */}
            <div className="text-center mt-16">
              <Link to="/skill-bridge">
                <Button variant="hero" size="xl">
                  Bridge Your Skills Gap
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

export default Roadmap;
