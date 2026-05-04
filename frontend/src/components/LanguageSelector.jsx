import React from 'react';
import { motion } from 'framer-motion';

const languages = [
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'hi', name: 'Hindi', flag: '🇮🇳' },
  { code: 'mr', name: 'Marathi', flag: '🇮🇳' },
  { code: 'te', name: 'Telugu', flag: '🇮🇳' },
  { code: 'ta', name: 'Tamil', flag: '🇮🇳' },
];

const LanguageSelector = ({ onSelect }) => {
  return (
    <div className="flex flex-col items-center justify-center w-full">
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-bold mb-2">Select your language</h2>
        <p className="text-xl text-gray-400">अपनी भाषा चुनें</p>
      </div>

      <div className="flex flex-col gap-4 w-full max-w-sm">
        {languages.map((lang, index) => (
          <motion.button
            key={lang.code}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelect(lang.code)}
            className="w-full flex items-center justify-between p-4 px-6 rounded-full bg-surface border border-gray-800 hover:border-accent-start transition-all overflow-hidden relative group"
          >
            <div className="absolute inset-0 bg-accent-gradient opacity-0 group-hover:opacity-10 transition-opacity" />
            <span className="text-3xl">{lang.flag}</span>
            <span className="text-xl font-semibold">{lang.name}</span>
            <div className="w-8 h-8 rounded-full border-2 border-gray-700 flex items-center justify-center group-hover:border-accent-start">
              <div className="w-4 h-4 rounded-full bg-accent-start scale-0 group-hover:scale-100 transition-transform" />
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default LanguageSelector;
