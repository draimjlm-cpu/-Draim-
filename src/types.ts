/**
 * Types and Interfaces for Real Minecraft Mod Downloader Hub
 */

export interface Mod {
  id: string;
  name: string;
  shortName: string; // Dynamic short badge name (e.g., "OF", "JEI", "CR")
  logoType: 'text' | 'icon';
  logoBg: string; // Tailwind background color or custom hex (e.g., bg-red-900/40)
  logoTextColor: string; // Tailwind text color
  logoIconName?: string; // Lucide icon identifier
  version: string;
  minecraftVersion: string;
  description: string;
  longDescription: string;
  status: 'idle' | 'downloading' | 'installing' | 'installed';
  progress: number;
  category: 'Performance' | 'UI & HUD' | 'Automation' | 'Content' | 'Utility';
  size: string;
  downloads: string;
  author: string;
}

export interface CompatibilityStatus {
  minecraftVersion: string;
  isLatest: boolean;
  realVersion: string;
  isStable: boolean;
  securityReportStatus: 'secure' | 'warning' | 'scanning';
  lastScanDate: string;
}

export interface UpdateLog {
  version: string;
  isLatest: boolean;
  date: string;
  bullets: string[];
}
