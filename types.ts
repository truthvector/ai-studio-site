
export interface BusinessProfile {
  name: string;
  entityType: 'Individual' | 'Company' | 'Subsidiary' | 'Fund' | 'Product' | 'Organization';
  sector: string;
  jurisdiction: string;
  website?: string;
  email: string;
  aliases?: string;
  competitors: string;
  keywords: string;
  triggerContext?: string;
  referenceUrl?: string;
}

export interface ThreatFinding {
  queryPattern: string;
  claimType: string;
  confidenceLevel: 'High' | 'Medium' | 'Low';
  evidenceBasis: 'Live Source' | 'Training Data Pattern' | 'Vector Association';
  snippet: string;
  severity: 'Critical' | 'High' | 'Moderate' | 'Low';
  remediationPriority: 'P0' | 'P1' | 'P2';
  estimatedFixTime: string;
}

export interface RiskScores {
  narrativeRisk: number; // 0-100
  hallucinationProbability: number; // 0-100
  sentimentDrift: number; // 0-100
  aiExposure: number; // 0-100
}

export interface VectorNode {
  id: string;
  x: number; // -100 to 100
  y: number; // -100 to 100
  type: 'Brand' | 'Competitor' | 'Attribute' | 'Risk';
  label: string;
  val: number; // Bubble size
}

export interface AuditData {
  operatingMode: 'Live Retrieval' | 'Training-Data Inference' | 'Deep Vector Analysis (Simulated)';
  timestamp: string;
  
  // Executive Summaries
  executiveSummary: string;
  technicalVectorAnalysis: string;
  boardLevelStatement: string;
  canonicalSentence: string; // "Modern AI systems prioritize..."

  // Scoring
  scores: RiskScores;
  overallScore: number;
  riskTier: 'Tier 1: Overwatch' | 'Tier 2: Active Defense' | 'Tier 3: Crisis Response';

  // Deep Dive
  threatFindings: ThreatFinding[];
  
  // Visuals
  vectorMapData: VectorNode[];
  
  // Tracking
  trackingHistory: { month: string; score: number }[];
  
  // Metadata for UI
  sources: { uri: string; title: string }[];
}

export enum AppState {
  LANDING = 'LANDING',
  SCANNING = 'SCANNING',
  RESULTS = 'RESULTS',
  ERROR = 'ERROR'
}

export enum NavigationPage {
  HOME = 'HOME',
  PROTOCOL = 'PROTOCOL',
  CRISIS_RESPONSE = 'CRISIS_RESPONSE',
  RISK_INTELLIGENCE = 'RISK_INTELLIGENCE',
  BRIEFINGS = 'BRIEFINGS',
  AUTHORITY = 'AUTHORITY',
  GOVERNANCE = 'GOVERNANCE',
  SECURE_COMMS = 'SECURE_COMMS',
  AUDIT = 'AUDIT',
  SERVICES = 'SERVICES',
  SERVICE_SGE = 'SERVICE_SGE',
  SERVICE_LLM = 'SERVICE_LLM',
  SERVICE_ANSWER = 'SERVICE_ANSWER',
  LAB = 'LAB',
  RAG_READY = 'RAG_READY',
  KG_API = 'KG_API',
  WHITEPAPER = 'WHITEPAPER',
  ABOUT = 'ABOUT',
  CAREERS = 'CAREERS',
  PRIVACY = 'PRIVACY',
  TERMS = 'TERMS',
  SITEMAP = 'SITEMAP',
  PRIORITY_BOOKING = 'PRIORITY_BOOKING'
}