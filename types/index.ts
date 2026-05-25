export type KanbanStatus = "saved" | "applied" | "interview" | "rejected" | "offer";

export interface Application {
  id: string;
  user_id: string;
  company: string;
  role: string;
  status: KanbanStatus;
  location?: string;
  link?: string;
  notes?: string;
  applied_date?: string;
  created_at: string;
  updated_at: string;
}

export interface Profile {
  id: string;
  user_id: string;
  name: string;
  email: string;
  phone?: string;
  linkedin?: string;
  github?: string;
  portfolio?: string;
  cgpa?: string;
  skills?: string;
  created_at: string;
  updated_at: string;
}
