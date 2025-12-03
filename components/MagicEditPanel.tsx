import React, { useState } from 'react';
import Button from './Button';

interface MagicEditPanelProps {
  onEdit: (prompt: string) => void;
  isProcessing: boolean;
}

const MagicEditPanel: React.FC<MagicEditPanelProps> = ({ onEdit, isProcessing }) => {
  const [prompt, setPrompt] = useState('');

  const suggestions = [
    "Turn me into a 3D Pixar character",
    "Add a superhero cape and mask",
    "Make it look like a pencil sketch",
    "Change the background to Mars",
    "Add neon glowing glasses"
  ];

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-slate-100">Magic Edit</h2>
        <p className="text-slate-400 mt-2">Describe how you want to change the image.</p>
      </div>

      <div className="bg-cosmic-light p-6 rounded-2xl border border-slate-700 shadow-xl">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="E.g., 'Make the background a tropical beach' or 'Give me a wizard hat'"
          className="w-full bg-slate-900/50 border border-slate-600 rounded-xl p-4 text-slate-200 focus:border-gold-accent focus:ring-1 focus:ring-gold-accent outline-none transition-all resize-none h-32"
        />
        
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold w-full">Try these:</span>
          {suggestions.map((s, idx) => (
            <button
              key={idx}
              onClick={() => setPrompt(s)}
              className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded-full transition-colors border border-slate-700"
            >
              {s}
            </button>
          ))}
        </div>

        <div className="mt-6 flex justify-end">
          <Button 
            onClick={() => onEdit(prompt)}
            disabled={!prompt.trim()}
            isLoading={isProcessing}
            className="w-full md:w-auto"
          >
             {isProcessing ? 'Casting Spell...' : 'Generate Edit'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default MagicEditPanel;