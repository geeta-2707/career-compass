import { useState } from "react";
import { 
  Compass, 
  Clock, 
  BookOpen, 
  Briefcase, 
  MessageCircle,
  ArrowRight,
  CheckCircle2
} from "lucide-react";

const problems = [
  {
    icon: Compass,
    problem: "Career Confusion from First Year",
    description: "Students don't know what domain to choose or what skills are needed. They follow trends, not clarity.",
    solution: "Personalized Career Mapping",
    solutionDesc: "AI-powered assessment to discover your strengths, interests, and ideal career path from day one.",
    features: ["Aptitude Analysis", "Industry Insights", "Custom Roadmap"]
  },
  {
    icon: Clock,
    problem: "Career Guidance Starts Too Late",
    description: "Placement prep begins in 3rd year when time is less, pressure is high, and weak basics are exposed.",
    solution: "4-Year Structured Program",
    solutionDesc: "Start from Year 1 with a structured curriculum that builds skills progressively and confidently.",
    features: ["Semester-wise Goals", "Progress Tracking", "Early Preparation"]
  },
  {
    icon: BookOpen,
    problem: "Gap Between Syllabus & Industry",
    description: "We study theory, but companies want coding, projects, problem-solving, and teamwork.",
    solution: "Industry-Aligned Curriculum",
    solutionDesc: "Learn what companies actually want with real projects, coding challenges, and practical skills.",
    features: ["Live Projects", "Tech Stack Training", "Case Studies"]
  },
  {
    icon: Briefcase,
    problem: "Lack of Real Work Experience",
    description: "Students graduate with marks and certificates but no real work exposure — dangerous in today's market.",
    solution: "Guaranteed Internships",
    solutionDesc: "Get matched with partner companies for hands-on experience that makes your resume stand out.",
    features: ["500+ Partners", "Paid Internships", "Industry Exposure"]
  },
  {
    icon: MessageCircle,
    problem: "Soft Skills Are Ignored",
    description: "Smart students lose opportunities due to fear of speaking, poor communication, and interview hesitation.",
    solution: "Complete Personality Development",
    solutionDesc: "Master communication, presentation, and interview skills with personalized coaching.",
    features: ["Mock Interviews", "Group Discussions", "Confidence Building"]
  }
];

const ProblemCard = ({ item, index }: { item: typeof problems[0]; index: number }) => {
  const [isHovered, setIsHovered] = useState(false);
  const Icon = item.icon;

  return (
    <div
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div 
        className={`
          relative h-full p-6 rounded-2xl border transition-all duration-500 overflow-hidden
          ${isHovered 
            ? 'bg-primary/10 border-primary/30 shadow-card-hover' 
            : 'bg-gradient-card border-border/50 shadow-card'
          }
        `}
      >
        {/* Background glow on hover */}
        <div 
          className={`absolute inset-0 bg-gradient-glow transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`}
        />

        <div className="relative z-10">
          {/* Icon */}
          <div 
            className={`
              w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all duration-300
              ${isHovered ? 'bg-primary text-primary-foreground scale-110' : 'bg-secondary text-primary'}
            `}
          >
            <Icon className="w-6 h-6" />
          </div>

          {/* Problem state */}
          <div className={`transition-all duration-300 ${isHovered ? 'opacity-0 h-0' : 'opacity-100'}`}>
            <h3 className="font-display text-xl font-semibold mb-3 text-foreground">
              {item.problem}
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {item.description}
            </p>
          </div>

          {/* Solution state */}
          <div className={`transition-all duration-300 ${isHovered ? 'opacity-100' : 'opacity-0 absolute inset-6 pt-16'}`}>
            <div className="flex items-center gap-2 text-primary mb-2">
              <CheckCircle2 className="w-5 h-5" />
              <span className="text-sm font-medium uppercase tracking-wide">Solution</span>
            </div>
            <h3 className="font-display text-xl font-semibold mb-3 text-foreground">
              {item.solution}
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
              {item.solutionDesc}
            </p>
            <div className="flex flex-wrap gap-2">
              {item.features.map((feature, i) => (
                <span 
                  key={i}
                  className="px-3 py-1 text-xs font-medium rounded-full bg-primary/20 text-primary"
                >
                  {feature}
                </span>
              ))}
            </div>
          </div>

          {/* Arrow indicator */}
          <div className={`absolute bottom-6 right-6 transition-all duration-300 ${isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}>
            <ArrowRight className="w-5 h-5 text-primary" />
          </div>
        </div>
      </div>
    </div>
  );
};

const Problems = () => {
  return (
    <section className="py-24 bg-background relative overflow-hidden" id="problems">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="container px-4">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary text-sm font-medium uppercase tracking-wider mb-4 block">
            The Real Problems
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-6">
            We Understand Your{" "}
            <span className="text-gradient">Struggles</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Hover over each card to discover how we turn every problem into your competitive advantage
          </p>
        </div>

        {/* Problem cards grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {problems.map((item, index) => (
            <ProblemCard key={index} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Problems;
