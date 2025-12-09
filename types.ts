export interface AuditFormData {
  name: string;
  email: string;
  businessName: string;
  websiteUrl: string;
  phone: string;
}

export interface AuditResponse {
  insight: string;
  score: number;
  tips: string[];
}

export enum FormStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}