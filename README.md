# Simpletik

Simpletik is a simple and smart to-do list application built with Next.js. It allows you to manage your tasks efficiently and even get quick answers to your questions with a built-in AI assistant.

## Features

- **Task Management**: Add, complete, and delete tasks with a clean, intuitive interface.
- **Persistent Storage**: Your tasks are automatically saved in your browser's local storage, so you don't lose them on refresh.
- **AI Assistant**: Ask any question and get a concise answer from a powerful language model.
- **Responsive Design**: Works beautifully on desktop and mobile devices.
- **Modern UI**: Built with Tailwind CSS and shadcn/ui for a professional and accessible user experience.

## Tech Stack

- **Frontend**: [Next.js](https://nextjs.org/) (React)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) & [shadcn/ui](https://ui.shadcn.com/)
- **AI**: [Gemini AI](https://gemini.google.com/app)

## Getting Started


### Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/Optimized-Brain/Todo-Manager-with-AI-Assignment.git
    cd Todo-Manager-with-AI-Assignment
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up Environment Variables:**
    This project uses Google AI for the "Ask a Question" feature. You'll need to set up an API key.

    - Create a `.env` file in the root of the project.
    - Add your Google AI API key to the file:
      ```
      GEMINI_API_KEY=your_api_key_here
      ```
    - You can get a key from the [Google AI Studio](https://aistudio.google.com/app/apikey).

### Running the App Locally

To run the application in development mode, you need to run two separate processes: the Next.js frontend and the Genkit AI server.

**Run the Next.js frontend:**
    Open a second terminal and run:
    ```bash
    npm run dev
    ```
    This will start the Next.js development server, typically on `http://localhost:3000`.

3.  **Open the app:**
    Open your browser and navigate to `http://localhost:3000` to use Simpletik.
