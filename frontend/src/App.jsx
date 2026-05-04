import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LanguageSelector from './components/LanguageSelector';
import UploadScreen from './components/UploadScreen';
import ResultScreen from './components/ResultScreen';
import { explainPrescription } from './utils/api';
import { Loader2 } from 'lucide-react';

function App() {
  const [currentScreen, setCurrentScreen] = useState('language'); // language, upload, loading, result
  const [selectedLanguage, setSelectedLanguage] = useState(null);
  const [resultData, setResultData] = useState(null);

  const handleLanguageSelect = (langCode) => {
    setSelectedLanguage(langCode);
    setCurrentScreen('upload');
  };

  const handleUpload = async (file) => {
    setCurrentScreen('loading');
    try {
      const data = await explainPrescription(file, selectedLanguage);
      setResultData(data);
      setCurrentScreen('result');
    } catch (error) {
      console.error("Error explaining prescription:", error);
      alert("Something went wrong. Please try again.");
      setCurrentScreen('upload');
    }
  };

  const resetApp = () => {
    setResultData(null);
    setCurrentScreen('upload');
  };

  return (
    <div className="min-h-screen bg-background text-white selection:bg-accent-start/30">
      <div className="max-w-md mx-auto min-h-screen flex flex-col p-6">
        
        <header className="mb-8 pt-4 text-center">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block"
          >
            <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-accent-gradient">
              VoiceRx
            </h1>
            <p className="text-gray-400 text-sm mt-1 font-medium">Your AI Medication Assistant</p>
          </motion.div>
        </header>

        <main className="flex-1 flex flex-col justify-center">
          <AnimatePresence mode="wait">
            
            {currentScreen === 'language' && (
              <motion.div
                key="language"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="w-full"
              >
                <LanguageSelector onSelect={handleLanguageSelect} />
              </motion.div>
            )}

            {currentScreen === 'upload' && (
              <motion.div
                key="upload"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="w-full"
              >
                <UploadScreen language={selectedLanguage} onUpload={handleUpload} />
              </motion.div>
            )}

            {currentScreen === 'loading' && (
              <motion.div
                key="loading"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="w-full flex flex-col items-center justify-center py-20"
              >
                <Loader2 className="w-16 h-16 text-accent-start animate-spin mb-6" />
                <h3 className="text-xl font-semibold mb-2">Analyzing Prescription</h3>
                <p className="text-gray-400 text-center">Please wait while we read and translate your medication details...</p>
              </motion.div>
            )}

            {currentScreen === 'result' && (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="w-full"
              >
                <ResultScreen 
                  data={resultData} 
                  language={selectedLanguage} 
                  onReset={resetApp} 
                />
              </motion.div>
            )}

          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

export default App;
