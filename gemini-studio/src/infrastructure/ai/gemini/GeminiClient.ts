import {
  GoogleGenerativeAI,
  GenerativeModel,
  GenerateContentResult,
} from '@google/generative-ai';

export type GeminiModelId = 'gemini-1.5-flash' | 'gemini-1.5-pro';

export class GeminiClient {
  private ai: GoogleGenerativeAI;
  private modelCache: Map<GeminiModelId, GenerativeModel> = new Map();

  constructor(apiKey: string) {
    this.ai = new GoogleGenerativeAI(apiKey);
  }

  getModel(modelId: GeminiModelId): GenerativeModel {
    if (!this.modelCache.has(modelId)) {
      this.modelCache.set(modelId, this.ai.getGenerativeModel({ model: modelId }));
    }
    return this.modelCache.get(modelId)!;
  }

  async text(
    prompt: string,
    modelId: GeminiModelId,
  ): Promise<string> {
    const model = this.getModel(modelId);
    const result = await model.generateContent(prompt);
    return result.response.text();
  }

  async json<T>(
    prompt: string,
    modelId: GeminiModelId,
  ): Promise<T | null> {
    const model = this.getModel(modelId);
    // Note: "json" mode is a feature of newer models and APIs.
    // Here we're instructing the model to output JSON.
    const fullPrompt = `${prompt}\n\nImportant: Respond ONLY with valid JSON. Do not include any other text or formatting.`;

    try {
      const result = await model.generateContent(fullPrompt);
      const text = result.response.text();
      // Clean potential markdown fences
      const cleanedText = text.replace(/```json\n?|```/g, '').trim();
      return JSON.parse(cleanedText) as T;
    } catch (error) {
      console.error('Failed to parse JSON response from Gemini:', error);
      return null;
    }
  }
}