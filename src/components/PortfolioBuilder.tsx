import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

const PortfolioBuilder = () => {
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [portfolioData, setPortfolioData] = useState({
    name: "",
    tagline: "",
    about: "",
    projects: "",
    skills: "",
  });
  const { toast } = useToast();

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.type === "application/pdf" || file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
        setResumeFile(file);
        toast({
          title: "Resume uploaded",
          description: "We'll use your resume to generate portfolio content",
        });
      } else {
        toast({
          title: "Invalid file type",
          description: "Please upload a PDF or DOCX file",
          variant: "destructive",
        });
      }
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setPortfolioData(prev => ({ ...prev, [name]: value }));
  };

  const handleGenerate = () => {
    if (!portfolioData.name) {
      toast({
        title: "Missing Information",
        description: "Please enter your name",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Portfolio Generated",
      description: "Your portfolio structure is ready",
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Portfolio Builder</h1>
        <p className="text-muted-foreground mt-2">Create your professional portfolio</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Upload Resume (Optional)</CardTitle>
        </CardHeader>
        <CardContent>
          <Input
            type="file"
            accept=".pdf,.docx"
            onChange={handleFileUpload}
            className="cursor-pointer"
          />
          {resumeFile && (
            <p className="text-sm text-muted-foreground mt-2">
              Selected: {resumeFile.name}
            </p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Basic Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Your Name</Label>
            <Input
              id="name"
              name="name"
              value={portfolioData.name}
              onChange={handleInputChange}
              placeholder="John Doe"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="tagline">Professional Tagline</Label>
            <Input
              id="tagline"
              name="tagline"
              value={portfolioData.tagline}
              onChange={handleInputChange}
              placeholder="Full Stack Developer | AI Enthusiast"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>About Section</CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea
            name="about"
            value={portfolioData.about}
            onChange={handleInputChange}
            placeholder="Tell about yourself, your passion, and career goals..."
            rows={6}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Projects</CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea
            name="projects"
            value={portfolioData.projects}
            onChange={handleInputChange}
            placeholder="List your key projects with descriptions..."
            rows={6}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Skills & Technologies</CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea
            name="skills"
            value={portfolioData.skills}
            onChange={handleInputChange}
            placeholder="List your technical skills and technologies..."
            rows={4}
          />
        </CardContent>
      </Card>

      <Button onClick={handleGenerate} className="w-full">
        Generate Portfolio
      </Button>
    </div>
  );
};

export default PortfolioBuilder;
