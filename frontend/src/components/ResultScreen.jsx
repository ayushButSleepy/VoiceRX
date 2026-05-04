import React from 'react';
import { Pill, Activity, Clock, Calendar, AlertTriangle, RefreshCw } from 'lucide-react';
import ExplanationCard from './ExplanationCard';
import AudioPlayer from './AudioPlayer';
import { getAudioUrl } from '../utils/api';

const ResultScreen = ({ data, language, onReset }) => {
  if (!data) return null;

  return (
    <div className="w-full flex flex-col pb-8">
      <div className="mb-6 flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold mb-1">Your Prescription</h2>
          <p className="text-gray-400 text-sm">Explained simply.</p>
        </div>
        <button 
          onClick={onReset}
          className="w-10 h-10 rounded-full bg-surface border border-gray-700 flex items-center justify-center"
        >
          <RefreshCw className="w-4 h-4 text-gray-300" />
        </button>
      </div>

      <div className="flex flex-col gap-4 mb-8">
        <ExplanationCard 
          icon={<Pill className="w-5 h-5" />}
          title="Medicine Name"
          content={data.medicine_name}
        />
        <ExplanationCard 
          icon={<Activity className="w-5 h-5" />}
          title="Purpose"
          content={data.purpose}
        />
        <ExplanationCard 
          icon={<Clock className="w-5 h-5" />}
          title="Dosage"
          content={data.dosage}
        />
        <ExplanationCard 
          icon={<Calendar className="w-5 h-5" />}
          title="Duration"
          content={data.duration}
        />
        <ExplanationCard 
          icon={<AlertTriangle className="w-5 h-5" />}
          title="Warning"
          content={data.warnings}
          variant="warning"
        />
      </div>

      <div className="bg-surface border border-gray-800 rounded-3xl p-6 shadow-xl mb-6">
        <h3 className="text-lg font-semibold mb-2">Summary</h3>
        <p className="text-gray-300 leading-relaxed text-lg">{data.full_explanation}</p>
      </div>

      <div className="sticky bottom-4 z-10 w-full">
        <AudioPlayer audioUrl={getAudioUrl(data.audio_url)} language={language} />
      </div>

    </div>
  );
};

export default ResultScreen;
