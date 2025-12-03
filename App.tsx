
import React, { useState } from 'react';
import ImageUploader from './components/ImageUploader';
import ImageCropper from './components/ImageCropper';
import CompareModal from './components/CompareModal';
import TimeTravelPanel from './components/TimeTravelPanel';
import MagicEditPanel from './components/MagicEditPanel';
import AnalysisPanel from './components/AnalysisPanel';
import Button from './components/Button';
import { generateImageEdit, analyzeImageContent } from './services/geminiService';
import { AppMode } from './types';

const App: React.FC = () => {
  const [currentImage, setCurrentImage] = useState<string | null>(null);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<string | null>(null);
  const [mode, setMode] = useState<AppMode>(AppMode.TIME_TRAVEL);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isCropping, setIsCropping] = useState(false);
  const [isComparing, setIsComparing] = useState(false);

  const handleImageSelected = (base64: string) => {
    setCurrentImage(base64);
    setResultImage(null);
    setAnalysisResult(null);
    setError(null);
    // Optionally auto-open cropper on new image upload
    // setIsCropping(true); 
  };

  const handleCropComplete = (croppedBase64: string) => {
    setCurrentImage(croppedBase64);
    setIsCropping(false);
    // Clear results as the source image has changed
    setResultImage(null);
    setAnalysisResult(null);
  };

  const handleProcessing = async (action: () => Promise<void>) => {
    setIsProcessing(true);
    setError(null);
    try {
      await action();
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleTimeTravel = (promptModifier: string) => {
    if (!currentImage) return;
    handleProcessing(async () => {
      const result = await generateImageEdit(currentImage, promptModifier);
      setResultImage(result);
    });
  };

  const handleMagicEdit = (prompt: string) => {
    if (!currentImage) return;
    handleProcessing(async () => {
      const result = await generateImageEdit(currentImage, prompt);
      setResultImage(result);
    });
  };

  const handleAnalyze = () => {
    if (!currentImage) return;
    handleProcessing(async () => {
      const result = await analyzeImageContent(currentImage);
      setAnalysisResult(result);
    });
  };

  const downloadImage = (dataUrl: string) => {
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `chronopose-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-cosmic-dark text-slate-200 font-sans selection:bg-gold-accent selection:text-black">
      {/* Header */}
      <header className="bg-cosmic-light/80 backdrop-blur-lg border-b border-slate-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-gold-accent to-orange-600 rounded-lg flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
              </svg>
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
              ChronoPose
            </h1>
          </div>
          
          <div className="flex items-center gap-4 text-xs sm:text-sm text-slate-400">
             <span className="hidden sm:inline">Powered by Gemini</span>
             <div className="h-4 w-px bg-slate-700"></div>
             <a href="#" onClick={() => {setCurrentImage(null); setResultImage(null);}} className="hover:text-gold-accent transition-colors">Reset</a>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Cropping Modal */}
        {isCropping && currentImage && (
          <ImageCropper 
            image={currentImage} 
            onCropComplete={handleCropComplete} 
            onCancel={() => setIsCropping(false)} 
          />
        )}

        {/* Compare Modal */}
        {isComparing && currentImage && resultImage && (
          <CompareModal
            beforeImage={currentImage}
            afterImage={resultImage}
            onClose={() => setIsComparing(false)}
          />
        )}

        {/* Top Section: Upload and Result Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Source Image */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
               <h2 className="font-semibold text-slate-300">Original</h2>
               {currentImage && <span className="text-xs text-slate-500 bg-slate-800 px-2 py-1 rounded">Source</span>}
            </div>
            <ImageUploader 
              onImageSelected={handleImageSelected} 
              currentImage={currentImage} 
              onCropClick={() => setIsCropping(true)}
            />
          </div>

          {/* Result Image */}
          <div className="space-y-4">
             <div className="flex items-center justify-between">
               <h2 className="font-semibold text-slate-300">Result</h2>
               {resultImage && (
                 <div className="flex gap-2">
                   <button 
                      onClick={() => setIsComparing(true)} 
                      className="text-xs text-slate-300 hover:text-white hover:bg-slate-700 px-3 py-1 rounded-full transition-colors flex items-center gap-1 border border-slate-600"
                   >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                      </svg>
                      Compare
                   </button>
                   <button onClick={() => downloadImage(resultImage)} className="text-xs text-gold-accent hover:underline flex items-center gap-1 px-2 py-1">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                      Download
                   </button>
                 </div>
               )}
            </div>
            <div className={`
              h-full min-h-[300px] rounded-xl border-2 border-dashed flex items-center justify-center relative overflow-hidden bg-cosmic-light/30
              ${resultImage ? 'border-transparent' : 'border-slate-700'}
            `}>
              {resultImage ? (
                <img src={resultImage} alt="Generated result" className="w-full h-auto max-h-[500px] object-contain animate-fade-in" />
              ) : isProcessing ? (
                <div className="flex flex-col items-center gap-4">
                  <div className="w-12 h-12 border-4 border-gold-accent border-t-transparent rounded-full animate-spin"></div>
                  <p className="text-gold-accent animate-pulse font-medium">Gemini is dreaming...</p>
                </div>
              ) : (
                <p className="text-slate-500 text-sm">Generated image will appear here</p>
              )}
            </div>
          </div>
        </div>

        {error && (
          <div className="mb-8 p-4 bg-red-900/20 border border-red-500/50 rounded-lg text-red-200 text-center text-sm">
            {error}
          </div>
        )}

        {/* Controls Section */}
        {currentImage && (
          <div className="animate-slide-up">
            {/* Tabs */}
            <div className="flex justify-center mb-8">
              <div className="bg-cosmic-light p-1 rounded-full border border-slate-700 inline-flex">
                {[
                  { id: AppMode.TIME_TRAVEL, label: 'Time Travel', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
                  { id: AppMode.MAGIC_EDIT, label: 'Magic Edit', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
                  { id: AppMode.ANALYZE, label: 'Analyze', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setMode(tab.id)}
                    className={`
                      px-6 py-2 rounded-full text-sm font-medium flex items-center gap-2 transition-all duration-200
                      ${mode === tab.id 
                        ? 'bg-slate-700 text-white shadow-md' 
                        : 'text-slate-400 hover:text-white hover:bg-slate-800'
                      }
                    `}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={tab.icon} />
                    </svg>
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Tab Content */}
            <div className="bg-slate-800/20 rounded-3xl p-6 sm:p-8 border border-white/5 min-h-[400px]">
              {mode === AppMode.TIME_TRAVEL && (
                <TimeTravelPanel onTravel={handleTimeTravel} isProcessing={isProcessing} />
              )}
              {mode === AppMode.MAGIC_EDIT && (
                <MagicEditPanel onEdit={handleMagicEdit} isProcessing={isProcessing} />
              )}
              {mode === AppMode.ANALYZE && (
                <AnalysisPanel onAnalyze={handleAnalyze} analysisResult={analysisResult} isProcessing={isProcessing} />
              )}
            </div>
          </div>
        )}
        
        {!currentImage && (
          <div className="text-center py-12 text-slate-500">
             <p>Upload a photo above to unlock the Time Machine.</p>
          </div>
        )}
      </main>
      
      <footer className="border-t border-slate-800 mt-12 py-8 text-center text-slate-500 text-sm">
        <p>&copy; {new Date().getFullYear()} ChronoPose. Built with Gemini 2.5 & 3.0 Pro.</p>
      </footer>
    </div>
  );
};

export default App;
