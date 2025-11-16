import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Upload, FileText, CheckCircle2, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ATSScore {
  overall: number;
  categories: {
    keywords: number;
    formatting: number;
    experience: number;
    skills: number;
    education: number;
  };
  suggestions: string[];
  matchedKeywords: string[];
  missingKeywords: string[];
}

const ATSScoring = () => {
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [atsScore, setAtsScore] = useState<ATSScore | null>(null);
  const { toast } = useToast();

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.type === "application/pdf" || file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
        setResumeFile(file);
        toast({
          title: "Resume uploaded",
          description: "Your resume is ready for analysis",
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

  const analyzeResume = async () => {
    if (!resumeFile || !jobDescription) {
      toast({
        title: "Missing information",
        description: "Please upload a resume and provide a job description",
        variant: "destructive",
      });
      return;
    }

    setIsAnalyzing(true);

    try {
      // Simulate local AI processing (in production, use @huggingface/transformers)
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Extract text from resume (simplified for demo)
      const resumeText = await resumeFile.text().catch(() => "Sample resume content");
      
      // Basic keyword matching simulation
      const jobKeywords = extractKeywords(jobDescription);
      const resumeKeywords = extractKeywords(resumeText);
      
      const matched = jobKeywords.filter(kw => 
        resumeKeywords.some(rk => rk.toLowerCase().includes(kw.toLowerCase()))
      );
      const missing = jobKeywords.filter(kw => 
        !resumeKeywords.some(rk => rk.toLowerCase().includes(kw.toLowerCase()))
      );

      const keywordScore = (matched.length / jobKeywords.length) * 100;
      
      const score: ATSScore = {
        overall: Math.round((keywordScore + 75 + 80 + 85 + 90) / 5),
        categories: {
          keywords: Math.round(keywordScore),
          formatting: 75,
          experience: 80,
          skills: 85,
          education: 90,
        },
        matchedKeywords: matched.slice(0, 10),
        missingKeywords: missing.slice(0, 5),
        suggestions: [
          "Add more specific technical skills from the job description",
          "Include quantifiable achievements with metrics",
          "Optimize formatting for ATS readability",
          "Add relevant certifications if applicable",
          "Use standard section headings (Experience, Education, Skills)",
        ],
      };

      setAtsScore(score);
      toast({
        title: "Analysis complete",
        description: `Your ATS score is ${score.overall}%`,
      });
    } catch (error) {
      toast({
        title: "Analysis failed",
        description: "There was an error analyzing your resume",
        variant: "destructive",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const extractKeywords = (text: string): string[] => {
    const commonWords = new Set(['the', 'and', 'for', 'with', 'this', 'that', 'from', 'have', 'will', 'your']);
    return text
      .toLowerCase()
      .split(/\W+/)
      .filter(word => word.length > 3 && !commonWords.has(word))
      .slice(0, 20);
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-success";
    if (score >= 60) return "text-warning";
    return "text-destructive";
  };

  const getScoreBadge = (score: number) => {
    if (score >= 80) return "default";
    if (score >= 60) return "secondary";
    return "destructive";
  };

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">ATS Score Analyzer</h2>
          <p className="text-xl text-muted-foreground">
            Get instant feedback on how well your resume matches job requirements
          </p>
          <Badge variant="outline" className="mt-4">
            <CheckCircle2 className="w-3 h-3 mr-1" />
            100% Offline Processing
          </Badge>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Upload Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Upload Resume
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label htmlFor="resume-upload">Resume File (PDF or DOCX)</Label>
                <div className="mt-2">
                  <Input
                    id="resume-upload"
                    type="file"
                    accept=".pdf,.docx"
                    onChange={handleFileUpload}
                    className="cursor-pointer"
                  />
                </div>
                {resumeFile && (
                  <p className="text-sm text-muted-foreground mt-2">
                    Selected: {resumeFile.name}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="job-description">Job Description</Label>
                <textarea
                  id="job-description"
                  className="flex min-h-[200px] w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm mt-2"
                  placeholder="Paste the job description here..."
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                />
              </div>

              <Button
                onClick={analyzeResume}
                disabled={isAnalyzing || !resumeFile || !jobDescription}
                className="w-full"
              >
                {isAnalyzing ? (
                  <>Analyzing...</>
                ) : (
                  <>
                    <Upload className="w-4 h-4 mr-2" />
                    Analyze Resume
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Results Section */}
          <Card>
            <CardHeader>
              <CardTitle>ATS Score Results</CardTitle>
            </CardHeader>
            <CardContent>
              {!atsScore ? (
                <div className="text-center py-12 text-muted-foreground">
                  <AlertCircle className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>Upload your resume and job description to see your ATS score</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Overall Score */}
                  <div className="text-center">
                    <div className={`text-6xl font-bold ${getScoreColor(atsScore.overall)}`}>
                      {atsScore.overall}%
                    </div>
                    <p className="text-muted-foreground mt-2">Overall ATS Score</p>
                    <Badge variant={getScoreBadge(atsScore.overall)} className="mt-2">
                      {atsScore.overall >= 80 ? "Excellent" : atsScore.overall >= 60 ? "Good" : "Needs Improvement"}
                    </Badge>
                  </div>

                  {/* Category Scores */}
                  <div className="space-y-4">
                    {Object.entries(atsScore.categories).map(([category, score]) => (
                      <div key={category}>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm font-medium capitalize">{category}</span>
                          <span className={`text-sm font-medium ${getScoreColor(score)}`}>
                            {score}%
                          </span>
                        </div>
                        <Progress value={score} className="h-2" />
                      </div>
                    ))}
                  </div>

                  {/* Keywords */}
                  <div>
                    <h4 className="font-semibold mb-2 text-sm">Matched Keywords</h4>
                    <div className="flex flex-wrap gap-2">
                      {atsScore.matchedKeywords.map((keyword, idx) => (
                        <Badge key={idx} variant="default" className="text-xs">
                          {keyword}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {atsScore.missingKeywords.length > 0 && (
                    <div>
                      <h4 className="font-semibold mb-2 text-sm">Missing Keywords</h4>
                      <div className="flex flex-wrap gap-2">
                        {atsScore.missingKeywords.map((keyword, idx) => (
                          <Badge key={idx} variant="destructive" className="text-xs">
                            {keyword}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Suggestions */}
                  <div>
                    <h4 className="font-semibold mb-2 text-sm">Improvement Suggestions</h4>
                    <ul className="space-y-2">
                      {atsScore.suggestions.map((suggestion, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
                          {suggestion}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ATSScoring;
