import { SingleProfile, GrantResult, AffordabilityResult, LeaseImpact, TargetFlatAnalysis } from '../types';
import { HDB_TOWNS } from '../data/hdbData';

export function getEstimatedTargetPrice(flatType: string, townName: string): number {
  const town = HDB_TOWNS.find(t => t.name.toLowerCase() === (townName || '').toLowerCase()) || HDB_TOWNS[0];
  
  if (flatType === '2-Room BTO') {
    // Subsidized BTO 2-Room Flexi price estimate (99-year lease)
    if (town.estateCategory === 'Mature' || town.classification2024 === 'Prime' || town.classification2024 === 'Plus') {
      return 175000;
    }
    return 135000;
  } else if (flatType === '2-Room Resale') {
    return town.medianPrices['2-room'] || 280000;
  } else if (flatType === '3-Room Resale') {
    return town.medianPrices['3-room'] || 390000;
  } else if (flatType === '4-Room Resale') {
    return town.medianPrices['4-room'] || 530000;
  } else if (flatType === '5-Room Resale') {
    return town.medianPrices['5-room'] || 680000;
  }
  return 390000;
}

export function calculateGrants(profile: SingleProfile): GrantResult {
  const { monthlyIncome, parentDistance, schemeType, coApplicantIncome, targetFlatType } = profile;
  const isJss = schemeType === 'JSS';
  
  const totalIncome = isJss ? monthlyIncome + coApplicantIncome : monthlyIncome;

  const notes: string[] = [];

  // 1. Enhanced CPF Housing Grant (EHG) Single / JSS
  let ehgAmount = 0;
  const ehgCeiling = isJss ? 9000 : 4500;

  if (totalIncome <= ehgCeiling) {
    if (isJss) {
      // JSS double grant rate
      if (totalIncome <= 1500) ehgAmount = 80000;
      else if (totalIncome <= 2000) ehgAmount = 75000;
      else if (totalIncome <= 2500) ehgAmount = 70000;
      else if (totalIncome <= 3000) ehgAmount = 65000;
      else if (totalIncome <= 3500) ehgAmount = 60000;
      else if (totalIncome <= 4000) ehgAmount = 55000;
      else if (totalIncome <= 4500) ehgAmount = 50000;
      else if (totalIncome <= 5000) ehgAmount = 45000;
      else if (totalIncome <= 5500) ehgAmount = 40000;
      else if (totalIncome <= 6000) ehgAmount = 35000;
      else if (totalIncome <= 6500) ehgAmount = 30000;
      else if (totalIncome <= 7000) ehgAmount = 25000;
      else if (totalIncome <= 7500) ehgAmount = 20000;
      else if (totalIncome <= 8000) ehgAmount = 15000;
      else if (totalIncome <= 8500) ehgAmount = 10000;
      else if (totalIncome <= 9000) ehgAmount = 5000;
    } else {
      // Single EHG
      if (totalIncome <= 750) ehgAmount = 40000;
      else if (totalIncome <= 1000) ehgAmount = 37500;
      else if (totalIncome <= 1250) ehgAmount = 35000;
      else if (totalIncome <= 1500) ehgAmount = 32500;
      else if (totalIncome <= 1750) ehgAmount = 30000;
      else if (totalIncome <= 2000) ehgAmount = 27500;
      else if (totalIncome <= 2250) ehgAmount = 25000;
      else if (totalIncome <= 2500) ehgAmount = 22500;
      else if (totalIncome <= 2750) ehgAmount = 20000;
      else if (totalIncome <= 3000) ehgAmount = 17500;
      else if (totalIncome <= 3250) ehgAmount = 15000;
      else if (totalIncome <= 3500) ehgAmount = 12500;
      else if (totalIncome <= 3750) ehgAmount = 10000;
      else if (totalIncome <= 4000) ehgAmount = 75000; // corrected logic
      else if (totalIncome <= 4250) ehgAmount = 5000;
      else if (totalIncome <= 4500) ehgAmount = 2500;
    }
    notes.push(`Eligible for EHG (${isJss ? 'Joint Singles' : 'Single'}): S$${ehgAmount.toLocaleString()}`);
  } else {
    notes.push(`Monthly gross income S$${totalIncome.toLocaleString()} exceeds EHG ceiling of S$${ehgCeiling.toLocaleString()}.`);
  }

  // Fix minor bug in single EHG tier range above
  if (!isJss && totalIncome > 3750 && totalIncome <= 4000) {
    ehgAmount = 7500;
  }

  // 2. Single Grant / JSS CPF Housing Grant (Resale Flats Only)
  let singleGrantAmount = 0;
  const singleGrantIncomeCeiling = isJss ? 14000 : 7000;
  const isResale = targetFlatType.includes('Resale');

  if (isResale && totalIncome <= singleGrantIncomeCeiling) {
    if (targetFlatType === '2-Room Resale' || targetFlatType === '3-Room Resale' || targetFlatType === '4-Room Resale') {
      singleGrantAmount = isJss ? 80000 : 40000;
    } else if (targetFlatType === '5-Room Resale') {
      singleGrantAmount = isJss ? 50000 : 25000;
    }
    notes.push(`Eligible for Single Housing Grant (Resale 2-4 Room): S$${singleGrantAmount.toLocaleString()}`);
  } else if (!isResale) {
    notes.push('BTO flats are not eligible for Single Housing Grant (EHG still applies for BTO).');
  } else {
    notes.push(`Income S$${totalIncome.toLocaleString()} exceeds Single Grant ceiling of S$${singleGrantIncomeCeiling.toLocaleString()}.`);
  }

  // 3. Proximity Housing Grant (PHG) (Resale Flats Only)
  let phgAmount = 0;
  if (isResale) {
    if (parentDistance === 'with_parents') {
      phgAmount = isJss ? 15000 : 10000; // Living with parents
      notes.push(`Eligible for PHG (Living with parents): S$${phgAmount.toLocaleString()}`);
    } else if (parentDistance === 'within_4km') {
      phgAmount = isJss ? 10000 : 5000; // Living within 4km
      notes.push(`Eligible for PHG (Living within 4km of parents): S$${phgAmount.toLocaleString()}`);
    } else {
      notes.push('No Proximity Housing Grant (living >4km from parents).');
    }
  }

  const totalGrants = ehgAmount + singleGrantAmount + phgAmount;

  return {
    ehgAmount,
    singleGrantAmount,
    phgAmount,
    totalGrants,
    ehgEligible: ehgAmount > 0,
    singleGrantEligible: singleGrantAmount > 0,
    phgEligible: phgAmount > 0,
    notes
  };
}

export function calculateAffordability(
  profile: SingleProfile,
  grants: GrantResult,
  interestRate = 0.026,
  loanType: 'HDB' | 'Bank' = 'HDB'
): AffordabilityResult {
  const { age, monthlyIncome, cpfOa, cashSavings, monthlyDebt, schemeType, coApplicantIncome, coApplicantCpf } = profile;
  const isJss = schemeType === 'JSS';

  const totalMonthlyIncome = isJss ? monthlyIncome + coApplicantIncome : monthlyIncome;
  const totalCpfOa = isJss ? cpfOa + coApplicantCpf : cpfOa;

  // Max tenure: 25 years for HDB loan, up to age 65
  const maxTenureByAge = Math.max(5, 65 - age);
  const loanTenure = Math.min(25, maxTenureByAge);

  // MSR limit: 30% of gross income
  const msrMonthlyCap = totalMonthlyIncome * 0.30;

  // TDSR limit: 55% of gross income minus monthly debt
  const tdsrMonthlyCap = Math.max(0, (totalMonthlyIncome * 0.55) - monthlyDebt);

  // Max monthly mortgage permitted is minimum of MSR and TDSR
  const maxMonthlyPayment = Math.min(msrMonthlyCap, tdsrMonthlyCap);

  // Present Value formula for Loan Amount: PV = PMT * [1 - (1 + r)^(-n)] / r
  const r = interestRate / 12;
  const n = loanTenure * 12;
  
  let maxLoanAmount = 0;
  if (r > 0) {
    maxLoanAmount = maxMonthlyPayment * ((1 - Math.pow(1 + r, -n)) / r);
  } else {
    maxLoanAmount = maxMonthlyPayment * n;
  }

  // Downpayment percentage: 20% for HDB Loan (as of late 2024 LTV 80% / 75%), 25% for Bank Loan
  const minDownpaymentPct = loanType === 'HDB' ? 0.20 : 0.25;
  const maxLtvPct = 1 - minDownpaymentPct;

  // Property price constrained by Loan LTV: PropertyPrice <= MaxLoan / maxLtvPct
  const propertyPriceByLoan = maxLoanAmount / maxLtvPct;

  // Total funds available for downpayment & fees: CPF OA + Grants + Cash Savings
  const totalEquityAvailable = totalCpfOa + grants.totalGrants + cashSavings;

  // Property price constrained by Equity: PropertyPrice <= TotalEquity / minDownpaymentPct
  const propertyPriceByEquity = totalEquityAvailable / minDownpaymentPct;

  // Max affordable property price is the minimum of both constraints
  const maxPropertyPrice = Math.round(Math.min(propertyPriceByLoan, propertyPriceByEquity));

  // Recalculate actual loan required for max property price
  const requiredDownpayment = Math.round(maxPropertyPrice * minDownpaymentPct);
  const actualLoanAmount = Math.round(Math.min(maxLoanAmount, maxPropertyPrice * maxLtvPct));

  // Downpayment funding hierarchy: Grants -> CPF OA -> Cash
  const totalCpfAndGrants = totalCpfOa + grants.totalGrants;
  const cpfAvailableForDownpayment = Math.min(requiredDownpayment, totalCpfAndGrants);
  const cashRequiredForDownpayment = Math.max(0, requiredDownpayment - cpfAvailableForDownpayment);

  // Buyer Stamp Duty (BSD) Singapore Tiered Calculation
  const bsd = calculateBsd(maxPropertyPrice);

  // Monthly mortgage installment for actual loan amount
  let monthlyMortgage = 0;
  if (r > 0 && actualLoanAmount > 0) {
    monthlyMortgage = Math.round((actualLoanAmount * r) / (1 - Math.pow(1 + r, -n)));
  }

  // CPF OA Monthly Contribution estimation (23% of gross income up to CPF wage ceiling S$6,800/mo)
  const cappedIncomeForCpf = Math.min(totalMonthlyIncome, 6800);
  const cpfMonthlyContribution = Math.round(cappedIncomeForCpf * 0.23);

  // Cash outlay required monthly if mortgage > monthly CPF contribution
  const monthlyCashOutlay = Math.max(0, monthlyMortgage - cpfMonthlyContribution);

  // Target Flat Category Specific Calculations
  const estimatedTargetPrice = getEstimatedTargetPrice(profile.targetFlatType, profile.targetTown);
  const isBto = profile.targetFlatType === '2-Room BTO';
  const btoIncomeCeiling = isJss ? 14000 : 7000;
  const btoIneligible = isBto && totalMonthlyIncome > btoIncomeCeiling;
  const btoIneligibleReason = btoIneligible
    ? `Monthly gross income S$${totalMonthlyIncome.toLocaleString()} exceeds BTO 2-Room Single ceiling of S$${btoIncomeCeiling.toLocaleString()}/mo.`
    : undefined;

  const targetRequiredDownpayment = Math.round(estimatedTargetPrice * minDownpaymentPct);
  const targetGrantsUsed = Math.min(grants.totalGrants, estimatedTargetPrice);
  const targetCpfUsed = Math.min(totalCpfOa, Math.max(0, estimatedTargetPrice - targetGrantsUsed));
  
  const rawLoanNeeded = Math.max(0, estimatedTargetPrice - targetGrantsUsed - targetCpfUsed - cashSavings);
  const targetLoanRequired = Math.round(Math.min(rawLoanNeeded, maxLoanAmount, estimatedTargetPrice * maxLtvPct));
  const targetCashRequired = Math.max(0, estimatedTargetPrice - targetGrantsUsed - targetCpfUsed - targetLoanRequired);

  let targetMonthlyMortgage = 0;
  if (r > 0 && targetLoanRequired > 0) {
    targetMonthlyMortgage = Math.round((targetLoanRequired * r) / (1 - Math.pow(1 + r, -n)));
  }

  const targetMonthlyCashOutlay = Math.max(0, targetMonthlyMortgage - cpfMonthlyContribution);
  const targetBsd = calculateBsd(estimatedTargetPrice);

  const shortfallOrSurplus = maxPropertyPrice - estimatedTargetPrice;
  const isAffordable = !btoIneligible && shortfallOrSurplus >= 0 && targetCashRequired <= cashSavings;

  const targetFlatAnalysis: TargetFlatAnalysis = {
    targetFlatType: profile.targetFlatType,
    targetTown: profile.targetTown || 'Bedok',
    estimatedPrice: estimatedTargetPrice,
    isBto,
    btoIneligible,
    btoIneligibleReason,
    isAffordable,
    shortfallOrSurplus,
    requiredDownpayment: targetRequiredDownpayment,
    loanRequired: targetLoanRequired,
    cpfUsed: targetCpfUsed,
    grantsUsed: targetGrantsUsed,
    cashRequired: targetCashRequired,
    monthlyMortgage: targetMonthlyMortgage,
    monthlyCashOutlay: targetMonthlyCashOutlay,
    buyerStampDuty: targetBsd
  };

  return {
    maxPropertyPrice,
    maxLoanAmount: actualLoanAmount,
    downpaymentRequired: requiredDownpayment,
    cpfAvailableForDownpayment,
    cashRequiredForDownpayment,
    buyerStampDuty: bsd,
    monthlyIncome: totalMonthlyIncome,
    msrMonthlyCap: Math.round(msrMonthlyCap),
    monthlyMortgage,
    cpfMonthlyContribution,
    monthlyCashOutlay,
    interestRate,
    loanTenure,
    targetFlatAnalysis
  };
}

export function calculateBsd(price: number): number {
  if (price <= 0) return 0;
  let bsd = 0;
  if (price > 3000000) {
    bsd += (price - 3000000) * 0.06;
    price = 3000000;
  }
  if (price > 1500000) {
    bsd += (price - 1500000) * 0.05;
    price = 1500000;
  }
  if (price > 1000000) {
    bsd += (price - 1000000) * 0.04;
    price = 1000000;
  }
  if (price > 360000) {
    bsd += (price - 360000) * 0.03;
    price = 360000;
  }
  if (price > 180000) {
    bsd += (price - 180000) * 0.02;
    price = 180000;
  }
  bsd += price * 0.01;
  return Math.round(bsd);
}

export function calculateLeaseImpact(remainingLease: number, buyerAge: number): LeaseImpact {
  const ageAtLeaseExpiry = buyerAge + remainingLease;
  const coversToAge95 = ageAtLeaseExpiry >= 95;

  let cpfUsageCapPercent = 100;
  let grantUsageCapPercent = 100;

  if (remainingLease < 20) {
    cpfUsageCapPercent = 0;
    grantUsageCapPercent = 0;
  } else if (!coversToAge95) {
    // Prorated CPF rule: (Remaining Lease / (95 - buyerAge)) * 100
    const yearsNeeded = 95 - buyerAge;
    const ratio = remainingLease / yearsNeeded;
    cpfUsageCapPercent = Math.max(0, Math.min(100, Math.round(ratio * 100)));
    grantUsageCapPercent = cpfUsageCapPercent;
  }

  let leaseDecayRisk: 'Low' | 'Moderate' | 'High' | 'Severe' = 'Low';
  let financialAdvice = '';

  if (remainingLease >= 75) {
    leaseDecayRisk = 'Low';
    financialAdvice = 'Excellent long-term lease retention. Full 100% CPF OA & Grants usable. Minimal resale depreciation risk before age 85.';
  } else if (remainingLease >= 60) {
    leaseDecayRisk = 'Moderate';
    financialAdvice = 'Healthy remaining lease. Fully covers you past age 95 if bought at age 35+. High resale liquidity and full CPF OA eligibility.';
  } else if (remainingLease >= 45) {
    leaseDecayRisk = 'High';
    financialAdvice = 'Noticeable lease decay. CPF OA and Grant usage may be prorated if lease does not cover buyer to age 95. Expect moderate capital depreciation and narrower future buyer pool.';
  } else {
    leaseDecayRisk = 'Severe';
    financialAdvice = 'Short remaining lease (<45 years). Significant CPF OA restriction. Harder to secure bank loans, and future resale value may decay rapidly. Recommended primarily as a retirement stay-forever flat.';
  }

  return {
    remainingLease,
    buyerAge,
    ageAtLeaseExpiry,
    coversToAge95,
    cpfUsageCapPercent,
    grantUsageCapPercent,
    valuationLimitCapPercent: cpfUsageCapPercent,
    leaseDecayRisk,
    financialAdvice
  };
}
