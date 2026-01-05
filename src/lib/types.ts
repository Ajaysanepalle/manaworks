export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  requirements: string | null;
  salary_range: string | null;
  job_type: string;
  created_at: string;
  updated_at: string;
  posted_by: string | null;
  is_active: boolean;
}

export interface Profile {
  id: string;
  email: string | null;
  full_name: string | null;
  created_at: string;
}

export type JobsByYear = Record<string, Job[]>;
