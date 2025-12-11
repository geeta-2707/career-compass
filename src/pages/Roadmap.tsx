import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, BookOpen, Code, Briefcase, Trophy, CheckCircle2, Palette, Settings, FlaskConical, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import dreamforgeLogo from "@/assets/dreamforge-logo.png";

const careerRoadmaps: Record<string, {
  title: string;
  icon: typeof Code;
  years: typeof genericYearData;
}> = {
  software: {
    title: "Software Development",
    icon: Code,
    years: [
      {
        year: "1st Year",
        title: "Learn Programming Fundamentals",
        icon: BookOpen,
        color: "primary",
        focus: "Foundation & Basics",
        tasks: [
          "Master one programming language (Python/JavaScript)",
          "Learn HTML, CSS basics",
          "Understand basic algorithms and logic",
          "Complete online coding challenges",
          "Build your first simple project"
        ],
        skills: ["Programming Logic", "HTML/CSS", "Problem Solving", "Git Basics"],
        outcome: "Solid foundation in programming concepts"
      },
      {
        year: "2nd Year",
        title: "Build Real Projects",
        icon: Code,
        color: "accent",
        focus: "Skill Development",
        tasks: [
          "Learn a framework (React/Node.js)",
          "Build 3-4 portfolio projects",
          "Start Data Structures & Algorithms",
          "Contribute to open source",
          "Create GitHub portfolio"
        ],
        skills: ["React/Node.js", "DSA", "API Integration", "Database Basics"],
        outcome: "Strong portfolio with demonstrable projects"
      },
      {
        year: "3rd Year",
        title: "Get Industry Experience",
        icon: Briefcase,
        color: "primary",
        focus: "Real-World Exposure",
        tasks: [
          "Apply for software internships",
          "Work on production-level code",
          "Learn system design basics",
          "Practice coding interviews",
          "Build network on LinkedIn"
        ],
        skills: ["System Design", "Testing", "Agile/Scrum", "Interview Skills"],
        outcome: "Real internship experience and industry connections"
      },
      {
        year: "Final Year",
        title: "Land Your Dream Job",
        icon: Trophy,
        color: "accent",
        focus: "Placement Preparation",
        tasks: [
          "Crack placement coding rounds",
          "Prepare for technical interviews",
          "Negotiate job offers",
          "Complete capstone project",
          "Plan specialization path"
        ],
        skills: ["Advanced DSA", "System Design", "Negotiation", "Personal Branding"],
        outcome: "Software Engineer role at a top company"
      }
    ]
  },
  design: {
    title: "Design & Creative",
    icon: Palette,
    years: [
      {
        year: "1st Year",
        title: "Design Fundamentals",
        icon: BookOpen,
        color: "primary",
        focus: "Visual Basics",
        tasks: [
          "Learn design principles and theory",
          "Master Figma basics",
          "Study color theory and typography",
          "Analyze great design examples",
          "Create simple design projects"
        ],
        skills: ["Design Principles", "Figma", "Color Theory", "Typography"],
        outcome: "Understanding of design fundamentals"
      },
      {
        year: "2nd Year",
        title: "Build Your Portfolio",
        icon: Palette,
        color: "accent",
        focus: "Practical Design",
        tasks: [
          "Learn UX research methods",
          "Create 5+ case studies",
          "Master prototyping tools",
          "Design mobile & web interfaces",
          "Build Behance/Dribbble presence"
        ],
        skills: ["UX Research", "Prototyping", "UI Design", "Case Studies"],
        outcome: "Professional portfolio with real projects"
      },
      {
        year: "3rd Year",
        title: "Gain Industry Experience",
        icon: Briefcase,
        color: "primary",
        focus: "Professional Growth",
        tasks: [
          "Get design internship",
          "Work with real clients",
          "Learn design systems",
          "Collaborate with developers",
          "Build professional network"
        ],
        skills: ["Design Systems", "Client Communication", "Collaboration", "Feedback"],
        outcome: "Real-world design experience"
      },
      {
        year: "Final Year",
        title: "Launch Your Design Career",
        icon: Trophy,
        color: "accent",
        focus: "Career Launch",
        tasks: [
          "Apply for design roles",
          "Prepare portfolio presentation",
          "Negotiate offers",
          "Specialize (UI/UX/Product)",
          "Build thought leadership"
        ],
        skills: ["Portfolio Presentation", "Specialization", "Negotiation", "Leadership"],
        outcome: "Design role at a top company"
      }
    ]
  },
  management: {
    title: "Management & Business",
    icon: Briefcase,
    years: [
      {
        year: "1st Year",
        title: "Business Fundamentals",
        icon: BookOpen,
        color: "primary",
        focus: "Foundation",
        tasks: [
          "Learn business basics",
          "Study management principles",
          "Develop communication skills",
          "Join business clubs",
          "Read business case studies"
        ],
        skills: ["Business Basics", "Communication", "Excel", "Teamwork"],
        outcome: "Understanding of business fundamentals"
      },
      {
        year: "2nd Year",
        title: "Develop Leadership",
        icon: Briefcase,
        color: "accent",
        focus: "Skill Building",
        tasks: [
          "Lead club/team projects",
          "Learn data analysis",
          "Study marketing & finance",
          "Participate in competitions",
          "Build presentation skills"
        ],
        skills: ["Leadership", "Data Analysis", "Marketing", "Presentations"],
        outcome: "Leadership experience and analytical skills"
      },
      {
        year: "3rd Year",
        title: "Industry Exposure",
        icon: Briefcase,
        color: "primary",
        focus: "Real Experience",
        tasks: [
          "Get management internship",
          "Work on real business problems",
          "Learn project management",
          "Network with professionals",
          "Prepare for MBA/jobs"
        ],
        skills: ["Project Management", "Stakeholder Management", "Strategy", "Networking"],
        outcome: "Professional management experience"
      },
      {
        year: "Final Year",
        title: "Launch Leadership Career",
        icon: Trophy,
        color: "accent",
        focus: "Career Start",
        tasks: [
          "Apply for analyst/associate roles",
          "Crack case interviews",
          "Consider MBA options",
          "Build personal brand",
          "Plan career trajectory"
        ],
        skills: ["Case Interviews", "Strategic Thinking", "Personal Branding", "Decision Making"],
        outcome: "Management role or MBA admission"
      }
    ]
  },
  research: {
    title: "Research & Academia",
    icon: FlaskConical,
    years: [
      {
        year: "1st Year",
        title: "Build Research Foundation",
        icon: BookOpen,
        color: "primary",
        focus: "Academic Basics",
        tasks: [
          "Excel in core subjects",
          "Learn research methodology",
          "Read academic papers",
          "Identify research interests",
          "Connect with professors"
        ],
        skills: ["Academic Writing", "Research Methods", "Critical Reading", "Analysis"],
        outcome: "Strong academic foundation and curiosity"
      },
      {
        year: "2nd Year",
        title: "Start Research Work",
        icon: FlaskConical,
        color: "accent",
        focus: "Hands-on Research",
        tasks: [
          "Join research groups",
          "Assist in ongoing projects",
          "Learn statistical tools (R/SPSS)",
          "Write first research paper",
          "Present at seminars"
        ],
        skills: ["Statistics", "Data Collection", "Paper Writing", "Presentations"],
        outcome: "First research experience and publication"
      },
      {
        year: "3rd Year",
        title: "Deepen Expertise",
        icon: Briefcase,
        color: "primary",
        focus: "Specialization",
        tasks: [
          "Lead research project",
          "Apply for research internships",
          "Publish in conferences",
          "Build research network",
          "Prepare for higher studies"
        ],
        skills: ["Independent Research", "Peer Review", "Collaboration", "Grant Writing"],
        outcome: "Publications and research network"
      },
      {
        year: "Final Year",
        title: "Academic Career Launch",
        icon: Trophy,
        color: "accent",
        focus: "Next Steps",
        tasks: [
          "Apply for MS/PhD programs",
          "Secure research positions",
          "Complete thesis/project",
          "Get recommendation letters",
          "Plan academic career"
        ],
        skills: ["Thesis Writing", "GRE Prep", "Applications", "Career Planning"],
        outcome: "Admission to top graduate programs"
      }
    ]
  },
  entrepreneurship: {
    title: "Entrepreneurship",
    icon: Lightbulb,
    years: [
      {
        year: "1st Year",
        title: "Develop Entrepreneurial Mindset",
        icon: BookOpen,
        color: "primary",
        focus: "Foundation",
        tasks: [
          "Learn startup basics",
          "Study successful founders",
          "Identify problems worth solving",
          "Join entrepreneurship cells",
          "Build diverse skill set"
        ],
        skills: ["Problem Identification", "Networking", "Learning Agility", "Creativity"],
        outcome: "Entrepreneurial mindset and awareness"
      },
      {
        year: "2nd Year",
        title: "Validate Your Ideas",
        icon: Lightbulb,
        color: "accent",
        focus: "Ideation & Validation",
        tasks: [
          "Generate and test ideas",
          "Talk to potential customers",
          "Build MVPs/prototypes",
          "Participate in hackathons",
          "Learn basic tech/design"
        ],
        skills: ["Customer Discovery", "MVP Building", "Pitching", "Iteration"],
        outcome: "Validated business ideas"
      },
      {
        year: "3rd Year",
        title: "Build & Launch",
        icon: Briefcase,
        color: "primary",
        focus: "Execution",
        tasks: [
          "Launch your first venture",
          "Get initial customers",
          "Apply to incubators",
          "Build a small team",
          "Learn fundraising basics"
        ],
        skills: ["Product Launch", "Sales", "Team Building", "Pitching to Investors"],
        outcome: "Launched startup with early traction"
      },
      {
        year: "Final Year",
        title: "Scale or Pivot",
        icon: Trophy,
        color: "accent",
        focus: "Growth",
        tasks: [
          "Scale your startup",
          "Raise seed funding",
          "Build sustainable business",
          "Have backup plan (jobs)",
          "Plan long-term vision"
        ],
        skills: ["Scaling", "Fundraising", "Leadership", "Strategic Planning"],
        outcome: "Growing startup or valuable experience"
      }
    ]
  },
  core: {
    title: "Core Engineering",
    icon: Settings,
    years: [
      {
        year: "1st Year",
        title: "Engineering Fundamentals",
        icon: BookOpen,
        color: "primary",
        focus: "Core Basics",
        tasks: [
          "Excel in core subjects",
          "Learn engineering drawing",
          "Understand materials/mechanics",
          "Visit workshops/labs",
          "Join technical clubs"
        ],
        skills: ["Engineering Drawing", "Mathematics", "Physics", "Workshop Skills"],
        outcome: "Strong engineering fundamentals"
      },
      {
        year: "2nd Year",
        title: "Hands-on Learning",
        icon: Settings,
        color: "accent",
        focus: "Practical Skills",
        tasks: [
          "Learn CAD tools (AutoCAD/SolidWorks)",
          "Work on mini projects",
          "Study industry standards",
          "Get certifications",
          "Participate in competitions"
        ],
        skills: ["CAD Software", "Project Work", "Standards", "Technical Writing"],
        outcome: "Practical skills and certifications"
      },
      {
        year: "3rd Year",
        title: "Industry Internship",
        icon: Briefcase,
        color: "primary",
        focus: "Real Experience",
        tasks: [
          "Get core industry internship",
          "Work on real projects",
          "Learn industry processes",
          "Build professional network",
          "Prepare for GATE/jobs"
        ],
        skills: ["Industry Tools", "Quality Control", "Safety Standards", "Teamwork"],
        outcome: "Industry experience and connections"
      },
      {
        year: "Final Year",
        title: "Career Launch",
        icon: Trophy,
        color: "accent",
        focus: "Placement",
        tasks: [
          "Crack placement interviews",
          "Clear GATE (if PSU/MS)",
          "Complete major project",
          "Get professional certifications",
          "Plan career growth"
        ],
        skills: ["Interview Prep", "GATE", "Project Management", "Career Planning"],
        outcome: "Core engineering job or higher studies"
      }
    ]
  }
};

const genericYearData = [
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
  const [searchParams] = useSearchParams();
  const careerParam = searchParams.get('career');
  
  const selectedCareer = careerParam && careerRoadmaps[careerParam] 
    ? careerRoadmaps[careerParam]
    : null;
  
  const yearData = selectedCareer ? selectedCareer.years : genericYearData;
  const CareerIcon = selectedCareer?.icon || BookOpen;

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
              {/* DreamForge branding */}
              <div className="flex items-center justify-center gap-2 mb-6">
                <img src={dreamforgeLogo} alt="DreamForge" className="h-8 w-auto" />
              </div>

              {selectedCareer && (
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 text-primary mb-6">
                  <CareerIcon className="w-4 h-4" />
                  <span className="text-sm font-medium">{selectedCareer.title} Path</span>
                </div>
              )}

              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                Your 4-Year{" "}
                <span className="text-gradient">Career Blueprint</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                {selectedCareer 
                  ? `A personalized roadmap to become a successful ${selectedCareer.title} professional. Follow this step-by-step plan.`
                  : "No more last-minute panic. Follow a calm, step-by-step plan that builds your career progressively from Day 1."
                }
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