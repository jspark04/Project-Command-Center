# Product Specification

## 1. Overview
-   **Product Name**: Project Command Center
-   **Vision**: A centralized, AI-driven "Mission Control" dashboard that empowers users to manage complex projects, coordinate with vendors, and automate administrative tasks using intelligent agents.
-   **Target Audience**: Project Managers, Homeowners managing renovations, Freelancers, and anyone dealing with multiple work streams and communications.
-   **Problem Solved**: Reduces the cognitive load and administrative overhead of project management by automating the ingestion, analysis, and organization of project-related communications (specifically emails).

## 2. Core Features (MVP)
-   **AI Email Ingestion**: Automatically analyses incoming emails (simulated for now) to extract vendor names, quotes/prices, sentiment, and actionable items.
-   **Mission Control Dashboard**: A high-density, dark-mode interface that provides real-time visibility into agent activities and incoming data.
-   **Simulation Engine**: A built-in tool to trigger mock email events, effectively testing the AI flows without needing real-world data initially.
-   **Project Database**: Uses Supabase to store structured data about projects and communications, enabling long-term tracking.

## 3. User Flow
1.  **Ingestion**: User triggers an email simulation (or eventually receives a real email).
2.  **Processing**: The system's "Watchman" agent (Genkit Flow) analyzes the text.
3.  **Visualization**: The Dashboard updates in real-time to show the processing status and the extracted data (e.g., "New Quote from FenceCo: $5,200").
4.  **Action**: User reviews the extracted information and decides on next steps (e.g., "Reply", "Archive").

## 4. Constraints & Non-Functional Requirements
-   **Tech Stack**: Must use Next.js (App Router), Supabase, and Firebase Genkit.
-   **Performance**: AI processing should be reasonably fast (using Gemini Flash).
-   **UI/UX**: "Mission Control" aesthetic – dark mode, high data density, technical feel.
-   **Environment**: Currently local development; future deployment to Vercel/Render.
