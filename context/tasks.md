# Project Tasks

## Active Context
**Current Active Groups**:
-   [ ] Core Initialization
-   [ ] Environment Configuration
-   [ ] Project Management Features

## Task Groups

### Group A: Configuration & Environment
-   **Files Involved**: `.env.local`
-   [ ] Fill in real API keys for Supabase (URL/Anon Key) and Google Gemini (API Key) in `.env.local`.
-   [ ] Verify connection to Supabase by running the app and checking the `projects` table.

### Group B: Project Management Features
-   **Files Involved**: `src/lib/supabase.ts`, `src/app/actions.ts`, `src/components/Sidebar.tsx`
-   [ ] Implement "Create Project" functionality (Server Action + UI Modal).
-   [ ] Create "Active Projects" page/list to view existing projects.
-   [ ] Update `processEmailAction` to intelligently link emails to existing projects (currently defaults to "General Inbox").

### Group C: AI Refinement (Genkit)
-   **Files Involved**: `src/lib/flows.ts`, `src/app/actions.ts`
-   [ ] Improve `ingestEmailFlow` prompt to handle more complex scenarios (e.g., counter-offers, scheduling).
-   [ ] Add a "Negotiator" agent flow for drafting replies.
-   [ ] Add a "Closer" agent flow for finalizing agreements.

### Group D: Real-World Integration
-   **Files Involved**: `src/lib/gmail.ts` (New), `src/app/api/webhooks/route.ts`
-   [ ] Research and implement Gmail API integration for fetching real emails.
-   [ ] Set up webhooks or polling to trigger the ingestion flow automatically.

### Group E: UI/UX Polish
-   **Files Involved**: `src/app/dashboard/page.tsx`, `components/`
-   [ ] Create a detailed view for "Communications" (the parsed emails).
-   [ ] Add visual indicators for "Action Needed" items (e.g., urgent badges).
