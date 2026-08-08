import React, { useState } from 'react';
import { SingleProfile, AffordabilityResult, GrantResult } from '../types';
import { Sparkles, Send, Bot, User, RefreshCw, CheckCircle2, Lightbulb, HelpCircle, ArrowRight } from 'lucide-react';

interface AiHousingAdvisorProps {
  profile: SingleProfile;
  affordability: AffordabilityResult;
  grants: GrantResult;
}

export const AiHousingAdvisor: React.FC<AiHousingAdvisorProps> = ({
  profile,
  affordability,
  grants
}) => {
  const [question, setQuestion] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [adviceResponse, setAdviceResponse] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const suggestedPrompts = [
    'Should I buy a 3-Room Resale flat in Bedok or a 2-Room BTO in Punggol?',
    'How does a 55-year remaining lease flat affect my CPF OA usage and resale value?',
    'How do I maximize my CPF Housing Grants with my monthly income?',
    'What documentation should I prepare before submitting my HFE Letter?'
  ];

  const handleAskAdvisor = async (promptToUse?: string) => {
    const q = promptToUse || question;
    if (!q.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userProfile: {
            age: profile.age,
            monthlyIncome: profile.monthlyIncome,
            cpfOa: profile.cpfOa,
            cashSavings: profile.cashSavings,
            monthlyDebt: profile.monthlyDebt,
            flatType: profile.targetFlatType,
            preferredTown: profile.targetTown,
            leasePreference: `${profile.targetRemainingLease || 65} Years`,
            maxBudget: `S$ ${affordability.maxPropertyPrice.toLocaleString()}`
          },
          userQuestion: q
        })
      });

      const data = await response.json();

      if (!response.ok || data.error) {
        throw new Error(data.error || 'Failed to communicate with AI Housing Advisor');
      }

      setAdviceResponse(data.advice);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Error generating advice. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="bg-[#1A365D] rounded-lg p-5 sm:p-6 text-white border border-slate-700 shadow-sm">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <span className="px-2.5 py-0.5 bg-[#2B6CB0] text-white rounded text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 w-fit">
              <Sparkles className="w-3 h-3 text-[#ECC94B]" /> Powered by Gemini AI Engine
            </span>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
              AI Housing Strategy Advisor for Singles 35+
            </h2>
            <p className="text-slate-200 text-xs leading-relaxed">
              Get personalized, Singapore-specific housing strategy analysis, grant troubleshooting, and flat comparison recommendations tailored to your live financial profile.
            </p>
          </div>

          <div className="bg-[#2A4365] border border-slate-600 p-3 rounded-lg text-xs space-y-0.5 shrink-0">
            <p className="text-[10px] text-slate-300 font-bold uppercase">Context Transmitted:</p>
            <p className="font-bold text-[#ECC94B] font-mono text-[11px]">
              Age {profile.age} • S${profile.monthlyIncome}/mo • {profile.targetFlatType}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Query & Quick Prompts Column (5 Cols) */}
        <div className="lg:col-span-5 bg-white rounded-lg p-5 border border-gray-200 shadow-sm space-y-5">
          <h3 className="text-xs font-bold uppercase text-gray-500 tracking-wider flex items-center gap-1.5">
            <Lightbulb className="w-4 h-4 text-[#1A365D]" />
            Ask Strategy Questions
          </h3>

          {/* Quick Prompts */}
          <div className="space-y-2">
            <p className="text-[10px] font-bold text-gray-400 uppercase">Suggested Prompts:</p>
            <div className="space-y-2">
              {suggestedPrompts.map((promptText, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setQuestion(promptText);
                    handleAskAdvisor(promptText);
                  }}
                  className="w-full text-left p-2.5 rounded border border-gray-200 hover:border-[#1A365D] bg-gray-50 hover:bg-blue-50 text-xs font-medium text-gray-800 transition cursor-pointer flex items-center justify-between"
                >
                  <span>{promptText}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#1A365D] flex-shrink-0 ml-2" />
                </button>
              ))}
            </div>
          </div>

          {/* Custom Input */}
          <div className="space-y-2 pt-2 border-t border-gray-100">
            <label className="text-[10px] font-bold text-gray-400 uppercase">
              Or Type Your Custom Housing Query:
            </label>
            <textarea
              rows={3}
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="e.g. I earn $4,500/mo and have $60k in CPF OA. What is my best housing strategy in Tampines?"
              className="w-full p-2.5 bg-white border border-gray-300 rounded text-xs text-gray-800 focus:outline-none focus:border-[#1A365D] font-mono"
            />
            <button
              onClick={() => handleAskAdvisor()}
              disabled={loading || !question.trim()}
              className="w-full py-2.5 bg-[#1A365D] hover:bg-[#2A4365] disabled:opacity-50 text-white font-bold text-xs rounded shadow-sm transition flex items-center justify-center gap-2 cursor-pointer"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-[#ECC94B]" /> Analyzing Singapore HDB Rules...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 text-[#ECC94B]" /> Generate AI Housing Strategy
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Advice Output Column (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-lg p-5 border border-gray-200 shadow-sm space-y-4 min-h-[380px]">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <h3 className="text-xs font-bold uppercase text-gray-500 tracking-wider flex items-center gap-1.5">
                <Bot className="w-4 h-4 text-[#1A365D]" />
                Personalized AI Housing Report
              </h3>
            </div>

            {loading && (
              <div className="p-12 text-center space-y-3">
                <div className="w-8 h-8 border-3 border-[#1A365D] border-t-transparent rounded-full animate-spin mx-auto" />
                <p className="text-xs text-gray-500 font-medium">
                  Evaluating HDB Single Citizen Schemes, CPF Housing Grants, MSR/TDSR limits, and town dynamics...
                </p>
              </div>
            )}

            {error && (
              <div className="p-3 bg-red-50 text-[#E53E3E] rounded text-xs border border-red-200">
                {error}
              </div>
            )}

            {!loading && !adviceResponse && !error && (
              <div className="p-12 text-center text-gray-400 space-y-2">
                <Sparkles className="w-8 h-8 mx-auto text-gray-300" />
                <p className="text-xs font-medium">
                  Select a suggested prompt on the left or type a custom question to generate your AI Housing Report.
                </p>
              </div>
            )}

            {!loading && adviceResponse && (
              <div className="prose prose-sm max-w-none text-xs leading-relaxed space-y-2 text-gray-800 whitespace-pre-wrap">
                {adviceResponse}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
