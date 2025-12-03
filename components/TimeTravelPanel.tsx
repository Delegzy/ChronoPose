import React, { useState } from 'react';
import { HistoricalEra } from '../types';
import Button from './Button';

interface TimeTravelPanelProps {
  onTravel: (prompt: string) => void;
  isProcessing: boolean;
}

const ERAS: HistoricalEra[] = [
  {
    id: '1920s',
    name: 'Roaring 20s',
    description: 'Jazz, flappers, and Art Deco glamour.',
    promptModifier: 'Transform this photo into a vintage 1920s black and white photograph. Make the person wear authentic 1920s fashion like a flapper dress or a pinstripe suit, in a jazz club setting.',
    image: 'https://picsum.photos/seed/1920/400/200'
  },
  {
    id: 'cyberpunk',
    name: 'Cyberpunk 2077',
    description: 'Neon lights and futuristic tech.',
    promptModifier: 'Transform this photo into a futuristic cyberpunk character. Add neon lights, cybernetic enhancements, and a high-tech city background. Maintain the facial features.',
    image: 'https://picsum.photos/seed/cyber/400/200'
  },
  {
    id: 'victorian',
    name: 'Victorian Era',
    description: 'Elegance of the late 19th century.',
    promptModifier: 'Transform this photo into a victorian era oil painting. The person should be wearing formal victorian aristocratic clothing. Background is a library or garden.',
    image: 'https://picsum.photos/seed/victorian/400/200'
  },
  {
    id: 'roman',
    name: 'Ancient Rome',
    description: 'Togas and marble columns.',
    promptModifier: 'Transform this photo into an ancient Roman setting. The person should be wearing a toga or gladiator armor. Background features marble columns and the coliseum.',
    image: 'https://picsum.photos/seed/roman/400/200'
  },
  {
    id: 'western',
    name: 'Wild West',
    description: 'Cowboys and saloons.',
    promptModifier: 'Transform this photo into a sepia-toned wild west photograph. The person should wear cowboy hat, leather vest. Background is a dusty saloon or desert.',
    image: 'https://picsum.photos/seed/western/400/200'
  },
  {
    id: 'egypt',
    name: 'Ancient Egypt',
    description: 'Pharaohs and pyramids.',
    promptModifier: 'Transform this photo to Ancient Egypt. The person looks like royalty with gold jewelry. Background includes pyramids and hieroglyphs.',
    image: 'https://picsum.photos/seed/egypt/400/200'
  }
];

const TimeTravelPanel: React.FC<TimeTravelPanelProps> = ({ onTravel, isProcessing }) => {
  const [selectedEra, setSelectedEra] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-slate-100">Select Your Destination</h2>
        <p className="text-slate-400 mt-2">Where (or when) do you want to go today?</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {ERAS.map((era) => (
          <div 
            key={era.id}
            onClick={() => setSelectedEra(era.id)}
            className={`cursor-pointer group relative rounded-xl overflow-hidden border-2 transition-all duration-300 ${
              selectedEra === era.id 
                ? 'border-gold-accent scale-[1.02] shadow-[0_0_20px_rgba(251,191,36,0.3)]' 
                : 'border-transparent hover:border-slate-600 bg-cosmic-light'
            }`}
          >
            <div className="h-32 overflow-hidden">
               <img src={era.image} alt={era.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
               <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            </div>
            <div className="p-4 relative">
              <h3 className={`font-bold text-lg ${selectedEra === era.id ? 'text-gold-accent' : 'text-slate-200'}`}>{era.name}</h3>
              <p className="text-sm text-slate-400 mt-1">{era.description}</p>
            </div>
            
            {selectedEra === era.id && (
               <div className="absolute top-2 right-2 bg-gold-accent text-black rounded-full p-1">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                   <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                 </svg>
               </div>
            )}
          </div>
        ))}
      </div>

      <div className="sticky bottom-4 z-10 flex justify-center pt-4">
        <Button 
          onClick={() => {
            const era = ERAS.find(e => e.id === selectedEra);
            if (era) onTravel(era.promptModifier);
          }}
          disabled={!selectedEra}
          isLoading={isProcessing}
          className="w-full md:w-auto min-w-[200px] text-lg py-3 shadow-xl shadow-black/50"
        >
          {isProcessing ? 'Traveling through time...' : 'Start Time Travel'}
        </Button>
      </div>
    </div>
  );
};

export default TimeTravelPanel;