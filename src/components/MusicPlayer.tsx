import { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Play, Pause, SkipForward, SkipBack } from 'lucide-react';
import { Track } from '../types';

const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'X_PULSE',
    artist: '0101_SYNTH',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=200',
    duration: 372
  },
  {
    id: '2',
    title: 'DREAM_LOG',
    artist: 'V_ENTITY',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=200',
    duration: 424
  },
  {
    id: '3',
    title: 'GRID_LEAK',
    artist: 'N_BEATS',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1515405299443-f71bb7780975?auto=format&fit=crop&q=80&w=200',
    duration: 315
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleSkip = (direction: 'next' | 'prev') => {
    if (direction === 'next') {
      setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    } else {
      setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    }
    setIsPlaying(true);
  };

  return (
    <div className="w-full max-w-sm bg-black pixel-border-magenta p-4 screen-tear">
      <audio
        ref={audioRef}
        src={currentTrack.audioUrl}
        onTimeUpdate={handleTimeUpdate}
        onEnded={() => handleSkip('next')}
      />
      
      <div className="flex flex-col gap-4">
        {/* Header Readout */}
        <div className="flex justify-between items-start">
           <span className="text-[10px] font-mono text-[#00ffff] opacity-60">BIT_STREAM_AUTH_SUCCESS</span>
           <span className="text-[10px] font-mono text-[#ff00ff] animate-pulse">LIVE_THREAD</span>
        </div>

        <div className="flex gap-4">
          {/* Visualizer */}
          <div className="w-20 h-20 bg-neutral-900 pixel-border border-white/10 flex items-center justify-center relative overflow-hidden grayscale contrast-125">
             <img src={currentTrack.coverUrl} className="absolute inset-0 object-cover opacity-50" />
             <div className="flex gap-1 items-end h-8 z-10">
                {[1, 2, 3, 4, 5].map((i) => (
                  <motion.div
                    key={i}
                    animate={{ height: isPlaying ? [4, 16, 8, 24, 4] : 4 }}
                    transition={{ duration: 0.2, repeat: Infinity, delay: i * 0.05 }}
                    className="w-1 bg-[#ff00ff]"
                  />
                ))}
             </div>
          </div>

          <div className="flex-1">
            <h3 className="text-lg font-bold text-[#00ffff] animate-glitch tracking-tighter uppercase mb-1">{currentTrack.title}</h3>
            <p className="text-[11px] text-[#ff00ff] font-mono opacity-80 mb-2 font-italic">{currentTrack.artist}</p>
            
            <div className="flex items-center gap-3">
              <button 
                onClick={() => handleSkip('prev')}
                className="text-white hover:text-[#ff00ff]"
              >
                <SkipBack size={16} fill="currentColor" />
              </button>
              
              <button 
                onClick={() => setIsPlaying(!isPlaying)}
                className="bg-white text-black p-1 hover:bg-[#00ffff] active:translate-y-1 transition-all"
              >
                {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}
              </button>

              <button 
                onClick={() => handleSkip('next')}
                className="text-white hover:text-[#ff00ff]"
              >
                <SkipForward size={16} fill="currentColor" />
              </button>
            </div>
          </div>
        </div>

        {/* Progress System */}
        <div className="space-y-1">
           <div className="h-4 w-full bg-neutral-900 relative pixel-border border-white/5 overflow-hidden">
              <motion.div 
                animate={{ width: `${progress}%` }}
                className="h-full bg-gradient-to-r from-[#00ffff] to-[#ff00ff]"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                 <span className="text-[8px] font-mono text-white mix-blend-difference tracking-[0.5em] font-bold">
                    PROCESSING_PACKET_{Math.floor(progress).toString().padStart(3, '0')}
                 </span>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
