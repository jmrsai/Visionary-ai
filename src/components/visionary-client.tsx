"use client";

import React, { useState, useEffect, useRef, useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { getDiagnosis, type DiagnosisState } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { FileUp, Loader2, Sparkles, Stethoscope, ClipboardPaste, Lightbulb } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

const initialState: DiagnosisState = {
  message: null,
  diagnosis: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Analyzing...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Get Diagnosis
        </>
      )}
    </Button>
  );
}

export function VisionaryClient() {
  const [state, formAction] = useActionState(getDiagnosis, initialState);
  const { toast } = useToast();
  const [documentDataUri, setDocumentDataUri] = useState('');
  const [fileName, setFileName] = useState('');
  const resultRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setFileName(file.name);
      const reader = new FileReader();
      reader.onload = (loadEvent) => {
        const dataUrl = loadEvent.target?.result as string;
        setDocumentDataUri(dataUrl);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleReset = () => {
    formRef.current?.reset();
    setDocumentDataUri('');
    setFileName('');
    // A bit of a hack to reset the form state
    (initialState as any)._reset = Math.random();
  };

  useEffect(() => {
    if (state?.message && !state.diagnosis) {
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: state.message,
      });
    }
    if(state?.errors?.symptoms) {
       toast({
        variant: 'destructive',
        title: 'Invalid Symptoms',
        description: state.errors.symptoms.join(', '),
      });
    }
  }, [state, toast]);

  useEffect(() => {
    if (state.diagnosis) {
      resultRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [state.diagnosis]);

  const { pending } = useFormStatus();

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <div className="text-center mb-12">
        <h2 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Understand Your Eye Health
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">
          Describe your symptoms, upload any relevant documents, and our AI will provide a preliminary analysis.
        </p>
      </div>

      <Card className="w-full transition-all duration-500 ease-in-out">
        <form action={formAction} ref={formRef}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl">
              <Stethoscope className="h-6 w-6" />
              Symptom & Document Analysis
            </CardTitle>
            <CardDescription>
              Please provide as much detail as possible for a more accurate analysis.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="symptoms">Symptoms</Label>
              <Textarea
                id="symptoms"
                name="symptoms"
                placeholder="e.g., 'Blurry vision in my right eye, sensitivity to light, and occasional floaters for the past 2 weeks.'"
                className="min-h-[120px]"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="document">Upload Document (Optional)</Label>
              <Input type="hidden" name="document" value={documentDataUri} />
              <div className="relative">
                <Input
                  id="document-upload"
                  type="file"
                  onChange={handleFileChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  accept="image/*,application/pdf"
                />
                <Button asChild variant="outline" className="w-full cursor-pointer">
                  <label htmlFor="document-upload" className="flex items-center justify-center gap-2 cursor-pointer">
                    <FileUp className="h-4 w-4" />
                    <span>{fileName || 'Choose a file...'}</span>
                  </label>
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-1">Upload an image or PDF of your medical report or prescription.</p>
            </div>
          </CardContent>
          <CardFooter className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground text-center sm:text-left">
              Your data is processed securely and is not stored.
            </p>
            <SubmitButton />
          </CardFooter>
        </form>
      </Card>

      <div ref={resultRef} className="mt-12">
        {(pending) && (
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Lightbulb className="h-6 w-6 text-primary animate-pulse" />
                        Generating Diagnosis
                    </CardTitle>
                    <CardDescription>Our AI is analyzing your information. This may take a moment.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Skeleton className="h-4 w-[250px]" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-4/5" />
                </CardContent>
            </Card>
        )}
        {state.diagnosis && !pending && (
          <div className="animate-in fade-in-50 duration-500">
            <Card className="bg-gradient-to-br from-primary/10 via-background to-background">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-2xl font-headline">
                  <ClipboardPaste className="h-7 w-7 text-primary" />
                  Preliminary AI Analysis
                </CardTitle>
                <CardDescription>
                  Based on the information you provided, here is a possible diagnosis.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="prose prose-sm dark:prose-invert max-w-none text-foreground whitespace-pre-wrap">
                  {state.diagnosis}
                </div>
              </CardContent>
              <CardFooter>
                 <Button variant="outline" onClick={handleReset}>Start New Analysis</Button>
              </CardFooter>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
