"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { askImam, AskImamOutput } from "@/ai/flows/ask-imam-flow";
import { Loader2 } from "lucide-react";

export default function QAPage() {
  const [question, setQuestion] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AskImamOutput | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    setSubmitted(false);
    const response = await askImam({ question });
    setResult(response);
    setLoading(false);
    setSubmitted(true);
  };

  const handleNewQuestion = () => {
    setQuestion("");
    setName("");
    setEmail("");
    setResult(null);
    setSubmitted(false);
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Ask the Imam</h1>
        <p className="text-muted-foreground">
          Have a question? Get an instant answer from our AI Imam.
        </p>
      </header>

      {submitted && result ? (
        <Card>
          <CardHeader>
            <CardTitle>Answer</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
             <div>
                <p className="font-semibold">Your Question:</p>
                <p>{question}</p>
             </div>
             <div>
                <p className="font-semibold">Answer:</p>
                <p className="whitespace-pre-wrap">{result.answer}</p>
             </div>
             {result.reference && (
                 <div>
                    <p className="font-semibold">Reference:</p>
                    <p className="italic">{result.reference}</p>
                 </div>
             )}
          </CardContent>
          <CardFooter>
            <Button onClick={handleNewQuestion}>Ask Another Question</Button>
          </CardFooter>
        </Card>

      ) : (
        <Card>
          <CardHeader>
            <CardTitle>Submit Your Question</CardTitle>
            <CardDescription>
              Your question will be answered instantly by our AI assistant.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Name (Optional)</Label>
                <Input id="name" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email (Optional)</Label>
                <Input id="email" type="email" placeholder="Your email for a direct response" value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="question">Question</Label>
                <Textarea id="question" placeholder="Type your question here..." required value={question} onChange={(e) => setQuestion(e.target.value)} />
              </div>
              <Button type="submit" disabled={loading}>
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {loading ? "Getting Answer..." : "Submit Question"}
              </Button>
            </form>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
