import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2 } from 'lucide-react';

const AudioPlayer = ({ audioUrl, language }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef(null);

  useEffect(() => {
    if (audioRef.current && isPlaying) {
      audioRef.current.play().catch(e => {
        console.error("Audio playback error:", e);
        setIsPlaying(false);
      });
    } else if (audioRef.current && !isPlaying) {
      audioRef.current.pause();
    }
  }, [isPlaying]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration > 0) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleEnded = () => {
    setIsPlaying(false);
    setProgress(0);
  };

  const languageNames = {
    'en': 'English',
    'hi': 'Hindi',
    'mr': 'Marathi',
    'te': 'Telugu',
    'ta': 'Tamil',
  };

  const langName = languageNames[language] || 'your language';

  return (
    <div className="w-full bg-surface border border-gray-700 p-4 rounded-3xl shadow-2xl flex items-center gap-4 backdrop-blur-md">
      <audio 
        ref={audioRef} 
        src={audioUrl} 
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
        className="hidden"
      />
      
      <button 
        onClick={togglePlay}
        className="w-14 h-14 rounded-full bg-accent-gradient flex items-center justify-center flex-shrink-0 shadow-lg shadow-accent-start/30 transform transition active:scale-95"
      >
        {isPlaying ? (
          <Pause className="w-6 h-6 text-white fill-current" />
        ) : (
          <Play className="w-6 h-6 text-white fill-current ml-1" />
        )}
      </button>
      
      <div className="flex-1 flex flex-col justify-center gap-2">
        <div className="flex items-center gap-2">
          <Volume2 className="w-4 h-4 text-accent-start" />
          <span className="text-sm font-semibold text-white">
            {isPlaying ? `Playing in ${langName}...` : 'Listen to instructions'}
          </span>
        </div>
        
        <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-accent-start transition-all duration-100 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default AudioPlayer;
