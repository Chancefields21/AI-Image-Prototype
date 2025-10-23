import {
  MousePointer2,
  Crop,
  Brush,
  Type,
  Sparkles,
  Scan,
  Wand2,
  LucideIcon,
} from 'lucide-react';
import { ToolId } from '@/editor/store/tool.slice';

export interface ToolItem {
  id: ToolId;
  label: string;
  Icon: LucideIcon;
}

export const TOOL_ITEMS: ToolItem[] = [
  { id: 'select', label: 'Select', Icon: MousePointer2 },
  { id: 'crop', label: 'Crop', Icon: Crop },
  { id: 'brush', label: 'Brush', Icon: Brush },
  { id: 'text', label: 'Text', Icon: Type },
  { id: 'ai-object-select', label: 'AI Object Select', Icon: Sparkles },
  { id: 'ai-upscale', label: 'AI Upscale', Icon: Scan },
  { id: 'prompt-to-image', label: 'Prompt to Image', Icon: Wand2 },
];