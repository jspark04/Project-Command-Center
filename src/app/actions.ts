'use server';


import { ingestEmailFlow } from '@/lib/flows';
import { supabase } from '@/lib/supabase';

// Helper to ensure Genkit is configured (if not already by importing flows)
import '@/lib/genkit';

export async function processEmailAction(emailText: string, projectId?: string) {
    try {
        // 1. Run Genkit Flow
        const extractedData = await ingestEmailFlow(emailText);

        // 2. Save to Supabase (Mocking project ID if not provided)
        // In a real app, we'd look up the project or create one.
        // For MVP, we'll just insert into communications. 
        // We need a valid project_id though.

        // Let's verify if we have a project, if not create a default one "General Inbox"
        let targetProjectId = projectId;

        if (!targetProjectId) {
            const { data: defaultProject } = await (supabase as any)
                .from('projects')
                .select('id')
                .eq('title', 'General Inbox')
                .single() as { data: { id: string } | null, error: any };

            if (defaultProject) {
                targetProjectId = defaultProject.id;
            } else {
                const { data: newProject, error } = await (supabase as any)
                    .from('projects')
                    .insert({ title: 'General Inbox', status: 'Active', budget: 0 })
                    .select()
                    .single();
                if (newProject) targetProjectId = newProject.id;
            }
        }

        if (targetProjectId) {
            await (supabase as any).from('communications').insert({
                project_id: targetProjectId,
                status: extractedData.actionNeeded ? 'Action Needed' : 'Review',
                summary: extractedData.summary,
                original_text: emailText,
                meta: extractedData
            });
        }

        return { success: true, data: extractedData };
    } catch (error) {
        console.error('Error processing email:', error);
        return { success: false, error: 'Failed to process email' };
    }
}
