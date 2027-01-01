import type { Stage } from '@job-hunt-copilot/shared';
import { apiFetch } from '@/lib/api';

export interface Application {
  id: string;
  company: string;
  role: string;
  jdText: string;
  jobUrl: string | null;
  stage: Stage;
  salaryMin: number | null;
  salaryMax: number | null;
  deadline: string | null;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
}

export function getApplications(): Promise<Application[]> {
  return apiFetch<Application[]>('/applications');
}
