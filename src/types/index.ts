export type ChatEmitter = 'gpt' | 'user' | 'error';

export interface ChatMessage {
  emitter: ChatEmitter;
  message: string;
  timestamp?: number;
  model?: string;
  suggestions?: string[];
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
  category?: 'general' | 'obc' | 'sc' | 'st' | 'ews';
  occupation?: string;
  maritalStatus?: 'single' | 'married' | 'widowed' | 'divorced';
  isDifferentlyAbled?: boolean;
  areaType?: 'urban' | 'rural';
  hasAadhaar?: boolean;
  hasPan?: boolean;
  hasRationCard?: boolean;
  hasBankAccount?: boolean;
  hasIncomeCertificate?: boolean;
  hasCasteCertificate?: boolean;
  hasDomicileCertificate?: boolean;
  hasLandRecords?: boolean;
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
  applicationProcess?: string[];
  applicationUrl?: string;
  helpline?: string;
  isShortlisted?: boolean;
  matchScore?: number;
  matchReasons?: string[];
  tags: string[];
}

export interface DocumentGuide {
  id: string;
  name: string;
  category: 'identity' | 'income_caste' | 'welfare' | 'property_finance';
  icon: string;
  authority: string;
  processingTime: string;
  fee: string;
  description: string;
  requiredProofs: string[];
  onlineSteps: string[];
  offlineSteps: string[];
  portalUrl: string;
}

export interface TestCaseScenario {
  id: string;
  title: string;
  category: string;
  badge: string;
  personaName: string;
  profile: UserProfile;
  prompt: string;
  expectedHighlights: string[];
}

export type AIModelId =
  | 'auto'
  | 'openai-fast'
  | 'google/gemini-2.0-flash-001'
  | 'meta-llama/llama-3.3-70b-instruct:free'
  | 'deepseek/deepseek-chat:free'
  | 'openai/gpt-4o-mini';

export interface AIModelOption {
  id: AIModelId;
  name: string;
  provider: string;
  badge: string;
  description: string;
}

export type ActiveTab = 'chat' | 'schemes' | 'shortlist' | 'documents' | 'testcases';

