import { Card, CardContent } from "@/components/ui/card";
import { Upload, BrainCircuit, FileCheck, Award } from "lucide-react";

const HowItWorks = () => {
  const steps = [
    {
      icon: <Upload className="w-8 h-8" />,
      title: "Upload or Start Fresh",
      description: "Upload your existing resume or start from scratch with our AI-guided builder.",
      color: "bg-primary/10 text-primary"
    },
    {
      icon: <BrainCircuit className="w-8 h-8" />,
      title: "AI Analysis & Optimization",
      description: "Our NLP models analyze content, extract skills, and match against job requirements.",
      color: "bg-accent/10 text-accent"
    },
    {
      icon: <FileCheck className="w-8 h-8" />,
      title: "Generate Tailored Resume",
      description: "Receive an ATS-optimized resume customized for your target role and industry.",
      color: "bg-success/10 text-success"
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Interview & Career Prep",
      description: "Get personalized interview questions, skill recommendations, and portfolio tips.",
      color: "bg-primary/10 text-primary"
    },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">How It Works</h2>
          <p className="text-xl text-muted-foreground">
            Simple, intelligent, and fully automated career assistance in four steps
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <Card className="h-full hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <div className={`inline-flex p-4 rounded-lg ${step.color} mb-4`}>
                    {step.icon}
                  </div>
                  <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                    {index + 1}
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </CardContent>
              </Card>
              
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-border" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;