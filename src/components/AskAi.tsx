"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2, Sparkles } from 'lucide-react';

import { answerQuestion } from '@/ai/answer-question';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const AskQuestionSchema = z.object({
  question: z.string().min(5, "Question must be at least 5 characters long."),
});

export function AskAi() {
  const [answer, setAnswer] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof AskQuestionSchema>>({
    resolver: zodResolver(AskQuestionSchema),
    defaultValues: {
      question: "",
    },
  });

  const handleQuestionSubmit = async (values: z.infer<typeof AskQuestionSchema>) => {
    setIsLoading(true);
    setAnswer(null);
    setError(null);
    try {
      const result = await answerQuestion({ question: values.question });
      setAnswer(result.answer);
    } catch (e) {
      setError("Sorry, I couldn't get an answer. Please try again.");
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline text-2xl">
          <Sparkles className="text-accent" />
          Ask a Question
        </CardTitle>
        <CardDescription>
          Have a quick question? Get a simple answer from our AI assistant.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleQuestionSubmit)} className="flex items-start gap-2 mb-4">
            <FormField
              control={form.control}
              name="question"
              render={({ field }) => (
                <FormItem className="flex-grow">
                  <FormControl>
                    <Input placeholder="e.g., What is the capital of France?" {...field} disabled={isLoading} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Asking...
                </>
              ) : (
                'Ask'
              )}
            </Button>
          </form>
        </Form>
        {error && (
            <Alert variant="destructive">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}
        {answer && (
            <Alert>
                <Sparkles className="h-4 w-4" />
                <AlertTitle>Answer</AlertTitle>
                <AlertDescription>{answer}</AlertDescription>
            </Alert>
        )}
      </CardContent>
    </Card>
  );
}
