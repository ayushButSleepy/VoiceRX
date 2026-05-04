import React, { useState, useRef } from 'react';
import { Camera, Upload, FileText, X } from 'lucide-react';
import { motion } from 'framer-motion';

const UploadScreen = ({ language, onUpload }) => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const fileInputRef = useRef(null);

  const getLanguageText = () => {
    switch (language) {
      case 'hi': return 'अपने नुस्खे की एक तस्वीर लें';
      case 'mr': return 'तुमच्या प्रिस्क्रिप्शनचा फोटो घ्या';
      case 'te': return 'మీ ప్రిస్క్రిప్షన్ యొక్క ఫోటో తీయండి';
      case 'ta': return 'உங்கள் மருந்துச்சீட்டின் புகைப்படத்தை எடுக்கவும்';
      default: return 'Take a photo of your prescription';
    }
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      const objectUrl = URL.createObjectURL(selectedFile);
      setPreview(objectUrl);
    }
  };

  const clearSelection = () => {
    setFile(null);
    setPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = () => {
    if (file) {
      onUpload(file);
    }
  };

  return (
    <div className="w-full flex flex-col items-center">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold mb-2">Upload Prescription</h2>
        <p className="text-lg text-gray-400 font-medium">{getLanguageText()}</p>
      </div>

      {!file ? (
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => fileInputRef.current?.click()}
          className="w-full h-64 border-2 border-dashed border-gray-600 rounded-3xl bg-surface flex flex-col items-center justify-center cursor-pointer hover:border-accent-start hover:bg-surface/80 transition-colors"
        >
          <div className="w-20 h-20 rounded-full bg-gray-800 flex items-center justify-center mb-4">
            <Camera className="w-10 h-10 text-accent-start" />
          </div>
          <p className="text-lg font-semibold">Tap to open camera</p>
          <p className="text-sm text-gray-500 mt-1">or select from gallery</p>
        </motion.div>
      ) : (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full"
        >
          <div className="relative w-full h-64 rounded-3xl overflow-hidden border border-gray-700 bg-surface mb-6">
            <img src={preview} alt="Prescription preview" className="w-full h-full object-cover" />
            <button 
              onClick={clearSelection}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 backdrop-blur flex items-center justify-center border border-white/20"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-4 flex items-end">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-accent-start" />
                <span className="text-sm font-medium truncate max-w-[200px]">{file.name}</span>
                <span className="text-xs text-gray-400">({(file.size / 1024 / 1024).toFixed(2)} MB)</span>
              </div>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSubmit}
            className="w-full h-14 rounded-2xl bg-accent-gradient text-white font-bold text-lg shadow-lg shadow-accent-start/20 flex items-center justify-center gap-2"
          >
            Explain My Prescription
          </motion.button>
        </motion.div>
      )}

      <input 
        type="file" 
        accept="image/*" 
        capture="environment"
        className="hidden" 
        ref={fileInputRef}
        onChange={handleFileChange}
      />
    </div>
  );
};

export default UploadScreen;
