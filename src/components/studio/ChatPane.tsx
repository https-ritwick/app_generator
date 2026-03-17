"use client"

import React, { useState, useRef, useEffect } from 'react';
import { Send, Terminal, Loader2, Sparkles, LayoutPanelLeft, Code2, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AppMode, ChatMessage } from '@/lib/types';
import { cn } from '@/lib/utils';

interface ChatPaneProps {
  mode: AppMode;
  onModeChange: (mode: AppMode) => void;
  onMessage: (message: string) => Promise<void>;
  messages: ChatMessage[];
  isGenerating: boolean;
}

export const ChatPane: React.FC<ChatPaneProps> = ({ mode, onModeChange, onMessage, messages, isGenerating }) => {
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isGenerating]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isGenerating) return;
    const currentInput = input;
    setInput('');
    await onMessage(currentInput);
  };

  return (
    <div className="flex flex-col h-full bg-card/30 border-r border-border backdrop-blur-sm">
      <header className="p-4 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
            <Terminal size={18} />
          </div>
          <div>
            <h2 className="text-sm font-headline font-bold uppercase tracking-wider">AI Developer</h2>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[10px] text-muted-foreground uppercase">Online</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Select value={mode} onValueChange={(val) => onModeChange(val as AppMode)}>
            <SelectTrigger className="w-[100px] h-8 text-xs bg-secondary/50 border-none ring-offset-background focus:ring-1 focus:ring-primary">
              <SelectValue placeholder="Mode" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Build" className="text-xs">
                <div className="flex items-center gap-2">
                  <Code2 size={14} className="text-primary" />
                  <span>Build</span>
                </div>
              </SelectItem>
              <SelectItem value="Plan" className="text-xs">
                <div className="flex items-center gap-2">
                  <BookOpen size={14} className="text-accent" />
                  <span>Plan</span>
                </div>
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </header>

      <ScrollArea className="flex-1 p-4" ref={scrollRef}>
        <div className="space-y-4 max-w-full overflow-x-hidden">
          {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-muted/30 flex items-center justify-center">
                <Sparkles className="text-primary/40" size={32} />
              </div>
              <div className="space-y-2">
                <h3 className="font-headline text-lg">Hello! I'm your AI Software Architect.</h3>
                <p className="text-sm text-muted-foreground max-w-[280px]">
                  Describe the application you want to build, or switch to Plan mode for strategic advice.
                </p>
              </div>
            </div>
          )}
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={cn(
                "flex flex-col space-y-1 animate-fade-in",
                msg.role === 'user' ? "items-end" : "items-start"
              )}
            >
              <div
                className={cn(
                  "px-4 py-2.5 rounded-2xl text-sm max-w-[85%]",
                  msg.role === 'user'
                    ? "bg-primary text-primary-foreground rounded-tr-none"
                    : "bg-secondary/80 text-foreground rounded-tl-none border border-border"
                )}
              >
                {msg.content}
              </div>
              <span className="text-[10px] text-muted-foreground px-1">
                {msg.role === 'user' ? 'You' : 'Dev Agent'} • {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          ))}
          {isGenerating && (
            <div className="flex flex-col items-start space-y-1 animate-pulse">
              <div className="bg-secondary/80 px-4 py-2.5 rounded-2xl rounded-tl-none border border-border flex items-center gap-2">
                <Loader2 size={14} className="animate-spin text-primary" />
                <span className="text-sm">Architecting your solution...</span>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      <div className="p-4 border-t border-border bg-background/50">
        <form onSubmit={handleSubmit} className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={mode === 'Build' ? "Describe app requirements..." : "Ask about tech stack or strategy..."}
            className="flex-1 h-11 bg-secondary/30 border-none focus-visible:ring-1 focus-visible:ring-primary"
            disabled={isGenerating}
          />
          <Button type="submit" size="icon" disabled={isGenerating || !input.trim()} className="h-11 w-11 shrink-0">
            <Send size={18} />
          </Button>
        </form>
        <p className="text-[10px] text-center text-muted-foreground mt-3 uppercase tracking-tighter">
          Using {mode} Mode Engine • Powered by Next.js & GenAI
        </p>
      </div>
    </div>
  );
};
