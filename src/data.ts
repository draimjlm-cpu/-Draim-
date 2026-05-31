import { Mod, CompatibilityStatus, UpdateLog } from './types';

export const initialMods: Mod[] = [
  {
    id: 'optifine',
    name: 'OptiFine 1.20.4',
    shortName: 'OF',
    logoType: 'text',
    logoBg: 'bg-neutral-900 border border-neutral-800 shadow-[inset_0_1px_6px_rgba(255,255,255,0.03)]',
    logoTextColor: 'text-neutral-100 font-sans font-bold',
    version: 'v2.0.5',
    minecraftVersion: '1.20.4',
    description: 'Boosts FPS',
    longDescription: 'OptiFine is a Minecraft optimization mod. It allows Minecraft to run faster and look better with full support for HD textures and many configuration options. It is widely regarded as a staple performance tool for high refresh-rate gaming with custom shaders, anti-aliasing, and anisotropic filtering.',
    status: 'idle',
    progress: 0,
    category: 'Performance',
    size: '6.4 MB',
    downloads: '92.4M',
    author: 'sp614x',
  },
  {
    id: 'jei',
    name: 'Just Enough Items',
    shortName: 'JEI',
    logoType: 'icon',
    logoBg: 'bg-neutral-900 border border-neutral-800 shadow-[inset_0_1px_6px_rgba(255,255,255,0.03)]',
    logoTextColor: 'text-white font-bold',
    logoIconName: 'FolderDown',
    version: 'v11.2.3',
    minecraftVersion: '1.20.4',
    description: 'View recipes',
    longDescription: 'Just Enough Items (JEI) is a robust item and recipe viewing mod for Minecraft, built from the ground up for stability and performance. It allows you to search for any block or item and check its exact assembly recipes, brewing stands recipes, or industrial usages in survival mode.',
    status: 'installed',
    progress: 100,
    category: 'UI & HUD',
    size: '2.8 MB',
    downloads: '141.2M',
    author: 'mezz',
  },
  {
    id: 'create',
    name: 'Create',
    shortName: 'CR',
    logoType: 'icon',
    logoBg: 'bg-neutral-900 border border-neutral-800 shadow-[inset_0_1px_6px_rgba(255,255,255,0.03)]',
    logoTextColor: 'text-white font-bold',
    logoIconName: 'Cog',
    version: 'v0.6.0',
    minecraftVersion: '1.20.4',
    description: 'Mechanical power',
    longDescription: 'Create is an outstanding tech mod adding aesthetic automation blocks and mechanical tools. Features rotational kinetic generation, shafts, gears, belts, water wheels, pistons, and fully interactive physics-driven item transit networks that feel completely integrated into the vanilla aesthetic.',
    status: 'idle',
    progress: 0,
    category: 'Automation',
    size: '24.1 MB',
    downloads: '48.9M',
    author: 'simibubi',
  },
  {
    id: 'sodium',
    name: 'Sodium',
    shortName: 'SD',
    logoType: 'text',
    logoBg: 'bg-neutral-900 border border-neutral-800 shadow-[inset_0_1px_6px_rgba(255,255,255,0.03)]',
    logoTextColor: 'text-neutral-100 font-mono font-bold',
    version: 'v0.5.8',
    minecraftVersion: '1.20.4',
    description: 'Modern rendering engine',
    longDescription: 'Sodium is a modern, open-source rendering engine replacement for Minecraft clients which greatly improves frame rates, reduces micro-stutter, and fixes visual graphical bugs in chunk rendering. Highly compatible with modern hardware and architectures.',
    status: 'idle',
    progress: 0,
    category: 'Performance',
    size: '1.9 MB',
    downloads: '65.2M',
    author: 'CaffeineMC',
  },
  {
    id: 'journeymap',
    name: 'JourneyMap',
    shortName: 'JM',
    logoType: 'icon',
    logoBg: 'bg-neutral-900 border border-neutral-800 shadow-[inset_0_1px_6px_rgba(255,255,255,0.03)]',
    logoTextColor: 'text-neutral-200',
    logoIconName: 'Map',
    version: 'v5.9.18',
    minecraftVersion: '1.20.4',
    description: 'Real-time mapping',
    longDescription: 'JourneyMap is an interactive map mod that renders your Minecraft world in real-time as you explore. You can view the map in-game as a minimap, full-screen map, or even in an external web browser! Automatically charts structures, caves, terrain, biomes, and entities.',
    status: 'idle',
    progress: 0,
    category: 'UI & HUD',
    size: '8.3 MB',
    downloads: '78.5M',
    author: 'techbrew',
  },
  {
    id: 'worldedit',
    name: 'WorldEdit',
    shortName: 'WE',
    logoType: 'icon',
    logoBg: 'bg-neutral-900 border border-neutral-800 shadow-[inset_0_1px_6px_rgba(255,255,255,0.03)]',
    logoTextColor: 'text-neutral-200',
    logoIconName: 'Construction',
    version: 'v7.3.0',
    minecraftVersion: '1.20.4',
    description: 'Advanced map editor',
    longDescription: 'WorldEdit is an extremely powerful in-game Minecraft map editor. Use commands or the iconic wooden wand tool to generate, copy, paste, deform, or repaint vast areas of block structures rapidly. Essential for massive builder creations and server configurations.',
    status: 'idle',
    progress: 0,
    category: 'Utility',
    size: '4.7 MB',
    downloads: '110.4M',
    author: 'EngineHub',
  }
];

export const initialCompatibility: CompatibilityStatus = {
  minecraftVersion: '1.20.4',
  isLatest: true,
  realVersion: '0.3.4',
  isStable: true,
  securityReportStatus: 'secure',
  lastScanDate: '2026-05-30',
};

export const updateHistory: UpdateLog[] = [
  {
    version: 'v0.3.5',
    isLatest: true,
    date: 'May 28',
    bullets: [
      'Fixed mod conflicts, improved download speeds',
      'Optimized file scanning routines for rapid launches',
      'Resolved occasional background installation pauses'
    ]
  },
  {
    version: 'v0.3.4',
    isLatest: false,
    date: 'May 25',
    bullets: [
      'Added new mod filter options to secondary explore drawer',
      'Improved memory bandwidth with clean local database caching',
      'Updated security hash lists to protect index entries'
    ]
  },
  {
    version: 'v0.3.3',
    isLatest: false,
    date: 'May 12',
    bullets: [
      'Enhanced diagnostic checks for vanilla profiles',
      'Fixed layout offset on multi-density monitor screens'
    ]
  }
];

export const allMCVersions = ['1.20.4', '1.20.1', '1.19.4', '1.18.2', '1.17.1'];
export const categories = ['All', 'Performance', 'UI & HUD', 'Automation', 'Content', 'Utility'];
