# Gemini Studio

Gemini Studio is a client-side, AI-powered image editor built with React, TypeScript, and Vite. It runs entirely in the browser, leveraging the Google Gemini API for its intelligent features. This project was developed as a rapid prototype to showcase the potential of in-browser AI for creative applications.

## Features

- **Client-Only Architecture:** No backend required. Runs locally or in a web container like Google AI Studio.
- **AI-Powered Tools:**
  - **Remove Background:** Automatically detects the main subject and removes the background.
  - **Object Select Fill (Prototype):** Fills a selected area based on a text prompt, using AI to guide a procedural fill.
  - **Upscale:** Increases image resolution with high-quality resampling.
  - **Prompt-to-Image (Prototype):** Generates a placeholder image composition from a text prompt.
- **Core Editing Tools:**
  - Selection (Rectangle)
  - Crop, Brush, and Text tools (scaffolded)
- **Modern Tech Stack:** React 18+, TypeScript, Vite, Zustand for state management.
- **Modular & Themed:** Dark cosmic theme with a clean, panel-based UI.

## Getting Started

### Prerequisites

- Node.js (v18 or later)
- npm or yarn
- A Google Gemini API Key

### Installation & Local Development

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd gemini-studio
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up your Gemini API Key:**
    The application discovers the API key in the following order:
    1.  `window.AI_STUDIO_API_KEY` (if running in Google AI Studio)
    2.  A `VITE_GEMINI_API_KEY` environment variable in a `.env.local` file.
    3.  A `GEMINI_API_KEY` value in `localStorage`.

    To set it up for local development, create a file named `.env.local` in the root of the project:
    ```
    VITE_GEMINI_API_KEY="YOUR_API_KEY_HERE"
    ```

4.  **Run the development server:**
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:5173`.

### Running in Google AI Studio

This application is designed to run in Google AI Studio's rapid prototype web container. Simply upload the code, and the container should automatically inject the `AI_STUDIO_API_KEY` for seamless integration.

## Running Tests

Unit tests are written with Vitest. To run them:

```bash
npm test
```

## Limitations & Assumptions

-   **Prototype AI Features:** The "Object Select Fill" and "Prompt-to-Image" features are prototypes. They use Gemini to generate structured JSON guidance (e.g., color palettes, composition hints) which is then used to render a *placeholder* result on the client side. This demonstrates the pattern for integrating with a future, more powerful image editing/generation API. The UI makes this clear by labeling outputs as "Prototype" or "Placeholder".
-   **No Backend:** All operations are performed in the browser. This limits the complexity of AI tasks and relies on the user's machine for performance.
-   **Limited Layer Engine:** The "layers-lite" system is minimal, supporting basic properties like opacity and visibility. It does not include advanced features like blend modes or masks.
-   **Icon Set:** Lucide React was chosen as the default icon library for its clean aesthetic and small bundle size.
-   **Error Handling:** Error handling is basic. Failures in AI tasks are logged to the console, and a simple alert may be shown to the user.

## Future Integration

The application is structured to easily accommodate a future, more powerful server-side or WebAssembly-based image editing and generation API. The `AITaskService` and `GeminiClient` provide a clear separation of concerns. When a direct image-to-image API becomes available, the placeholder client-side rendering logic can be swapped out with a direct API call, leaving the UI and state management intact.