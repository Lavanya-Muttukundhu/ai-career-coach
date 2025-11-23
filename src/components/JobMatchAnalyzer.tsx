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

  const extractSkills = (text: string): string[] => {
    const techSkills = [
      "javascript", "typescript", "react", "angular", "vue", "node.js", "python", "java", 
      "c++", "c#", "sql", "nosql", "mongodb", "postgresql", "mysql", "aws", "azure", 
      "docker", "kubernetes", "git", "agile", "scrum", "html", "css", "tailwind",
      "express", "django", "flask", "spring", "rest", "api", "graphql", "redis",
      "tensorflow", "pytorch", "machine learning", "ai", "data science", "analytics"
    ];
    
    const softSkills = [
      "communication", "leadership", "teamwork", "problem solving", "critical thinking",
      "time management", "creativity", "adaptability", "collaboration"
    ];
    
    const allSkills = [...techSkills, ...softSkills];
    const lowerText = text.toLowerCase();
    
    return allSkills.filter(skill => {
      const regex = new RegExp(`\\b${skill.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
      return regex.test(lowerText);
    });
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

    const resumeSkills = extractSkills(resumeText);
    const jobSkills = extractSkills(jobDescription);
    
    const matched = resumeSkills.filter(skill => jobSkills.includes(skill));
    const missing = jobSkills.filter(skill => !resumeSkills.includes(skill));
    
    const totalRequired = jobSkills.length || 1;
    const score = Math.round((matched.length / totalRequired) * 100);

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

      <Card>
        <CardHeader>
          <CardTitle>Job Description</CardTitle>
        </CardHeader>
        <CardContent>
          <div>
            <Label>Paste Job Description</Label>
            <Textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the job description here..."
              rows={10}
              className="mt-2"
            />
          </div>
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
              <Label>Matched Skills ({analysis.matchedSkills.length})</Label>
              <div className="flex flex-wrap gap-2 mt-2">
                {analysis.matchedSkills.length > 0 ? (
                  analysis.matchedSkills.map((skill, index) => (
                    <Badge key={`${skill}-${index}`} variant="default">
                      {skill}
                    </Badge>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground">No matching skills found</p>
                )}
              </div>
            </div>

            <div>
              <Label>Missing Skills ({analysis.missingSkills.length})</Label>
              <div className="flex flex-wrap gap-2 mt-2">
                {analysis.missingSkills.length > 0 ? (
                  analysis.missingSkills.map((skill, index) => (
                    <Badge key={`${skill}-${index}`} variant="destructive">
                      {skill}
                    </Badge>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground">No missing skills - great match!</p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default JobMatchAnalyzer;
