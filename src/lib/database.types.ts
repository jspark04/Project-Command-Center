
export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[]

export interface Database {
    public: {
        Tables: {
            projects: {
                Row: {
                    id: string
                    title: string
                    status: string
                    budget: number | null
                    user_id: string | null
                    created_at: string
                }
                Insert: {
                    id?: string
                    title: string
                    status?: string
                    budget?: number | null
                    user_id?: string | null
                    created_at?: string
                }
                Update: {
                    id?: string
                    title?: string
                    status?: string
                    budget?: number | null
                    user_id?: string | null
                    created_at?: string
                }
            }
            communications: {
                Row: {
                    id: string
                    project_id: string | null
                    status: string
                    summary: string | null
                    original_text: string | null
                    meta: Json | null
                    created_at: string
                }
                Insert: {
                    id?: string
                    project_id?: string | null
                    status?: string
                    summary?: string | null
                    original_text?: string | null
                    meta?: Json | null
                    created_at?: string
                }
                Update: {
                    id?: string
                    project_id?: string | null
                    status?: string
                    summary?: string | null
                    original_text?: string | null
                    meta?: Json | null
                    created_at?: string
                }
            }
        }
    }
}
