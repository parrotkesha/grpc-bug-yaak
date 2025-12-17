export class Job {
  id: string;
  data: unknown;
  status: string;
  progress: number;
  attemptsMade: number;
  failedReason?: string;
  timestamp: string;
}