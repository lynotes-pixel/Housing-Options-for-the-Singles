import React from 'react';
import { Building2, Github, ExternalLink, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1A365D] text-slate-300 border-t border-slate-700 mt-12 py-8 text-xs font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Col 1 */}
          <div className="space-y-2 md:col-span-2">
            <div className="flex items-center space-x-2 text-white font-bold text-sm">
              <span className="w-5 h-5 bg-[#E53E3E] rounded flex items-center justify-center font-mono text-[10px]">SG</span>
              <span>HDB Housing Decision Engine for Singles 35+</span>
            </div>
            <p className="text-slate-300 leading-relaxed max-w-md text-[11px]">
              CDAR 2026 Capstone Project developed by <strong>Ivy Poon</strong>, <strong>Lee Lai Forng</strong>, and <strong>Tan Lee Yen</strong>. Empowers single Singaporean citizens aged 35+ to evaluate eligibility, CPF housing grants, lease flexibility, and financial limits.
            </p>
          </div>

          {/* Col 2 */}
          <div className="space-y-2">
            <p className="text-white font-bold text-[11px] uppercase tracking-wider">Project Repositories</p>
            <ul className="space-y-1.5 text-[11px]">
              <li>
                <a
                  href="https://github.com/ivyivy-py/hdb-singles"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition flex items-center gap-1.5 text-slate-300"
                >
                  <Github className="w-3.5 h-3.5" /> GitHub Repository <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://mysghousing.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition flex items-center gap-1.5 text-slate-300"
                >
                  <ExternalLink className="w-3.5 h-3.5" /> Live Web App (mysghousing.com)
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3 */}
          <div className="space-y-2">
            <p className="text-white font-bold text-[11px] uppercase tracking-wider">Data & Policy Compliance</p>
            <p className="text-slate-300 leading-relaxed text-[11px]">
              Compliant with HDB & CPF rules: 2024–2026 Standard/Plus/Prime rules, EHG limits, MSR 30%, and CPF Balestier lease rules.
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-700/80 flex flex-col sm:flex-row items-center justify-between text-slate-400 text-[10px] gap-2">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-emerald-400 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> Live: mysghousing.com
            </span>
            <span>Spatial Master Table v3 (v2_distmaster_compiled)</span>
          </div>
          <div>© 2026 CDAR Capstone Project | Ivy Poon • Lee Lai Forng • Tan Lee Yen</div>
        </div>
      </div>
    </footer>
  );
};
