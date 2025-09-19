'use client';

import { useState, useMemo, useEffect, type FC } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { generatePromptAction, refinePromptAction } from './actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';
import { Globe, Smartphone, Lightbulb, Copy, RefreshCw, Sparkles, Loader2, Wand2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';

const ElaborationHelper: FC = () => (
  <Card className="bg-primary/5 border-primary/20 mt-6">
    <CardHeader>
      <CardTitle className="text-base flex items-center gap-2 font-semibold">
        <Lightbulb className="h-5 w-5 text-primary" />
        Need some inspiration?
      </CardTitle>
      <CardDescription className="text-sm">
        To get the best results, try to answer some of these questions in your description.
      </CardDescription>
    </CardHeader>
    <CardContent>
      <ul className="list-disc pl-5 space-y-2 text-sm text-muted-foreground">
        <li>Who is the target audience for your project?</li>
        <li>What specific problem does your app or website solve?</li>
        <li>What are the top 3-5 key features you envision?</li>
        <li>What makes your idea unique compared to others?</li>
      </ul>
    </CardContent>
  </Card>
);

const SubmitButton: FC = () => {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} size="lg" className="w-full sm:w-auto">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Generate Prompt
        </>
      )}
    </Button>
  );
};

const RefineSubmitButton: FC = () => {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" disabled={pending}>
        {pending ? (
            <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Refining...
            </>
        ) : (
            <>
            <Wand2 className="mr-2 h-4 w-4" />
            Refine Prompt
            </>
        )}
        </Button>
    );
};


const LoadingSkeleton: FC = () => (
  <div className="space-y-6">
    <div className="space-y-2">
      <Skeleton className="h-6 w-1/4" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-4/5" />
    </div>
    <div className="space-y-2">
      <Skeleton className="h-6 w-1/4" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-4/5" />
      <Skeleton className="h-4 w-2/3" />
    </div>
    <div className="space-y-2">
      <Skeleton className="h-6 w-1/4" />
      <Skeleton className="h-4 w-1/2" />
    </div>
  </div>
);

export default function IdeaCraftClient() {
  const { toast } = useToast();
  const [projectType, setProjectType] = useState<'Mobile App' | 'Website' | null>(null);
  const [idea, setIdea] = useState('');
  const [generatedPrompt, setGeneratedPrompt] = useState<string | null>(null);
  const [isRefining, setIsRefining] = useState(false);

  const [generateState, generateFormAction] = useFormState(generatePromptAction, {});
  const [refineState, refineFormAction] = useFormState(refinePromptAction, {});

  useEffect(() => {
    if (generateState.prompt) {
      setGeneratedPrompt(generateState.prompt);
    }
  }, [generateState]);
  
  useEffect(() => {
    if (refineState.refinedPrompt) {
      setGeneratedPrompt(refineState.refinedPrompt);
      setIsRefining(false);
      toast({
        title: "Prompt Refined!",
        description: "Your prompt has been updated with your instructions.",
      });
    }
  }, [refineState, toast]);

  const { pending } = useFormStatus();

  const handleRegenerate = () => {
    setGeneratedPrompt(null);
    setIdea('');
    setProjectType(null);
    generateState.error = undefined;
    generateState.prompt = undefined;
  };
  
  const handleCopy = () => {
    if (!generatedPrompt) return;
    navigator.clipboard.writeText(generatedPrompt);
    toast({
      title: 'Copied to Clipboard!',
      description: 'The generated prompt has been copied.',
    });
  };

  const formattedPrompt = useMemo(() => {
    if (!generatedPrompt) return [];
    return generatedPrompt.split('\n').filter(line => line.trim() !== '');
  }, [generatedPrompt]);


  if (pending && !generatedPrompt) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Crafting your prompt...</CardTitle>
          <CardDescription>Our AI is turning your idea into a detailed plan.</CardDescription>
        </CardHeader>
        <CardContent>
          <LoadingSkeleton />
        </CardContent>
      </Card>
    );
  }

  if (generatedPrompt) {
    return (
      <>
        <Card>
          <CardHeader>
            <CardTitle>Your Generated Prompt</CardTitle>
            <CardDescription>Here is the detailed prompt for your project idea.</CardDescription>
          </CardHeader>
          <CardContent className="prose prose-sm dark:prose-invert max-w-none space-y-4 text-foreground">
             {formattedPrompt.map((line, index) => {
                const isTitle = line.endsWith(':');
                if (isTitle) {
                    return <h3 key={index} className="font-semibold text-foreground !mt-6 !mb-2">{line}</h3>
                }
                return <p key={index} className="text-muted-foreground !my-1">{line}</p>
             })}
          </CardContent>
          <CardFooter className="flex-wrap gap-2">
            <Button onClick={handleCopy} variant="outline"><Copy className="mr-2 h-4 w-4" />Copy</Button>
            <Button onClick={() => setIsRefining(true)} variant="outline"><Wand2 className="mr-2 h-4 w-4" />Refine</Button>
            <Button onClick={handleRegenerate} variant="secondary"><RefreshCw className="mr-2 h-4 w-4" />Regenerate</Button>
          </CardFooter>
        </Card>
        <Dialog open={isRefining} onOpenChange={setIsRefining}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Refine Your Prompt</DialogTitle>
                    <DialogDescription>
                        Provide instructions on how to improve or change the prompt. For example, "add a section about monetization" or "make the target audience more specific".
                    </DialogDescription>
                </DialogHeader>
                <form action={refineFormAction} className="space-y-4">
                    <input type="hidden" name="originalPrompt" value={generatedPrompt} />
                    <Textarea
                        name="additionalInstructions"
                        placeholder="e.g., Add more details about the user interface..."
                        rows={4}
                    />
                    {refineState.error && (
                      <p className="text-sm text-destructive">{refineState.error}</p>
                    )}
                    <DialogFooter>
                        <Button type="button" variant="ghost" onClick={() => setIsRefining(false)}>Cancel</Button>
                        <RefineSubmitButton />
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
      </>
    );
  }

  return (
    <Card>
      <form action={generateFormAction}>
        <CardHeader>
          <CardTitle className="text-xl sm:text-2xl">1. Select Project Type</CardTitle>
          <CardDescription>What are you looking to build?</CardDescription>
        </CardHeader>
        <CardContent>
          <RadioGroup
            name="projectType"
            value={projectType || ''}
            onValueChange={(value: 'Mobile App' | 'Website') => setProjectType(value)}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <Label htmlFor="mobile-app" className="border rounded-lg p-4 flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-accent hover:text-accent-foreground has-[:checked]:bg-primary has-[:checked]:text-primary-foreground has-[:checked]:border-primary transition-colors">
              <RadioGroupItem value="Mobile App" id="mobile-app" className="sr-only" />
              <Smartphone className="h-8 w-8" />
              <span className="font-semibold">Mobile App</span>
            </Label>
            <Label htmlFor="website" className="border rounded-lg p-4 flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-accent hover:text-accent-foreground has-[:checked]:bg-primary has-[:checked]:text-primary-foreground has-[:checked]:border-primary transition-colors">
              <RadioGroupItem value="Website" id="website" className="sr-only" />
              <Globe className="h-8 w-8" />
              <span className="font-semibold">Website</span>
            </Label>
          </RadioGroup>

          {projectType && (
            <div className="mt-6 space-y-2 animate-in fade-in duration-500">
              <Label htmlFor="idea" className="text-lg sm:text-xl font-bold">2. Describe Your Idea</Label>
              <Textarea
                id="idea"
                name="idea"
                placeholder={`My idea for a ${projectType.toLowerCase()} is...`}
                rows={5}
                value={idea}
                onChange={(e) => setIdea(e.target.value)}
                required
                className="text-base"
              />
              <ElaborationHelper />
            </div>
          )}
        </CardContent>
        {projectType && (
          <CardFooter className="flex-col items-start gap-4">
             {generateState?.error && (
              <Alert variant="destructive">
                <Terminal className="h-4 w-4" />
                <AlertTitle>Oops!</AlertTitle>
                <AlertDescription>{generateState.error}</AlertDescription>
              </Alert>
            )}
            <SubmitButton />
          </CardFooter>
        )}
      </form>
    </Card>
  );
}
