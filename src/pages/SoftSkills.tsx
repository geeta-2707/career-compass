import { Link } from "react-router-dom";
import { ArrowRight, Mic, Users, FileText, User, MessageSquare, Video, CheckCircle2, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const skillModules = [
  {
    icon: Mic,
    title: "Public Speaking",
    description: "Overcome stage fear and speak confidently in any setting",
    color: "primary",
    modules: ["Overcoming Fear", "Voice Modulation", "Body Language", "Storytelling"],
    practice: "Weekly speaking sessions with feedback"
  },
  {
    icon: Users,
    title: "Group Discussions",
    description: "Lead conversations and make your points heard effectively",
    color: "accent",
    modules: ["Active Listening", "Structured Arguments", "Debate Techniques", "Consensus Building"],
    practice: "Simulated GD rounds on trending topics"
  },
  {
    icon: Video,
    title: "Mock Interviews",
    description: "Practice with realistic interview scenarios and get expert feedback",
    color: "primary",
    modules: ["HR Rounds", "Technical Interviews", "Behavioral Questions", "Salary Negotiation"],
    practice: "1-on-1 mock sessions with industry professionals"
  },
  {
    icon: FileText,
    title: "Resume & Portfolio",
    description: "Create impactful resumes that get you shortlisted",
    color: "accent",
    modules: ["ATS-Friendly Format", "Achievement Writing", "LinkedIn Optimization", "Portfolio Building"],
    practice: "Personalized resume reviews and iterations"
  },
  {
    icon: User,
    title: "Personal Branding",
    description: "Build your professional identity and online presence",
    color: "primary",
    modules: ["LinkedIn Presence", "Content Creation", "Networking Skills", "Personal Website"],
    practice: "Build your professional brand step-by-step"
  },
  {
    icon: MessageSquare,
    title: "Communication Mastery",
    description: "Express ideas clearly in any professional situation",
    color: "accent",
    modules: ["Email Writing", "Presentation Skills", "Negotiation", "Conflict Resolution"],
    practice: "Real-world communication challenges"
  }
];

const SoftSkills = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24">
        {/* Hero Section */}
        <section className="py-16 md:py-24 bg-gradient-hero relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-glow opacity-50" />
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-slow" />
          
          <div className="container px-4 relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <span className="text-primary text-sm font-medium uppercase tracking-wider mb-4 block">
                Screen 6: Soft Skills Hub
              </span>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                Express Your{" "}
                <span className="text-gradient">Talent</span>{" "}
                Confidently
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                Many smart students lose opportunities due to fear of speaking and poor communication. Develop the skills to express your true potential.
              </p>
            </div>
          </div>
        </section>

        {/* Stats Bar */}
        <section className="py-8 border-b border-border/50 bg-secondary/30">
          <div className="container px-4">
            <div className="flex flex-wrap items-center justify-center gap-12 text-center">
              <div>
                <div className="font-display text-3xl font-bold text-gradient mb-1">93%</div>
                <p className="text-sm text-muted-foreground">of recruiters value soft skills</p>
              </div>
              <div>
                <div className="font-display text-3xl font-bold text-gradient mb-1">75%</div>
                <p className="text-sm text-muted-foreground">reject candidates for poor communication</p>
              </div>
              <div>
                <div className="font-display text-3xl font-bold text-gradient mb-1">2x</div>
                <p className="text-sm text-muted-foreground">higher salary with strong soft skills</p>
              </div>
            </div>
          </div>
        </section>

        {/* Skill Modules */}
        <section className="py-16 md:py-24">
          <div className="container px-4">
            <div className="max-w-6xl mx-auto">
              {/* Section Header */}
              <div className="text-center mb-12">
                <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4">
                  Comprehensive Soft Skills Training
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Master the skills that separate average candidates from top performers
                </p>
              </div>

              {/* Modules Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {skillModules.map((module, index) => {
                  const Icon = module.icon;
                  const isAccent = module.color === "accent";
                  
                  return (
                    <div 
                      key={index}
                      className="bg-gradient-card border border-border/50 rounded-2xl p-6 hover:border-primary/30 transition-all duration-300 hover:shadow-card-hover group"
                    >
                      {/* Header */}
                      <div className="flex items-start gap-4 mb-5">
                        <div className={`w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 ${isAccent ? 'bg-accent/10 group-hover:bg-accent' : 'bg-primary/10 group-hover:bg-primary'}`}>
                          <Icon className={`w-7 h-7 ${isAccent ? 'text-accent group-hover:text-accent-foreground' : 'text-primary group-hover:text-primary-foreground'}`} />
                        </div>
                        <div>
                          <h3 className="font-display text-lg font-semibold text-foreground">
                            {module.title}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {module.description}
                          </p>
                        </div>
                      </div>

                      {/* Modules List */}
                      <div className="mb-5">
                        <h4 className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-3">What You&apos;ll Learn</h4>
                        <ul className="space-y-2">
                          {module.modules.map((item, i) => (
                            <li key={i} className="flex items-center gap-2 text-sm text-foreground/80">
                              <CheckCircle2 className={`w-4 h-4 ${isAccent ? 'text-accent' : 'text-primary'}`} />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Practice */}
                      <div className={`p-4 rounded-xl ${isAccent ? 'bg-accent/10' : 'bg-primary/10'}`}>
                        <div className="flex items-center gap-2 mb-1">
                          <Play className={`w-4 h-4 ${isAccent ? 'text-accent' : 'text-primary'}`} />
                          <span className={`text-sm font-medium ${isAccent ? 'text-accent' : 'text-primary'}`}>Practice Method</span>
                        </div>
                        <p className="text-sm text-foreground/80">{module.practice}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* CTA */}
            <div className="text-center mt-16">
              <Link to="/dashboard">
                <Button variant="hero" size="xl">
                  View Your Dashboard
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

export default SoftSkills;
