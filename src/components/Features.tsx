import { 
  GraduationCap, 
  Users, 
  BarChart3, 
  Award,
  Laptop,
  HeartHandshake
} from "lucide-react";

const features = [
  {
    icon: GraduationCap,
    title: "Expert Mentorship",
    description: "Learn from industry professionals with 10+ years of experience in top companies."
  },
  {
    icon: Laptop,
    title: "Live Projects",
    description: "Work on real-world projects that solve actual business problems and build your portfolio."
  },
  {
    icon: Users,
    title: "Peer Community",
    description: "Join a community of 10,000+ driven students supporting each other's growth."
  },
  {
    icon: BarChart3,
    title: "Progress Tracking",
    description: "AI-powered dashboard to monitor your skills, achievements, and areas to improve."
  },
  {
    icon: Award,
    title: "Industry Certifications",
    description: "Earn recognized certifications that validate your skills to employers."
  },
  {
    icon: HeartHandshake,
    title: "Placement Support",
    description: "Dedicated team to prepare you for interviews and connect you with hiring partners."
  }
];

const Features = () => {
  return (
    <section className="py-24 bg-background relative" id="features">
      <div className="container px-4">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary text-sm font-medium uppercase tracking-wider mb-4 block">
            Why Choose Us
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-6">
            Everything You Need to{" "}
            <span className="text-gradient">Succeed</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            We provide comprehensive support at every stage of your career journey
          </p>
        </div>

        {/* Features grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            
            return (
              <div 
                key={index}
                className="group p-6 rounded-2xl border border-border/50 bg-card hover:border-primary/30 transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                  <Icon className="w-6 h-6 text-primary group-hover:text-primary-foreground" />
                </div>
                <h3 className="font-display text-lg font-semibold mb-2 text-foreground">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
