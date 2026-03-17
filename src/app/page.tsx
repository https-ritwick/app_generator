"use client"

import React, { useState, useCallback } from 'react';
import { ChatPane } from '@/components/studio/ChatPane';
import { PreviewPane } from '@/components/studio/PreviewPane';
import { AppMode, ChatMessage, AppBlueprint, GeneratedFile } from '@/lib/types';
import { generateInitialAppBlueprint } from '@/ai/flows/generate-initial-app-blueprint';
import { generateNextJSCodeFromBlueprint } from '@/ai/flows/generate-nextjs-code-from-blueprint-flow';
import { getAppInsightsInPlanMode } from '@/ai/flows/get-app-insights-in-plan-mode';
import { Toaster } from '@/components/ui/toaster';
import { useToast } from '@/hooks/use-toast';

export default function AppGeneratorStudio() {
  const [mode, setMode] = useState<AppMode>('Build');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [blueprint, setBlueprint] = useState<AppBlueprint | null>(null);
  const [generatedFiles, setGeneratedFiles] = useState<GeneratedFile[]>([]);
  const { toast } = useToast();

  const handleMessage = useCallback(async (content: string) => {
    // Add user message to UI
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, userMsg]);
    setIsGenerating(true);

    try {
      if (mode === 'Build') {
        // Step 1: Generate/Update Blueprint
        const blueprintResult = await generateInitialAppBlueprint({ requirements: content });
        setBlueprint(blueprintResult);

        // Step 2: Generate Code based on Blueprint
        const codeResult = await generateNextJSCodeFromBlueprint({
          appName: 'Generated Studio App',
          blueprint: JSON.stringify(blueprintResult, null, 2)
        });
        setGeneratedFiles(codeResult.generatedFiles);

        // Success message from Assistant
        const assistantMsg: ChatMessage = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: `I've architected your application based on the requirements. I've generated ${blueprintResult.pages.length} pages and ${blueprintResult.components.length} reusable components. You can see the live architectural preview on the right.`,
          timestamp: new Date(),
        };
        setMessages(prev => [...prev, assistantMsg]);
      } else {
        // Plan Mode: Get strategic insights
        const planResult = await getAppInsightsInPlanMode({
          question: content,
          appDescription: blueprint ? JSON.stringify(blueprint) : undefined
        });

        const assistantMsg: ChatMessage = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: planResult.answer,
          timestamp: new Date(),
        };
        setMessages(prev => [...prev, assistantMsg]);
      }
    } catch (error) {
      console.error("Studio Error:", error);
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: "An error occurred while communicating with the GenAI engine. Please try again.",
      });
    } finally {
      setIsGenerating(false);
    }
  }, [mode, blueprint, toast]);

  return (
    <div className="flex h-screen w-full overflow-hidden">
      <div className="w-[40%] min-w-[380px] max-w-[500px]">
        <ChatPane 
          mode={mode} 
          onModeChange={setMode} 
          onMessage={handleMessage} 
          messages={messages} 
          isGenerating={isGenerating} 
        />
      </div>
      <div className="flex-1">
        <PreviewPane 
          blueprint={blueprint} 
          files={generatedFiles} 
          isGenerating={isGenerating} 
        />
      </div>
      <Toaster />
    </div>
  );
}
