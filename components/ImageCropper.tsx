import React, { useState, useCallback } from 'react';
import Cropper from 'react-easy-crop';
import { getCroppedImg, PixelCrop } from '../utils/canvasUtils';
import Button from './Button';

interface ImageCropperProps {
  image: string;
  onCropComplete: (croppedBase64: string) => void;
  onCancel: () => void;
}

// Type definition for the crop area from react-easy-crop
interface Area {
  width: number;
  height: number;
  x: number;
  y: number;
}

const ImageCropper: React.FC<ImageCropperProps> = ({ image, onCropComplete, onCancel }) => {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<PixelCrop | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const onCropChange = (crop: { x: number; y: number }) => {
    setCrop(crop);
  };

  const onCropCompleteHandler = useCallback((croppedArea: Area, croppedAreaPixels: Area) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  const handleSave = async () => {
    if (!croppedAreaPixels) return;
    setIsProcessing(true);
    try {
      const croppedImage = await getCroppedImg(image, croppedAreaPixels);
      onCropComplete(croppedImage);
    } catch (e) {
      console.error(e);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md p-4 animate-fade-in">
      <div className="bg-cosmic-light w-full max-w-4xl h-[80vh] rounded-2xl flex flex-col overflow-hidden border border-slate-700 shadow-2xl relative">
         <div className="relative flex-1 bg-slate-900 overflow-hidden">
            <Cropper
              image={image}
              crop={crop}
              zoom={zoom}
              aspect={undefined} // Free aspect ratio
              onCropChange={onCropChange}
              onCropComplete={onCropCompleteHandler}
              onZoomChange={setZoom}
              classes={{
                containerClassName: 'bg-slate-900',
              }}
            />
         </div>
         
         <div className="p-6 bg-cosmic-light border-t border-slate-700 flex flex-col sm:flex-row items-center gap-6 justify-between z-10">
             <div className="flex items-center gap-4 w-full sm:w-auto flex-1 max-w-sm">
               <span className="text-slate-400 text-sm font-medium">Zoom</span>
               <input
                 type="range"
                 value={zoom}
                 min={1}
                 max={3}
                 step={0.1}
                 aria-labelledby="Zoom"
                 onChange={(e) => setZoom(Number(e.target.value))}
                 className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-gold-accent hover:accent-gold-hover transition-all"
               />
             </div>
             
             <div className="flex gap-3 w-full sm:w-auto justify-end">
                <Button variant="secondary" onClick={onCancel} disabled={isProcessing}>
                  Cancel
                </Button>
                <Button onClick={handleSave} isLoading={isProcessing}>
                  Apply Crop
                </Button>
             </div>
         </div>
      </div>
    </div>
  );
};

export default ImageCropper;