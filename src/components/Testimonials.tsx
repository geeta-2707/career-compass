import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Software Engineer at Google",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
    quote: "I was completely lost in my first year. CareerPath helped me discover my passion for coding and guided me step-by-step. Now I'm living my dream at Google!",
    rating: 5
  },
  {
    name: "Rahul Verma",
    role: "Product Manager at Microsoft",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    quote: "The mock interviews and soft skills training transformed my confidence. I went from being scared of interviews to acing them consistently.",
    rating: 5
  },
  {
    name: "Ananya Patel",
    role: "Data Scientist at Amazon",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    quote: "The internship program was a game-changer. Real work experience made all the difference in my placement interviews.",
    rating: 5
  }
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-secondary/30 relative overflow-hidden" id="testimonials">
      {/* Background glow */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />
      
      <div className="container px-4 relative z-10">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary text-sm font-medium uppercase tracking-wider mb-4 block">
            Success Stories
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-6">
            From Our{" "}
            <span className="text-gradient">Community</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Real stories from students who transformed their careers with us
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-gradient-card border border-border/50 rounded-2xl p-8 relative group hover:border-primary/30 transition-all duration-300 hover:shadow-card-hover"
            >
              {/* Quote icon */}
              <Quote className="absolute top-6 right-6 w-10 h-10 text-primary/20" />
              
              {/* Rating */}
              <div className="flex gap-1 mb-6">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-foreground/90 leading-relaxed mb-6 italic">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <img 
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover ring-2 ring-primary/20"
                />
                <div>
                  <h4 className="font-display font-semibold text-foreground">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
