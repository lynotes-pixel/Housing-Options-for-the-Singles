import React, { useState } from 'react';
import { SingleProfile } from '../types';
import { calculateLeaseImpact } from '../utils/hdbCalculators';
import { Clock, ShieldAlert, ShieldCheck, AlertTriangle, Info, ArrowRight, TrendingDown } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

interface LeaseImpactAnalyzerProps {
  profile: SingleProfile;
  setProfile: React.Dispatch<React.SetStateAction<SingleProfile>>;
  setActiveTab: (tab: string) => void;
}

export const LeaseImpactAnalyzer: React.FC<LeaseImpactAnalyzerProps> = ({
  profile,
  setProfile,
  setActiveTab
}) => {
  const [remainingLease, setRemainingLease] = useState<number>(profile.targetRemainingLease || 65);
  const [purchasePrice, setPurchasePrice] = useState<number>(420000);

  const leaseImpact = calculateLeaseImpact(remainingLease, profile.age);
  const yearsNeededForFullCpf = 95 - profile.age;

  // Generate data points for chart (30 to 99 years remaining lease)
  const chartData = Array.from({ length: 70 }, (_, i) => {
    const lease = 30 + i;
    const impact = calculateLeaseImpact(lease, profile.age);
    return {
      lease,
      cpfUsageCapPct: impact.cpfUsageCapPercent,
      covers95: impact.coversToAge95 ? 100 : 0
    };
  });

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="bg-[#1A365D] rounded-lg p-5 sm:p-6 text-white border border-slate-700 shadow-sm">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <span className="px-2.5 py-0.5 bg-[#2B6CB0] text-white rounded text-[10px] font-bold uppercase tracking-wider">
              Flexible Lease Engine (30–99 Years)
            </span>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
              Remaining Lease & CPF Balestier Rule Calculator
            </h2>
            <p className="text-slate-200 text-xs leading-relaxed">
              Explore how choosing older HDB flats with <strong>30 to 99 years remaining lease</strong> impacts your CPF OA usage, Housing Grants, valuation limits, and liquidity.
            </p>
          </div>

          <div className="bg-[#2A4365] border border-slate-600 p-3.5 rounded-lg text-center min-w-[210px] shrink-0">
            <p className="text-[10px] text-slate-300 uppercase tracking-wider font-bold">CPF Usable Cap %</p>
            <p className={`text-3xl font-black font-mono mt-0.5 ${
              leaseImpact.cpfUsageCapPercent === 100 ? 'text-[#38A169]' : 'text-[#ECC94B]'
            }`}>
              {leaseImpact.cpfUsageCapPercent}%
            </p>
            <p className="text-[10px] text-slate-200 mt-0.5">
              {leaseImpact.coversToAge95 ? 'Covers to Age 95 (100% Full Use)' : `Prorated (Short by ${yearsNeededForFullCpf - remainingLease} yrs)`}
            </p>
          </div>
        </div>
      </div>

      {/* Main Interactive Controls & Results Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Inputs (5 Cols) */}
        <div className="lg:col-span-5 bg-white rounded-lg p-5 border border-gray-200 shadow-sm space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-gray-100">
            <h3 className="text-xs font-bold uppercase text-gray-500 tracking-wider flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#1A365D]" />
              1. Lease & Buyer Configuration
            </h3>
          </div>

          {/* Remaining Lease Slider (30 - 99 Years) */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-gray-700">
              <span className="uppercase text-gray-500">Remaining Lease:</span>
              <span className="text-[#1A365D] font-mono text-base font-black bg-blue-50 px-2.5 py-0.5 rounded border border-blue-200">
                {remainingLease} Years
              </span>
            </div>
            <input
              type="range"
              min={30}
              max={99}
              value={remainingLease}
              onChange={(e) => {
                const val = parseInt(e.target.value);
                setRemainingLease(val);
                setProfile(prev => ({ ...prev, targetRemainingLease: val }));
              }}
              className="w-full accent-[#1A365D] cursor-pointer h-1.5 bg-gray-200 rounded"
            />
            <div className="flex justify-between text-[10px] text-gray-400 font-mono">
              <span>30y (Older Resale)</span>
              <span>60y (Mature)</span>
              <span>99y (BTO)</span>
            </div>
          </div>

          {/* Buyer Age Display / Adjustment */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
              Buyer Age at Purchase
            </label>
            <div className="flex items-center justify-between bg-gray-50 p-2.5 rounded border border-gray-200 font-mono text-xs">
              <span className="font-bold text-gray-800">{profile.age} Years Old</span>
              <span className="text-gray-500">
                Lease Expiry Age: <strong className="text-[#1A365D]">{leaseImpact.ageAtLeaseExpiry} yrs</strong>
              </span>
            </div>
            <p className="text-[10px] text-gray-400">
              Balestier Rule: Lease must cover buyer to age 95 ({yearsNeededForFullCpf} yrs required).
            </p>
          </div>

          {/* Estimated Flat Purchase Price */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
              Estimated Property Purchase Price (SGD)
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400 text-xs font-mono">$</span>
              <input
                type="number"
                step={10000}
                value={purchasePrice}
                onChange={(e) => setPurchasePrice(Math.max(50000, parseFloat(e.target.value) || 0))}
                className="w-full pl-7 pr-3 py-1.5 bg-white border border-gray-300 rounded text-sm font-mono font-bold text-gray-800 focus:outline-none focus:border-[#1A365D]"
              />
            </div>
          </div>

          {/* Summary Status Callout */}
          <div className={`p-3.5 rounded border space-y-1.5 text-xs ${
            leaseImpact.coversToAge95
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-amber-50 border-amber-200 text-amber-900'
          }`}>
            <div className="flex items-center space-x-2 font-bold">
              {leaseImpact.coversToAge95 ? (
                <ShieldCheck className="w-4 h-4 text-[#2F855A]" />
              ) : (
                <AlertTriangle className="w-4 h-4 text-[#DD6B20]" />
              )}
              <span>{leaseImpact.coversToAge95 ? 'Fully Covers to Age 95!' : 'Prorated CPF Usage Rule Triggered'}</span>
            </div>
            <p className="leading-relaxed text-[11px]">
              {leaseImpact.coversToAge95
                ? 'Your remaining lease meets or exceeds age 95 benchmark. You qualify for 100% CPF OA & Grants usage.'
                : `Because the lease expires when you are ${leaseImpact.ageAtLeaseExpiry} (less than 95), you can use up to ${leaseImpact.cpfUsageCapPercent}% of your CPF OA & Grants.`}
            </p>
          </div>
        </div>

        {/* Right Chart & Risk Analysis (7 Cols) */}
        <div className="lg:col-span-7 space-y-5">
          {/* Chart Card */}
          <div className="bg-white rounded-lg p-5 border border-gray-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-1 border-b border-gray-100">
              <h3 className="text-xs font-bold uppercase text-gray-500 tracking-wider flex items-center gap-1.5">
                <TrendingDown className="w-4 h-4 text-[#3182CE]" />
                CPF OA Usable Cap % vs Remaining Lease (30–99 Years)
              </h3>
              <span className="text-xs text-[#1A365D] font-mono font-bold">Age {profile.age} Curve</span>
            </div>

            <div className="h-60 w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="cpfGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3182CE" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#3182CE" stopOpacity={0.1}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="lease" stroke="#a0aec0" fontSize={10} tickLine={false} label={{ value: 'Remaining Lease (Years)', position: 'insideBottom', offset: -5, fill: '#718096', fontSize: 10 }} />
                  <YAxis stroke="#a0aec0" fontSize={10} domain={[0, 100]} tickLine={false} unit="%" />
                  <Tooltip
                    formatter={(value: any) => [`${value}% Cap`, 'CPF Usable']}
                    labelFormatter={(label: any) => `${label} Years Remaining Lease`}
                    contentStyle={{ backgroundColor: '#1A365D', borderColor: '#2A4365', color: '#fff', borderRadius: '6px', fontSize: '11px' }}
                  />
                  <ReferenceLine x={yearsNeededForFullCpf} stroke="#38A169" strokeDasharray="3 3" label={{ value: 'Age 95 Threshold', fill: '#38A169', fontSize: 10, position: 'top' }} />
                  <Area type="monotone" dataKey="cpfUsageCapPct" stroke="#3182CE" strokeWidth={2.5} fillOpacity={1} fill="url(#cpfGradient)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-1 text-xs">
              <div className="p-2.5 bg-gray-50 rounded border border-gray-200 font-mono">
                <p className="text-gray-400 text-[10px] uppercase font-bold">Max Valuation Cap</p>
                <p className="text-sm font-bold text-gray-800 mt-0.5">
                  S${Math.round(purchasePrice * (leaseImpact.cpfUsageCapPercent / 100)).toLocaleString()}
                </p>
              </div>
              <div className="p-2.5 bg-gray-50 rounded border border-gray-200 font-mono">
                <p className="text-gray-400 text-[10px] uppercase font-bold">Risk Assessment</p>
                <p className={`text-sm font-bold mt-0.5 ${
                  leaseImpact.leaseDecayRisk === 'Low' ? 'text-[#2F855A]' :
                  leaseImpact.leaseDecayRisk === 'Moderate' ? 'text-[#3182CE]' : 'text-[#DD6B20]'
                }`}>
                  {leaseImpact.leaseDecayRisk} Risk
                </p>
              </div>
              <div className="p-2.5 bg-gray-50 rounded border border-gray-200 sm:col-span-1 col-span-2">
                <p className="text-gray-400 text-[10px] uppercase font-bold">Next Action</p>
                <button
                  onClick={() => setActiveTab('comparison')}
                  className="text-xs text-[#1A365D] font-bold hover:underline flex items-center gap-1 mt-0.5 cursor-pointer"
                >
                  Town & Lease Matrix <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>

          {/* Expert Guidance Card */}
          <div className="bg-[#1A365D] text-white rounded-lg p-5 border border-slate-700 space-y-2 shadow-sm">
            <h4 className="text-xs font-bold uppercase tracking-wider flex items-center gap-2 text-[#ECC94B]">
              <Info className="w-4 h-4 text-[#ECC94B]" />
              Strategic Advice for Single Buyers (Lease Choice)
            </h4>
            <p className="text-xs text-slate-200 leading-relaxed font-sans">
              {leaseImpact.financialAdvice}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
