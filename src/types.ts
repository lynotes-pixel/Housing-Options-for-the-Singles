export type SchemeType = 'SSCS' | 'JSS'; // Single Singapore Citizen Scheme vs Joint Singles Scheme

export type ParentDistance = 'with_parents' | 'within_4km' | 'above_4km';

export interface SingleProfile {
  age: number;
  monthlyIncome: number;
  cpfOa: number;
  cashSavings: number;
  monthlyDebt: number;
  parentDistance: ParentDistance;
  schemeType: SchemeType;
  coApplicantIncome: number;
  coApplicantCpf: number;
  targetFlatType: '2-Room BTO' | '2-Room Resale' | '3-Room Resale' | '4-Room Resale' | '5-Room Resale';
  targetTown: string;
  targetRemainingLease: number; // 30 to 99 years
}

export interface GrantResult {
  ehgAmount: number;
  singleGrantAmount: number;
  phgAmount: number;
  totalGrants: number;
  ehgEligible: boolean;
  singleGrantEligible: boolean;
  phgEligible: boolean;
  notes: string[];
}

export interface TargetFlatAnalysis {
  targetFlatType: '2-Room BTO' | '2-Room Resale' | '3-Room Resale' | '4-Room Resale' | '5-Room Resale';
  targetTown: string;
  estimatedPrice: number;
  isBto: boolean;
  btoIneligible: boolean;
  btoIneligibleReason?: string;
  isAffordable: boolean;
  shortfallOrSurplus: number; // maxPropertyPrice - estimatedPrice
  requiredDownpayment: number;
  loanRequired: number;
  cpfUsed: number;
  grantsUsed: number;
  cashRequired: number;
  monthlyMortgage: number;
  monthlyCashOutlay: number;
  buyerStampDuty: number;
}

export interface AffordabilityResult {
  maxPropertyPrice: number;
  maxLoanAmount: number;
  downpaymentRequired: number; // 20% for HDB loan (or 25% for Bank)
  cpfAvailableForDownpayment: number;
  cashRequiredForDownpayment: number;
  buyerStampDuty: number;
  monthlyIncome: number;
  msrMonthlyCap: number; // 30% of gross income
  monthlyMortgage: number;
  cpfMonthlyContribution: number; // ~20% of income up to CPF ceiling
  monthlyCashOutlay: number; // Shortfall if mortgage > CPF monthly contribution
  interestRate: number; // 2.6% for HDB, e.g. 3.5% for Bank
  loanTenure: number; // Max 25 years or age 65
  targetFlatAnalysis: TargetFlatAnalysis;
}

export interface TownData {
  id: string;
  name: string;
  region: 'Central' | 'East' | 'West' | 'North' | 'North-East';
  estateCategory: 'Mature' | 'Non-Mature';
  classification2024: 'Standard' | 'Plus' | 'Prime';
  clusterId: 'cluster-1' | 'cluster-2' | 'cluster-3' | 'cluster-4';
  medianPrices: {
    '2-room': number;
    '3-room': number;
    '4-room': number;
    '5-room': number;
  };
  pricePerSqft: number;
  avgRemainingLease: number; // Average lease years in town
  connectivityScore: number; // 1-10
  amenityScore: number; // 1-10
  mrtLines: string[];
  description: string;
  popularForSingles: boolean;
}

export interface TownCluster {
  id: string;
  title: string;
  badge: string;
  badgeColor: string;
  description: string;
  keyTraits: string[];
  recommendedFor: string;
  towns: string[];
}

export interface LeaseImpact {
  remainingLease: number;
  buyerAge: number;
  ageAtLeaseExpiry: number;
  coversToAge95: boolean;
  cpfUsageCapPercent: number; // 100% if covers to 95, otherwise prorated
  grantUsageCapPercent: number;
  valuationLimitCapPercent: number;
  leaseDecayRisk: 'Low' | 'Moderate' | 'High' | 'Severe';
  financialAdvice: string;
}

export interface SameRoomDifferentLeaseItem {
  id: string;
  town: string;
  flatType: '3-Room Resale' | '4-Room Resale';
  remainingLease: number;
  builtYear: number;
  estimatedPrice: number;
  pricePerSqft: number;
  estimatedSizeSqft: number;
  ageAtExpiry: number;
  cpfUsageLimit: string;
  resaleLiquidity: 'High' | 'Moderate' | 'Low';
  monthlyInstallment: number;
}

export interface DocumentChecklistItem {
  id: string;
  name: string;
  category: 'Identity' | 'Income' | 'CPF' | 'Other';
  description: string;
  requiredFor: string;
  isReady: boolean;
}

export interface RoadmapStep {
  stepNumber: number;
  title: string;
  subtitle: string;
  timeframe: string;
  keyActions: string[];
  tips: string;
  isCompleted?: boolean;
}
