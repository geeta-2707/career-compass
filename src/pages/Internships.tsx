import { Link } from "react-router-dom";
import { ArrowRight, Building2, Clock, MapPin, Globe, Laptop, Users, Star, Filter, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const internshipCategories = [
  { icon: Laptop, label: "Virtual Internships", description: "Work from anywhere, flexible timing" },
  { icon: Building2, label: "On-site Internships", description: "In-office industry experience" },
  { icon: Users, label: "Live Projects", description: "Real client projects with mentorship" },
  { icon: Star, label: "Startup Opportunities", description: "Fast-paced startup environment" }
];

const internships = [
  {
    company: "Tech Startup",
    role: "Frontend Developer Intern",
    skills: ["React", "JavaScript", "CSS"],
    duration: "3 months",
    mode: "Remote",
    type: "Virtual",
    stipend: "Paid",
    description: "Build user interfaces for a growing EdTech platform"
  },
  {
    company: "Digital Agency",
    role: "UI/UX Design Intern",
    skills: ["Figma", "User Research", "Prototyping"],
    duration: "2 months",
    mode: "Hybrid",
    type: "Live Project",
    stipend: "Paid",
    description: "Design mobile app experiences for real clients"
  },
  {
    company: "Software Company",
    role: "Backend Developer Intern",
    skills: ["Node.js", "MongoDB", "APIs"],
    duration: "6 months",
    mode: "On-site",
    type: "On-site",
    stipend: "Paid",
    description: "Develop scalable backend systems for enterprise software"
  },
  {
    company: "Data Analytics Firm",
    role: "Data Analyst Intern",
    skills: ["Python", "SQL", "Tableau"],
    duration: "3 months",
    mode: "Remote",
    type: "Virtual",
    stipend: "Paid",
    description: "Analyze business data and create insightful dashboards"
  },
  {
    company: "E-commerce Startup",
    role: "Full Stack Developer Intern",
    skills: ["React", "Node.js", "PostgreSQL"],
    duration: "4 months",
    mode: "Remote",
    type: "Startup",
    stipend: "Paid",
    description: "Build end-to-end features for growing marketplace"
  },
  {
    company: "Marketing Tech Company",
    role: "Product Management Intern",
    skills: ["Product Strategy", "Analytics", "Agile"],
    duration: "3 months",
    mode: "Hybrid",
    type: "Live Project",
    stipend: "Paid",
    description: "Lead feature development from ideation to launch"
  }
];

const getModeColor = (mode: string) => {
  switch (mode) {
    case "Remote": return "bg-green-500/10 text-green-500";
    case "On-site": return "bg-blue-500/10 text-blue-500";
    case "Hybrid": return "bg-purple-500/10 text-purple-500";
    default: return "bg-secondary text-muted-foreground";
  }
};

const getTypeIcon = (type: string) => {
  switch (type) {
    case "Virtual": return Laptop;
    case "On-site": return Building2;
    case "Startup": return Star;
    case "Live Project": return Users;
    default: return Building2;
  }
};

const Internships = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24">
        {/* Hero Section */}
        <section className="py-16 md:py-24 bg-gradient-hero relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-glow opacity-50" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse-slow" />
          
          <div className="container px-4 relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <span className="text-primary text-sm font-medium uppercase tracking-wider mb-4 block">
                Screen 5: Internship Zone
              </span>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                Get{" "}
                <span className="text-gradient">Real Experience</span>{" "}
                Before Graduation
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                Don&apos;t graduate with just marks and certificates. Get hands-on experience that makes your resume stand out.
              </p>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="py-12 border-b border-border/50">
          <div className="container px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
              {internshipCategories.map((cat, index) => {
                const Icon = cat.icon;
                return (
                  <div 
                    key={index}
                    className="bg-gradient-card border border-border/50 rounded-xl p-5 text-center hover:border-primary/30 transition-all duration-300 cursor-pointer group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                      <Icon className="w-6 h-6 text-primary group-hover:text-primary-foreground" />
                    </div>
                    <h4 className="font-semibold text-foreground text-sm mb-1">{cat.label}</h4>
                    <p className="text-xs text-muted-foreground">{cat.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Internship Listings */}
        <section className="py-16 md:py-24">
          <div className="container px-4">
            <div className="max-w-6xl mx-auto">
              {/* Section Header */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-10">
                <div>
                  <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">
                    Available Opportunities
                  </h2>
                  <p className="text-muted-foreground">Curated internships matching your skills and goals</p>
                </div>
              </div>

              {/* Listings Grid */}
              <div className="grid md:grid-cols-2 gap-6">
                {internships.map((internship, index) => {
                  const TypeIcon = getTypeIcon(internship.type);
                  return (
                    <div 
                      key={index}
                      className="bg-gradient-card border border-border/50 rounded-2xl p-6 hover:border-primary/30 transition-all duration-300 hover:shadow-card-hover group"
                    >
                      {/* Header */}
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="font-display text-lg font-semibold text-foreground mb-1">
                            {internship.role}
                          </h3>
                          <p className="text-sm text-muted-foreground flex items-center gap-2">
                            <Building2 className="w-4 h-4" />
                            {internship.company}
                          </p>
                        </div>
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                          <TypeIcon className="w-5 h-5 text-primary" />
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                        {internship.description}
                      </p>

                      {/* Skills */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {internship.skills.map((skill, i) => (
                          <span key={i} className="px-3 py-1 text-xs rounded-full bg-secondary text-foreground">
                            {skill}
                          </span>
                        ))}
                      </div>

                      {/* Meta */}
                      <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-border/50">
                        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <Clock className="w-3.5 h-3.5" />
                          {internship.duration}
                        </span>
                        <span className={`flex items-center gap-1.5 text-xs px-2 py-0.5 rounded-full ${getModeColor(internship.mode)}`}>
                          <Globe className="w-3.5 h-3.5" />
                          {internship.mode}
                        </span>
                        <span className="flex items-center gap-1.5 text-xs text-green-500 bg-green-500/10 px-2 py-0.5 rounded-full">
                          {internship.stipend}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* CTA */}
            <div className="text-center mt-16">
              <Link to="/soft-skills">
                <Button variant="hero" size="xl">
                  Develop Soft Skills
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

export default Internships;
