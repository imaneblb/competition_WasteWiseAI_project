import { Camera, Upload, X } from "lucide-react";
import { useState, useRef } from "react";

interface ImageUploadProps {
  onImageSelected: (file: File, dataUrl: string) => void;
  preview: string | null;
  onClear: () => void;
}

const ImageUpload = ({ onImageSelected, preview, onClear }: ImageUploadProps) => {
  const [dragActive, setDragActive] = useState(false);
  const [showCameraModal, setShowCameraModal] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const handleFile = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onImageSelected(file, reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      handleFile(file);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  // Open BACK camera (environment facing)
  const handleCameraClick = async () => {
    setShowCameraModal(true);
    try {
      // Use { video: { facingMode: "environment" } } to force back camera
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { exact: "environment" } }
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
    } catch (error) {
      console.error("Back camera error:", error);
      // Fallback: try to get any camera if back camera fails
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play();
        }
      } catch (fallbackError) {
        console.error("Camera error:", fallbackError);
        alert("Cannot access camera. Please check permissions or use file upload instead.");
        setShowCameraModal(false);
      }
    }
  };

  // Take photo from camera
  const takePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      if (context) {
        canvasRef.current.width = videoRef.current.videoWidth;
        canvasRef.current.height = videoRef.current.videoHeight;
        context.drawImage(videoRef.current, 0, 0);
        
        canvasRef.current.toBlob((blob) => {
          if (blob) {
            const file = new File([blob], "camera-photo.jpg", { type: "image/jpeg" });
            const reader = new FileReader();
            reader.onloadend = () => {
              onImageSelected(file, reader.result as string);
            };
            reader.readAsDataURL(file);
          }
        }, "image/jpeg", 0.9);
        
        // Close camera
        closeCamera();
      }
    }
  };

  // Close camera
  const closeCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setShowCameraModal(false);
  };

  if (preview) {
    return (
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
        <div className="relative">
          <img 
            src={preview} 
            alt="Preview" 
            className="w-full max-h-64 object-contain rounded-xl mx-auto"
          />
          <button
            onClick={onClear}
            className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1.5 hover:bg-red-600 transition-colors shadow-lg"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <p className="text-center text-sm text-gray-500 mt-3">Image ready for analysis</p>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-3">
        {/* Drag and drop area */}
        <div
          className={`relative border-2 border-dashed rounded-2xl p-8 text-center transition-all cursor-pointer
            ${dragActive ? 'border-green-500 bg-green-50' : 'border-gray-300 bg-gray-50 hover:bg-gray-100'}`}
          onClick={handleUploadClick}
          onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
          onDragLeave={() => setDragActive(false)}
          onDrop={handleDrop}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => e.target.files && handleFile(e.target.files[0])}
          />
          
          <Upload className="h-12 w-12 mx-auto text-gray-400 mb-3" />
          <p className="text-gray-600 font-medium">Upload or Capture Waste Image to Analyze</p>
          <p className="text-gray-400 text-sm mt-2">Click to browse • JPG, PNG (max 5MB)</p>
        </div>

        {/* Camera button - Back Camera */}
        <button
          onClick={handleCameraClick}
          className="w-full bg-gradient-to-r from-gray-800 to-gray-900 text-white rounded-xl py-3 flex items-center justify-center gap-2 hover:from-gray-700 hover:to-gray-800 transition-all"
        >
          <Camera className="h-5 w-5" />
          Use Camera 
        </button>
      </div>

      {/* Camera Modal */}
      {showCameraModal && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden">
            <div className="p-4 bg-gray-900 flex justify-between items-center">
              <h3 className="text-white font-semibold">Take a Photo</h3>
              <button onClick={closeCamera} className="text-white text-2xl">&times;</button>
            </div>
            <div className="p-4">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                className="w-full rounded-lg bg-black"
                style={{ maxHeight: "400px" }}
              />
              <canvas ref={canvasRef} className="hidden" />
            </div>
            <div className="p-4 flex gap-3">
              <button
                onClick={takePhoto}
                className="flex-1 bg-green-600 text-white rounded-xl py-3 font-semibold hover:bg-green-700 transition-colors"
              >
                📸 Take Photo
              </button>
              <button
                onClick={closeCamera}
                className="flex-1 bg-gray-200 text-gray-800 rounded-xl py-3 font-semibold hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ImageUpload;