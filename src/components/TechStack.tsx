import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code2, Database, Brain, Lock } from "lucide-react";

const TechStack = () => {
  const technologies = [
    {
      category: "Hardware Requirements",
      icon: <Code2 className="w-6 h-6" />,
      color: "bg-primary/10 text-primary",
      items: ["Intel Core i5 or equivalent", "Minimum 8 GB RAM", "10 GB free storage", "Windows 10 / Linux 64-bit"]
    },
    {
      category: "Backend Framework",
      icon: <Database className="w-6 h-6" />,
      color: "bg-accent/10 text-accent",
      items: ["Python 3.10+", "Flask", "MongoDB / SQLite"]
    },
    {
      category: "AI & ML Libraries",
      icon: <Brain className="w-6 h-6" />,
      color: "bg-success/10 text-success",
      items: ["Hugging Face Transformers", "spaCy NLP", "scikit-learn"]
    },
    {
      category: "Core Libraries",
      icon: <Lock className="w-6 h-6" />,
      color: "bg-primary/10 text-primary",
      items: ["Flask", "PyMongo", "bcrypt", "Jinja2", "python-docx", "reportlab"]
    },
  ];

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">System Requirements</h2>
          <p className="text-xl text-muted-foreground">
            Hardware and software specifications for optimal performance
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {technologies.map((tech, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className={`inline-flex p-3 rounded-lg ${tech.color} mb-3 w-fit`}>
                  {tech.icon}
                </div>
                <CardTitle className="text-lg">{tech.category}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {tech.items.map((item, idx) => (
                    <Badge key={idx} variant="secondary" className="text-xs">
                      {item}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 max-w-4xl mx-auto">
          <Card className="bg-gradient-primary text-primary-foreground">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold mb-4">Privacy-First Architecture</h3>
              <p className="text-lg opacity-90 mb-6">
                All processing happens locally on your machine. Your resume data never leaves your device, 
                ensuring complete privacy and offline accessibility.
              </p>
              <div className="flex justify-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-success" />
                  <span>100% Local</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-success" />
                  <span>No Cloud Upload</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-success" />
                  <span>Offline Ready</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default TechStack;