import {User} from "@/contexts/AuthContext.tsx";

const API_BASE_URL = 'http://localhost:4040';

// Store auth token
let authToken: string | null = localStorage.getItem('auth_token');

export const setAuthToken = (token: string | null) => {
  authToken = token;
  if (token) {
    localStorage.setItem('auth_token', token);
  } else {
    localStorage.removeItem('auth_token');
  }
};

export const getAuthToken = () => authToken;

// Generic API call handler
async function apiCall<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (authToken) {
    headers['Authorization'] = `Bearer ${authToken}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Request failed' }));
    throw new Error(error.message || `HTTP error! status: ${response.status}`);
  }

  return response.json();
}

// Auth APIs
export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  access_token: string;
}

export async function loginAPI(data: LoginRequest): Promise<LoginResponse> {
  return apiCall<LoginResponse>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function getUserAPI(): Promise<User> {
  return apiCall<User>('/api/auth/user', {
    method: 'GET',
  });
}

export interface RegisterAnalystRequest {
  firstName: string;
  middleName?: string;
  lastName: string;
  phoneNumber: string;
  username: string;
  password: string;
  role: string;
}

export interface RegisterAnalystResponse {
  firstName: string;
  middleName?: string;
  lastName: string;
  phoneNumber: string;
  username: string;
  role: string;
}

export async function registerAnalystAPI(
  data: RegisterAnalystRequest
): Promise<RegisterAnalystResponse> {
  return apiCall<RegisterAnalystResponse>('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

// Fraud APIs
export interface FraudLog {
  id: number,
  customerId: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  gender: string;
  NID: string;
  TIN: string;
  loanAmount?: number;
  loanPurpose?: string;
  totalLoanYears?: number;
  decision?: string;
  decisionReason?: string;
  applicationDate?: string;
  evaluationDate?: string;
  transactionId?: string;
  amount?: number;
  terminalId?: string;
  location?: string;
  timestamp?: string;
  fraudStatus: string;
  reason?: string;
  riskScore?: number;
  signal?: string;
  finalDecision?: string;
}

export async function getFraudLogsAPI(): Promise<FraudLog[]> {
  return apiCall<FraudLog[]>('/api/fraud/logs', {
    method: 'GET',
  });
}

export interface FraudDecisionRequest {
  fraudId: string;
  decision: 'whitelist' | 'blacklist';
  reason?: string;
}

export async function makeFraudDecisionAPI(
  data: FraudDecisionRequest
): Promise<void> {
  return apiCall<void>('/api/fraud/decision', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

// Loan Application APIs
export interface LoanApplicationRequest {
  customerId: string;
  loanAmount: number;
  loanPurpose: string;
  totalLoanYears: number;
  decision?: string;
  decisionReason?: string;
  evaluationDate?: string;
}

export interface LoanApplicationResponse {
  applicationId: string;
  customerId: string;
  loanAmount: number;
  loanPurpose: string;
  totalLoanYears: number;
  decision?: string;
  decisionReason?: string;
  applicationDate: string;
  evaluationDate?: string;
  loanResponse?: string;
}

export async function createLoanApplicationAPI(
  data: LoanApplicationRequest
): Promise<LoanApplicationResponse> {
  return apiCall<LoanApplicationResponse>('/api/loan/application/create', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

// Transaction APIs
export interface TransactionApplicationRequest {
  customerId: string;
  amount: number;
  location: string;
}

export interface TransactionApplicationResponse {
  customerId: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  gender: string;
  NID: string;
  TIN: string;
  loanAmount?: number;
  loanPurpose?: string;
  totalLoanYears?: number;
  decision?: string;
  decisionReason?: string;
  applicationDate?: string;
  evaluationDate?: string;
  transactionId: string;
  amount: number;
  terminalId?: string;
  location: string;
  timestamp: string;
  fraudStatus: string;
  reason?: string;
}

export async function createTransactionAPI(
  data: TransactionApplicationRequest
): Promise<TransactionApplicationResponse> {
  return apiCall<TransactionApplicationResponse>('/api/transaction/create', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}
