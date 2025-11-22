import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

const JobMatchAnalyzer = () => {
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [resumeText, setResumeText] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [analysis, setAnalysis] = useState<{
    matchScore: number;
    matchedSkills: string[];
    missingSkills: string[];
  } | null>(null);
  const { toast } = useToast();

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.type === "application/pdf" || file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
        setResumeFile(file);
        const text = await file.text().catch(() => "");
        setResumeText(text);
        toast({
          title: "Resume uploaded",
          description: "Resume content loaded for analysis",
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

  const analyzeMatch = () => {
    if (!resumeText || !jobDescription) {
      toast({
        title: "Missing Information",
        description: "Please provide both resume and job description",
        variant: "destructive",
      });
      return;
    }

    // Simple keyword matching (will be enhanced with AI)
    const resumeWords = resumeText.toLowerCase().split(/\s+/);
    const jobWords = jobDescription.toLowerCase().split(/\s+/);
    
    const commonSkills = ["javascript", "react", "python", "sql", "communication"];
    const matched = commonSkills.filter(skill => 
      resumeWords.includes(skill) && jobWords.includes(skill)
    );
    const missing = commonSkills.filter(skill => 
      jobWords.includes(skill) && !resumeWords.includes(skill)
    );

    const score = Math.round((matched.length / (matched.length + missing.length)) * 100) || 0;

    setAnalysis({
      matchScore: score,
      matchedSkills: matched,
      missingSkills: missing,
    });

    toast({
      title: "Analysis Complete",
      description: `Match score: ${score}%`,
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Job Match Analyzer</h1>
        <p className="text-muted-foreground mt-2">Compare your resume with job requirements</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Upload Resume</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input
            type="file"
            accept=".pdf,.docx"
            onChange={handleFileUpload}
            className="cursor-pointer"
          />
          {resumeFile && (
            <p className="text-sm text-muted-foreground">
              Selected: {resumeFile.name}
            </p>
          )}
          <Label htmlFor="resume-text">Or paste resume text</Label>
          <Textarea
            id="resume-text"
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
            placeholder="Paste your resume text here..."
            rows={8}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Job Description</CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste the job description here..."
            rows={8}
          />
        </CardContent>
      </Card>

      <Button onClick={analyzeMatch} className="w-full">
        Analyze Match
      </Button>

      {analysis && (
        <Card>
          <CardHeader>
            <CardTitle>Analysis Results</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Match Score</Label>
              <div className="text-4xl font-bold text-primary mt-2">
                {analysis.matchScore}%
              </div>
            </div>

            <div>
              <Label>Matched Skills</Label>
              <div className="flex flex-wrap gap-2 mt-2">
                {analysis.matchedSkills.map((skill) => (
                  <Badge key={skill} variant="default">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <Label>Missing Skills</Label>
              <div className="flex flex-wrap gap-2 mt-2">
                {analysis.missingSkills.map((skill) => (
                  <Badge key={skill} variant="destructive">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default JobMatchAnalyzer;
