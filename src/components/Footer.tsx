import { Bot } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Bot className="w-8 h-8" />
              <span className="text-2xl font-bold">CareerAI</span>
            </div>
            <p className="text-background/80 mb-4">
              AI-powered career assistant helping you build perfect resumes, 
              analyze skills, and ace interviews with cutting-edge NLP technology.
            </p>
            <p className="text-sm text-background/60">
              © 2024 Career & Resume Assistant Bot. All rights reserved.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Features</h4>
            <ul className="space-y-2 text-sm text-background/80">
              <li>Resume Builder</li>
              <li>AI Analysis</li>
              <li>Interview Prep</li>
              <li>Skill Assessment</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Technology</h4>
            <ul className="space-y-2 text-sm text-background/80">
              <li>Python & Flask</li>
              <li>MongoDB</li>
              <li>Hugging Face</li>
              <li>Local Processing</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8 text-center text-sm text-background/60">
          <p>Developed as an academic project leveraging NLP, ML, and privacy-first architecture</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;