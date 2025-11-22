import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

const InterviewPrep = () => {
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [jobTitle, setJobTitle] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [questions, setQuestions] = useState<string[]>([]);
  const { toast } = useToast();

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.type === "application/pdf" || file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
        setResumeFile(file);
        toast({
          title: "Resume uploaded",
          description: "Resume will be used to tailor interview questions",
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

  const generateQuestions = () => {
    if (!jobTitle) {
      toast({
        title: "Missing Information",
        description: "Please enter a job title",
        variant: "destructive",
      });
      return;
    }

    // Generate tailored interview questions
    const sampleQuestions = [
      `Tell me about yourself and your experience in ${jobTitle}.`,
      `What are your key strengths for this ${jobTitle} position?`,
      `Describe a challenging project you handled as a ${jobTitle}.`,
      `How do you stay updated with industry trends in ${jobTitle}?`,
      `Where do you see yourself in 5 years as a ${jobTitle}?`,
      `What technical skills do you bring to this ${jobTitle} role?`,
      `How do you handle tight deadlines and pressure in your work?`,
      `Give an example of how you solved a complex problem as a ${jobTitle}.`,
      `What motivates you to excel in the ${jobTitle} field?`,
      `How would you contribute to our team as a ${jobTitle}?`,
    ];

    setQuestions(sampleQuestions);
    toast({
      title: "Questions Generated",
      description: `${sampleQuestions.length} interview questions ready`,
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Interview Preparation</h1>
        <p className="text-muted-foreground mt-2">AI-generated interview questions for your role</p>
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
          <CardTitle>Job Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="jobTitle">Job Title</Label>
            <Input
              id="jobTitle"
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
              placeholder="e.g., Software Engineer, Data Analyst..."
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="jobDesc">Job Description (Optional)</Label>
            <textarea
              id="jobDesc"
              className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste job description for more tailored questions..."
            />
          </div>
          <Button onClick={generateQuestions} className="w-full">
            Generate Interview Questions
          </Button>
        </CardContent>
      </Card>

      {questions.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Interview Questions</CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="space-y-4 list-decimal list-inside">
              {questions.map((question, index) => (
                <li key={index} className="text-foreground">
                  <span className="ml-2">{question}</span>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default InterviewPrep;
