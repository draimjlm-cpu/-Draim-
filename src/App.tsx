/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Mod, CompatibilityStatus, UpdateLog } from './types';
import { initialMods, initialCompatibility, updateHistory, allMCVersions, categories } from './data';
import { ModCard } from './components/ModCard';
import { ModDetailsModal } from './components/ModDetailsModal';
import { AddModModal } from './components/AddModModal';
import { CompatibilityReports } from './components/CompatibilityReports';
import { 
  Home, 
  Grid, 
  User, 
  Sparkles, 
  Clock, 
  Globe, 
  Settings, 
  Search, 
  Plus, 
  CheckCircle2, 
  AlertTriangle, 
  X, 
  ShieldCheck, 
  ChevronRight, 
  Download, 
  MessageSquare,
  RefreshCw,
  FolderMinus,
  Sliders,
  Cpu,
  Terminal,
  Activity,
  Check,
  ShieldAlert,
  Zap
} from 'lucide-react';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'warning' | 'info';
}

export default function App() {
  // Application state
  const [mods, setMods] = useState<Mod[]>(() => {
    const saved = localStorage.getItem('minecraft_mods');
    return saved ? JSON.parse(saved) : initialMods;
  });
  const [currentMCVersion, setCurrentMCVersion] = useState<string>('1.20.4');
  const [activeTab, setActiveTab] = useState<'home' | 'browse' | 'profile' | 'diagnostics' | 'settings'>('home');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  
  // Modal states
  const [selectedDetailMod, setSelectedDetailMod] = useState<Mod | null>(null);
  const [isAddModOpen, setIsAddModOpen] = useState<boolean>(false);
  const [isCompatibilityReportOpen, setIsCompatibilityReportOpen] = useState<boolean>(false);
  
  // Custom toast list
  const [toasts, setToasts] = useState<Toast[]>([]);
  
  // History logs
  const [logs, setLogs] = useState<{ id: string; time: string; text: string; type: string }[]>([
    { id: '1', time: '10:14 AM', text: 'Real profile v0.3.4 mounted successfully.', type: 'info' },
    { id: '2', time: '10:15 AM', text: 'Just Enough Items checked and marked active.', type: 'success' }
  ]);

  // Persist mods to local storage
  useEffect(() => {
    localStorage.setItem('minecraft_mods', JSON.stringify(mods));
  }, [mods]);

  // Toast notifier helper
  const addToast = (message: string, type: 'success' | 'warning' | 'info' = 'success') => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  };

  // Log action helper
  const addLog = (text: string, type: 'success' | 'warning' | 'info' = 'info') => {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    setLogs((prev) => [{ id: Date.now().toString(), time, text, type }, ...prev].slice(0, 30));
  };

  // Rich interactive states for Profile (Page 3) and Diagnostics (Page 4)
  const [profileName, setProfileName] = useState<string>('Vanilla Forge Development');
  const [jvmRam, setJvmRam] = useState<number>(4);
  const [jvmOptimizations, setJvmOptimizations] = useState<boolean>(true);
  const [profileTemplate, setProfileTemplate] = useState<string>('VFD-Standard');
  const [autoUpdateEnabled, setAutoUpdateEnabled] = useState<boolean>(true);

  const [diagnosticRunning, setDiagnosticRunning] = useState<boolean>(false);
  const [diagnosticProgress, setDiagnosticProgress] = useState<number>(0);
  const [healthScore, setHealthScore] = useState<number>(100);
  const [scanSteps, setScanSteps] = useState([
    { id: 'bytecode', name: 'Bytecode Integrity Check', status: 'success', description: 'Inspects class structures for dangerous remote exploits.' },
    { id: 'checksum', name: 'Sha256 Checksum Matching', status: 'success', description: 'Verifies files match official upstream hashes.' },
    { id: 'conflicts', name: 'Dependency Conflict Resolver', status: 'success', description: 'Detects overlapping API hook libraries.' },
    { id: 'leaks', name: 'Resource Leak Sweep', status: 'success', description: 'Audits memory limits against JVM allocation boundaries.' }
  ]);

  const runFullScan = () => {
    if (diagnosticRunning) return;
    setDiagnosticRunning(true);
    setDiagnosticProgress(0);
    setHealthScore(0);
    addToast('Executing bytecode integrity scanner...', 'info');
    addLog('Manual diagnostic scan requested by operator.', 'info');

    // Reset status to scanned/running
    setScanSteps(prev => prev.map(s => ({ ...s, status: 'running' })));

    let currentStep = 0;
    const interval = setInterval(() => {
      setDiagnosticProgress(prev => {
        const next = prev + 4;
        if (next >= 100) {
          clearInterval(interval);
          setDiagnosticRunning(false);
          setHealthScore(100);
          setScanSteps(prevSteps => prevSteps.map(s => ({ ...s, status: 'success' })));
          addToast('Full scan completed successfully! 0 high alerts.', 'success');
          addLog('Advanced systemic checkup passed successfully.', 'success');
          return 100;
        }

        // Periodically update steps
        if (next > 25 && currentStep === 0) {
          currentStep = 1;
          setScanSteps(prevSteps => prevSteps.map((s, idx) => idx === 0 ? { ...s, status: 'success' } : s));
          addLog('Bytecode deep scanner passed OK.', 'success');
        } else if (next > 50 && currentStep === 1) {
          currentStep = 2;
          setScanSteps(prevSteps => prevSteps.map((s, idx) => idx === 1 ? { ...s, status: 'success' } : s));
          addLog('Upstream sha256 checksums successfully calculated and matched.', 'success');
        } else if (next > 75 && currentStep === 2) {
          currentStep = 3;
          setScanSteps(prevSteps => prevSteps.map((s, idx) => idx === 2 ? { ...s, status: 'success' } : s));
          addLog('Dependency tree audited. No circular hooks detected.', 'success');
        }
        
        return next;
      });
    }, 80);
  };

  // Simulated download engine
  const triggerDownload = (id: string) => {
    const targetMod = mods.find(m => m.id === id);
    if (!targetMod) return;

    if (targetMod.status === 'downloading' || targetMod.status === 'installing') {
      return; // Already in progress
    }

    addToast(`Starting download: ${targetMod.name}...`, 'info');
    addLog(`Initiated transfer queue for ${targetMod.name}.`, 'info');

    // Step 1: Downloading
    setMods((prevMods) =>
      prevMods.map((m) =>
        m.id === id ? { ...m, status: 'downloading', progress: 0 } : m
      )
    );

    let progress = 0;
    const downloadInterval = setInterval(() => {
      progress += Math.floor(Math.random() * 15) + 10;
      if (progress >= 100) {
        clearInterval(downloadInterval);
        
        // Progress reaches 100%, trigger Installation phase
        setMods((prevMods) =>
          prevMods.map((m) =>
            m.id === id ? { ...m, status: 'installing', progress: 100 } : m
          )
        );
        addLog(`Download finished for ${targetMod.name}. Entering layout installation.`, 'info');

        // Step 2: Installing
        setTimeout(() => {
          setMods((prevMods) =>
            prevMods.map((m) =>
              m.id === id ? { ...m, status: 'installed', progress: 100 } : m
            )
          );
          addToast(`Successfully installed ${targetMod.name}!`, 'success');
          addLog(`${targetMod.name} ${targetMod.version} registered on active workspace profile.`, 'success');
        }, 1200);

      } else {
        setMods((prevMods) =>
          prevMods.map((m) =>
            m.id === id ? { ...m, progress } : m
          )
        );
      }
    }, 250);
  };

  // Uninstall / Delete helper
  const deleteMod = (id: string) => {
    const targetMod = mods.find(m => m.id === id);
    if (!targetMod) return;

    setMods((prevMods) =>
      prevMods.map((m) =>
        m.id === id ? { ...m, status: 'idle', progress: 0 } : m
      )
    );
    addToast(`${targetMod.name} removed from active index.`, 'warning');
    addLog(`Unmounted and deleted ${targetMod.name} components from server profile.`, 'warning');
  };

  // Custom mod addition
  const handleAddMod = (newModData: Omit<Mod, 'status' | 'progress'>) => {
    const completeMod: Mod = {
      ...newModData,
      status: 'idle',
      progress: 0
    };
    setMods((prev) => [completeMod, ...prev]);
    addToast(`Index entry created for "${completeMod.name}".`, 'success');
    addLog(`Registered custom index metadata file: ${completeMod.id}.`, 'success');
  };

  return (
    <div className="min-h-screen w-screen text-neutral-200 flex select-none relative overflow-hidden bg-[#0c0c0d]">
      
      {/* Main app full screen layout */}
      <div 
        className="w-full h-screen bg-[#070708] overflow-hidden flex flex-col md:flex-row relative"
        id="app-sandbox-window"
      >
        
        {/* Left Sidebar navigation exact image color matching */}
        <aside 
          className="w-full md:w-[72px] shrink-0 bg-[#070708] border-b md:border-b-0 md:border-r border-neutral-900 py-4 px-3 flex flex-row md:flex-col items-center justify-between z-10"
          id="app-left-sidebar"
        >
          {/* Logo element "Real" */}
          <div className="flex items-center gap-2 md:block md:w-full">
            <div 
              onClick={() => setActiveTab('home')}
              className="w-10 h-10 rounded-xl bg-gradient-to-br from-neutral-800 to-neutral-950 flex items-center justify-center cursor-pointer hover:border-neutral-700 hover:shadow-lg hover:shadow-neutral-900 border border-neutral-800/80 transition-all active:scale-95 group" 
              id="sidebar-logo"
            >
              {/* Custom 'Real' double lightning slash hook */}
              <div className="flex gap-0.5 transform -skew-x-12">
                <span className="w-1.5 h-5 bg-white rounded-full group-hover:bg-neutral-200 transition-colors" />
                <span className="w-1.5 h-5 bg-neutral-500 group-hover:bg-neutral-300 transition-colors" />
              </div>
            </div>
            {/* Logo text label shown on mobile only */}
            <span className="md:hidden font-display font-bold text-base tracking-tight text-white pl-1 select-none">Real</span>
          </div>

          {/* Core action/navigation tabs list */}
          <nav className="flex flex-row md:flex-col gap-2 relative" id="sidebar-tabs-container">
            <button
              onClick={() => setActiveTab('home')}
              title="Overview Dashboard List"
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 relative ${
                activeTab === 'home' 
                  ? 'bg-neutral-800/70 text-white border border-neutral-700/50 shadow-md' 
                  : 'text-neutral-500 hover:text-neutral-300 hover:bg-neutral-900'
              }`}
              id="tab-home-btn"
            >
              <Home className="w-[18px] h-[18px]" />
              {activeTab === 'home' && (
                <span className="hidden md:block absolute left-[-12px] top-1/2 -translate-y-1/2 w-1.5 h-4 bg-white rounded-r-full" />
              )}
            </button>

            <button
              onClick={() => setActiveTab('browse')}
              title="Browse / Search Grid Database"
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 relative ${
                activeTab === 'browse' 
                  ? 'bg-neutral-800/70 text-white border border-neutral-700/50 shadow-md' 
                  : 'text-neutral-500 hover:text-neutral-300 hover:bg-neutral-900'
              }`}
              id="tab-browse-btn"
            >
              <Grid className="w-[18px] h-[18px]" />
              {activeTab === 'browse' && (
                <span className="hidden md:block absolute left-[-12px] top-1/2 -translate-y-1/2 w-1.5 h-4 bg-white rounded-r-full" />
              )}
            </button>

            <button
              onClick={() => setActiveTab('profile')}
              title="Launcher Profile / Diagnostics"
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 relative ${
                activeTab === 'profile' 
                  ? 'bg-neutral-800/70 text-white border border-neutral-700/50 shadow-md' 
                  : 'text-neutral-500 hover:text-neutral-300 hover:bg-neutral-900'
              }`}
              id="tab-profile-btn"
            >
              <User className="w-[18px] h-[18px]" />
              {activeTab === 'profile' && (
                <span className="hidden md:block absolute left-[-12px] top-1/2 -translate-y-1/2 w-1.5 h-4 bg-white rounded-r-full" />
              )}
            </button>

            <button
              onClick={() => setActiveTab('diagnostics')}
              title="Compatibility & Asset Scanner"
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 relative ${
                activeTab === 'diagnostics' 
                  ? 'bg-neutral-800/70 text-white border border-neutral-700/50 shadow-md' 
                  : 'text-neutral-500 hover:text-neutral-300 hover:bg-neutral-900'
              }`}
              id="tab-diagnostics-btn"
            >
              <Sparkles className="w-[18px] h-[18px]" />
              {activeTab === 'diagnostics' && (
                <span className="hidden md:block absolute left-[-12px] top-1/2 -translate-y-1/2 w-1.5 h-4 bg-white rounded-r-full" />
              )}
            </button>

            <button
              onClick={() => addToast('Consulting latest update telemetry...', 'info')}
              title="Log Check & Feed"
              className="w-10 h-10 rounded-xl flex items-center justify-center text-neutral-500 hover:text-neutral-300 hover:bg-neutral-900 transition-all"
              id="tab-clock-btn"
            >
              <Clock className="w-[18px] h-[18px]" />
            </button>
          </nav>

          {/* Footer actions of left sidebar */}
          <div className="flex flex-row md:flex-col gap-2" id="sidebar-footer">
            <button
              onClick={() => addToast('Joining official Discord. Please accept integration invite!', 'success')}
              title="Join Community Discord Server"
              className="w-10 h-10 rounded-xl flex items-center justify-center text-neutral-500 hover:text-neutral-300 hover:bg-neutral-900 transition-all"
              id="discord-invite-btn"
            >
              <MessageSquare className="w-[18px] h-[18px]" />
            </button>
 
            <button
              onClick={() => addToast('Browsing real-compat index portal', 'info')}
              title="Web Integration Hub"
              className="w-10 h-10 rounded-xl flex items-center justify-center text-neutral-500 hover:text-neutral-300 hover:bg-neutral-900 transition-all"
              id="globe-external-btn"
            >
              <Globe className="w-[18px] h-[18px]" />
            </button>

            <button
              onClick={() => setActiveTab('settings')}
              title="Console/Engine Preferences"
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 ${
                activeTab === 'settings' 
                  ? 'bg-neutral-800/70 text-white border border-neutral-700/50' 
                  : 'text-neutral-500 hover:text-neutral-300 hover:bg-neutral-900'
              }`}
              id="tab-settings-btn"
            >
              <Settings className="w-[18px] h-[18px]" />
            </button>
          </div>
        </aside>

        {/* Main Application Panels viewport */}
        <main className="flex-1 min-w-0 flex flex-col h-full bg-[#070708]" id="app-main-viewport">
          
          {/* Top header navigation / simulated window title frame */}
          <header className="p-4 border-b border-neutral-900 flex items-center justify-between shrink-0" id="app-top-header">
            {/* Left name accent */}
            <div className="flex items-center gap-2">
              <span className="hidden md:inline font-mono text-[11.5px] tracking-wider text-neutral-500 uppercase" style={{ height: '14.25px', width: '192.75px' }}>
                Profile: <span className="text-white hover:text-neutral-300 transition-all font-semibold font-mono cursor-pointer" onClick={() => setActiveTab('profile')} style={{ fontFamily: 'Verdana' }}>Vanilla Forge Dev</span>
              </span>
            </div>

            {/* Simulated upper middle window tab list */}
            <div className="flex items-center bg-neutral-950/60 p-1 rounded-xl border border-neutral-900 ml-[-317px]">
              <button 
                onClick={() => setActiveTab('home')}
                className={`p-1.5 rounded-lg transition-all ${activeTab === 'home' ? 'bg-neutral-800 text-white' : 'text-neutral-500 hover:text-neutral-300'}`}
                title="Launcher Home Overview"
                id="header-sub-home"
              >
                <Home className="w-[14px] h-[14px]" />
              </button>
              <button 
                onClick={() => setActiveTab('browse')}
                className={`p-1.5 rounded-lg transition-all ${activeTab === 'browse' ? 'bg-neutral-800 text-white' : 'text-neutral-500 hover:text-neutral-300'}`}
                title="Mod Browser Engine"
                id="header-sub-code"
              >
                <Grid className="w-[14px] h-[14px]" />
              </button>
              <button 
                onClick={() => addToast('Online servers synchronization complete.', 'success')}
                className="p-1.5 rounded-lg text-neutral-500 hover:text-neutral-300 transition-all"
                title="Connect Server Web Index"
                id="header-sub-globe"
              >
                <Globe className="w-[14px] h-[14px]" />
              </button>
              <button 
                onClick={() => setActiveTab('settings')}
                className={`p-1.5 rounded-lg transition-all ${activeTab === 'settings' ? 'bg-neutral-800 text-white' : 'text-neutral-500 hover:text-neutral-300'}`}
                title="Configure Core Diagnostics"
                id="header-sub-settings"
              >
                <Settings className="w-[14px] h-[14px]" />
              </button>
            </div>

            {/* Sleek minimal Window mock minimize, expand, close actions */}
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-neutral-800 hover:bg-neutral-600 transition-all cursor-pointer" onClick={() => addToast('Minimized dashboard window', 'info')} />
              <span className="w-2.5 h-2.5 rounded-full bg-neutral-800 hover:bg-neutral-500 transition-all cursor-pointer" onClick={() => addToast('Expanded dashboard workspace', 'info')} />
              <span className="w-2.5 h-2.5 rounded-full bg-neutral-800 hover:bg-neutral-700 transition-all cursor-pointer" onClick={() => addToast('Exit action simulation', 'warning')} />
            </div>
          </header>

          {/* Primary View Switcher content container */}
          <div className="flex-1 overflow-y-auto p-4 md:p-6 w-full" id="tab-viewport">
            {activeTab === 'home' && (
              <div className="space-y-5 max-w-[960px] mx-auto w-full" id="view-home">
                
                {/* Title & Top Search Header row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h1 
                      className="text-lg md:text-xl font-bold tracking-tight text-white font-sans"
                    >
                      Minecraft Mod Downloader Overview
                    </h1>
                    <p 
                      className="text-[11px] text-neutral-500 font-sans"
                      style={{ width: '476.854px', marginTop: '6px' }}
                    >
                      Download, update, and secure your mod loaders, dependencies, and core packs with ease.
                    </p>
                  </div>

                  {/* Add Custom Mod entry button and search query shortcut */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIsAddModOpen(true)}
                      className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-white text-neutral-950 hover:bg-neutral-200 transition-all active:scale-95 flex items-center gap-1"
                      id="launch-add-mod-modal"
                    >
                      <Plus className="w-3 h-3 stroke-[2.5]" />
                      <span>Index Mod</span>
                    </button>
                  </div>
                </div>

                {/* Section: Featured Mods */}
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <h2 className="text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
                      Featured Mods
                    </h2>
                    <span 
                      onClick={() => setActiveTab('browse')}
                      className="text-[10.5px] font-medium text-neutral-350 hover:text-white hover:underline cursor-pointer flex items-center"
                    >
                      Browse All {mods.length} Mods <ChevronRight className="w-3 h-3" />
                    </span>
                  </div>

                  {/* High Quality Responsive 1-col or 3-col bento grid matching spacing */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4" id="featured-mods-container">
                    {/* Filter to show 3 primary / featured mods */}
                    {mods.slice(0, 3).map((mod) => (
                      <ModCard
                        key={mod.id}
                        mod={mod}
                        onDownload={triggerDownload}
                        onDelete={deleteMod}
                        onViewDetails={(m) => setSelectedDetailMod(m)}
                      />
                    ))}
                  </div>
                </div>

                {/* Section: Compatibility Grid block */}
                <div>
                  <h2 className="text-[10px] font-semibold uppercase tracking-wider text-neutral-500 mb-2.5">
                    Compatibility
                  </h2>
                  
                  {/* Outer container matching dark panel */}
                  <div className="bg-[#121214] border border-[#1e1e21]/70 rounded-xl overflow-hidden" id="compatibility-box">
                    
                    {/* Item Row 1: Minecraft Version selectors */}
                    <div 
                      className="p-3.5 flex flex-col sm:flex-row items-baseline sm:items-center justify-between gap-3 border-b border-neutral-900/60 hover:bg-neutral-900/20 transition-all cursor-pointer"
                      style={{ backgroundColor: '#000000' }}
                      onClick={() => {
                        const nextIdx = (allMCVersions.indexOf(currentMCVersion) + 1) % allMCVersions.length;
                        const nextVer = allMCVersions[nextIdx];
                        setCurrentMCVersion(nextVer);
                        addToast(`Target profile shifted to Minecraft v${nextVer}`, 'info');
                        addLog(`Shifted target launcher binary profile mapping to Minecraft v${nextVer}.`, 'info');
                      }}
                      id="compat-row-minecraft"
                    >
                      <div className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-4.5 h-4.5 text-neutral-300" />
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="font-semibold text-[13px] text-neutral-100 font-sans">
                              Minecraft Version: 
                            </span>
                            <span className="text-[13px] font-bold text-neutral-200 font-sans">
                              {currentMCVersion} {currentMCVersion === '1.20.4' ? '(Latest)' : ''}
                            </span>
                          </div>
                          <p className="text-[10.5px] text-neutral-500 mt-0.5 font-sans">
                            Interactive target profile. Click to test backward compatibility index maps.
                          </p>
                        </div>
                      </div>

                      {/* Right Checkmark Badge */}
                      <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
                        <span className="text-xs text-neutral-500 font-mono">Compatible</span>
                        <div 
                          className="w-4.5 h-4.5 rounded-full flex items-center justify-center border"
                          style={{ color: '#ffffff', borderColor: '#ffffff', backgroundColor: '#000000' }}
                        >
                          <CheckCircle2 className="w-3 h-3 fill-neutral-300 text-[#070708]" />
                        </div>
                      </div>
                    </div>

                    {/* Item Row 2: Real Version tracker with security audits */}
                    <div 
                      onClick={() => setIsCompatibilityReportOpen(true)}
                      className="p-3.5 flex items-center justify-between gap-4 hover:bg-neutral-900/40 transition-all cursor-pointer group"
                      id="compat-row-real"
                    >
                      <div className="flex items-start gap-2.5 min-w-0">
                        {/* Custom visual branding badge 'sU' style */}
                        <div className="w-7.5 h-7.5 rounded-lg bg-neutral-950 border border-neutral-800 flex items-center justify-center text-[10px] font-extrabold text-neutral-300 tracking-tighter shrink-0">
                          sU
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold text-[13px] text-neutral-100 font-sans">
                            Real Version: <span className="text-neutral-200 font-bold">0.3.4 (Stable)</span>
                          </p>
                          <p className="text-[11px] text-neutral-400 truncate mt-0.5 group-hover:text-white transition-colors">
                            View compatibility and security reports
                          </p>
                        </div>
                      </div>

                      {/* Right action indicator arrow */}
                      <div className="flex items-center gap-1 text-neutral-600 group-hover:text-neutral-300 transition-colors shrink-0">
                        <span className="hidden sm:inline text-xs font-sans">Audit Log</span>
                        <ChevronRight className="w-4 h-4 transform group-hover:translate-x-0.5 transition-all" />
                      </div>
                    </div>

                  </div>
                </div>

                {/* Section: Recent Updates */}
                <div>
                  <h2 className="text-[10px] font-semibold uppercase tracking-wider text-neutral-500 mb-2.5">
                    Recent Updates
                  </h2>
                  
                  <div className="bg-[#121214]/55 border border-neutral-900 rounded-xl divide-y divide-neutral-900" id="update-history-list">
                    {updateHistory.map((update) => (
                      <div key={update.version} className="p-3.5 flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-2">
                            <span className="text-[13px] font-bold text-white font-mono">{update.version}</span>
                            {update.isLatest && (
                              <span className="px-1.5 py-0.5 text-[8.5px] font-bold uppercase tracking-wider bg-neutral-800 text-neutral-300 rounded border border-neutral-700/50">
                                Latest
                              </span>
                            )}
                          </div>
                          
                          <ul className="space-y-1 text-neutral-400 pl-1">
                            {update.bullets.map((bullet, idx) => (
                              <li key={idx} className="text-[11.5px] flex items-start gap-1.5 font-sans leading-relaxed">
                                <span className="text-neutral-600 shrink-0 mt-1">•</span>
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Date badge */}
                        <div className="text-[10.5px] font-medium text-neutral-500 font-mono shrink-0 select-none">
                          {update.date}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {activeTab === 'browse' && (
              <div className="space-y-5 max-w-[960px] mx-auto w-full" id="view-browse">
                {/* Search & Header input */}
                <div>
                  <h1 className="text-lg md:text-xl font-bold tracking-tight text-white font-sans">
                    Browse Minecraft Mod Assets
                  </h1>
                  <p className="text-[11px] text-neutral-500 mt-0.5 font-sans">
                    Explore optimization libraries, mapping tools, automatic inventory counters, and physics-driven structures.
                  </p>
                </div>

                {/* Controls filter row */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-[#121214]/60 p-3 rounded-2xl border border-neutral-900">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
                    <input 
                      type="text" 
                      placeholder="Search mods, authors, categories..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-neutral-900 border border-neutral-800 rounded-xl py-2 pl-9 pr-4 text-xs font-sans text-neutral-100 placeholder:text-neutral-600 focus:outline-none focus:border-neutral-500 transition-all"
                      id="search-mods-input"
                    />
                    {searchQuery && (
                      <button 
                        onClick={() => setSearchQuery('')}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-white transition-all"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-2 overflow-x-auto select-none no-scrollbar py-0.5 shrink-0 max-w-full">
                    {categories.slice(0, 4).map((catName) => (
                      <button
                        key={catName}
                        onClick={() => setSelectedCategory(catName)}
                        className={`px-3 py-1.5 text-[11px] font-semibold rounded-lg shrink-0 transition-all ${
                          selectedCategory === catName 
                            ? 'bg-white text-neutral-950 font-sans shadow-md' 
                            : 'text-neutral-400 hover:text-white bg-neutral-900 border border-neutral-800'
                        }`}
                        id={`category-filter-btn-${catName}`}
                      >
                        {catName}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Filter and Render list */}
                {(() => {
                  const filteredMods = mods.filter((m) => {
                    const matchesSearch = searchQuery
                      ? m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        m.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        m.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        m.category.toLowerCase().includes(searchQuery.toLowerCase())
                      : true;
                    
                    const matchesCategory = selectedCategory === 'All'
                      ? true
                      : m.category === selectedCategory;

                    return matchesSearch && matchesCategory;
                  });

                  return filteredMods.length === 0 ? (
                    <div className="p-12 text-center rounded-2xl border border-neutral-900 bg-[#121214]/20 space-y-3">
                      <div className="w-12 h-12 rounded-full bg-neutral-900 flex items-center justify-center mx-auto text-neutral-600">
                        <FolderMinus className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-neutral-300 font-semibold font-sans">No Mod Assets Found</p>
                        <p className="text-xs text-neutral-500 mt-0.5 font-sans">Try searching with other keywords or listing another deployment class.</p>
                      </div>
                      <button 
                        onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
                        className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-200 border border-neutral-800 transition-all"
                      >
                        Reset Filters
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {filteredMods.map((mod) => (
                        <ModCard
                          key={mod.id}
                          mod={mod}
                          onDownload={triggerDownload}
                          onDelete={deleteMod}
                          onViewDetails={(m) => setSelectedDetailMod(m)}
                        />
                      ))}
                    </div>
                  );
                })()}
              </div>
            )}

            {activeTab === 'profile' && (
              <div className="space-y-4 w-full font-sans" id="view-profile">
                <div>
                  <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
                    <Sliders className="w-4.5 h-4.5 text-neutral-400" />
                    Launcher Profile Preferences
                  </h1>
                  <p className="text-[11px] text-neutral-500 mt-0.5">
                    Customize active launch directories, JVM memory allocation bounds, and profile modpack presets.
                  </p>
                </div>

                {/* Sub-Card 1: Editable Profile Profile Header */}
                <div className="bg-[#121214]/65 border border-neutral-900 rounded-xl p-4 space-y-3.5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-neutral-900">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#0c0c0d] border border-neutral-800 flex items-center justify-center font-display text-xs font-bold text-neutral-200 shadow-sm">
                        {profileName.substring(0, 3).toUpperCase()}
                      </div>
                      <div className="space-y-1">
                        <label className="text-[9.5px] font-mono uppercase tracking-wider text-neutral-500 block">Edit Profile Brand Name</label>
                        <input
                          type="text"
                          value={profileName}
                          onChange={(e) => {
                            setProfileName(e.target.value);
                            if (Math.random() > 0.85) {
                              addToast('Profile metadata updated.', 'info');
                            }
                          }}
                          placeholder="e.g. Vanilla Forge Development"
                          className="bg-transparent border-0 p-0 text-xs font-semibold text-neutral-100 placeholder-neutral-700 focus:outline-none focus:ring-0 max-w-[240px]"
                        />
                      </div>
                    </div>
                    
                    {/* Presets dropdown */}
                    <div className="flex flex-col gap-1 shrink-0 self-end sm:self-auto">
                      <span className="text-[9.5px] font-mono uppercase tracking-wider text-neutral-500">Preset Template</span>
                      <select 
                        value={profileTemplate}
                        onChange={(e) => {
                          const val = e.target.value;
                          setProfileTemplate(val);
                          addToast(`Switched profile parameters to ${val}!`, 'success');
                          addLog(`Profile template alignment loaded: ${val}.`, 'info');
                          if (val === 'Fabric-Optimized') {
                            setJvmRam(3);
                          } else if (val === 'Pixelmon-Massive') {
                            setJvmRam(8);
                          } else {
                            setJvmRam(4);
                          }
                        }}
                        className="bg-neutral-900 border border-neutral-800 text-neutral-300 rounded-md text-[11px] py-1 px-2.5 focus:outline-none focus:border-neutral-500"
                      >
                        <option value="VFD-Standard">Vanilla Forge (Standard)</option>
                        <option value="Fabric-Optimized">Fabric Lite (3GB optimal)</option>
                        <option value="Pixelmon-Massive">Pixelmon / Shaders (8GB+ optimal)</option>
                        <option value="Custom-Sandbox">Custom Empty Profile</option>
                      </select>
                    </div>
                  </div>

                  {/* Profile stats badges */}
                  <div className="grid grid-cols-3 gap-2 text-center pb-1">
                    <div className="bg-neutral-900/40 p-2 rounded-lg border border-neutral-900">
                      <p className="text-[8.5px] uppercase tracking-wider text-neutral-500 font-mono">Installed Mods</p>
                      <p className="text-sm font-bold text-white font-mono mt-0.5">
                        {mods.filter(m => m.status === 'installed').length}
                      </p>
                    </div>
                    <div className="bg-neutral-900/40 p-2 rounded-lg border border-neutral-900">
                      <p className="text-[8.5px] uppercase tracking-wider text-neutral-500 font-mono">Profile Size</p>
                      <p className="text-sm font-bold text-white font-mono mt-0.5">34.2 MB</p>
                    </div>
                    <div className="bg-neutral-900/40 p-2 rounded-lg border border-neutral-900">
                      <p className="text-[8.5px] uppercase tracking-wider text-neutral-500 font-mono">Core Loader</p>
                      <p className="text-sm font-bold text-neutral-300 mt-0.5">
                        {profileTemplate.includes('Fabric') ? 'Fabric v0.93' : 'Forge v47.2'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Sub-Card 2: JVM Memory Slider Configuration */}
                <div className="bg-[#121214]/65 border border-neutral-900 rounded-xl p-4 space-y-3.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-neutral-300 flex items-center gap-1.5 font-mono">
                      <Cpu className="w-3.5 h-3.5 text-neutral-500" />
                      Allocated JVM RAM Bound
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-neutral-900 border border-neutral-800 text-neutral-200 font-mono text-[11px] font-bold">
                      {jvmRam} Gigabytes (GB)
                    </span>
                  </div>

                  <div>
                    <input 
                      type="range" 
                      min="2" 
                      max="12" 
                      step="1"
                      value={jvmRam}
                      onChange={(e) => {
                        const val = parseInt(e.target.value);
                        setJvmRam(val);
                        if (val % 3 === 0) {
                          addToast(`JVM garbage collectors resized to ${val}GB`, 'info');
                        }
                      }}
                      className="w-full h-1.5 bg-neutral-900 rounded-lg appearance-none cursor-pointer accent-neutral-100"
                    />
                    <div className="flex justify-between text-[9px] text-neutral-600 font-mono mt-1.5 px-0.5">
                      <span>2GB (Lite Vanilla)</span>
                      <span>6GB (Moderate Packs)</span>
                      <span>12GB (Extreme Ultra)</span>
                    </div>
                  </div>

                  <div className="bg-neutral-950/40 p-2.5 rounded-lg border border-neutral-900">
                    <p className="text-[10.5px] text-neutral-400 leading-relaxed font-sans">
                      <span className="text-neutral-300 font-semibold uppercase tracking-wider text-[9px] mr-1">Recommendation:</span>
                      {jvmRam <= 3 && "Minimum limit. Minecraft will run, but dense chunks or custom HD textures might introduce brief frametime spikes."}
                      {jvmRam >= 4 && jvmRam <= 7 && "Sweet spot. Balanced memory allocation. Outstanding performance for typical modloaders, mini-maps, and rendering pipelines."}
                      {jvmRam >= 8 && "Performance focus. Ideal for heavy simulation modpacks, shaders, high render distances, and large server integration clusters."}
                    </p>
                  </div>
                </div>

                {/* Sub-Card 3: Switch Options */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Switch 1: GC Optimizations */}
                  <div className="bg-[#121214]/65 border border-neutral-900 rounded-xl p-3 flex items-center justify-between gap-4">
                    <div className="space-y-0.5">
                      <p className="text-xs font-bold text-neutral-300 flex items-center gap-1">
                        <Zap className="w-3 h-3 text-neutral-400" />
                        ZGC Thread Optimizations
                      </p>
                      <p className="text-[10px] text-neutral-500">Enable ultra-low garbage collection latency.</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={jvmOptimizations} 
                        onChange={() => {
                          setJvmOptimizations(!jvmOptimizations);
                          addToast(`ZGC Garbage Collectors ${!jvmOptimizations ? 'switched ON' : 'switched OFF'}`, 'info');
                          addLog(`Altered launch args: ZGC optimization flags toggled to ${!jvmOptimizations}.`, 'info');
                        }}
                        className="sr-only peer" 
                      />
                      <div className="w-7 h-4 bg-neutral-900 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-neutral-600 after:border-neutral-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-white peer-checked:after:bg-neutral-950"></div>
                    </label>
                  </div>

                  {/* Switch 2: Auto-update checked */}
                  <div className="bg-[#121214]/65 border border-neutral-900 rounded-xl p-3 flex items-center justify-between gap-4">
                    <div className="space-y-0.5">
                      <p className="text-xs font-bold text-neutral-300 flex items-center gap-1">
                        <ShieldCheck className="w-3 h-3 text-neutral-400" />
                        Asset Auto-Updates
                      </p>
                      <p className="text-[10px] text-neutral-500">Check and synchronize dependency versions on load.</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={autoUpdateEnabled} 
                        onChange={() => {
                          setAutoUpdateEnabled(!autoUpdateEnabled);
                          addToast(`Mod dependency auto-updates ${!autoUpdateEnabled ? 'enabled' : 'disabled'}.`, 'info');
                        }}
                        className="sr-only peer" 
                      />
                      <div className="w-7 h-4 bg-neutral-900 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-neutral-600 after:border-neutral-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-white peer-checked:after:bg-neutral-950"></div>
                    </label>
                  </div>
                </div>

                {/* Sub-Card 4: Micro audit list */}
                <div className="bg-[#121214]/65 border border-neutral-900 rounded-xl p-4 space-y-3">
                  <h4 className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">Live Engine Diagnostics Check-List</h4>
                  <div className="divide-y divide-neutral-900 rounded-lg overflow-hidden border border-neutral-900 bg-neutral-950/30">
                    {logs.slice(0, 4).map((log) => (
                      <div key={log.id} className="p-2.5 flex items-start justify-between gap-3 text-[11px] font-mono">
                        <div className="flex gap-1.5">
                          <span className="text-neutral-600 shrink-0">[{log.time}]</span>
                          <span className="text-neutral-400">{log.text}</span>
                        </div>
                        <span className={`text-[8.5px] uppercase tracking-wide font-semibold ${
                          log.type === 'success' ? 'text-neutral-300' :
                          log.type === 'warning' ? 'text-neutral-400' : 'text-neutral-500'
                        }`}>
                          {log.type}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Danger zone actions override */}
                <div className="bg-rose-950/5 border border-red-950/20 rounded-xl p-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shrink-0">
                  <div>
                    <h5 className="text-[11.5px] font-semibold text-rose-300 font-sans">Hard Reset Mod Loader</h5>
                    <p className="text-[10.5px] text-neutral-500 leading-normal font-sans mt-0.5">
                      Flushes your entire local database storage profile and restores official original core listings.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      if (confirm('Are you sure you want to reset all mods to initial default states? This handles unindexing custom assets as well.')) {
                        localStorage.removeItem('minecraft_mods');
                        setMods(initialMods);
                        addToast('Mods list restored to defaults.', 'warning');
                        addLog('Initiated global profile database wipe. Resetting mod assets list.', 'warning');
                      }
                    }}
                    className="px-3 py-1.5 text-[10.5px] font-medium rounded-lg bg-rose-950/30 text-rose-400 hover:bg-rose-950/50 border border-rose-900/40 transition-all active:scale-95 text-center cursor-pointer shrink-0"
                  >
                    Restore Default Manifests
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'diagnostics' && (
              <div className="space-y-4 w-full font-sans animate-fade-in" id="view-diagnostics">
                {/* Header title */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
                      <Sparkles className="w-4.5 h-4.5 text-neutral-400" />
                      Real Integrity Scanner
                    </h1>
                    <p className="text-[11px] text-neutral-500 mt-0.5">
                      Verify bytecode integrity, checksum indexes, and resource leak behaviors in active JAR binaries.
                    </p>
                  </div>
                  <div>
                    <button
                      onClick={runFullScan}
                      disabled={diagnosticRunning}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all active:scale-95 flex items-center gap-1.5 leading-none cursor-pointer ${
                        diagnosticRunning 
                          ? 'bg-neutral-800 text-neutral-500 cursor-not-allowed border border-neutral-700/35' 
                          : 'bg-white hover:bg-neutral-200 text-neutral-950 shadow-md'
                      }`}
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${diagnosticRunning ? 'animate-spin' : ''}`} />
                      <span>{diagnosticRunning ? 'Analyzing...' : 'Scan Active Packages'}</span>
                    </button>
                  </div>
                </div>

                {/* Sub-Card 1: Health Score and Scanner Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {/* Left Column: Health Score Card */}
                  <div className="bg-[#121214]/65 border border-neutral-900 rounded-xl p-4 flex flex-col justify-between items-center text-center space-y-4">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500">System Security Score</span>
                    
                    {/* Glowing shield score circle */}
                    <div className="relative flex items-center justify-center">
                      <div className={`absolute inset-0 rounded-full blur-[20px] opacity-25 transition-all duration-300 ${
                        diagnosticRunning ? 'bg-neutral-850 animate-pulse' : 'bg-neutral-800'
                      }`} />
                      <div className="w-24 h-24 rounded-full bg-neutral-950 border border-neutral-900 flex flex-col items-center justify-center relative z-10">
                        {diagnosticRunning ? (
                          <>
                            <span className="text-xl font-bold font-mono text-neutral-200">{diagnosticProgress}%</span>
                            <span className="text-[9px] text-neutral-500 uppercase tracking-widest font-mono mt-0.5 animate-pulse">Running</span>
                          </>
                        ) : (
                          <>
                            <span className="text-2xl font-bold font-mono text-white">{healthScore}</span>
                            <span className="text-[9px] text-neutral-400 uppercase tracking-widest font-mono mt-0.5">Secure</span>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="w-full space-y-2">
                       {diagnosticRunning ? (
                        <div className="space-y-1">
                          <div className="w-full bg-neutral-950 h-1.5 rounded-full overflow-hidden border border-neutral-900">
                            <div className="bg-white h-full transition-all duration-100" style={{ width: `${diagnosticProgress}%` }}></div>
                          </div>
                          <p className="text-[9.5px] text-neutral-500 font-mono">Analyzing bytecode classes...</p>
                        </div>
                      ) : (
                        <p className="text-[10.5px] text-neutral-400">
                          Profile is completely optimized and secure. Zero anomalies detected.
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Right Column (Double-width Span): Inspection list */}
                  <div className="md:col-span-2 bg-[#121214]/65 border border-neutral-900 rounded-xl p-4 space-y-3">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 block">Inspection target registry</span>
                    
                    <div className="space-y-2">
                      {scanSteps.map((step) => {
                        return (
                          <div key={step.id} className="bg-neutral-950/40 p-2.5 rounded-lg border border-neutral-900 flex items-center justify-between gap-3">
                            <div className="space-y-0.5">
                              <h4 className="text-xs font-semibold text-neutral-200">{step.name}</h4>
                              <p className="text-[10px] text-neutral-500 leading-normal">{step.description}</p>
                            </div>

                            {/* Dynamic state badge */}
                            <div className="shrink-0">
                              {step.status === 'success' && (
                                <span className="px-2 py-0.5 rounded-full bg-neutral-900 text-neutral-300 border border-neutral-800 text-[9px] font-bold uppercase tracking-wider flex items-center gap-1">
                                  <Check className="w-2.5 h-2.5 stroke-[3]" />
                                  Passed
                                </span>
                              )}
                              {step.status === 'running' && (
                                <span className="px-2 py-0.5 rounded-full bg-neutral-900 text-neutral-400 border border-neutral-800 text-[9px] font-bold uppercase tracking-wider flex items-center gap-1 animate-pulse">
                                  <RefreshCw className="w-2.5 h-2.5 animate-spin" />
                                  Scanning
                                </span>
                              )}
                              {step.status === 'idle' && (
                                <span className="px-2 py-0.5 rounded-full bg-neutral-900 text-neutral-500 border border-neutral-800 text-[9px] font-bold uppercase tracking-wider block">
                                  Queued
                                </span>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Sub-Card 2: Repair Toolkit Panel */}
                <div className="bg-[#121214]/65 border border-neutral-900 rounded-xl p-4 space-y-3">
                  <div>
                    <h3 className="text-xs font-bold text-neutral-300 flex items-center gap-1.5 capitalize">
                      <Settings className="w-3.5 h-3.5 text-neutral-500" />
                      Quick Repair & Optimization Utilities
                    </h3>
                    <p className="text-[10px] text-neutral-500 mt-0.5">
                      Address client-side metadata bloat and fix common game launch arguments.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                    {/* Tool 1 */}
                    <button
                      onClick={() => {
                        addToast('Flushed Shader Cache file mapping.', 'success');
                        addLog('Purged 142.4 MB shader cache files indices.', 'success');
                      }}
                      className="p-3 rounded-lg bg-neutral-900/60 border border-neutral-900 hover:bg-neutral-900 hover:border-neutral-800 transition-all text-left space-y-1 active:scale-95 cursor-pointer flex flex-col justify-between"
                    >
                      <h4 className="text-xs font-bold text-neutral-200">Flush Shader Cache</h4>
                      <p className="text-[9.5px] text-neutral-500 leading-normal">Forces local GLSL shader indexes to compile fresh next launch.</p>
                    </button>

                    {/* Tool 2 */}
                    <button
                      onClick={() => {
                        addToast('Launch arguments layout reset to ideal state.', 'success');
                        addLog('Reset and verified core options JSON profiles.', 'success');
                      }}
                      className="p-3 rounded-lg bg-neutral-900/60 border border-neutral-900 hover:bg-neutral-900 hover:border-neutral-800 transition-all text-left space-y-1 active:scale-95 cursor-pointer flex flex-col justify-between"
                    >
                      <h4 className="text-xs font-bold text-neutral-200">Reset Profiles JSON</h4>
                      <p className="text-[9.5px] text-neutral-500 leading-normal">Standardizes memory, directory overrides, and JVM variables.</p>
                    </button>

                    {/* Tool 3 */}
                    <button
                      onClick={() => {
                        addToast('Flushed transient package registries.', 'success');
                        addLog('Purged temporary directories & download queues.', 'info');
                      }}
                      className="p-3 rounded-lg bg-neutral-900/60 border border-neutral-900 hover:bg-neutral-900 hover:border-neutral-800 transition-all text-left space-y-1 active:scale-95 cursor-pointer flex flex-col justify-between"
                    >
                      <h4 className="text-xs font-bold text-neutral-200">Clear Download Cache</h4>
                      <p className="text-[9.5px] text-neutral-500 leading-normal">Cleans corrupted or partial downloads from the launcher directory.</p>
                    </button>
                  </div>
                </div>

                {/* Sub-Card 3: Simulator Console Output */}
                <div className="bg-[#121214]/65 border border-neutral-900 rounded-xl p-4 space-y-3">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 block">Live Diagnostic console output</span>
                  
                  <div className="bg-neutral-950 rounded-lg p-3 border border-neutral-900 font-mono text-[11px] leading-relaxed space-y-1 overflow-x-auto select-all max-h-[160px] overflow-y-auto">
                    {diagnosticRunning ? (
                      <>
                        <p className="text-neutral-500 animate-pulse">{`> [INIT] Bytecode integrity scanning engine. Starting threads...`}</p>
                        {diagnosticProgress > 25 && <p className="text-neutral-400">{`> [INFO] Analysing classes hierarchy: verified 102 classes`}</p>}
                        {diagnosticProgress > 50 && <p className="text-neutral-350">{`✔ [SUCCESS] SHA256 matches verified completely`}</p>}
                        {diagnosticProgress > 75 && <p className="text-neutral-400">{`> [INFO] Resolving overlapping API loaders: no duplicate libraries`}</p>}
                        <p className="text-neutral-250 animate-pulse">{`> [PROGRESS] Scanning directories... ${diagnosticProgress}%`}</p>
                      </>
                    ) : (
                      <>
                        <p className="text-neutral-500">{`> [READY] Real integrity-audits-engine v0.3.4 ready.`}</p>
                        <p className="text-neutral-400">{`Loaded index targets: ${mods.length} mod structures active`}</p>
                        <p className="text-[#eee]">{`Active session identifier: MC-${currentMCVersion}`}</p>
                        <p className="text-neutral-300">{`✔ Verified deep checksum database passes audit constraints.`}</p>
                        <p className="text-neutral-300">{`✔ All sandbox directories declared safe.`}</p>
                        <p className="text-neutral-500">{`> Engine status: SYSTEM OK. Monitor idle.`}</p>
                      </>
                    )}
                  </div>

                  <div className="flex justify-end gap-2 shrink-0">
                    <button
                      onClick={() => setIsCompatibilityReportOpen(true)}
                      className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-300 border border-neutral-800 transition-all active:scale-95 cursor-pointer"
                    >
                      Verify Full Audit Logs
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="space-y-5 max-w-[760px] mx-auto w-full" id="view-settings">
                <div>
                  <h1 className="text-lg md:text-xl font-bold tracking-tight text-white font-sans">
                    Engine Preferences
                  </h1>
                  <p className="text-[11px] text-neutral-500 mt-0.5 font-sans">
                    Configure downlinks, memory overrides, and background telemetry policies.
                  </p>
                </div>

                <div className="bg-[#121214]/60 rounded-xl border border-neutral-900 p-4 space-y-3.5">
                  <div className="space-y-3">
                    <h3 className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">Downlink Configuration</h3>
                    
                    <div>
                      <label className="text-[11.5px] text-neutral-300 font-medium block mb-1">Max Concurrent Threads</label>
                      <select className="w-full bg-neutral-900 border border-neutral-800 rounded-lg text-xs py-1.5 px-2.5 text-neutral-300 focus:outline-none focus:border-neutral-500 font-sans">
                        <option>4 (Recommended Default)</option>
                        <option>8 (High Bandwidth)</option>
                        <option>1 (Throttled/Legacy)</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-[11.5px] text-neutral-300 font-medium block mb-1">Security Validation Mode</label>
                      <select className="w-full bg-neutral-900 border border-neutral-800 rounded-lg text-xs py-1.5 px-2.5 text-neutral-300 focus:outline-none focus:border-neutral-500 font-sans">
                        <option>Strict (Block any unhashed downloads)</option>
                        <option>Standard (Allow metadata matches)</option>
                        <option>Developer (No bounds testing)</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs text-neutral-300 font-medium block mb-1.5">Game Execution Override Path</label>
                      <input 
                        type="text" 
                        readOnly
                        value="~/.minecraft"
                        className="w-full bg-neutral-900/60 border border-neutral-800/80 rounded-xl text-xs py-2 px-3 text-neutral-600 focus:outline-none font-mono cursor-not-allowed"
                      />
                    </div>
                  </div>

                  <div className="pt-4 border-t border-neutral-900 flex justify-end">
                    <button
                      onClick={() => {
                        addToast('Configuration preferences applied.', 'success');
                        addLog('Saved engine configuration files updated.', 'success');
                        setActiveTab('home');
                      }}
                      className="px-4 py-2 text-xs font-semibold rounded-lg bg-white text-neutral-950 hover:bg-neutral-200 transition-all active:scale-95"
                    >
                      Apply Configurations
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Floating Interactive Toast alerts */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 pointer-events-none" id="toast-notifications-container">
        {toasts.map((toast) => (
          <div 
            key={toast.id} 
            className="p-3.5 rounded-xl bg-neutral-900 border border-neutral-850 text-xs shadow-2xl flex items-center gap-2.5 max-w-sm animate-slide-up pointer-events-auto"
            id={`toast-${toast.id}`}
          >
            {toast.type === 'success' ? (
              <span className="w-2 h-2 rounded-full bg-white shrink-0" />
            ) : toast.type === 'warning' ? (
              <span className="w-2 h-2 rounded-full bg-neutral-500 shrink-0" />
            ) : (
              <span className="w-2 h-2 rounded-full bg-neutral-350 shrink-0" />
            )}
            <span className="text-neutral-200 font-sans font-medium">{toast.message}</span>
          </div>
        ))}
      </div>

      {/* Embedded Mod Detail Modal */}
      {selectedDetailMod && (
        <ModDetailsModal
          mod={selectedDetailMod}
          onClose={() => setSelectedDetailMod(null)}
          onDownload={triggerDownload}
        />
      )}

      {/* Index Custom Mod Modal */}
      {isAddModOpen && (
        <AddModModal
          onClose={() => setIsAddModOpen(false)}
          onAddMod={handleAddMod}
          minecraftVersion={currentMCVersion}
        />
      )}

      {/* Compatibility Integrity Reports Drawer Modal */}
      {isCompatibilityReportOpen && (
        <CompatibilityReports
          onClose={() => setIsCompatibilityReportOpen(false)}
          minecraftVersion={currentMCVersion}
          installedMods={mods.filter(m => m.status === 'installed')}
        />
      )}

    </div>
  );
}
