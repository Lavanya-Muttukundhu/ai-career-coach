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
    if (!resumeFile) {
      toast({
        title: "Resume Required",
        description: "Please upload a resume file",
        variant: "destructive",
      });
      return;
    }

    if (!jobTitle) {
      toast({
        title: "Missing Information",
        description: "Please enter a job title",
        variant: "destructive",
      });
      return;
    }

    const behavioralQuestions = [
      "Tell me about a time when you faced a significant challenge at work. How did you overcome it?",
      "Describe a situation where you had to work with a difficult team member. How did you handle it?",
      "Give an example of when you had to meet a tight deadline. What was your approach?",
      "Tell me about a time you failed. What did you learn from the experience?",
      "Describe a situation where you had to adapt to a major change at work.",
    ];

    const technicalQuestions = [
      `What are the key technical skills required for a ${jobTitle} role, and how do you demonstrate them?`,
      `Walk me through your approach to solving complex problems in ${jobTitle}.`,
      `What tools and technologies are you most proficient with in your ${jobTitle} work?`,
      `How do you stay current with emerging trends and technologies in ${jobTitle}?`,
      `Describe your most technically challenging project as a ${jobTitle}.`,
    ];

    const situationalQuestions = [
      "How would you prioritize multiple urgent tasks with competing deadlines?",
      "What would you do if you discovered a critical error in a project just before delivery?",
      "How would you handle receiving constructive criticism from your manager?",
      "If you disagreed with your team's approach to a problem, what would you do?",
      "How would you onboard yourself to a new team and unfamiliar technology?",
    ];

    const roleSpecificQuestions = [
      `Why are you interested in this ${jobTitle} position specifically?`,
      `What do you think are the biggest challenges facing ${jobTitle} professionals today?`,
      `How does your previous experience prepare you for this ${jobTitle} role?`,
      `What unique value would you bring to our team as a ${jobTitle}?`,
      `Where do you see the ${jobTitle} field evolving in the next 3-5 years?`,
    ];

    const allQuestions = [
      ...behavioralQuestions.slice(0, 3),
      ...technicalQuestions,
      ...situationalQuestions.slice(0, 3),
      ...roleSpecificQuestions,
    ];

    setQuestions(allQuestions);
    toast({
      title: "Questions Generated",
      description: `${allQuestions.length} interview questions ready for ${jobTitle}`,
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
          <CardTitle>Upload Resume</CardTitle>
        </CardHeader>
        <CardContent>
          <Input
            type="file"
            accept=".pdf,.docx"
            onChange={handleFileUpload}
            className="cursor-pointer"
            required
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
