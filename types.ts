
export enum UserRole {
  DONOR = 'DONOR',
  ADMIN = 'ADMIN'
}

export enum TransactionStatus {
  INITIATED = 'INITIATED',
  PROCESSING = 'PROCESSING',
  AUTHORIZED = 'AUTHORIZED',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED'
}

export interface Donor {
  id: string;
  fullName: string;
  email: string;
  mobile: string;
  district: string;
  address: string;
  passwordHash: string;
  consentGiven: boolean;
  createdAt: string;
}

export interface Donation {
  id: string;
  donorId: string;
  ngoName: string;
  amount: number;
  purpose: string;
  status: TransactionStatus;
  txnRef: string;
  timestamp: string;
  auditTrail: AuditLog[];
}

export interface AuditLog {
  timestamp: string;
  action: string;
  actor: string;
  details: string;
}

export interface AuthSession {
  user: Donor | { id: string; fullName: string; role: UserRole.ADMIN };
  role: UserRole;
  token: string;
}
