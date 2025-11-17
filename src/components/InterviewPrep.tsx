import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

const InterviewPrep = () => {
  const [jobTitle, setJobTitle] = useState("");
  const [questions, setQuestions] = useState<string[]>([]);
  const { toast } = useToast();

  const generateQuestions = () => {
    if (!jobTitle) {
      toast({
        title: "Missing Information",
        description: "Please enter a job title",
        variant: "destructive",
      });
      return;
    }

    // Sample questions (will be enhanced with AI)
    const sampleQuestions = [
      `Tell me about yourself and your experience in ${jobTitle}.`,
      `What are your key strengths for this ${jobTitle} position?`,
      `Describe a challenging project you handled as a ${jobTitle}.`,
      `How do you stay updated with industry trends in ${jobTitle}?`,
      `Where do you see yourself in 5 years as a ${jobTitle}?`,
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
          <CardTitle>Job Position</CardTitle>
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
