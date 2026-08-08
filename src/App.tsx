import React, { useState } from 'react';
import { SingleProfile } from './types';
import { calculateGrants, calculateAffordability } from './utils/hdbCalculators';
import { Navbar } from './components/Navbar';
import { FinancialCalculator } from './components/FinancialCalculator';
import { GrantEstimator } from './components/GrantEstimator';
import { LeaseImpactAnalyzer } from './components/LeaseImpactAnalyzer';
import { TownComparisonMatrix } from './components/TownComparisonMatrix';
import { TownExplorerAndClusters } from './components/TownExplorerAndClusters';
import { HdbApplicationGuide } from './components/HdbApplicationGuide';
import { AiHousingAdvisor } from './components/AiHousingAdvisor';
import { Footer } from './components/Footer';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('calculator');

  // Single Citizen Profile State (Defaulting to Single 35 Baseline)
  const [profile, setProfile] = useState<SingleProfile>({
    age: 35,
    monthlyIncome: 4500,
    cpfOa: 55000,
    cashSavings: 35000,
    monthlyDebt: 0,
    parentDistance: 'within_4km',
    schemeType: 'SSCS',
    coApplicantIncome: 0,
    coApplicantCpf: 0,
    targetFlatType: '3-Room Resale',
    targetTown: 'Bedok',
    targetRemainingLease: 68
  });

  // Calculate live financial results
  const grants = calculateGrants(profile);
  const affordability = calculateAffordability(profile, grants);

  const handleSelectTownFromExplorer = (townName: string) => {
    setProfile(prev => ({ ...prev, targetTown: townName }));
  };

  return (
    <div className="min-h-screen bg-[#F1F3F5] dark:bg-slate-950 text-[#2C3E50] dark:text-slate-100 flex flex-col font-sans selection:bg-[#E53E3E] selection:text-white">
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        maxBudget={affordability.maxPropertyPrice}
        totalGrants={grants.totalGrants}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {activeTab === 'calculator' && (
          <FinancialCalculator
            profile={profile}
            setProfile={setProfile}
            affordability={affordability}
            grants={grants}
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === 'grants' && (
          <GrantEstimator
            profile={profile}
            setProfile={setProfile}
            grants={grants}
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === 'lease' && (
          <LeaseImpactAnalyzer
            profile={profile}
            setProfile={setProfile}
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === 'comparison' && (
          <TownComparisonMatrix
            profile={profile}
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === 'towns' && (
          <TownExplorerAndClusters
            onSelectTown={handleSelectTownFromExplorer}
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === 'apply' && (
          <HdbApplicationGuide />
        )}

        {activeTab === 'ai' && (
          <AiHousingAdvisor
            profile={profile}
            affordability={affordability}
            grants={grants}
          />
        )}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
