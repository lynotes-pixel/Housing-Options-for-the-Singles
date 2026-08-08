import React from 'react';
import { SingleProfile, AffordabilityResult, GrantResult } from '../types';
import { HDB_TOWNS } from '../data/hdbData';
import { Calculator, DollarSign, Wallet, ShieldCheck, HelpCircle, ArrowRight, TrendingUp, AlertCircle, Building, CheckCircle2 } from 'lucide-react';

interface FinancialCalculatorProps {
  profile: SingleProfile;
  setProfile: React.Dispatch<React.SetStateAction<SingleProfile>>;
  affordability: AffordabilityResult;
  grants: GrantResult;
  setActiveTab: (tab: string) => void;
}

export const FinancialCalculator: React.FC<FinancialCalculatorProps> = ({
  profile,
  setProfile,
  affordability,
  grants,
  setActiveTab
}) => {
  const handleChange = (key: keyof SingleProfile, value: any) => {
    setProfile(prev => ({ ...prev, [key]: value }));
  };

  const isJss = profile.schemeType === 'JSS';

  return (
    <div className="space-y-8">
      {/* Intro Header */}
      <div className="bg-[#1A365D] rounded-lg p-5 sm:p-6 text-white border border-slate-700 shadow-sm">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-0.5 bg-[#E53E3E] text-white rounded text-[10px] font-bold uppercase tracking-wider">
                Single Singaporeans 35+
              </span>
              <span className="px-2.5 py-0.5 bg-[#2B6CB0] text-white rounded text-[10px] font-bold uppercase tracking-wider">
                HDB 2026 Rules
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
              Financial Affordability & Housing Loan Engine
            </h2>
            <p className="text-slate-200 text-xs leading-relaxed">
              Calculate your maximum affordable HDB property price, CPF Housing Grants, HDB loan ceiling, and monthly cash vs CPF payment breakdown.
            </p>
          </div>

          <div className="bg-[#2A4365] border border-slate-600 p-3.5 rounded-lg text-right min-w-[210px] shrink-0">
            <p className="text-[10px] text-slate-300 uppercase tracking-wider font-bold">Max Affordable Flat Price</p>
            <p className="text-2xl font-black text-[#ECC94B] font-mono mt-0.5">
              S${affordability.maxPropertyPrice.toLocaleString()}
            </p>
            <p className="text-[10px] text-[#38A169] mt-0.5 flex items-center justify-end gap-1 font-semibold">
              <CheckCircle2 className="w-3 h-3" /> Inc. S${grants.totalGrants.toLocaleString()} Grants
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Inputs Column (5 Cols) */}
        <div className="lg:col-span-5 bg-white rounded-lg p-5 border border-gray-200 shadow-sm space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-gray-100">
            <h3 className="text-xs font-bold uppercase text-gray-500 tracking-wider flex items-center gap-1.5">
              <Calculator className="w-4 h-4 text-[#E53E3E]" />
              1. Financial Profile Inputs
            </h3>
            <span className="text-[10px] text-gray-400 font-mono">Live Sync</span>
          </div>

          {/* Scheme Selection */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold uppercase tracking-wider text-gray-600">
              HDB Scheme Category
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleChange('schemeType', 'SSCS')}
                className={`py-2 px-3 rounded text-xs font-bold transition-all text-center cursor-pointer ${
                  !isJss
                    ? 'bg-[#1A365D] text-white shadow-sm'
                    : 'bg-gray-100 border border-gray-200 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Single Citizen (SSCS)
              </button>
              <button
                type="button"
                onClick={() => handleChange('schemeType', 'JSS')}
                className={`py-2 px-3 rounded text-xs font-bold transition-all text-center cursor-pointer ${
                  isJss
                    ? 'bg-[#1A365D] text-white shadow-sm'
                    : 'bg-gray-100 border border-gray-200 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Joint Singles Scheme (JSS)
              </button>
            </div>
          </div>

          {/* Age Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-[11px] font-bold text-gray-700">
              <span className="uppercase text-gray-500">Age (Eligible 35+)</span>
              <span className="text-[#E53E3E] font-mono text-sm">{profile.age} Yrs</span>
            </div>
            <input
              type="range"
              min={35}
              max={62}
              value={profile.age}
              onChange={(e) => handleChange('age', parseInt(e.target.value))}
              className="w-full accent-[#E53E3E] cursor-pointer h-1.5 bg-gray-200 rounded"
            />
            <p className="text-[10px] text-gray-400">Max loan tenure capped at {Math.min(25, 65 - profile.age)} years (up to age 65).</p>
          </div>

          {/* Monthly Gross Income Input */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
              Monthly Salary (SGD)
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400 text-xs font-mono">$</span>
              <input
                type="number"
                step={100}
                min={1000}
                max={25000}
                value={profile.monthlyIncome}
                onChange={(e) => handleChange('monthlyIncome', Math.max(0, parseFloat(e.target.value) || 0))}
                className="w-full pl-7 pr-3 py-1.5 bg-white border border-gray-300 rounded text-sm font-mono font-bold text-gray-800 focus:outline-none focus:border-[#1A365D]"
              />
            </div>
          </div>

          {/* Co-Applicant Income if JSS */}
          {isJss && (
            <div className="space-y-1 bg-amber-50 p-3 rounded border border-amber-200">
              <label className="text-[11px] font-bold uppercase tracking-wider text-amber-800">
                Co-Applicant Monthly Salary (SGD)
              </label>
              <input
                type="number"
                step={100}
                value={profile.coApplicantIncome}
                onChange={(e) => handleChange('coApplicantIncome', Math.max(0, parseFloat(e.target.value) || 0))}
                className="w-full px-3 py-1.5 bg-white border border-amber-300 rounded text-sm font-mono font-bold text-gray-800"
              />
            </div>
          )}

          {/* CPF OA Balance */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
              CPF OA Balance (SGD)
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400 text-xs font-mono">$</span>
              <input
                type="number"
                step={1000}
                min={0}
                value={profile.cpfOa}
                onChange={(e) => handleChange('cpfOa', Math.max(0, parseFloat(e.target.value) || 0))}
                className="w-full pl-7 pr-3 py-1.5 bg-white border border-gray-300 rounded text-sm font-mono font-bold text-gray-800 focus:outline-none focus:border-[#1A365D]"
              />
            </div>
          </div>

          {/* Cash Savings */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
              Available Cash Savings (SGD)
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400 text-xs font-mono">$</span>
              <input
                type="number"
                step={1000}
                min={0}
                value={profile.cashSavings}
                onChange={(e) => handleChange('cashSavings', Math.max(0, parseFloat(e.target.value) || 0))}
                className="w-full pl-7 pr-3 py-1.5 bg-white border border-gray-300 rounded text-sm font-mono font-bold text-gray-800 focus:outline-none focus:border-[#1A365D]"
              />
            </div>
          </div>

          {/* Monthly Debt Obligations */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
              Existing Monthly Debts (Car, Credit Cards)
            </label>
            <input
              type="number"
              step={50}
              min={0}
              value={profile.monthlyDebt}
              onChange={(e) => handleChange('monthlyDebt', Math.max(0, parseFloat(e.target.value) || 0))}
              className="w-full px-3 py-1.5 bg-white border border-gray-300 rounded text-sm font-mono font-bold text-gray-800"
            />
            <p className="text-[10px] text-gray-400">Subject to Total Debt Servicing Ratio (TDSR 55%).</p>
          </div>

          {/* Target Location & Flat Category Selection */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-gray-100">
            <div className="space-y-1">
              <label className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
                Target Town
              </label>
              <select
                value={profile.targetTown || 'Bedok'}
                onChange={(e) => handleChange('targetTown', e.target.value)}
                className="w-full px-2.5 py-1.5 bg-white border border-gray-300 rounded text-xs font-bold text-gray-800 focus:outline-none focus:border-[#1A365D]"
              >
                {HDB_TOWNS.map(town => (
                  <option key={town.id} value={town.name}>{town.name} ({town.region})</option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
                Target Flat Category
              </label>
              <select
                value={profile.targetFlatType}
                onChange={(e) => handleChange('targetFlatType', e.target.value)}
                className="w-full px-2.5 py-1.5 bg-white border border-gray-300 rounded text-xs font-bold text-gray-800 focus:outline-none focus:border-[#1A365D]"
              >
                <option value="2-Room BTO">2-Room BTO Flexi (Prime/Plus/Standard)</option>
                <option value="2-Room Resale">2-Room Resale Flat</option>
                <option value="3-Room Resale">3-Room Resale Flat</option>
                <option value="4-Room Resale">4-Room Resale Flat</option>
                <option value="5-Room Resale">5-Room Resale Flat</option>
              </select>
            </div>
          </div>
        </div>

        {/* Right Output Dashboard Column (7 Cols) */}
        <div className="lg:col-span-7 space-y-5">
          {/* Main Financial Summary Grid */}
          <div className="bg-white rounded-lg p-5 border border-gray-200 shadow-sm space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <h3 className="text-xs font-bold uppercase text-gray-500 tracking-wider flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4 text-[#2F855A]" />
                2. Purchasing Capacity & Funding Breakdown
              </h3>
              <button
                onClick={() => setActiveTab('grants')}
                className="text-xs text-[#1A365D] hover:underline font-bold flex items-center gap-1 cursor-pointer"
              >
                View Grant Breakdown <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* High Density Cards with Colored Left Borders */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-gray-50 p-3 rounded border-l-4 border-[#3182CE] border-t border-r border-b border-gray-200 text-left">
                <p className="text-[10px] text-gray-400 uppercase font-bold">Max Housing Loan</p>
                <p className="text-base font-bold font-mono text-gray-800 mt-0.5">
                  S${affordability.maxLoanAmount.toLocaleString()}
                </p>
                <p className="text-[10px] text-gray-500 mt-0.5">2.6% p.a. • {affordability.loanTenure} yrs</p>
              </div>

              <div className="bg-gray-50 p-3 rounded border-l-4 border-[#805AD5] border-t border-r border-b border-gray-200 text-left">
                <p className="text-[10px] text-gray-400 uppercase font-bold">CPF OA Available</p>
                <p className="text-base font-bold font-mono text-[#805AD5] mt-0.5">
                  S${profile.cpfOa.toLocaleString()}
                </p>
                <p className="text-[10px] text-gray-500 mt-0.5">Downpayment / Fees</p>
              </div>

              <div className="bg-gray-50 p-3 rounded border-l-4 border-[#2F855A] border-t border-r border-b border-gray-200 text-left">
                <p className="text-[10px] text-gray-400 uppercase font-bold">CPF Housing Grants</p>
                <p className="text-base font-bold font-mono text-[#2F855A] mt-0.5">
                  S${grants.totalGrants.toLocaleString()}
                </p>
                <p className="text-[10px] text-gray-500 mt-0.5">EHG + Single + PHG</p>
              </div>

              <div className="bg-gray-50 p-3 rounded border-l-4 border-[#DD6B20] border-t border-r border-b border-gray-200 text-left">
                <p className="text-[10px] text-gray-400 uppercase font-bold">Cash Savings</p>
                <p className="text-base font-bold font-mono text-[#DD6B20] mt-0.5">
                  S${profile.cashSavings.toLocaleString()}
                </p>
                <p className="text-[10px] text-gray-500 mt-0.5">Liquid Capital</p>
              </div>
            </div>

            {/* Target Flat Category Specific Calculations Block */}
            <div className="bg-[#1A365D] text-white p-4 rounded-lg space-y-3.5 border border-slate-700 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b border-slate-600">
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#ECC94B] tracking-wider">
                    Selected Target Flat Category Analysis
                  </span>
                  <h4 className="text-sm font-bold text-white flex items-center gap-1.5 mt-0.5">
                    <Building className="w-4 h-4 text-[#ECC94B]" />
                    {profile.targetFlatType} in {profile.targetTown || 'Bedok'}
                  </h4>
                </div>

                <div>
                  {affordability.targetFlatAnalysis.btoIneligible ? (
                    <span className="px-2.5 py-1 bg-red-800 text-white font-bold text-xs rounded inline-flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 text-white" /> BTO Income Ineligible
                    </span>
                  ) : affordability.targetFlatAnalysis.isAffordable ? (
                    <span className="px-2.5 py-1 bg-[#2F855A] text-white font-bold text-xs rounded inline-flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-white" /> Affordable (+S${affordability.targetFlatAnalysis.shortfallOrSurplus.toLocaleString()} Surplus)
                    </span>
                  ) : (
                    <span className="px-2.5 py-1 bg-[#E53E3E] text-white font-bold text-xs rounded inline-flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 text-white" /> Shortfall S${Math.abs(affordability.targetFlatAnalysis.shortfallOrSurplus).toLocaleString()}
                    </span>
                  )}
                </div>
              </div>

              {affordability.targetFlatAnalysis.btoIneligible ? (
                <div className="bg-red-950/80 border border-red-800 p-3 rounded text-xs text-red-200 space-y-1">
                  <p className="font-bold text-white">BTO Eligibility Notice:</p>
                  <p className="text-[11px] leading-relaxed">{affordability.targetFlatAnalysis.btoIneligibleReason}</p>
                  <p className="text-[10px] text-red-300 pt-1">
                    Singles 35+ with income over S$7,000/mo (or S$14,000 JSS) are eligible for Resale flats (2-Room to 5-Room) on the open market.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs font-mono">
                    <div className="bg-[#2A4365] p-2.5 rounded border border-slate-600">
                      <p className="text-[10px] text-slate-300 font-sans uppercase font-bold">Est. Benchmark Price</p>
                      <p className="text-base font-bold text-white mt-0.5">
                        S${affordability.targetFlatAnalysis.estimatedPrice.toLocaleString()}
                      </p>
                      <p className="text-[10px] text-slate-300 font-sans mt-0.5">
                        {affordability.targetFlatAnalysis.isBto ? 'Subsidized BTO' : 'Resale Median'}
                      </p>
                    </div>

                    <div className="bg-[#2A4365] p-2.5 rounded border border-slate-600">
                      <p className="text-[10px] text-slate-300 font-sans uppercase font-bold">Grants Applied</p>
                      <p className="text-base font-bold text-[#38A169] mt-0.5">
                        S${affordability.targetFlatAnalysis.grantsUsed.toLocaleString()}
                      </p>
                      <p className="text-[10px] text-slate-300 font-sans mt-0.5">
                        EHG + Single + PHG
                      </p>
                    </div>

                    <div className="bg-[#2A4365] p-2.5 rounded border border-slate-600">
                      <p className="text-[10px] text-slate-300 font-sans uppercase font-bold">Target Loan Needed</p>
                      <p className="text-base font-bold text-[#63B3ED] mt-0.5">
                        S${affordability.targetFlatAnalysis.loanRequired.toLocaleString()}
                      </p>
                      <p className="text-[10px] text-slate-300 font-sans mt-0.5">
                        (Max Cap S${affordability.maxLoanAmount.toLocaleString()})
                      </p>
                    </div>

                    <div className="bg-[#2A4365] p-2.5 rounded border border-slate-600">
                      <p className="text-[10px] text-slate-300 font-sans uppercase font-bold">Est. Monthly Mortgage</p>
                      <p className="text-base font-bold text-[#ECC94B] mt-0.5">
                        S${affordability.targetFlatAnalysis.monthlyMortgage.toLocaleString()}/mo
                      </p>
                      <p className="text-[10px] text-slate-300 font-sans mt-0.5">
                        {affordability.targetFlatAnalysis.monthlyCashOutlay === 0 ? 'Fully covered by CPF' : `S$${affordability.targetFlatAnalysis.monthlyCashOutlay}/mo Cash`}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[11px] bg-[#2A4365]/80 px-3 py-2 rounded border border-slate-600 font-sans">
                    <span className="text-slate-200">
                      Target Flat Downpayment (20%): <strong>S${affordability.targetFlatAnalysis.requiredDownpayment.toLocaleString()}</strong>
                    </span>
                    <span className="text-[#38A169] font-bold">
                      Covered by Grants (S${affordability.targetFlatAnalysis.grantsUsed.toLocaleString()}) + CPF (S${affordability.targetFlatAnalysis.cpfUsed.toLocaleString()})
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Visual Stack Bar */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-bold text-gray-600">
                <span>Property Funding Mix</span>
                <span className="font-mono">Total: S${affordability.maxPropertyPrice.toLocaleString()}</span>
              </div>
              <div className="h-3 w-full bg-gray-200 rounded overflow-hidden flex">
                <div
                  style={{ width: `${Math.min(100, (affordability.maxLoanAmount / (affordability.maxPropertyPrice || 1)) * 100)}%` }}
                  className="bg-[#3182CE] h-full"
                  title="HDB Housing Loan"
                />
                <div
                  style={{ width: `${Math.min(100, (profile.cpfOa / (affordability.maxPropertyPrice || 1)) * 100)}%` }}
                  className="bg-[#805AD5] h-full"
                  title="CPF OA Balance"
                />
                <div
                  style={{ width: `${Math.min(100, (grants.totalGrants / (affordability.maxPropertyPrice || 1)) * 100)}%` }}
                  className="bg-[#2F855A] h-full"
                  title="CPF Housing Grants"
                />
                <div
                  style={{ width: `${Math.min(100, (profile.cashSavings / (affordability.maxPropertyPrice || 1)) * 100)}%` }}
                  className="bg-[#DD6B20] h-full"
                  title="Cash Contribution"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between text-[10px] font-semibold text-gray-500 gap-2">
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-[#3182CE]" /> Loan ({( (affordability.maxLoanAmount / (affordability.maxPropertyPrice || 1)) * 100 ).toFixed(0)}%)</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-[#805AD5]" /> CPF OA ({( (profile.cpfOa / (affordability.maxPropertyPrice || 1)) * 100 ).toFixed(0)}%)</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-[#2F855A]" /> Grants ({( (grants.totalGrants / (affordability.maxPropertyPrice || 1)) * 100 ).toFixed(0)}%)</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-[#DD6B20]" /> Cash ({( (profile.cashSavings / (affordability.maxPropertyPrice || 1)) * 100 ).toFixed(0)}%)</span>
              </div>
            </div>

            {/* Monthly Installment & Cashflow Projector */}
            <div className="bg-gray-50 p-4 rounded border border-gray-200 space-y-3">
              <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider flex items-center justify-between">
                <span>Monthly Servicing & Outlay Analysis</span>
                <span className="text-[10px] font-mono text-gray-500 font-normal">MSR Cap: S${affordability.msrMonthlyCap}/mo</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="bg-white p-3 rounded border border-gray-200">
                  <p className="text-[10px] text-gray-400 font-bold uppercase">Est. Monthly Mortgage</p>
                  <p className="text-lg font-bold font-mono text-gray-800 mt-0.5">
                    S${affordability.monthlyMortgage.toLocaleString()}
                  </p>
                  <p className="text-[10px] text-gray-400 mt-0.5">2.6% p.a. rate</p>
                </div>

                <div className="bg-white p-3 rounded border border-gray-200">
                  <p className="text-[10px] text-gray-400 font-bold uppercase">Monthly CPF OA Inflow</p>
                  <p className="text-lg font-bold font-mono text-[#3182CE] mt-0.5">
                    ~S${affordability.cpfMonthlyContribution.toLocaleString()}
                  </p>
                  <p className="text-[10px] text-gray-400 mt-0.5">23% gross income</p>
                </div>

                <div className="bg-white p-3 rounded border border-gray-200">
                  <p className="text-[10px] text-gray-400 font-bold uppercase">Required Cash Outlay</p>
                  <p className={`text-lg font-bold font-mono mt-0.5 ${affordability.monthlyCashOutlay > 0 ? 'text-[#DD6B20]' : 'text-[#2F855A]'}`}>
                    S${affordability.monthlyCashOutlay.toLocaleString()}
                  </p>
                  <p className="text-[10px] text-gray-400 mt-0.5">
                    {affordability.monthlyCashOutlay === 0 ? 'Fully covered by CPF OA!' : 'Out-of-pocket cash top up'}
                  </p>
                </div>
              </div>
            </div>

            {/* Buyer's Stamp Duty (BSD) Card */}
            <div className="flex items-center justify-between bg-blue-50 p-3.5 rounded border border-blue-200 text-xs text-blue-900">
              <div className="space-y-0.5">
                <p className="font-bold">Singapore Buyer’s Stamp Duty (BSD)</p>
                <p className="text-blue-700 text-[11px]">Tiered BSD rate on price S${affordability.maxPropertyPrice.toLocaleString()}</p>
              </div>
              <div className="text-right font-mono">
                <p className="text-base font-black text-blue-900">
                  S${affordability.buyerStampDuty.toLocaleString()}
                </p>
                <p className="text-[10px] text-blue-700">Payable via CPF OA or Cash</p>
              </div>
            </div>
          </div>

          {/* Policy Notice Box */}
          <div className="bg-amber-50 p-4 rounded border border-amber-200 flex items-start space-x-3 text-xs text-amber-900">
            <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-bold">Important HDB Loan & Grant Rules for Singles 35+:</p>
              <p className="leading-relaxed text-amber-800 text-[11px]">
                To utilize 100% of your CPF OA and Grants, the flat’s remaining lease must cover you until at least <strong>age 95</strong>. If the remaining lease is less than {95 - profile.age} years, your CPF OA and Grant limits will be prorated.
              </p>
              <button
                onClick={() => setActiveTab('lease')}
                className="mt-1 text-[#1A365D] font-bold underline flex items-center gap-1 cursor-pointer text-xs"
              >
                Test Remaining Lease Flexibility (30–99 Years) <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
