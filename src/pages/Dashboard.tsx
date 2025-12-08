import { Link } from "react-router-dom";
import { ArrowRight, Target, Code, Briefcase, MessageSquare, Trophy, TrendingUp, CheckCircle2, Circle, ChevronRight, Star, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24">
        {/* Hero Section */}
        <section className="py-12 md:py-16 bg-gradient-hero relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-glow opacity-50" />
          
          <div className="container px-4 relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <span className="text-primary text-sm font-medium uppercase tracking-wider mb-4 block">
                Screen 7: Student Dashboard
              </span>
              <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                Your Complete{" "}
                <span className="text-gradient">Career Journey</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-xl mx-auto">
                Everything in one place — from confusion to confidence
              </p>
            </div>
          </div>
        </section>

        {/* Dashboard Content */}
        <section className="py-12 md:py-16">
          <div className="container px-4">
            <div className="max-w-7xl mx-auto">
              
              {/* Top Row - Overview Cards */}
              <div className="grid md:grid-cols-4 gap-6 mb-8">
                <div className="bg-gradient-card border border-border/50 rounded-2xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Target className="w-5 h-5 text-primary" />
                    </div>
                    <span className="text-sm text-muted-foreground">Chosen Domain</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-foreground">Software Development</h3>
                  <p className="text-sm text-primary mt-1">Full Stack Path</p>
                </div>

                <div className="bg-gradient-card border border-border/50 rounded-2xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-accent" />
                    </div>
                    <span className="text-sm text-muted-foreground">Current Year</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-foreground">2nd Year</h3>
                  <p className="text-sm text-accent mt-1">Skill Building Phase</p>
                </div>

                <div className="bg-gradient-card border border-border/50 rounded-2xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center">
                      <Award className="w-5 h-5 text-green-500" />
                    </div>
                    <span className="text-sm text-muted-foreground">Overall Progress</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-foreground">68%</h3>
                  <div className="w-full h-2 bg-secondary rounded-full mt-2">
                    <div className="w-[68%] h-full bg-green-500 rounded-full" />
                  </div>
                </div>

                <div className="bg-gradient-card border border-border/50 rounded-2xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Trophy className="w-5 h-5 text-primary" />
                    </div>
                    <span className="text-sm text-muted-foreground">Placement Ready</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-foreground">On Track</h3>
                  <p className="text-sm text-primary mt-1">12 months to go</p>
                </div>
              </div>

              {/* Main Grid */}
              <div className="grid lg:grid-cols-3 gap-8">
                
                {/* Skills Progress */}
                <div className="lg:col-span-2 bg-gradient-card border border-border/50 rounded-2xl p-6 md:p-8">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-display text-xl font-bold text-foreground flex items-center gap-2">
                      <Code className="w-5 h-5 text-primary" />
                      Skills Progress
                    </h3>
                    <Link to="/skill-bridge" className="text-sm text-primary hover:underline">View All</Link>
                  </div>
                  
                  <div className="space-y-5">
                    {[
                      { skill: "React.js", progress: 85, level: "Advanced" },
                      { skill: "Node.js", progress: 70, level: "Intermediate" },
                      { skill: "Data Structures", progress: 60, level: "Intermediate" },
                      { skill: "System Design", progress: 30, level: "Beginner" },
                      { skill: "SQL & Databases", progress: 75, level: "Intermediate" }
                    ].map((item, index) => (
                      <div key={index}>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-foreground">{item.skill}</span>
                          <span className="text-xs text-muted-foreground">{item.level}</span>
                        </div>
                        <div className="w-full h-2 bg-secondary rounded-full">
                          <div 
                            className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-500"
                            style={{ width: `${item.progress}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Soft Skills Score */}
                <div className="bg-gradient-card border border-border/50 rounded-2xl p-6 md:p-8">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-display text-xl font-bold text-foreground flex items-center gap-2">
                      <MessageSquare className="w-5 h-5 text-accent" />
                      Soft Skills
                    </h3>
                    <Link to="/soft-skills" className="text-sm text-primary hover:underline">Improve</Link>
                  </div>
                  
                  <div className="space-y-4">
                    {[
                      { skill: "Communication", score: 4, max: 5 },
                      { skill: "Public Speaking", score: 3, max: 5 },
                      { skill: "Interview Skills", score: 3, max: 5 },
                      { skill: "Team Collaboration", score: 4, max: 5 },
                      { skill: "Leadership", score: 2, max: 5 }
                    ].map((item, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <span className="text-sm text-foreground">{item.skill}</span>
                        <div className="flex gap-1">
                          {Array.from({ length: item.max }).map((_, i) => (
                            <Star 
                              key={i} 
                              className={`w-4 h-4 ${i < item.score ? 'fill-accent text-accent' : 'text-muted-foreground/30'}`}
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Internships */}
                <div className="bg-gradient-card border border-border/50 rounded-2xl p-6 md:p-8">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-display text-xl font-bold text-foreground flex items-center gap-2">
                      <Briefcase className="w-5 h-5 text-primary" />
                      Internships
                    </h3>
                    <Link to="/internships" className="text-sm text-primary hover:underline">Find More</Link>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20">
                      <div className="flex items-center gap-2 mb-1">
                        <CheckCircle2 className="w-4 h-4 text-green-500" />
                        <span className="text-sm font-medium text-foreground">Completed</span>
                      </div>
                      <p className="text-sm text-muted-foreground">Frontend Intern @ Tech Startup</p>
                      <p className="text-xs text-muted-foreground mt-1">3 months • Remote</p>
                    </div>
                    
                    <div className="p-4 rounded-xl bg-primary/10 border border-primary/20">
                      <div className="flex items-center gap-2 mb-1">
                        <Circle className="w-4 h-4 text-primary" />
                        <span className="text-sm font-medium text-foreground">In Progress</span>
                      </div>
                      <p className="text-sm text-muted-foreground">Full Stack Intern @ E-commerce</p>
                      <p className="text-xs text-muted-foreground mt-1">2 months remaining</p>
                    </div>
                  </div>
                </div>

                {/* Year-wise Roadmap Progress */}
                <div className="lg:col-span-2 bg-gradient-card border border-border/50 rounded-2xl p-6 md:p-8">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-display text-xl font-bold text-foreground flex items-center gap-2">
                      <Target className="w-5 h-5 text-primary" />
                      Roadmap Progress
                    </h3>
                    <Link to="/roadmap" className="text-sm text-primary hover:underline">View Full Roadmap</Link>
                  </div>
                  
                  <div className="grid grid-cols-4 gap-4">
                    {[
                      { year: "1st Year", status: "completed", label: "Completed" },
                      { year: "2nd Year", status: "current", label: "In Progress" },
                      { year: "3rd Year", status: "upcoming", label: "Upcoming" },
                      { year: "Final Year", status: "upcoming", label: "Upcoming" }
                    ].map((item, index) => (
                      <div 
                        key={index}
                        className={`p-4 rounded-xl text-center border ${
                          item.status === 'completed' 
                            ? 'bg-green-500/10 border-green-500/30' 
                            : item.status === 'current'
                            ? 'bg-primary/10 border-primary/30'
                            : 'bg-secondary/50 border-border/50'
                        }`}
                      >
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-2 ${
                          item.status === 'completed'
                            ? 'bg-green-500 text-white'
                            : item.status === 'current'
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-secondary text-muted-foreground'
                        }`}>
                          {item.status === 'completed' ? (
                            <CheckCircle2 className="w-4 h-4" />
                          ) : (
                            <span className="text-xs font-bold">{index + 1}</span>
                          )}
                        </div>
                        <h4 className="font-semibold text-sm text-foreground">{item.year}</h4>
                        <p className={`text-xs mt-1 ${
                          item.status === 'completed'
                            ? 'text-green-500'
                            : item.status === 'current'
                            ? 'text-primary'
                            : 'text-muted-foreground'
                        }`}>{item.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom CTA */}
              <div className="mt-12 text-center bg-gradient-card border border-primary/20 rounded-2xl p-8 md:p-12">
                <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4">
                  This is Your{" "}
                  <span className="text-gradient">Career Companion</span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
                  From confusion to confidence, from theory to industry — your complete career growth tracked in one place.
                </p>
                <Link to="/">
                  <Button variant="hero" size="xl">
                    Start Your Journey
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
