import React from 'react';
import { SingleProfile, GrantResult } from '../types';
import { Gift, CheckCircle2, XCircle, AlertCircle, Users, Home, MapPin, Sparkles, HelpCircle } from 'lucide-react';

interface GrantEstimatorProps {
  profile: SingleProfile;
  setProfile: React.Dispatch<React.SetStateAction<SingleProfile>>;
  grants: GrantResult;
  setActiveTab: (tab: string) => void;
}

export const GrantEstimator: React.FC<GrantEstimatorProps> = ({
  profile,
  setProfile,
  grants,
  setActiveTab
}) => {
  const isJss = profile.schemeType === 'JSS';
  const totalIncome = isJss ? profile.monthlyIncome + profile.coApplicantIncome : profile.monthlyIncome;
  const isResale = profile.targetFlatType.includes('Resale');

  const handleParentDistanceChange = (distance: 'with_parents' | 'within_4km' | 'above_4km') => {
    setProfile(prev => ({ ...prev, parentDistance: distance }));
  };

  return (
    <div className="space-y-8">
      {/* Banner */}
      <div className="bg-[#1A365D] rounded-lg p-5 sm:p-6 text-white border border-slate-700 shadow-sm">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <span className="px-2.5 py-0.5 bg-[#2F855A] text-white rounded text-[10px] font-bold uppercase tracking-wider">
              CPF Housing Grants for Singles 35+
            </span>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
              CPF Housing Grant Estimator
            </h2>
            <p className="text-slate-200 text-xs leading-relaxed">
              Single Singapore citizens can receive up to <strong className="text-[#ECC94B]">S$90,000</strong> in total CPF Housing Grants (EHG + Single Grant + PHG) for resale flats, or up to <strong className="text-[#ECC94B]">S$40,000</strong> for 2-Room BTO flats.
            </p>
          </div>

          <div className="bg-[#2A4365] border border-slate-600 p-3.5 rounded-lg text-center min-w-[210px] shrink-0">
            <p className="text-[10px] text-slate-300 uppercase tracking-wider font-bold">Total Estimated Grants</p>
            <p className="text-3xl font-black text-[#38A169] font-mono mt-0.5">
              S${grants.totalGrants.toLocaleString()}
            </p>
            <p className="text-[10px] text-slate-300 mt-0.5">Credited directly into CPF OA</p>
          </div>
        </div>
      </div>

      {/* Grant Matrix Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* 1. Enhanced CPF Housing Grant (EHG) Card */}
        <div className={`bg-white rounded-lg p-5 border border-l-4 border-l-[#2F855A] border-gray-200 shadow-sm space-y-4 flex flex-col justify-between`}>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="px-2 py-0.5 bg-[#2F855A] text-white rounded text-[10px] font-bold uppercase">
                EHG (Single)
              </span>
              {grants.ehgEligible ? (
                <span className="flex items-center text-xs font-bold text-[#2F855A] gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Eligible
                </span>
              ) : (
                <span className="flex items-center text-xs font-bold text-gray-400 gap-1">
                  <XCircle className="w-3.5 h-3.5" /> Exceeded Limit
                </span>
              )}
            </div>

            <h3 className="text-base font-bold text-gray-800">
              Enhanced CPF Housing Grant
            </h3>

            <p className="text-xs text-gray-600 leading-relaxed">
              Tiered subsidy based on 12-month average monthly gross income. Applicable for BTO 2-Room Flexi and Resale flats.
            </p>

            <div className="bg-gray-50 p-3 rounded border border-gray-200 space-y-1 font-mono text-xs">
              <div className="flex justify-between">
                <span className="text-gray-500">Income Ceiling:</span>
                <span className="font-bold text-gray-800">S${isJss ? '9,000' : '4,500'}/mo</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Your Income:</span>
                <span className={`font-bold ${totalIncome <= (isJss ? 9000 : 4500) ? 'text-[#2F855A]' : 'text-[#E53E3E]'}`}>
                  S${totalIncome.toLocaleString()}/mo
                </span>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-gray-100">
            <p className="text-[10px] text-gray-400 uppercase font-bold">Calculated EHG Amount</p>
            <p className="text-xl font-black text-[#2F855A] font-mono mt-0.5">
              S${grants.ehgAmount.toLocaleString()}
            </p>
          </div>
        </div>

        {/* 2. Single Housing Grant Card */}
        <div className={`bg-white rounded-lg p-5 border border-l-4 border-l-[#3182CE] border-gray-200 shadow-sm space-y-4 flex flex-col justify-between`}>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="px-2 py-0.5 bg-[#3182CE] text-white rounded text-[10px] font-bold uppercase">
                Single Grant
              </span>
              {grants.singleGrantEligible ? (
                <span className="flex items-center text-xs font-bold text-[#2F855A] gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Eligible
                </span>
              ) : (
                <span className="flex items-center text-xs font-bold text-gray-400 gap-1">
                  <XCircle className="w-3.5 h-3.5" /> Ineligible
                </span>
              )}
            </div>

            <h3 className="text-base font-bold text-gray-800">
              Single Housing Grant
            </h3>

            <p className="text-xs text-gray-600 leading-relaxed">
              Fixed grant for single citizens buying a <strong>Resale HDB flat</strong> (2-Room to 5-Room). BTO flats are not eligible.
            </p>

            <div className="bg-gray-50 p-3 rounded border border-gray-200 space-y-1 font-mono text-xs">
              <div className="flex justify-between">
                <span className="text-gray-500">Income Ceiling:</span>
                <span className="font-bold text-gray-800">S${isJss ? '14,000' : '7,000'}/mo</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Target Flat:</span>
                <span className="font-bold text-gray-800">{profile.targetFlatType}</span>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-gray-100">
            <p className="text-[10px] text-gray-400 uppercase font-bold">Calculated Single Grant</p>
            <p className="text-xl font-black text-[#3182CE] font-mono mt-0.5">
              S${grants.singleGrantAmount.toLocaleString()}
            </p>
          </div>
        </div>

        {/* 3. Proximity Housing Grant (PHG) Card */}
        <div className={`bg-white rounded-lg p-5 border border-l-4 border-l-[#DD6B20] border-gray-200 shadow-sm space-y-4 flex flex-col justify-between`}>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="px-2 py-0.5 bg-[#DD6B20] text-white rounded text-[10px] font-bold uppercase">
                PHG (Proximity)
              </span>
              {grants.phgEligible ? (
                <span className="flex items-center text-xs font-bold text-[#2F855A] gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Eligible
                </span>
              ) : (
                <span className="flex items-center text-xs font-bold text-gray-400 gap-1">
                  <XCircle className="w-3.5 h-3.5" /> No PHG
                </span>
              )}
            </div>

            <h3 className="text-base font-bold text-gray-800">
              Proximity Housing Grant
            </h3>

            <p className="text-xs text-gray-600 leading-relaxed">
              No income ceiling! Granted if buying a resale flat to live with or within 4km of your parents.
            </p>

            {/* Parent Distance Buttons */}
            <div className="space-y-1.5 pt-1">
              <p className="text-[10px] font-bold text-gray-500 uppercase">Living Proximity to Parents:</p>
              <div className="grid grid-cols-3 gap-1.5">
                <button
                  type="button"
                  onClick={() => handleParentDistanceChange('with_parents')}
                  className={`p-1.5 rounded text-[10px] font-bold text-center border cursor-pointer ${
                    profile.parentDistance === 'with_parents'
                      ? 'bg-[#1A365D] text-white border-[#1A365D]'
                      : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  WITH Parents
                </button>
                <button
                  type="button"
                  onClick={() => handleParentDistanceChange('within_4km')}
                  className={`p-1.5 rounded text-[10px] font-bold text-center border cursor-pointer ${
                    profile.parentDistance === 'within_4km'
                      ? 'bg-[#1A365D] text-white border-[#1A365D]'
                      : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  Within 4km
                </button>
                <button
                  type="button"
                  onClick={() => handleParentDistanceChange('above_4km')}
                  className={`p-1.5 rounded text-[10px] font-bold text-center border cursor-pointer ${
                    profile.parentDistance === 'above_4km'
                      ? 'bg-[#1A365D] text-white border-[#1A365D]'
                      : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  Above 4km
                </button>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-gray-100">
            <p className="text-[10px] text-gray-400 uppercase font-bold">Calculated PHG Amount</p>
            <p className="text-xl font-black text-[#DD6B20] font-mono mt-0.5">
              S${grants.phgAmount.toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      {/* Grant Calculation Notes & Policy Clarifications */}
      <div className="bg-white rounded-lg p-5 border border-gray-200 space-y-4 shadow-sm">
        <h4 className="text-sm font-bold text-gray-800 flex items-center gap-2 uppercase tracking-wider">
          <Sparkles className="w-4 h-4 text-[#2F855A]" />
          Housing Grant Audit Notes for Single Buyers
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          {grants.notes.map((note, index) => (
            <div key={index} className="flex items-start space-x-2.5 p-2.5 rounded bg-gray-50 border border-gray-200">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#2F855A] flex-shrink-0 mt-0.5" />
              <span className="text-gray-700 leading-relaxed text-[11px]">{note}</span>
            </div>
          ))}
        </div>

        <div className="pt-2 text-right">
          <button
            onClick={() => setActiveTab('calculator')}
            className="text-xs text-[#1A365D] font-bold hover:underline cursor-pointer"
          >
            ← Return to Financial Calculator
          </button>
        </div>
      </div>
    </div>
  );
};
