import { Button } from "@/components/ui/button";
import { Bot, Sparkles } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-primary/90 to-accent/80" />
      </div>
      
      <div className="container mx-auto px-4 relative z-10 text-center">
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-background/10 backdrop-blur-sm rounded-full px-6 py-2 border border-background/20">
            <Sparkles className="w-4 h-4 text-accent-foreground" />
            <span className="text-sm text-primary-foreground font-medium">AI-Powered Career Assistant</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground leading-tight">
            Build Your Perfect Resume with{" "}
            <span className="bg-gradient-to-r from-accent to-accent-foreground bg-clip-text text-transparent">
              AI Precision
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-primary-foreground/90 max-w-2xl mx-auto">
            Leverage cutting-edge NLP and Machine Learning to create standout resumes, 
            analyze your skills, and ace your next interview.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button 
              size="lg" 
              variant="hero"
              onClick={() => scrollToSection('chat')}
              className="text-lg px-8 py-6 h-auto"
            >
              <Bot className="w-5 h-5" />
              Start AI Assistant
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => scrollToSection('features')}
              className="text-lg px-8 py-6 h-auto bg-background/10 backdrop-blur-sm border-background/30 text-primary-foreground hover:bg-background/20"
            >
              Explore Features
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 max-w-3xl mx-auto">
            {[
              { label: "Resume Generated", value: "10K+" },
              { label: "Skills Analyzed", value: "50K+" },
              { label: "Success Rate", value: "95%" },
            ].map((stat) => (
              <div key={stat.label} className="bg-background/10 backdrop-blur-sm rounded-lg p-6 border border-background/20">
                <div className="text-3xl font-bold text-primary-foreground">{stat.value}</div>
                <div className="text-sm text-primary-foreground/80 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;