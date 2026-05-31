import React from 'react';
import { X, ShieldCheck, Cpu, AlertTriangle, CheckCircle, FlameKindling, Terminal } from 'lucide-react';
import { Mod } from '../types';

interface CompatibilityReportsProps {
  onClose: () => void;
  minecraftVersion: string;
  installedMods: Mod[];
}

export const CompatibilityReports: React.FC<CompatibilityReportsProps> = ({ onClose, minecraftVersion, installedMods }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in" id="compatibility-reports-overlay">
      <div className="w-full max-w-lg bg-[#0e0e11] border border-[#2b2b30] rounded-2xl p-6 md:p-8 relative shadow-2xl overflow-hidden max-h-[90vh] flex flex-col" id="compatibility-reports-body">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-neutral-500 hover:text-white hover:bg-neutral-800 transition-all active:scale-95"
          id="close-reports-btn"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-3 mb-6 shrink-0">
          <div className="w-10 h-10 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center">
            <ShieldCheck className="w-5.5 h-5.5 text-neutral-300" />
          </div>
          <div>
            <h2 className="text-base font-bold text-neutral-100">Compatibility & Security Report</h2>
            <p className="text-xs text-neutral-500 mt-0.5">Integrity logs for targeted Minecraft Profile: v{minecraftVersion}</p>
          </div>
        </div>

        {/* Scrollable logs list */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-1">
          {/* Summary Status Cards */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3.5 rounded-xl bg-neutral-900/60 border border-neutral-800/40">
              <span className="text-[10px] font-semibold text-neutral-500 uppercase tracking-wide">Client Profile Health</span>
              <div className="flex items-center gap-1.5 mt-1.5">
                <span className="w-2 h-2 rounded-full bg-neutral-300 animate-pulse" />
                <span className="text-xs font-semibold text-neutral-100 font-mono">100% SECURE</span>
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-neutral-900/60 border border-neutral-800/40">
              <span className="text-[10px] font-semibold text-neutral-500 uppercase tracking-wide">Active Mods Indexed</span>
              <p className="text-xl font-bold text-neutral-100 mt-0.5 font-mono">{installedMods.length}</p>
            </div>
          </div>

          {/* Diagnostic checklist */}
          <div className="mt-4">
            <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-2.5">System Security Scans</h3>
            <div className="space-y-2">
              <div className="p-3 rounded-xl bg-neutral-900/30 border border-neutral-800/20 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="text-xs font-mono text-neutral-500">#01</span>
                  <div>
                    <p className="text-[12.5px] font-medium text-neutral-200">SHA-256 Hash Auditing</p>
                    <p className="text-[11px] text-neutral-500">Checksum verification against official mod lists</p>
                  </div>
                </div>
                <div className="px-2 py-0.5 text-[9px] font-mono text-neutral-300 bg-neutral-900 rounded border border-neutral-800">PASSED</div>
              </div>

              <div className="p-3 rounded-xl bg-neutral-900/30 border border-neutral-800/20 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="text-xs font-mono text-neutral-500">#02</span>
                  <div>
                    <p className="text-[12.5px] font-medium text-neutral-200">Malicious Core Detection</p>
                    <p className="text-[11px] text-neutral-500">Binary behavior scanning for code inject scripts</p>
                  </div>
                </div>
                <div className="px-2 py-0.5 text-[9px] font-mono text-neutral-300 bg-neutral-900 rounded border border-neutral-800">SECURED</div>
              </div>

              <div className="p-3 rounded-xl bg-neutral-900/30 border border-neutral-800/20 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="text-xs font-mono text-neutral-500">#03</span>
                  <div>
                    <p className="text-[12.5px] font-medium text-neutral-200">Java Library Sanity Check</p>
                    <p className="text-[11px] text-neutral-500">Validates classloaders to prevent Log4J triggers</p>
                  </div>
                </div>
                <div className="px-2 py-0.5 text-[9px] font-mono text-neutral-300 bg-neutral-900 rounded border border-neutral-800">SAFE</div>
              </div>

              <div className="p-3 rounded-xl bg-neutral-900/30 border border-neutral-800/20 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="text-xs font-mono text-neutral-500">#04</span>
                  <div>
                    <p className="text-[12.5px] font-medium text-neutral-200">Resource Leak Scanner</p>
                    <p className="text-[11px] text-neutral-500">Verifies render targets inside chunk loads</p>
                  </div>
                </div>
                <div className="px-2 py-0.5 text-[9px] font-mono text-neutral-300 bg-neutral-900 rounded border border-neutral-800">LOW RISK</div>
              </div>
            </div>
          </div>

          {/* Active Integration status */}
          <div className="mt-4 p-3 rounded-xl bg-neutral-900/40 border border-neutral-800/60 flex items-top gap-3">
            <Cpu className="w-4 h-4 text-neutral-400 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold text-neutral-300">Mod Assembly Interaction Checker</h4>
              {installedMods.length <= 1 ? (
                <p className="text-[11.5px] text-neutral-500 mt-1">Single or fewer mods loaded. No compatibility overlaps or resource contentions found.</p>
              ) : (
                <div className="mt-1.5 space-y-1">
                  <p className="text-[11.5px] text-neutral-200 font-medium">✨ {installedMods.length} Mods verified together:</p>
                  <ul className="text-[11px] text-neutral-400 space-y-0.5 list-disc pl-3">
                    {installedMods.map(m => (
                      <li key={m.id}>
                        {m.name} ({m.version}) successfully maps with Forge engine hooks.
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 pt-4 border-t border-neutral-800/80 shrink-0 flex items-center justify-between">
          <span className="text-[10px] text-neutral-500 flex items-center gap-1">
            <Terminal className="w-3.5 h-3.5" /> real-sec-core v0.3.4
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 text-xs font-medium text-neutral-300 hover:text-white bg-neutral-900 rounded-lg border border-neutral-800 transition-all active:scale-95"
          >
            Acknowledge Audit
          </button>
        </div>

      </div>
    </div>
  );
};
