# Project Command Center

## Overview
**Project Command Center** is a modernized AI-driven dashboard designed to help users manage complex projects, coordinate with vendors, and automate administrative tasks. It serves as a "Mission Control" for your personal or professional projects, utilizing Google's Gemini 1.5 Flash (via Firebase Genkit) to parse communications and assist with decision-making.

## Features
-   **Mission Control Dashboard**: a high-density, dark-mode UI for monitoring project status and agent activity.
-   **AI Email Ingestion**: Automatically parses vendor emails to extract quotes, sentiment, and action items.
-   **Project Management**: Track projects, budgets, and status in a centralized database (Supabase).
-   **Simulation Engine**: Built-in tools to simulate incoming communications for testing AI flows.

## Tech Stack
-   **Frontend**: Next.js 16 (App Router), Tailwind CSS, Lucide React.
-   **Backend**: Next.js Server Actions.
-   **AI**: Firebase Genkit, Google Gemini 1.5 Flash.
-   **Database**: Supabase (PostgreSQL).

## Getting Started

1.  **Clone the repo**:
    ```bash
    git clone <repo-url>
    cd Project-Command-Center
    ```

2.  **Install Dependencies**:
    ```bash
    npm install
    ```

3.  **Environment Setup**:
    Copy `.env.local.example` to `.env.local` and fill in your keys:
    -   `NEXT_PUBLIC_SUPABASE_URL`
    -   `NEXT_PUBLIC_SUPABASE_ANON_KEY`
    -   `GOOGLE_GENAI_API_KEY`

4.  **Run Development Server**:
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000) to view the dashboard.

## Deployment
Deploy easily on [Vercel](https://vercel.com) or any platform supporting Next.js. Ensure environment variables are set in your deployment configuration.

