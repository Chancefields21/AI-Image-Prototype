import { Point } from '@/editor/types';

export interface NormalizedPolygon {
  polygon: Point[];
  confidence: number;
}

export interface SceneDescription {
  prompt: string;
  colors: string[];
  composition: string[];
}