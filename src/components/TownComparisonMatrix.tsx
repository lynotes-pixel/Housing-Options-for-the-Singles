import React, { useState } from 'react';
import { SingleProfile, SameRoomDifferentLeaseItem } from '../types';
import { SAME_ROOM_DIFFERENT_LEASE_SAMPLES, HDB_TOWNS } from '../data/hdbData';
import { calculateLeaseImpact } from '../utils/hdbCalculators';
import { Scale, Building, ArrowRightLeft, CheckCircle2, AlertCircle, Clock, ShieldCheck, DollarSign } from 'lucide-react';

interface TownComparisonMatrixProps {
  profile: SingleProfile;
  setActiveTab: (tab: string) => void;
}

export const TownComparisonMatrix: React.FC<TownComparisonMatrixProps> = ({ profile, setActiveTab }) => {
  const [selectedFlatType, setSelectedFlatType] = useState<'3-Room Resale' | '4-Room Resale'>('3-Room Resale');

  const filteredSamples = SAME_ROOM_DIFFERENT_LEASE_SAMPLES.filter(
    item => item.flatType === selectedFlatType
  );

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="bg-[#1A365D] rounded-lg p-5 sm:p-6 text-white border border-slate-700 shadow-sm">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <span className="px-2.5 py-0.5 bg-[#2B6CB0] text-white rounded text-[10px] font-bold uppercase tracking-wider">
              Multi-Town & Lease Matrix
            </span>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
              Same Flat Type, Different Lease & Town Comparison
            </h2>
            <p className="text-slate-200 text-xs leading-relaxed">
              Compare HDB flats of the <strong>exact same room type</strong> across different towns with varying remaining lease ages to evaluate price, monthly servicing, CPF limits, and future liquidity.
            </p>
          </div>

          <div className="bg-[#2A4365] border border-slate-600 p-2 rounded-lg flex items-center space-x-1.5 shrink-0">
            <button
              onClick={() => setSelectedFlatType('3-Room Resale')}
              className={`px-3 py-1.5 rounded text-xs font-bold transition-all cursor-pointer ${
                selectedFlatType === '3-Room Resale'
                  ? 'bg-[#E53E3E] text-white shadow-sm'
                  : 'text-slate-200 hover:bg-[#1A365D]'
              }`}
            >
              3-Room Matrix
            </button>
            <button
              onClick={() => setSelectedFlatType('4-Room Resale')}
              className={`px-3 py-1.5 rounded text-xs font-bold transition-all cursor-pointer ${
                selectedFlatType === '4-Room Resale'
                  ? 'bg-[#E53E3E] text-white shadow-sm'
                  : 'text-slate-200 hover:bg-[#1A365D]'
              }`}
            >
              4-Room Matrix
            </button>
          </div>
        </div>
      </div>

      {/* Side-by-side Comparison Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredSamples.map((item, index) => {
          const impact = calculateLeaseImpact(item.remainingLease, profile.age);

          return (
            <div
              key={item.id}
              className={`bg-white rounded-lg p-5 border border-gray-200 shadow-sm space-y-4 flex flex-col justify-between ${
                index === 1 ? 'border-l-4 border-l-[#3182CE]' : 'border-l-4 border-l-slate-400'
              }`}
            >
              <div className="space-y-3">
                {/* Top Badge & Town Title */}
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-gray-100 text-gray-800 font-mono">
                    Built {item.builtYear} ({item.remainingLease}y Lease)
                  </span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    item.resaleLiquidity === 'High'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}>
                    {item.resaleLiquidity} Liquidity
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-gray-800 flex items-center gap-1.5">
                    <Building className="w-4 h-4 text-[#1A365D]" />
                    {item.town}
                  </h3>
                  <p className="text-xs text-gray-500 font-medium">{item.flatType} • ~{item.estimatedSizeSqft} sqft</p>
                </div>

                {/* Pricing Block */}
                <div className="bg-gray-50 p-3.5 rounded border border-gray-200 space-y-1.5 font-mono">
                  <div className="flex justify-between items-baseline">
                    <span className="text-[10px] text-gray-400 uppercase font-bold">Est. Purchase Price:</span>
                    <span className="text-xl font-bold text-gray-800">
                      S${item.estimatedPrice.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs text-gray-600">
                    <span>Price PSF:</span>
                    <span className="font-bold text-gray-800">S${item.pricePerSqft}/psf</span>
                  </div>
                  <div className="flex justify-between text-xs text-gray-600">
                    <span>Est. Monthly Mortgage:</span>
                    <span className="font-bold text-[#3182CE]">S${item.monthlyInstallment}/mo</span>
                  </div>
                </div>

                {/* Lease & CPF Analysis */}
                <div className="space-y-1.5 text-xs font-mono">
                  <div className="flex justify-between text-gray-600">
                    <span>Age at Lease Expiry:</span>
                    <strong className="text-gray-800">{impact.ageAtLeaseExpiry} Yrs Old</strong>
                  </div>

                  <div className="flex justify-between text-gray-600">
                    <span>CPF / Grant Usage Cap:</span>
                    <strong className={impact.coversToAge95 ? 'text-[#2F855A]' : 'text-[#DD6B20]'}>
                      {impact.cpfUsageCapPercent}% Usable
                    </strong>
                  </div>

                  <p className="text-[11px] text-gray-500 leading-relaxed pt-1.5 border-t border-gray-100 font-sans">
                    {item.cpfUsageLimit}
                  </p>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-3 border-t border-gray-100">
                <button
                  onClick={() => setActiveTab('calculator')}
                  className="w-full py-2 px-3 bg-[#1A365D] hover:bg-[#2A4365] text-white text-xs font-bold rounded transition shadow-sm cursor-pointer text-center"
                >
                  Select {item.town} in Calculator
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Tradeoff Summary Table */}
      <div className="bg-white rounded-lg p-5 border border-gray-200 shadow-sm space-y-3">
        <h4 className="text-xs font-bold uppercase text-gray-700 tracking-wider flex items-center gap-1.5">
          <Scale className="w-4 h-4 text-[#1A365D]" />
          Strategic Tradeoffs: Older Central vs Newer Suburban Flats for Singles 35+
        </h4>

        <div className="overflow-x-auto border border-gray-200 rounded">
          <table className="w-full text-xs text-left text-gray-700">
            <thead className="bg-[#1A365D] text-white uppercase font-bold text-[10px] tracking-wider">
              <tr>
                <th className="p-2.5">Decision Dimension</th>
                <th className="p-2.5">Older Mature Town (e.g. AMK 52y lease)</th>
                <th className="p-2.5">Mid-Age Town (e.g. Bedok 68y lease)</th>
                <th className="p-2.5">Young Town (e.g. Sengkang 88y lease)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              <tr>
                <td className="p-2.5 font-bold text-gray-800">Upfront Price Barrier</td>
                <td className="p-2.5 text-[#2F855A] font-bold">Lowest (S$350k - S$380k)</td>
                <td className="p-2.5 text-[#3182CE] font-bold">Moderate (S$400k - S$430k)</td>
                <td className="p-2.5 text-[#DD6B20] font-bold">Higher (S$440k - S$480k)</td>
              </tr>
              <tr>
                <td className="p-2.5 font-bold text-gray-800">CPF OA & Grant Usage</td>
                <td className="p-2.5 text-[#DD6B20]">Prorated (~70-80% cap)</td>
                <td className="p-2.5 text-[#2F855A] font-bold">100% Full Usage</td>
                <td className="p-2.5 text-[#2F855A] font-bold">100% Full Usage</td>
              </tr>
              <tr>
                <td className="p-2.5 font-bold text-gray-800">Amenity & MRT Access</td>
                <td className="p-2.5 text-[#2F855A] font-bold">Prime Central / Mature Hub</td>
                <td className="p-2.5">Established Heartlands</td>
                <td className="p-2.5">Modern Digital Precinct</td>
              </tr>
              <tr>
                <td className="p-2.5 font-bold text-gray-800">Resale Buyer Pool at Age 65</td>
                <td className="p-2.5 text-[#E53E3E]">Narrow (SIPP / VERS consideration)</td>
                <td className="p-2.5 text-[#3182CE]">Stable</td>
                <td className="p-2.5 text-[#2F855A] font-bold">Broad / High Demand</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
