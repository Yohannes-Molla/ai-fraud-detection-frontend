import { createContext, useContext, useState, ReactNode } from 'react';
import { getFraudLogsAPI, makeFraudDecisionAPI, FraudLog } from '@/lib/api';

export interface Applicant {
  id: string;
  kyc_id: string;
  TIN: string;
  NID: string;
  phone_number: string;
  full_name: string;
  gender: 'Male' | 'Female' | 'Other';
}

export interface Loan {
  id: string;
  kyc_id: string;
  loan_amount: number;
  received_time: string;
  status: 'pending' | 'approved' | 'rejected' | 'flagged';
  loan_purpose?: string;
  total_years?: number;
}

export interface FraudApplication {
  id: string;
  applicant: Applicant;
  loan: Loan;
  assigned_to?: string;
  status: 'flagged' | 'cleared' | 'pending';
  decision?: string;
  decisionReason?: string;
  fraudStatus?: string;
  reason?: string;
  riskScore?: number;
  signal?: string;
  finalDecision?: string;
}

interface FraudContextType {
  fraudCases: FraudApplication[];
  fetchFraudCases: () => Promise<void>;
  getFraudDetails: (id: string) => FraudApplication | undefined;
  assignFraudFlag: (caseId: string, analystId: string) => void;
  unlistFraudCase: (caseId: string) => void;
  reassignCase: (caseId: string, analystId: string) => void;
  makeDecision: (fraudId: string, decision: 'whitelist' | 'blacklist', reason?: string) => Promise<void>;
}

const FraudContext = createContext<FraudContextType | undefined>(undefined);

export const useFraud = () => {
  const context = useContext(FraudContext);
  if (!context) {
    throw new Error('useFraud must be used within a FraudProvider');
  }
  return context;
};

// Mock fraud cases
const MOCK_FRAUD_CASES: FraudApplication[] = [
  {
    id: '1',
    applicant: {
      id: 'app_1',
      kyc_id: 'KYC001',
      TIN: '123456789',
      NID: '9876543210',
      phone_number: '+8801712345678',
      full_name: 'John Doe',
      gender: 'Male',
    },
    loan: {
      id: 'loan_1',
      kyc_id: 'KYC001',
      loan_amount: 50000,
      received_time: '2025-01-15T10:30:00Z',
      status: 'flagged',
    },
    assigned_to: '2',
    status: 'flagged',
  },
  {
    id: '2',
    applicant: {
      id: 'app_2',
      kyc_id: 'KYC002',
      TIN: '987654321',
      NID: '1234567890',
      phone_number: '+8801798765432',
      full_name: 'Jane Smith',
      gender: 'Female',
    },
    loan: {
      id: 'loan_2',
      kyc_id: 'KYC002',
      loan_amount: 75000,
      received_time: '2025-01-16T14:20:00Z',
      status: 'flagged',
    },
    status: 'pending',
  },
];

// Convert API response to FraudApplication format
const convertFraudLog = (log: FraudLog): FraudApplication => {
  return {
    id: log.customerId,
    applicant: {
      id: log.customerId,
      kyc_id: log.customerId,
      TIN: log.TIN,
      NID: log.NID,
      phone_number: log.phoneNumber,
      full_name: `${log.firstName} ${log.lastName}`,
      gender: (log.gender as 'Male' | 'Female' | 'Other') || 'Other',
    },
    loan: {
      id: log.transactionId || log.customerId,
      kyc_id: log.customerId,
      loan_amount: log.loanAmount || log.amount || 0,
      received_time: log.applicationDate || log.timestamp || new Date().toISOString(),
      status: log.fraudStatus === 'flagged' ? 'flagged' : 'pending',
      loan_purpose: log.loanPurpose,
      total_years: log.totalLoanYears,
    },
    status: log.fraudStatus === 'flagged' ? 'flagged' : 'pending',
    decision: log.decision,
    decisionReason: log.decisionReason,
    fraudStatus: log.fraudStatus,
    reason: log.reason,
    riskScore: log.riskScore,
    signal: log.signal,
    finalDecision:log.finalDecision,
  };
};

export const FraudProvider = ({ children }: { children: ReactNode }) => {
  const [fraudCases, setFraudCases] = useState<FraudApplication[]>([]);

  const fetchFraudCases = async () => {
    try {
      const logs = await getFraudLogsAPI();
      const cases = logs.map(convertFraudLog);
      setFraudCases(cases);
    } catch (error) {
      console.error('Failed to fetch fraud cases:', error);
    }
  };

  const getFraudDetails = (id: string) => {
    return fraudCases.find((c) => c.applicant.id == id);
  };

  const assignFraudFlag = (caseId: string, analystId: string) => {
    setFraudCases((cases) =>
      cases.map((c) => (c.id === caseId ? { ...c, assigned_to: analystId, status: 'flagged' as const } : c))
    );
  };

  const unlistFraudCase = (caseId: string) => {
    setFraudCases((cases) => cases.map((c) => (c.id === caseId ? { ...c, status: 'cleared' as const } : c)));
  };

  const reassignCase = (caseId: string, analystId: string) => {
    setFraudCases((cases) => cases.map((c) => (c.id === caseId ? { ...c, assigned_to: analystId } : c)));
  };

  const makeDecision = async (fraudId: string, decision: 'whitelist' | 'blacklist', reason?: string) => {
    try {
      await makeFraudDecisionAPI({ fraudId, decision, reason });
      // Update local state
      setFraudCases((cases) =>
        cases.map((c) =>
          c.id === fraudId
            ? { ...c, decision, decisionReason: reason, status: decision === 'whitelist' ? 'cleared' : 'flagged' }
            : c
        )
      );
    } catch (error) {
      console.error('Failed to make decision:', error);
      throw error;
    }
  };

  return (
    <FraudContext.Provider
      value={{
        fraudCases,
        fetchFraudCases,
        getFraudDetails,
        assignFraudFlag,
        unlistFraudCase,
        reassignCase,
        makeDecision,
      }}
    >
      {children}
    </FraudContext.Provider>
  );
};
