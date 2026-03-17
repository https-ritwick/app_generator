"use client"

import React, { useState } from 'react';
import { Smartphone, Monitor, Globe, RotateCcw, Layout, Layers, ListChecks, FileCode2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AppBlueprint, GeneratedFile } from '@/lib/types';
import { ScrollArea } from '@/components/ui/scroll-area';

interface PreviewPaneProps {
  blueprint: AppBlueprint | null;
  files: GeneratedFile[];
  isGenerating: boolean;
}

export const PreviewPane: React.FC<PreviewPaneProps> = ({ blueprint, files, isGenerating }) => {
  const [view, setView] = useState<'desktop' | 'mobile'>('desktop');

  return (
    <div className="flex flex-col h-full bg-background overflow-hidden">
      <header className="h-14 border-b border-border bg-card/30 flex items-center justify-between px-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-2 py-1 rounded-md bg-secondary/50 border border-border">
            <Globe size={14} className="text-muted-foreground" />
            <span className="text-xs font-code text-muted-foreground">localhost:3000</span>
          </div>
          <Tabs value={view} onValueChange={(v) => setView(v as 'desktop' | 'mobile')}>
            <TabsList className="h-8 bg-secondary/50">
              <TabsTrigger value="desktop" className="h-7 w-8 p-0"><Monitor size={14} /></TabsTrigger>
              <TabsTrigger value="mobile" className="h-7 w-8 p-0"><Smartphone size={14} /></TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
            <RotateCcw size={14} />
          </Button>
          <Button variant="outline" size="sm" className="h-8 text-xs border-primary/50 text-primary hover:bg-primary/10">
            Publish App
          </Button>
        </div>
      </header>

      <main className="flex-1 bg-secondary/10 p-6 flex flex-col gap-6 overflow-hidden">
        {!blueprint ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4 opacity-50">
            <div className="w-20 h-20 rounded-2xl border-2 border-dashed border-muted flex items-center justify-center">
              <Layout size={32} className="text-muted" />
            </div>
            <div className="space-y-1">
              <h3 className="font-headline text-lg">Preview Environment Idle</h3>
              <p className="text-sm text-muted-foreground">Submit requirements to begin generation.</p>
            </div>
          </div>
        ) : (
          <Tabs defaultValue="visual" className="flex-1 flex flex-col overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-headline font-bold text-lg text-primary flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary" />
                Live Architecture
              </h2>
              <TabsList className="bg-card/50 border border-border">
                <TabsTrigger value="visual" className="text-xs gap-1.5"><Layout size={14} /> UI Flow</TabsTrigger>
                <TabsTrigger value="blueprint" className="text-xs gap-1.5"><Layers size={14} /> Blueprint</TabsTrigger>
                <TabsTrigger value="code" className="text-xs gap-1.5"><FileCode2 size={14} /> Source</TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="visual" className="flex-1 m-0 overflow-hidden">
              <div className={cn(
                "h-full mx-auto transition-all duration-500 rounded-xl border-4 border-muted/50 bg-white overflow-hidden shadow-2xl relative",
                view === 'desktop' ? 'w-full' : 'max-w-[375px]'
              )}>
                {/* Mock rendered content based on blueprint */}
                <div className="flex flex-col h-full bg-[#f8fafc] text-slate-900 font-sans overflow-y-auto">
                  <header className="p-4 border-b border-slate-200 bg-white flex justify-between items-center sticky top-0">
                    <div className="font-bold text-lg text-primary">GeneratedApp</div>
                    <div className="flex gap-3">
                      {blueprint.pages.slice(0, 3).map(p => (
                        <span key={p.route} className="text-xs font-medium text-slate-500 hover:text-primary cursor-pointer">{p.name}</span>
                      ))}
                    </div>
                  </header>
                  <main className="p-8 space-y-8">
                    <section className="text-center space-y-4 max-w-2xl mx-auto py-10">
                      <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">
                        Welcome to {blueprint.pages[0]?.name || 'App'}
                      </h1>
                      <p className="text-lg text-slate-600">
                        {blueprint.pages[0]?.description || 'Dynamically generated high-performance application.'}
                      </p>
                      <div className="flex justify-center gap-4">
                        <div className="px-6 py-2 bg-primary text-white rounded-full font-medium shadow-lg hover:shadow-primary/20 transition-all cursor-pointer">Explore Feature</div>
                        <div className="px-6 py-2 bg-slate-100 text-slate-800 rounded-full font-medium border border-slate-200 cursor-pointer">Learn More</div>
                      </div>
                    </section>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {blueprint.components.slice(0, 3).map((comp, idx) => (
                        <div key={idx} className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4">
                            <Layers size={20} />
                          </div>
                          <h3 className="font-bold text-slate-800 mb-2">{comp.name}</h3>
                          <p className="text-sm text-slate-500 mb-4">{comp.description}</p>
                          <div className="flex flex-wrap gap-1">
                            {comp.props?.map(p => <Badge key={p} variant="secondary" className="bg-slate-50 text-[10px] text-slate-400 font-normal border-none">{p}</Badge>)}
                          </div>
                        </div>
                      ))}
                    </div>

                    <section className="bg-slate-900 rounded-3xl p-10 text-white flex flex-col items-center gap-4 overflow-hidden relative">
                      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -mr-32 -mt-32" />
                      <h2 className="text-2xl font-bold relative z-10">Core Functionalities</h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full relative z-10">
                        {blueprint.coreFunctionalities.map((func, idx) => (
                          <div key={idx} className="flex items-center gap-3 p-4 bg-white/10 rounded-xl backdrop-blur-sm">
                            <ListChecks size={18} className="text-accent" />
                            <span className="text-sm">{func}</span>
                          </div>
                        ))}
                      </div>
                    </section>
                  </main>
                  <footer className="mt-auto p-8 border-t border-slate-200 bg-white text-center text-xs text-slate-400">
                    &copy; 2024 Generated by AI App Generator Studio
                  </footer>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="blueprint" className="flex-1 m-0">
               <ScrollArea className="h-full pr-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6">
                  <Card className="bg-card/40 border-border">
                    <CardContent className="pt-6 space-y-4">
                      <h3 className="text-sm font-bold flex items-center gap-2 text-accent">
                        <LayoutPanelLeft size={16} /> Sitemap
                      </h3>
                      <div className="space-y-3">
                        {blueprint.pages.map((p, i) => (
                          <div key={i} className="p-3 rounded-lg bg-secondary/30 border border-border/50 group hover:border-accent/50 transition-colors">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-xs font-bold text-foreground">{p.name}</span>
                              <code className="text-[10px] text-muted-foreground">{p.route}</code>
                            </div>
                            <p className="text-[11px] text-muted-foreground leading-relaxed">{p.description}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card className="bg-card/40 border-border">
                    <CardContent className="pt-6 space-y-4">
                      <h3 className="text-sm font-bold flex items-center gap-2 text-primary">
                        <Layers size={16} /> Component Registry
                      </h3>
                      <div className="space-y-3">
                        {blueprint.components.map((c, i) => (
                          <div key={i} className="p-3 rounded-lg bg-secondary/30 border border-border/50 group hover:border-primary/50 transition-colors">
                            <span className="text-xs font-bold block mb-1">{c.name}</span>
                            <p className="text-[11px] text-muted-foreground mb-2 leading-relaxed">{c.description}</p>
                            <div className="flex flex-wrap gap-1">
                              {c.props?.map(pr => <Badge key={pr} variant="outline" className="text-[9px] h-4 py-0 border-muted text-muted-foreground uppercase tracking-tighter">{pr}</Badge>)}
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
               </ScrollArea>
            </TabsContent>

            <TabsContent value="code" className="flex-1 m-0 overflow-hidden">
              <div className="h-full rounded-xl border border-border bg-[#0d1117] overflow-hidden flex flex-col">
                <div className="px-4 py-2 bg-background/50 border-b border-border flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
                    <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
                  </div>
                  <span className="text-[11px] text-muted-foreground font-code">Project Source Files</span>
                </div>
                <ScrollArea className="flex-1 p-4 font-code text-xs">
                  {files.length > 0 ? (
                    <div className="space-y-6">
                      {files.map((file, i) => (
                        <div key={i} className="space-y-2">
                          <div className="flex items-center gap-2 text-primary">
                            <FileCode2 size={14} />
                            <span className="font-bold">{file.filePath}</span>
                          </div>
                          <pre className="p-4 rounded-lg bg-secondary/20 text-muted-foreground overflow-x-auto border border-border/30">
                            <code>{file.content}</code>
                          </pre>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center py-20 opacity-30 text-center">
                      <Code2 size={32} />
                      <p className="mt-2">Code generation in progress or idle...</p>
                    </div>
                  )}
                </ScrollArea>
              </div>
            </TabsContent>
          </Tabs>
        )}
      </main>
    </div>
  );
};
