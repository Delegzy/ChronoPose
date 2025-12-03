import React from 'react';
import Button from './Button';

interface AnalysisPanelProps {
  onAnalyze: () => void;
  analysisResult: string | null;
  isProcessing: boolean;
}

const AnalysisPanel: React.FC<AnalysisPanelProps> = ({ onAnalyze, analysisResult, isProcessing }) => {
  return (
    <div className="space-y-6 max-w-3xl mx-auto h-full flex flex-col">
      <div className="text-center shrink-0">
        <h2 className="text-2xl font-bold text-slate-100">Image Analysis</h2>
        <p className="text-slate-400 mt-2">Get detailed insights about your photo using Gemini Pro.</p>
      </div>

      <div className="flex justify-center shrink-0">
         <Button 
            onClick={onAnalyze}
            isLoading={isProcessing}
            disabled={isProcessing}
            variant="secondary"
            className="bg-indigo-900/40 border-indigo-500/50 hover:bg-indigo-900/60 text-indigo-100"
          >
            {isProcessing ? 'Analyzing...' : 'Analyze Image'}
          </Button>
      </div>

      {analysisResult && (
        <div className="bg-cosmic-light/80 p-6 rounded-2xl border border-slate-700 shadow-xl overflow-y-auto grow custom-scrollbar animate-fade-in-up">
          <h3 className="text-gold-accent font-semibold mb-4 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            Analysis Result
          </h3>
          <div className="prose prose-invert prose-sm max-w-none text-slate-300 leading-relaxed whitespace-pre-wrap">
            {analysisResult}
          </div>
        </div>
      )}
    </div>
  );
};

export default AnalysisPanel;