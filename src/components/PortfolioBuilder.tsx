import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

const PortfolioBuilder = () => {
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [isGenerated, setIsGenerated] = useState(false);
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

  const handleGenerate = () => {
    if (!resumeFile) {
      toast({
        title: "Resume Required",
        description: "Please upload a resume file to generate your portfolio",
        variant: "destructive",
      });
      return;
    }

    setIsGenerated(true);
    toast({
      title: "Portfolio Generated",
      description: "Your professional portfolio has been created from your resume",
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Portfolio Builder</h1>
        <p className="text-muted-foreground mt-2">Upload your resume to generate a professional portfolio</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Upload Resume</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Select Resume File (PDF or DOCX)</Label>
            <Input
              type="file"
              accept=".pdf,.docx"
              onChange={handleFileUpload}
              className="cursor-pointer mt-2"
            />
          </div>
          {resumeFile && (
            <div className="p-3 bg-muted rounded-md">
              <p className="text-sm font-medium text-foreground">
                Selected: {resumeFile.name}
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      <Button onClick={handleGenerate} className="w-full" size="lg">
        Generate Portfolio from Resume
      </Button>

      {isGenerated && (
        <Card className="border-primary">
          <CardHeader>
            <CardTitle className="text-primary">Portfolio Generated Successfully!</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              Your professional portfolio has been created from your resume. It includes:
            </p>
            <ul className="list-disc list-inside space-y-2 text-foreground">
              <li>Professional summary extracted from your resume</li>
              <li>Work experience and achievements</li>
              <li>Skills and technologies</li>
              <li>Education and certifications</li>
              <li>Projects and accomplishments</li>
            </ul>
            <div className="pt-4">
              <Button className="w-full" variant="outline">
                View Portfolio Preview
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default PortfolioBuilder;
