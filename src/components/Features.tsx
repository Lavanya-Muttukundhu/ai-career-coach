import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Bot, FileText, Target, Sparkles, BrainCircuit, TrendingUp } from "lucide-react";
import aiIcon from "@/assets/ai-assistant-icon.png";
import resumeIcon from "@/assets/resume-icon.png";
import interviewIcon from "@/assets/interview-icon.png";

const Features = () => {
  const features = [
    {
      icon: <Bot className="w-12 h-12 text-primary" />,
      image: aiIcon,
      title: "AI Chat Assistant",
      description: "Interactive conversational AI that understands your career goals and guides you through the entire resume building process.",
      highlights: ["Natural language processing", "Context-aware responses", "Personalized guidance"]
    },
    {
      icon: <FileText className="w-12 h-12 text-accent" />,
      image: resumeIcon,
      title: "Smart Resume Builder",
      description: "Generate professional, ATS-optimized resumes tailored to specific job descriptions using advanced ML models.",
      highlights: ["Template customization", "Keyword optimization", "Format validation"]
    },
    {
      icon: <Target className="w-12 h-12 text-success" />,
      image: interviewIcon,
      title: "Interview Preparation",
      description: "Get AI-generated interview questions based on your resume and target role, with personalized tips and suggestions.",
      highlights: ["Role-specific questions", "Answer frameworks", "Practice scenarios"]
    },
    {
      icon: <BrainCircuit className="w-12 h-12 text-primary" />,
      title: "Skill Gap Analysis",
      description: "Identify missing competencies by comparing your profile against job requirements using semantic similarity.",
      highlights: ["Skill extraction", "Gap identification", "Learning recommendations"]
    },
    {
      icon: <Sparkles className="w-12 h-12 text-accent" />,
      title: "Resume Analysis",
      description: "Deep analysis of your existing resume with actionable insights on content, structure, and keyword optimization.",
      highlights: ["Content scoring", "Formatting review", "Improvement suggestions"]
    },
    {
      icon: <TrendingUp className="w-12 h-12 text-success" />,
      title: "Portfolio Recommendations",
      description: "Receive tailored suggestions for projects, certifications, and experiences to strengthen your professional profile.",
      highlights: ["Project ideas", "Certification paths", "Career roadmap"]
    },
  ];

  return (
    <section id="features" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Comprehensive Career Development Tools
          </h2>
          <p className="text-xl text-muted-foreground">
            Everything you need to create standout resumes and ace your interviews, powered by state-of-the-art AI
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-border/50"
            >
              <CardHeader>
                <div className="mb-4 flex justify-center">
                  {feature.image ? (
                    <img src={feature.image} alt={feature.title} className="w-20 h-20 object-contain" />
                  ) : (
                    <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      {feature.icon}
                    </div>
                  )}
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
                <CardDescription className="text-base">
                  {feature.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {feature.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mr-2" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;