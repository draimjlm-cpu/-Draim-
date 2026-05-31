import React from 'react';
import { Mod } from '../types';
import { X, Download, Check, Shield, User, Database, HardDrive, Info, Tag } from 'lucide-react';

interface ModDetailsModalProps {
  mod: Mod | null;
  onClose: () => void;
  onDownload: (id: string) => void;
}

export const ModDetailsModal: React.FC<ModDetailsModalProps> = ({ mod, onClose, onDownload }) => {
  if (!mod) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in" id="mod-details-modal-overlay">
      <div 
        className="relative w-full max-w-lg overflow-hidden bg-[#0e0e10] border border-[#232327]/80 rounded-2xl shadow-2xl animate-scale-up"
        id="mod-details-modal-body"
      >
        {/* Header decoration subtle line */}
        <div className="h-1.5 w-full bg-neutral-800" />

        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl text-neutral-400 hover:text-white hover:bg-neutral-800/80 transition-all active:scale-95 z-10"
          id="close-details-modal-btn"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="p-6 md:p-8">
          {/* Main info row */}
          <div className="flex items-start gap-4">
            <div className={`w-14 h-14 rounded-xl flex items-center justify-center font-display text-xl tracking-wide select-none shrink-0 ${mod.logoBg} ${mod.logoTextColor}`}>
              {mod.shortName}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-xl font-bold text-white tracking-tight">{mod.name}</h2>
                <span className="px-2 py-0.5 text-[10px] font-mono rounded bg-neutral-800 text-neutral-400 border border-neutral-700/50">
                  {mod.version}
                </span>
              </div>
              <p className="text-sm text-neutral-400 mt-1 flex items-center gap-2">
                <span className="flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-neutral-500" />
                  <span>By {mod.author}</span>
                </span>
                <span className="text-neutral-600">•</span>
                <span className="font-medium text-neutral-200 flex items-center gap-1 font-mono text-xs">
                  <Shield className="w-3.5 h-3.5 text-neutral-400" /> Checked & Secure
                </span>
              </p>
            </div>
          </div>

          {/* Long description text */}
          <div className="mt-6">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5 text-neutral-400" /> About this mod
            </h4>
            <p className="mt-2 text-[13.5px] leading-relaxed text-neutral-300 font-sans">
              {mod.longDescription}
            </p>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 gap-3 mt-6">
            <div className="p-3 rounded-xl bg-neutral-900/60 border border-neutral-800/40">
              <p className="text-[10px] font-semibold tracking-wider text-neutral-500 uppercase flex items-center gap-1">
                <HardDrive className="w-3 h-3" /> Mod File Size
              </p>
              <p className="text-[13.5px] font-medium text-neutral-200 mt-1 font-mono">{mod.size}</p>
            </div>
            <div className="p-3 rounded-xl bg-neutral-900/60 border border-neutral-800/40">
              <p className="text-[10px] font-semibold tracking-wider text-neutral-500 uppercase flex items-center gap-1">
                <Database className="w-3 h-3" /> Total Downloads
              </p>
              <p className="text-[13.5px] font-medium text-neutral-200 mt-1 font-mono">{mod.downloads}</p>
            </div>
            <div className="p-3 rounded-xl bg-neutral-900/60 border border-neutral-800/40">
              <p className="text-[10px] font-semibold tracking-wider text-neutral-500 uppercase flex items-center gap-1">
                <Tag className="w-3 h-3" /> Category
              </p>
              <p className="text-[13.5px] font-medium text-neutral-200 mt-1 font-sans">{mod.category}</p>
            </div>
            <div className="p-3 rounded-xl bg-neutral-900/60 border border-neutral-800/40">
              <p className="text-[10px] font-semibold tracking-wider text-neutral-500 uppercase">Target Engine</p>
              <p className="text-[13.5px] font-medium text-neutral-200 mt-1 font-mono">Minecraft {mod.minecraftVersion}</p>
            </div>
          </div>

          {/* Footer action */}
          <div className="flex items-center justify-between gap-4 mt-8 pt-5 border-t border-neutral-800/60">
            <div>
              <p className="text-[11px] text-neutral-500">Compatibility index</p>
              <p className="text-xs font-semibold text-neutral-300 mt-0.5">100% Secure & Compliant</p>
            </div>
            
            {mod.status === 'installed' ? (
              <div className="px-4 py-2 text-xs font-semibold text-neutral-400 bg-neutral-900 border border-neutral-800 rounded-xl flex items-center gap-2">
                <Check className="w-4 h-4 text-white stroke-[2.5]" />
                <span>Installed on Profile</span>
              </div>
            ) : mod.status === 'downloading' || mod.status === 'installing' ? (
              <div className="px-5 py-2 text-xs font-semibold text-neutral-300 bg-neutral-900 border border-neutral-800 rounded-xl flex items-center gap-2 animate-pulse">
                <span>In Progress ({mod.progress}%)</span>
              </div>
            ) : (
              <button
                onClick={() => {
                  onDownload(mod.id);
                  onClose();
                }}
                className="px-5 py-2 text-xs font-semibold text-neutral-950 bg-white rounded-xl hover:bg-neutral-200 transition-all flex items-center gap-1.5 active:scale-95"
                id={`modal-download-btn-${mod.id}`}
              >
                <Download className="w-4 h-4" />
                <span>Download Component</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
