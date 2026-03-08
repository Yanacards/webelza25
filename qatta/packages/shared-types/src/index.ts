export interface QattaSummary {
  id: string;
  name: string;
  goal: number;
  collected: number;
  status: 'active' | 'completed' | 'draft';
}

export interface ApiEnvelope<T> {
  success: boolean;
  data?: T;
  error?: string;
  code?: string;
  message?: string;
}
