import React from 'react';
import { Mod } from '../types';
import { Download, Check, RefreshCw, FolderDown, Cog, Map, Construction, Flame, Trash2 } from 'lucide-react';

interface ModCardProps {
  mod: Mod;
  onDownload: (id: string) => void;
  onDelete?: (id: string) => void;
  onViewDetails: (mod: Mod) => void;
}

export const ModCard: React.FC<ModCardProps> = ({ mod, onDownload, onDelete, onViewDetails }) => {
  // Determine if logo is text or icon
  const renderLogo = () => {
    if (mod.logoType === 'text') {
      return (
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-display text-lg tracking-wider select-none shrink-0 bg-neutral-900 border border-neutral-800 text-white font-bold`}>
          {mod.shortName}
        </div>
      );
    }

    // Map string names to dynamic Lucide icons
    const renderIcon = () => {
      switch (mod.logoIconName) {
        case 'FolderDown':
          return <FolderDown className="w-6 h-6 text-neutral-300" />;
        case 'Cog':
          return <Cog className="w-6 h-6 text-neutral-300 animate-[spin_12s_linear_infinite]" />;
        case 'Map':
          return <Map className="w-6 h-6 text-neutral-300" />;
        case 'Construction':
          return <Construction className="w-6 h-6 text-neutral-300" />;
        default:
          return <Flame className="w-6 h-6 text-neutral-300" />;
      }
    };

    return (
      <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 bg-neutral-900 border border-neutral-800">
        {renderIcon()}
      </div>
    );
  };

  const getButtonState = () => {
    switch (mod.status) {
      case 'downloading':
        return (
          <button 
            disabled 
            className="px-3.5 py-1.5 text-xs font-medium rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-400 flex items-center gap-1.5 transition-all font-mono"
            id={`btn-downloading-${mod.id}`}
          >
            <RefreshCw className="w-3.5 h-3.5 animate-spin text-white" />
            <span>{mod.progress}%</span>
          </button>
        );
      case 'installing':
        return (
          <button 
            disabled 
            className="px-3.5 py-1.5 text-xs font-medium rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-400 flex items-center gap-1.5 transition-all font-mono"
            id={`btn-installing-${mod.id}`}
          >
            <RefreshCw className="w-3.5 h-3.5 animate-spin text-neutral-400" />
            <span>Installing...</span>
          </button>
        );
      case 'installed':
        return (
          <button 
            onClick={(e) => {
              e.stopPropagation();
              // Toggle or uninstall
              if (onDelete) onDelete(mod.id);
            }}
            className="px-4 py-1.5 text-xs font-semibold rounded-lg bg-white text-neutral-950 font-sans hover:bg-neutral-200 transition-all flex items-center gap-1.5 active:scale-95"
            id={`btn-install-${mod.id}`}
          >
            <Check className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>Installed</span>
          </button>
        );
      case 'idle':
      default:
        return (
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onDownload(mod.id);
            }}
            className="px-4 py-1.5 text-xs font-medium rounded-lg bg-neutral-900 hover:bg-neutral-800 hover:text-white text-neutral-300 transition-all duration-150 active:scale-95 font-sans border border-neutral-800"
            id={`btn-download-${mod.id}`}
          >
            Download
          </button>
        );
    }
  };

  return (
    <div 
      onClick={() => onViewDetails(mod)}
      className="bg-[#0c0c0e] border border-neutral-900 hover:border-neutral-800 rounded-2xl p-4 flex items-center justify-between gap-4 cursor-pointer transition-all duration-300 group relative overflow-hidden"
      id={`mod-card-${mod.id}`}
    >
      <div className="flex items-center gap-3.5 min-w-0">
        {renderLogo()}
        <div className="min-w-0">
          <div className="flex items-baseline gap-2 flex-wrap">
            <h3 className="font-semibold text-[14.5px] text-neutral-150 group-hover:text-white transition-colors truncate">
              {mod.name}
            </h3>
            <span className="text-[11px] font-mono text-neutral-500 font-medium">
              {mod.version}
            </span>
          </div>
          <p className="text-[12.5px] text-neutral-400 truncate mt-0.5 font-sans leading-relaxed">
            {mod.description}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {getButtonState()}
        {mod.status === 'installed' && onDelete && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(mod.id);
            }}
            title="Uninstall/Remove Mod"
            className="p-1.5 rounded-lg text-neutral-500 hover:text-white hover:bg-neutral-900 border border-transparent hover:border-neutral-800 transition-all active:scale-90"
            id={`btn-delete-icon-${mod.id}`}
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Progress bar on the bottom edge */}
      {(mod.status === 'downloading' || mod.status === 'installing') && (
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-neutral-900">
          <div 
            className="h-full bg-white transition-all duration-150" 
            style={{ width: `${mod.status === 'downloading' ? mod.progress : 100}%` }}
          />
        </div>
      )}
    </div>
  );
};
