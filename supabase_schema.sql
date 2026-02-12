-- Create projects table
CREATE TABLE IF NOT EXISTS public.projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'Active',
    budget NUMERIC,
    user_id UUID,
    created_at TIMESTAMPTZ DEFAULT now()
 );

-- Create communications table
CREATE TABLE IF NOT EXISTS public.communications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID REFERENCES public.projects(id),
    status TEXT NOT NULL DEFAULT 'Waiting for Reply',
    summary TEXT,
    original_text TEXT,
    meta JSONB,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS (Row Level Security) - Optional for MVP but good practice
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.communications ENABLE ROW LEVEL SECURITY;

-- detailed policies can be added later, for now we can allow all for authenticated users or just for testing
CREATE POLICY "Allow public access for MVP" ON public.projects FOR ALL USING (true);
CREATE POLICY "Allow public access for MVP" ON public.communications FOR ALL USING (true);
