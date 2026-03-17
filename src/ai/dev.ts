import { config } from 'dotenv';
config();

import '@/ai/flows/get-app-insights-in-plan-mode.ts';
import '@/ai/flows/generate-initial-app-blueprint.ts';
import '@/ai/flows/generate-nextjs-code-from-blueprint-flow.ts';