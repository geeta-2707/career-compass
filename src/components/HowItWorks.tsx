import { UserCheck, Target, Rocket, Trophy } from "lucide-react";

const steps = [
  {
    icon: UserCheck,
    step: "01",
    title: "Take the Assessment",
    description: "Complete our comprehensive career aptitude test to discover your strengths, interests, and potential career paths.",
    color: "primary"
  },
  {
    icon: Target,
    step: "02",
    title: "Get Your Roadmap",
    description: "Receive a personalized learning path with milestones, skills to develop, and resources tailored to your goals.",
    color: "accent"
  },
  {
    icon: Rocket,
    step: "03",
    title: "Learn & Build",
    description: "Access industry-aligned courses, work on real projects, and build a portfolio that impresses recruiters.",
    color: "primary"
  },
  {
    icon: Trophy,
    step: "04",
    title: "Land Your Dream Job",
    description: "Get placement support with mock interviews, resume reviews, and direct connections to 500+ hiring partners.",
    color: "accent"
  }
];

const HowItWorks = () => {
  return (
    <section className="py-24 bg-secondary/30 relative overflow-hidden" id="how-it-works">
      {/* Background decorations */}
      <div className="absolute top-1/2 left-0 w-1/2 h-1/2 bg-gradient-glow opacity-30 -translate-y-1/2" />
      
      <div className="container px-4 relative z-10">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary text-sm font-medium uppercase tracking-wider mb-4 block">
            Your Journey
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-6">
            How It{" "}
            <span className="text-gradient">Works</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            A simple 4-step process to transform your career journey from confusion to clarity
          </p>
        </div>

        {/* Steps */}
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {steps.map((item, index) => {
              const Icon = item.icon;
              const isAccent = item.color === "accent";
              
              return (
                <div 
                  key={index}
                  className="relative group"
                >
                  {/* Connector line for desktop */}
                  {index < steps.length - 1 && index !== 1 && (
                    <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-px bg-border" />
                  )}
                  
                  <div className="bg-gradient-card border border-border/50 rounded-2xl p-8 h-full transition-all duration-300 hover:border-primary/30 hover:shadow-card-hover group-hover:-translate-y-1">
                    {/* Step number */}
                    <div className="flex items-start justify-between mb-6">
                      <div 
                        className={`
                          w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300
                          ${isAccent 
                            ? 'bg-accent/20 text-accent group-hover:bg-accent group-hover:text-accent-foreground' 
                            : 'bg-primary/20 text-primary group-hover:bg-primary group-hover:text-primary-foreground'
                          }
                        `}
                      >
                        <Icon className="w-7 h-7" />
                      </div>
                      <span 
                        className={`
                          font-display text-5xl font-bold opacity-20 group-hover:opacity-40 transition-opacity
                          ${isAccent ? 'text-accent' : 'text-primary'}
                        `}
                      >
                        {item.step}
                      </span>
                    </div>

                    {/* Content */}
                    <h3 className="font-display text-xl font-semibold mb-3 text-foreground">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
