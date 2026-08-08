import React, { useState } from 'react';
import { DOCUMENT_CHECKLIST_DATA, ROADMAP_STEPS } from '../data/hdbData';
import { DocumentChecklistItem } from '../types';
import { FileCheck, CheckSquare, Square, ArrowRight, ShieldCheck, HelpCircle, Calendar, Sparkles, Download, CheckCircle2 } from 'lucide-react';

export const HdbApplicationGuide: React.FC = () => {
  const [checklist, setChecklist] = useState<DocumentChecklistItem[]>(DOCUMENT_CHECKLIST_DATA);
  const [activeStep, setActiveStep] = useState<number>(1);

  const toggleDocument = (id: string) => {
    setChecklist(prev =>
      prev.map(item => item.id === id ? { ...item, isReady: !item.isReady } : item)
    );
  };

  const completedDocsCount = checklist.filter(c => c.isReady).length;
  const readinessPercent = Math.round((completedDocsCount / checklist.length) * 100);

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="bg-[#1A365D] rounded-lg p-5 sm:p-6 text-white border border-slate-700 shadow-sm">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <span className="px-2.5 py-0.5 bg-[#2B6CB0] text-white rounded text-[10px] font-bold uppercase tracking-wider">
              Application & HFE Readiness Hub
            </span>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
              HDB Application Hub & HFE Readiness Audit
            </h2>
            <p className="text-slate-200 text-xs leading-relaxed">
              Step-by-step guidance for Single Singapore Citizens (Age 35+) to apply for their HDB Flat Eligibility (HFE) letter, prepare income documentation, and navigate the homeownership journey smoothly.
            </p>
          </div>

          <div className="bg-[#2A4365] border border-slate-600 p-3.5 rounded-lg text-center min-w-[210px] shrink-0">
            <p className="text-[10px] text-slate-300 uppercase tracking-wider font-bold">HFE Readiness Score</p>
            <p className="text-3xl font-black text-[#38A169] font-mono mt-0.5">{readinessPercent}%</p>
            <p className="text-[10px] text-slate-200 mt-0.5">{completedDocsCount} of {checklist.length} Documents Verified</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Document Audit Checklist (5 Cols) */}
        <div className="lg:col-span-5 bg-white rounded-lg p-5 border border-gray-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-gray-100">
            <h3 className="text-xs font-bold uppercase text-gray-500 tracking-wider flex items-center gap-1.5">
              <FileCheck className="w-4 h-4 text-[#1A365D]" />
              HFE Document Audit
            </h3>
            <span className="text-[10px] text-gray-400 font-mono">Singpass Integrated</span>
          </div>

          <p className="text-xs text-gray-600 leading-relaxed">
            Before applying on the HDB Flat Portal, verify that you have these essential documents ready to avoid delay in receiving your HFE Letter.
          </p>

          <div className="space-y-2.5">
            {checklist.map((doc) => (
              <div
                key={doc.id}
                onClick={() => toggleDocument(doc.id)}
                className={`p-3 rounded border transition-all cursor-pointer flex items-start space-x-3 ${
                  doc.isReady
                    ? 'bg-emerald-50 border-emerald-300'
                    : 'bg-gray-50 border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="pt-0.5">
                  {doc.isReady ? (
                    <CheckSquare className="w-4 h-4 text-[#2F855A]" />
                  ) : (
                    <Square className="w-4 h-4 text-gray-400" />
                  )}
                </div>
                <div className="space-y-0.5 flex-1 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-gray-800">{doc.name}</span>
                    <span className="text-[10px] font-bold text-gray-400 uppercase font-mono">{doc.category}</span>
                  </div>
                  <p className="text-gray-600 text-[11px] leading-snug">{doc.description}</p>
                  <p className="text-[10px] text-[#2F855A] font-bold pt-0.5">Required for: {doc.requiredFor}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Quick HFE Link */}
          <div className="pt-2">
            <a
              href="https://homes.hdb.gov.sg"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 bg-[#1A365D] hover:bg-[#2A4365] text-white text-xs font-bold rounded transition flex items-center justify-center gap-2 shadow-sm"
            >
              <ShieldCheck className="w-4 h-4 text-[#ECC94B]" /> Go to Official HDB Flat Portal (HFE)
            </a>
          </div>
        </div>

        {/* Right: Step-by-Step Application Roadmap (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-lg p-5 border border-gray-200 shadow-sm space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <h3 className="text-xs font-bold uppercase text-gray-500 tracking-wider flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-[#1A365D]" />
                Single 35+ Homeownership Roadmap
              </h3>
              <span className="text-[10px] font-bold text-gray-400 uppercase font-mono">6 Stages</span>
            </div>

            {/* Step Navigation Pills */}
            <div className="flex space-x-1 overflow-x-auto pb-1 no-scrollbar">
              {ROADMAP_STEPS.map((step) => (
                <button
                  key={step.stepNumber}
                  onClick={() => setActiveStep(step.stepNumber)}
                  className={`px-3 py-1.5 rounded text-xs font-bold transition-all whitespace-nowrap cursor-pointer border ${
                    activeStep === step.stepNumber
                      ? 'bg-[#1A365D] text-white border-[#1A365D]'
                      : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  Step {step.stepNumber}
                </button>
              ))}
            </div>

            {/* Active Step Details Card */}
            {(() => {
              const currentStep = ROADMAP_STEPS.find(s => s.stepNumber === activeStep) || ROADMAP_STEPS[0];
              return (
                <div className="space-y-4 bg-gray-50 p-5 rounded border border-gray-200">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 bg-[#1A365D] text-white rounded text-[10px] font-bold uppercase font-mono">
                      Stage {currentStep.stepNumber} of 6 • {currentStep.timeframe}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-lg font-bold text-gray-800">{currentStep.title}</h4>
                    <p className="text-xs text-gray-500 font-medium mt-0.5">{currentStep.subtitle}</p>
                  </div>

                  <div className="space-y-2">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
                      Key Action Items:
                    </p>
                    <ul className="space-y-1.5 text-xs">
                      {currentStep.keyActions.map((action, idx) => (
                        <li key={idx} className="flex items-start space-x-2 text-gray-700">
                          <CheckCircle2 className="w-4 h-4 text-[#2F855A] flex-shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{action}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-3 bg-amber-50 rounded border border-amber-200 text-xs text-amber-900">
                    <strong className="block font-bold uppercase text-[10px] text-amber-800">Pro Tip for Singles 35+:</strong>
                    <span className="mt-0.5 block leading-relaxed">{currentStep.tips}</span>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      </div>
    </div>
  );
};
