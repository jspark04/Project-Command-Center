# Technical Architecture

## 1. System Overview
-   **Type**: Next.js Web Application (React Server Components + Server Actions).
-   **Core Technologies**:
    -   **Frontend**: React 19, Next.js 16 (App Router), Tailwind CSS, Lucide React.
    -   **Backend/API**: Next.js Server Actions.
    -   **AI/LLM**: Firebase Genkit, Google Gemini 1.5 Flash.
    -   **Database**: Supabase (PostgreSQL).
    -   **Language**: TypeScript.

## 2. Component Diagram
-   **`DashboardPage` (`src/app/dashboard/page.tsx`)**:
    -   **Responsibility**: Main UI for the user. Displays the activity feed and simulation controls. Manages client-side state for the "live log" effect.
    -   **Interacts With**: `processEmailAction` (Server Action).

-   **`processEmailAction` (`src/app/actions.ts`)**:
    -   **Responsibility**: Server-side orchestrator. Receives input from the UI, calls the Genkit flow, and saves results to Supabase.
    -   **Interacts With**: `ingestEmailFlow`, `Supabase Client`.

-   **`ingestEmailFlow` (`src/lib/flows.ts`)**:
    -   **Responsibility**: Encapsulates the AI logic. Defines the schema (input/output) and the prompt for the LLM.
    -   **Interacts With**: Google Gemini API via Genkit.

-   **Supabase Client (`src/lib/supabase.ts`)**:
    -   **Responsibility**: Handles connection and queries to the PostgreSQL database.
    -   **Interacts With**: `projects` and `communications` tables.

## 3. Data Flow
1.  **Trigger**: User clicks "Simulate" in `DashboardPage`.
2.  **Request**: `handleSimulate` calls `processEmailAction` with email text.
3.  **AI Processing**: `processEmailAction` invokes `ingestEmailFlow`.
4.  **LLM Inference**: `ingestEmailFlow` sends prompt to Gemini 1.5 Flash and validates the response against `EmailExtractionSchema` (Zod).
5.  **Persistence**: `processEmailAction` inserts the structured output into the `communications` table in Supabase.
6.  **Response**: The structured data is returned to `DashboardPage` and displayed in the activity feed.

## 4. Key Decisions & Trade-offs
-   **Decision**: Using `genkit` vs direct OpenAI/Gemini SDK.
    -   **Rationale**: Provides structured flows, schema validation (Zod), and easier switching/testing of models.
-   **Decision**: Server Actions for mutation.
    -   **Rationale**: Simplifies the API layer, keeping logic co-located with the backend Next.js code.
-   **Decision**: "Mission Control" UI style.
    -   **Rationale**: Aligns with the "Command Center" product vision, emphasizing control and visibility.
