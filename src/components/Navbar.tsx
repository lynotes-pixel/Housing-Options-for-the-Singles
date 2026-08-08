import React from 'react';
import { Building2, Calculator, Gift, Clock, Scale, MapPin, Compass, Sparkles, FileCheck, CheckCircle2 } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  maxBudget: number;
  totalGrants: number;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, maxBudget, totalGrants }) => {
  const tabs = [
    { id: 'calculator', label: 'Affordability Engine', icon: Calculator },
    { id: 'grants', label: 'CPF Grants', icon: Gift },
    { id: 'lease', label: 'Remaining Lease (30-99y)', icon: Clock },
    { id: 'comparison', label: 'Town & Lease Matrix', icon: Scale },
    { id: 'towns', label: 'Towns & Clusters', icon: MapPin },
    { id: 'apply', label: 'Application Guide', icon: FileCheck },
    { id: 'ai', label: 'AI Housing Advisor', icon: Sparkles },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#1A365D] border-b border-slate-700 text-white shadow-md">
      {/* Top Banner with Project Context & Quick Stats */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-[#E53E3E] rounded-md flex items-center justify-center font-black text-xl text-white font-mono shadow-sm shrink-0">
            SG
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-base sm:text-lg font-bold tracking-tight text-white">
                HDB Housing Decision Engine for Singles 35+
              </h1>
              <span className="px-2 py-0.5 rounded bg-[#E53E3E]/30 text-red-200 border border-[#E53E3E]/50 text-[10px] font-bold uppercase tracking-wider">
                CDAR 2026
              </span>
            </div>
            <p className="text-[10px] uppercase tracking-wider text-slate-300 font-medium">
              CDAR 2026 Capstone • Ivy Poon, Lee Lai Forng, Tan Lee Yen
            </p>
          </div>
        </div>

        {/* Live Profile Quick Summary Pill */}
        <div className="flex items-center space-x-3 bg-[#2A4365] border border-slate-600 rounded-md px-3 py-1.5 text-xs font-mono">
          <div className="flex items-center space-x-1.5 text-[#38A169] font-bold">
            <CheckCircle2 className="w-4 h-4" />
            <span>Grants: <strong className="text-white">S${totalGrants.toLocaleString()}</strong></span>
          </div>
          <div className="h-4 w-px bg-slate-600" />
          <div className="text-slate-200">
            Max Budget: <strong className="text-[#ECC94B] font-bold">S${maxBudget > 0 ? maxBudget.toLocaleString() : '---'}</strong>
          </div>
        </div>
      </div>

      {/* Navigation Bar */}
      <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
        <nav className="flex space-x-1 overflow-x-auto py-1.5 no-scrollbar" aria-label="Tabs">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-3 py-1.5 rounded-md text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-[#E53E3E] text-white shadow-sm ring-1 ring-red-400'
                    : 'text-slate-200 hover:text-white hover:bg-[#2A4365]'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-300'}`} />
                <span>{tab.label}</span>
                {tab.id === 'ai' && (
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
