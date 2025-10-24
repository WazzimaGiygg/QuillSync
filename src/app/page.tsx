"use client";

import { useState, useRef, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Code, Bot, Sparkles, Wand2, Loader2 } from 'lucide-react';
import { refineHtmlContent } from '@/ai/flows/ai-content-refinement';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useToast } from "@/hooks/use-toast";
import { Toaster } from "@/components/ui/toaster";
import QuillEditor, { type QuillEditorRef } from '@/components/quill-editor';

type AiResult = {
  refinedHtmlContent: string;
  suggestions: string;
} | null;

export default function Home() {
  const [htmlContent, setHtmlContent] = useState<string | null>(null);
  const [aiResult, setAiResult] = useState<AiResult>(null);
  const [isConverting, startConversionTransition] = useTransition();
  const [isRefining, startRefiningTransition] = useTransition();
  const quillEditorRef = useRef<QuillEditorRef>(null);
  const { toast } = useToast();

  const handleConvertToHtml = () => {
    startConversionTransition(() => {
      if (quillEditorRef.current) {
        const html = quillEditorRef.current.getHtml();
        setHtmlContent(html);
        setAiResult(null);
      }
    });
  };

  const handleRefineContent = () => {
    if (!htmlContent) {
      toast({
        variant: "destructive",
        title: "No HTML content",
        description: "Please convert your text to HTML first.",
      });
      return;
    }
    
    startRefiningTransition(async () => {
      try {
        const result = await refineHtmlContent({ htmlContent });
        setAiResult(result);
        toast({
          title: "Content Refined!",
          description: "AI suggestions are now available below.",
        });
      } catch (error) {
        console.error("AI refinement failed:", error);
        toast({
          variant: "destructive",
          title: "Uh oh! Something went wrong.",
          description: "There was a problem with the AI refinement. Please try again.",
        });
      }
    });
  };

  return (
    <>
      <div className="flex flex-col min-h-screen bg-background">
        <main className="flex-grow container mx-auto p-4 sm:p-6 md:p-8 space-y-8">
          <header className="text-center space-y-3">
            <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight text-foreground">QuillSync</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Create beautiful content with a real-time rich text editor, then instantly convert it to clean HTML and refine it with the power of AI.
            </p>
          </header>
          
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wand2 className="h-6 w-6 text-primary" />
                <span>Text Editor</span>
              </CardTitle>
              <CardDescription>
                Compose your content below. Use the toolbar for formatting.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <QuillEditor ref={quillEditorRef} />
            </CardContent>
          </Card>

          <div className="flex justify-center">
            <Button onClick={handleConvertToHtml} disabled={isConverting} size="lg">
              {isConverting ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Code className="mr-2 h-5 w-5" />}
              {isConverting ? "Converting..." : "Convert to HTML"}
            </Button>
          </div>
          
          {htmlContent !== null && (
            <Card className="animate-in fade-in-0 duration-500">
              <CardHeader>
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Code className="h-6 w-6 text-primary" />
                      <span>Generated HTML</span>
                    </CardTitle>
                    <CardDescription>
                      This is the HTML output from your content. Refine it using AI for better structure.
                    </CardDescription>
                  </div>
                  <Button onClick={handleRefineContent} disabled={isRefining} variant="secondary">
                    {isRefining ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Sparkles className="mr-2 h-5 w-5" />}
                    {isRefining ? "Refining..." : "Refine with AI"}
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="bg-muted p-4 rounded-lg overflow-x-auto">
                  <pre className="font-code text-sm whitespace-pre-wrap break-words"><code>{aiResult ? aiResult.refinedHtmlContent : htmlContent}</code></pre>
                </div>
              </CardContent>
              {aiResult && (
                <CardContent className="border-t pt-6">
                  <Accordion type="single" collapsible defaultValue="item-1">
                    <AccordionItem value="item-1">
                      <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                        <div className="flex items-center gap-2">
                          <Bot className="h-5 w-5 text-primary" />
                          <span>AI Refinement Suggestions</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pt-4 text-base text-muted-foreground whitespace-pre-line">
                        {aiResult.suggestions}
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </CardContent>
              )}
            </Card>
          )}
        </main>
        <Toaster />
        <footer className="text-center py-6 text-sm text-muted-foreground border-t">
          QuillSync | Built with Next.js, shadcn/ui, and Google GenAI.
        </footer>
      </div>
    </>
  );
}
