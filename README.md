# Visionary - AI Eye Health Diagnosis Assistant

Visionary is a web application that leverages generative AI to provide preliminary analysis of eye health based on user-provided symptoms and medical documents. It serves as a demonstration of how AI can assist in the medical field, making preliminary health analysis more accessible.

**Disclaimer:** This tool is for informational purposes only and is not a substitute for professional medical advice. Always consult a qualified healthcare provider for any health concerns.

## Key Features

-   **Symptom Analysis:** Users can describe their eye-related symptoms in natural language.
-   **Document Upload:** Supports uploading medical documents (images or PDFs) for the AI to analyze.
-   **AI-Powered Diagnosis:** Utilizes a generative AI model to generate a preliminary analysis based on the provided information.
-   **Clean & Responsive UI:** A modern and user-friendly interface built with Next.js and ShadCN UI.
-   **Feature Explanations:** Includes a section detailing the key aspects of AI in eye disease diagnosis, such as automated image analysis, speed, and accuracy.

## Tech Stack

-   **Framework:** [Next.js](https://nextjs.org/) (with App Router)
-   **AI:** [Google's Genkit](https://firebase.google.com/docs/genkit)
-   **UI:** [React](https://react.dev/), [TypeScript](https://www.typescriptlang.org/), [Tailwind CSS](https://tailwindcss.com/)
-   **Components:** [ShadCN UI](https://ui.shadcn.com/)
-   **Hosting:** [Firebase App Hosting](https://firebase.google.com/docs/hosting)

## Getting Started

Follow these steps to get the project up and running on your local machine.

### Prerequisites

-   Node.js (v18 or later)
-   npm or yarn

### Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/visionary.git
    cd visionary
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    Create a `.env` file in the root of the project and add your Google AI API key:
    ```
    GEMINI_API_KEY=your_google_ai_api_key
    ```

4.  **Run the development server:**
    ```bash
    npm run dev
    ```

The application will be available at `http://localhost:9002`.

## How It Works

The application uses Genkit to define AI flows that interact with Google's Gemini models. When a user submits their symptoms and optionally a document, the Next.js server action calls the appropriate Genkit flow. The AI processes the information and returns a structured diagnosis, which is then displayed to the user.
