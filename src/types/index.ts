export type ChatEmitter = 'gpt' | 'user' | 'error';

export interface ChatMessage {
  emitter: ChatEmitter;
  message: string;
  timestamp?: number;
}

export interface Chat {
  id: string;
  role: string;
  content: ChatMessage[];
  schemeContext?: SchemeContext;
  createdAt: number;
}

export interface SchemeContext {
  schemeName: string;
  schemeId: string;
  category: string;
}

export interface UserProfile {
  age?: number;
  gender?: 'male' | 'female' | 'other';
  state?: string;
  district?: string;
  income?: string;
  category?: 'general' | 'obc' | 'sc' | 'st';
  occupation?: string;
  maritalStatus?: 'single' | 'married' | 'widowed' | 'divorced';
  hasAadhaar?: boolean;
  hasPan?: boolean;
  hasRationCard?: boolean;
  hasBankAccount?: boolean;
  isCompleted?: boolean;
}

export interface GovernmentScheme {
  id: string;
  name: string;
  ministry: string;
  category: 'agriculture' | 'education' | 'health' | 'women' | 'housing' | 'employment' | 'social' | 'financial';
  description: string;
  eligibility: string[];
  benefits: string;
  documents: string[];
  applicationUrl?: string;
  isShortlisted?: boolean;
  matchScore?: number;
  tags: string[];
}

export type ActiveTab = 'chat' | 'schemes' | 'shortlist';
