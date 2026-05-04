import React from 'react';
import { motion } from 'framer-motion';

const ExplanationCard = ({ icon, title, content, variant = "default" }) => {
  const isWarning = variant === "warning";
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`relative w-full rounded-2xl bg-surface p-5 flex items-start gap-4 overflow-hidden border ${isWarning ? 'border-amber-500/50' : 'border-gray-800'}`}
    >
      {isWarning && <div className="absolute left-0 top-0 bottom-0 w-1 bg-amber-500" />}
      
      <div className={`mt-1 p-2 rounded-xl flex-shrink-0 ${isWarning ? 'bg-amber-500/20 text-amber-500' : 'bg-gray-800 text-accent-start'}`}>
        {icon}
      </div>
      
      <div className="flex-1">
        <h4 className="text-sm text-gray-400 font-medium uppercase tracking-wider mb-1">{title}</h4>
        <p className={`text-lg font-medium leading-snug ${isWarning ? 'text-amber-100' : 'text-white'}`}>
          {content}
        </p>
      </div>
    </motion.div>
  );
};

export default ExplanationCard;
