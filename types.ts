
export enum Severity {
  CRITICAL = 'CRITICAL',
  HIGH = 'HIGH',
  MEDIUM = 'MEDIUM',
  LOW = 'LOW',
  INFO = 'INFO'
}

export interface Vulnerability {
  id: string;
  name: string;
  description: string;
  severity: Severity;
  remediation: string;
  owaspCategory: string;
  location?: string;
  evidence?: string;
}

export interface ScanResult {
  id: string;
  targetUrl: string;
  timestamp: string;
  status: 'QUEUED' | 'CRAWLING' | 'SCANNING' | 'COMPLETED' | 'FAILED';
  vulnerabilities: Vulnerability[];
  summary: {
    critical: number;
    high: number;
    medium: number;
    low: number;
    info: number;
  };
  zapLogs?: string[];
}

export interface ArchitectureStep {
  title: string;
  description: string;
  icon: string;
}
