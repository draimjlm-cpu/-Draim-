import React, { useState } from 'react';
import { Mod } from '../types';
import { X, Plus, Sparkles, Tag, Layers, HelpCircle } from 'lucide-react';

interface AddModModalProps {
  onClose: () => void;
  onAddMod: (mod: Omit<Mod, 'status' | 'progress'>) => void;
  minecraftVersion: string;
}

export const AddModModal: React.FC<AddModModalProps> = ({ onClose, onAddMod, minecraftVersion }) => {
  const [name, setName] = useState('');
  const [shortName, setShortName] = useState('');
  const [description, setDescription] = useState('');
  const [longDescription, setLongDescription] = useState('');
  const [category, setCategory] = useState<'Performance' | 'UI & HUD' | 'Automation' | 'Content' | 'Utility'>('Utility');
  const [size, setSize] = useState('3.5 MB');
  const [author, setAuthor] = useState('');
  const [logoTheme, setLogoTheme] = useState<'red' | 'green' | 'amber' | 'blue' | 'indigo' | 'cyan'>('blue');

  const getLogoColors = (theme: string) => {
    switch (theme) {
      case 'red':
        return {
          bg: 'bg-neutral-800 border border-neutral-700 shadow-[inset_0_1px_6px_rgba(255,255,255,0.03)]',
          text: 'text-neutral-150 font-bold',
        };
      case 'green':
        return {
          bg: 'bg-white border border-neutral-250 shadow-sm',
          text: 'text-neutral-950 font-bold',
        };
      case 'amber':
        return {
          bg: 'bg-neutral-900 border border-neutral-800 shadow-[inset_0_1px_6px_rgba(255,255,255,0.03)]',
          text: 'text-neutral-200 font-bold',
        };
      case 'indigo':
        return {
          bg: 'bg-neutral-950 border border-neutral-900 shadow-[inset_0_1px_6px_rgba(255,255,255,0.02)]',
          text: 'text-neutral-300 font-bold',
        };
      case 'cyan':
        return {
          bg: 'bg-[#0f0f11] border border-dashed border-neutral-800',
          text: 'text-neutral-400 font-bold',
        };
      case 'blue':
      default:
        return {
          bg: 'bg-neutral-900 border border-neutral-800 shadow-sm',
          text: 'text-white font-bold',
        };
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !shortName || !description) return;

    const colors = getLogoColors(logoTheme);

    onAddMod({
      id: `custom-${Date.now()}`,
      name,
      shortName: shortName.toUpperCase().slice(0, 3),
      logoType: 'text',
      logoBg: colors.bg,
      logoTextColor: colors.text,
      version: 'v1.0.0',
      minecraftVersion,
      description,
      longDescription: longDescription || `${name} is a custom utility mod optimized to run with native client systems.`,
      category,
      size: size || '2.4 MB',
      downloads: '100+',
      author: author || 'Self',
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-fade-in" id="add-mod-modal-overlay">
      <div className="w-full max-w-md bg-[#0e0e10] border border-neutral-800 rounded-2xl p-6 md:p-8 relative shadow-2xl overflow-y-auto max-h-[90vh]" id="add-mod-modal-body">
        
        {/* Close */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-neutral-500 hover:text-white hover:bg-neutral-800 transition-all"
          id="close-add-mod-modal-btn"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2 mb-6">
          <Layers className="w-5 h-5 text-neutral-400" />
          <h2 className="text-lg font-bold text-neutral-100 font-sans">Index Custom Client Mod</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-neutral-400 mb-1">Mod Name</label>
            <input 
              type="text" 
              required
              placeholder="e.g., Sodium Extra, Minimap"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (e.target.value && !shortName) {
                  // Pre-fill initials
                  setShortName(e.target.value.split(' ').map(w => w[0]).join('').slice(0, 3));
                }
              }}
              className="w-full px-3.5 py-2 text-sm bg-neutral-900 border border-neutral-800 rounded-xl text-white focus:outline-none focus:border-neutral-500 font-sans transition-colors placeholder:text-neutral-600"
              id="input-mod-name"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-neutral-400 mb-1">Grid Badge (Initials)</label>
              <input 
                type="text" 
                required
                maxLength={3}
                placeholder="e.g., SE"
                value={shortName}
                onChange={(e) => setShortName(e.target.value)}
                className="w-full px-3.5 py-2 text-sm bg-neutral-900 border border-neutral-800 rounded-xl text-white focus:outline-none focus:border-neutral-500 font-sans uppercase text-center font-bold tracking-wider transition-colors placeholder:text-neutral-600"
                id="input-mod-short-name"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-neutral-400 mb-1">Asset Size</label>
              <input 
                type="text" 
                placeholder="e.g., 2.5 MB"
                value={size}
                onChange={(e) => setSize(e.target.value)}
                className="w-full px-3.5 py-2 text-sm bg-neutral-900 border border-neutral-800 rounded-xl text-white focus:outline-none focus:border-neutral-500 font-sans transition-colors placeholder:text-neutral-600"
                id="input-mod-size"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-neutral-400 mb-1">Visual Theme Accent</label>
            <div className="flex gap-2.5 mt-1 bg-neutral-900 p-2.5 rounded-xl border border-neutral-850 flex-wrap">
              {(['red', 'green', 'amber', 'blue', 'indigo', 'cyan'] as const).map((col) => (
                <button
                  key={col}
                  type="button"
                  onClick={() => setLogoTheme(col)}
                  className={`w-6 h-6 rounded-full border-2 transition-all ${
                    col === 'red' ? 'bg-neutral-800 border-neutral-700' :
                    col === 'green' ? 'bg-white border-neutral-300' :
                    col === 'amber' ? 'bg-neutral-600 border-neutral-500' :
                    col === 'blue' ? 'bg-neutral-400 border-neutral-300' :
                    col === 'indigo' ? 'bg-neutral-950 border-neutral-800' : 'bg-[#0f0f11] border-neutral-800'
                  } ${logoTheme === col ? 'border-white scale-110 shadow-md' : 'border-transparent opacity-50 hover:opacity-100'}`}
                  id={`btn-color-pick-${col}`}
                />
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-neutral-400 mb-1">Author Name (Optional)</label>
            <input 
              type="text" 
              placeholder="e.g., Minecraft Dev"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="w-full px-3.5 py-2 text-sm bg-neutral-900 border border-neutral-800 rounded-xl text-white focus:outline-none focus:border-neutral-500 font-sans transition-colors placeholder:text-neutral-600"
              id="input-mod-author"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-neutral-400 mb-1">Short Description (Hover Info)</label>
            <input 
              type="text" 
              required
              placeholder="e.g., Enhances lighting behaviors"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3.5 py-2 text-sm bg-neutral-900 border border-neutral-800 rounded-xl text-white focus:outline-none focus:border-neutral-500 font-sans transition-colors placeholder:text-neutral-600"
              id="input-mod-description"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-neutral-400 mb-1">Detailed Description (Optional)</label>
            <textarea 
              placeholder="Explain how this custom mod integrates and handles internal components..."
              value={longDescription}
              onChange={(e) => setLongDescription(e.target.value)}
              rows={3}
              className="w-full px-3.5 py-2 text-sm bg-neutral-900 border border-neutral-800 rounded-xl text-white focus:outline-none focus:border-neutral-500 font-sans resize-none transition-colors placeholder:text-neutral-600"
              id="input-mod-long-description"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-neutral-400 mb-1">Deployment Class</label>
            <div className="grid grid-cols-3 gap-1.5 p-1 bg-neutral-900 rounded-xl border border-neutral-800">
              {(['Performance', 'UI & HUD', 'Utility'] as const).map((catName) => (
                <button
                  key={catName}
                  type="button"
                  onClick={() => setCategory(catName)}
                  className={`px-2 py-1.5 text-[11px] font-semibold rounded-lg transition-all ${
                    category === catName ? 'bg-neutral-800 text-white shadow-md' : 'text-neutral-500 hover:text-neutral-300'
                  }`}
                  id={`btn-cat-select-${catName}`}
                >
                  {catName}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-3">
            <button
              type="submit"
              className="w-full py-2.5 text-xs font-bold uppercase tracking-wider text-neutral-950 bg-white hover:bg-neutral-200 rounded-xl transition-all shadow-lg active:scale-95 flex items-center justify-center gap-1.5"
              id="submit-add-mod"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              <span>Index Mod Asset</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
