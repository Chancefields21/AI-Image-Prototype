export const PROMPT_TEMPLATES = {
  removeBackground: () => `
    Analyze the main subject of an image. Your task is to return a JSON object
    describing a single, closed polygon that tightly bounds the primary subject.
    The polygon should be in normalized coordinates, where (0,0) is the top-left
    corner and (1,1) is the bottom-right.

    Example response for a person standing in the center:
    {
      "polygon": [
        {"x": 0.3, "y": 0.1},
        {"x": 0.7, "y": 0.1},
        {"x": 0.8, "y": 0.9},
        {"x": 0.2, "y": 0.9}
      ],
      "confidence": 0.92
    }
  `,

  objectFill: (userPrompt: string) => `
    A user wants to fill a selected area of an image. Their prompt is: "${userPrompt}".
    Based on this, provide a JSON object with a plausible color palette and a simple texture suggestion.
    The palette should be an array of CSS hex color codes.
    The texture should be one of: 'smooth', 'noisy', 'striped'.

    Example for "a grassy field":
    {
      "colorPalette": ["#2E7D32", "#4CAF50", "#AED581"],
      "texture": "noisy"
    }
  `,

  promptToImage: (userPrompt: string) => `
    A user wants to generate an image from the prompt: "${userPrompt}".
    Create a structured JSON scene description. Include a vibrant color palette
    (as an array of CSS hex codes), and a few keywords for composition (e.g., "center-focused", "rule-of-thirds", "symmetrical").

    Example for "a vibrant sunset over a calm ocean":
    {
      "prompt": "a vibrant sunset over a calm ocean",
      "colors": ["#FFC107", "#FF9800", "#E65100", "#4A148C", "#0D47A1"],
      "composition": ["horizon-line", "symmetrical"]
    }
  `,
};