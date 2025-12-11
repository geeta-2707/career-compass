import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import CareerAssessment from "./CareerAssessment";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero">
      {/* Background glow effects */}
      <div className="absolute inset-0 bg-gradient-glow opacity-50" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
      
      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      />

      <div className="container relative z-10 px-4 py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main headline */}
          <h1 
            className="font-display text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 animate-fade-up"
          >
            From{" "}
            <span className="text-gradient">Confusion</span>
            <br />
            to Career{" "}
            <span className="text-gradient">Clarity</span>
          </h1>

          {/* Pain points */}
          <div 
            className="flex flex-col items-center gap-3 mb-10 animate-fade-up"
            style={{ animationDelay: '0.1s' }}
          >
            <p className="text-lg md:text-xl text-muted-foreground">
              Not sure what to choose?
            </p>
            <p className="text-lg md:text-xl text-muted-foreground">
              Worried about placements?
            </p>
            <p className="text-lg md:text-xl text-muted-foreground">
              Don&apos;t know what skills matter?
            </p>
          </div>

          {/* CTA buttons */}
          <div 
            className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up"
            style={{ animationDelay: '0.2s' }}
          >
            <CareerAssessment 
              trigger={
                <Button variant="glow" size="xl" className="gap-2">
                  <Sparkles className="w-5 h-5" />
                  Discover My Career Path
                </Button>
              }
            />
            <Link to="/career-discovery">
              <Button variant="outline" size="lg" className="gap-2 border-primary/30 hover:bg-primary/10">
                Explore All Careers
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          {/* Tagline */}
          <p 
            className="text-muted-foreground mt-8 text-sm animate-fade-up"
            style={{ animationDelay: '0.3s' }}
          >
            Your career starts here — let us guide you.
          </p>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-primary rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
