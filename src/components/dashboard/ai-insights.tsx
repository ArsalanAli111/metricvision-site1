'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { getAiInsight } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Wand2, RefreshCw } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

const initialState = {
  insight: '',
  error: '',
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Wand2 className="mr-2 h-4 w-4" />
          Generate Insight
        </>
      )}
    </Button>
  );
}

export function AiInsights() {
  const [state, formAction] = useActionState(getAiInsight, initialState);

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle>AI Insights</CardTitle>
        <CardDescription>Ask a question to get AI-powered insights from your data.</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col gap-4">
        <form action={formAction} className="space-y-4">
          <Textarea
            name="question"
            placeholder="e.g., 'Forecast sales for the next quarter based on current trends.'"
            className="min-h-[100px]"
            required
          />
          <SubmitButton />
        </form>
        {state.insight && (
          <Alert>
            <Wand2 className="h-4 w-4" />
            <AlertDescription>{state.insight}</AlertDescription>
          </Alert>
        )}
        {state.error && (
          <Alert variant="destructive">
            <AlertDescription>{state.error}</AlertDescription>
          </Alert>
        )}
      </CardContent>
      <CardFooter>
         <p className="text-xs text-muted-foreground">
          AI insights are experimental and may not always be accurate.
        </p>
      </CardFooter>
    </Card>
  );
}
