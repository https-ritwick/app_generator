
export type AppMode = 'Build' | 'Plan';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface PageBlueprint {
  name: string;
  route: string;
  description: string;
}

export interface ComponentBlueprint {
  name: string;
  description: string;
  props?: string[];
}

export interface AppBlueprint {
  pages: PageBlueprint[];
  components: ComponentBlueprint[];
  coreFunctionalities: string[];
}

export interface GeneratedFile {
  filePath: string;
  content: string;
}
