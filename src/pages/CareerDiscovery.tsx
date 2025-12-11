import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, Code, Settings, Palette, Briefcase, FlaskConical, Lightbulb, ChevronRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import dreamforgeLogo from "@/assets/dreamforge-logo.png";

const allDomains = [
  {
    id: "software",
    icon: Code,
    title: "Software Development",
    description: "Build applications, websites, and software systems",
    skills: ["Programming", "Problem Solving", "Data Structures", "Web Development"],
    tools: ["Python", "JavaScript", "React", "Node.js", "Git"],
    roles: ["Software Engineer", "Full Stack Developer", "Mobile App Developer", "DevOps Engineer"]
  },
  {
    id: "core",
    icon: Settings,
    title: "Core Engineering",
    description: "Work with hardware, manufacturing, and infrastructure",
    skills: ["Technical Drawing", "Analysis", "Project Management", "Quality Control"],
    tools: ["AutoCAD", "MATLAB", "SolidWorks", "ANSYS"],
    roles: ["Mechanical Engineer", "Civil Engineer", "Electrical Engineer", "Production Manager"]
  },
  {
    id: "design",
    icon: Palette,
    title: "Design & Creative",
    description: "Create visual experiences and user interfaces",
    skills: ["Visual Design", "UX Research", "Prototyping", "Typography"],
    tools: ["Figma", "Adobe XD", "Photoshop", "Illustrator"],
    roles: ["UI/UX Designer", "Graphic Designer", "Product Designer", "Design Lead"]
  },
  {
    id: "management",
    icon: Briefcase,
    title: "Management & Business",
    description: "Lead teams, strategize, and drive business growth",
    skills: ["Leadership", "Communication", "Strategic Thinking", "Finance"],
    tools: ["Excel", "PowerBI", "Tableau", "Salesforce"],
    roles: ["Product Manager", "Business Analyst", "Consultant", "Operations Manager"]
  },
  {
    id: "research",
    icon: FlaskConical,
    title: "Research & Academia",
    description: "Push the boundaries of knowledge through research",
    skills: ["Critical Thinking", "Data Analysis", "Technical Writing", "Experimentation"],
    tools: ["R", "SPSS", "LaTeX", "Research Databases"],
    roles: ["Research Scientist", "Professor", "Data Researcher", "R&D Engineer"]
  },
  {
    id: "entrepreneurship",
    icon: Lightbulb,
    title: "Entrepreneurship",
    description: "Build your own venture and solve real-world problems",
    skills: ["Innovation", "Risk-taking", "Networking", "Resource Management"],
    tools: ["Business Model Canvas", "Pitch Decks", "Analytics", "CRM"],
    roles: ["Startup Founder", "CEO", "Product Owner", "Venture Builder"]
  }
];

const CareerDiscovery = () => {
  const [searchParams] = useSearchParams();
  const matchedParam = searchParams.get('matched');
  const matchedDomains = matchedParam ? matchedParam.split(',') : null;
  
  // Filter domains if we have matched careers from quiz
  const domains = matchedDomains 
    ? allDomains.filter(d => matchedDomains.includes(d.id))
    : allDomains;

  const isPersonalized = matchedDomains && matchedDomains.length > 0;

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
              {/* DreamForge branding */}
              <div className="flex items-center justify-center gap-2 mb-6">
                <img src={dreamforgeLogo} alt="DreamForge" className="h-8 w-auto" />
              </div>
              
              {isPersonalized && (
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 text-primary mb-6">
                  <Sparkles className="w-4 h-4" />
                  <span className="text-sm font-medium">Personalized for You</span>
                </div>
              )}
              
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                {isPersonalized ? (
                  <>
                    Your{" "}
                    <span className="text-gradient">Matched Careers</span>
                  </>
                ) : (
                  <>
                    Explore Your{" "}
                    <span className="text-gradient">Perfect Domain</span>
                  </>
                )}
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                {isPersonalized 
                  ? `Based on your quiz answers, we've identified ${domains.length} career path${domains.length > 1 ? 's' : ''} that match your personality and interests.`
                  : "Stop blindly following friends or trends. Explore every career path with complete clarity — skills needed, tools used, and real job roles."
                }
              </p>
            </div>
          </div>
        </section>

        {/* Domain Cards */}
        <section className="py-16 md:py-24">
          <div className="container px-4">
            <div className={`grid gap-8 max-w-7xl mx-auto ${domains.length === 1 ? 'md:grid-cols-1 max-w-2xl' : domains.length === 2 ? 'md:grid-cols-2 max-w-4xl' : 'md:grid-cols-2 lg:grid-cols-3'}`}>
              {domains.map((domain, index) => {
                const Icon = domain.icon;
                return (
                  <div 
                    key={index}
                    className="group bg-gradient-card border border-border/50 rounded-2xl p-8 hover:border-primary/30 transition-all duration-300 hover:shadow-card-hover hover:-translate-y-2"
                  >
                    {/* Icon & Title */}
                    <div className="flex items-start gap-4 mb-6">
                      <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                        <Icon className="w-7 h-7 text-primary group-hover:text-primary-foreground" />
                      </div>
                      <div>
                        <h3 className="font-display text-xl font-semibold text-foreground mb-1">
                          {domain.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {domain.description}
                        </p>
                      </div>
                    </div>

                    {/* Skills */}
                    <div className="mb-5">
                      <h4 className="text-xs font-medium uppercase tracking-wider text-primary mb-3">Skills Needed</h4>
                      <div className="flex flex-wrap gap-2">
                        {domain.skills.map((skill, i) => (
                          <span key={i} className="px-3 py-1 text-xs rounded-full bg-secondary text-muted-foreground">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Tools */}
                    <div className="mb-5">
                      <h4 className="text-xs font-medium uppercase tracking-wider text-accent mb-3">Tools & Tech</h4>
                      <div className="flex flex-wrap gap-2">
                        {domain.tools.map((tool, i) => (
                          <span key={i} className="px-3 py-1 text-xs rounded-full bg-accent/10 text-accent">
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Roles */}
                    <div>
                      <h4 className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-3">Career Roles</h4>
                      <ul className="space-y-2">
                        {domain.roles.map((role, i) => (
                          <li key={i} className="flex items-center gap-2 text-sm text-foreground/80">
                            <ChevronRight className="w-4 h-4 text-primary" />
                            {role}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* CTA */}
            <div className="text-center mt-16">
              <Link to={`/roadmap${matchedParam ? `?career=${matchedDomains?.[0]}` : ''}`}>
                <Button variant="hero" size="xl">
                  Get Your Personalized Roadmap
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

export default CareerDiscovery;