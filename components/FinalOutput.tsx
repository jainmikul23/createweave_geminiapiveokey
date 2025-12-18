import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Download, Share2, RefreshCw, Maximize2, Sparkles, Zap, Film, Volume2, VolumeX, Clock, SkipForward, SkipBack, Minimize2 } from 'lucide-react';
import { StoryState } from '../types';

interface FinalOutputProps {
  onReset: () => void;
  storyState: StoryState;
}

const FinalOutput: React.FC<FinalOutputProps> = ({ onReset, storyState }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isCinematic, setIsCinematic] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  
  // Playlist State
  const [currentSceneIndex, setCurrentSceneIndex] = useState(0);

  // Get current active scene
  const currentScene = storyState.scenes[currentSceneIndex];
  const currentVideoUrl = currentScene?.videoUrl || "";
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  // Auto-play when scene index changes
  useEffect(() => {
    if (videoRef.current && isPlaying) {
        videoRef.current.play().catch(e => console.log("Autoplay prevented", e));
    }
  }, [currentSceneIndex]);

  // Handle Play/Pause
  const togglePlay = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  // Handle Time Update
  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const current = videoRef.current.currentTime;
      const duration = videoRef.current.duration || 1;
      setCurrentTime(current);
      setProgress((current / duration) * 100);
    }
  };

  // Handle Video End (Playlist Logic)
  const handleEnded = () => {
      if (currentSceneIndex < storyState.scenes.length - 1) {
          // Play next
          setCurrentSceneIndex(prev => prev + 1);
          setProgress(0);
      } else {
          // Finished all
          setIsPlaying(false);
          setShowControls(true);
      }
  };

  // Handle Seek
  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (progressRef.current && videoRef.current) {
      const rect = progressRef.current.getBoundingClientRect();
      const pos = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const duration = videoRef.current.duration || 1;
      videoRef.current.currentTime = pos * duration;
      setProgress(pos * 100);
    }
  };

  // Handle Mute
  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  // Format Time Helper
  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className={`min-h-screen pt-20 flex flex-col items-center justify-center transition-all duration-1000 ease-in-out ${isCinematic ? 'bg-black p-0' : 'px-6 pb-12'}`}>
      
      {/* Background Glows (Only in normal mode) */}
      {!isCinematic && (
        <>
            <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 blur-[150px] rounded-full pointer-events-none"></div>
        </>
      )}

      {/* Header - Hides in Cinematic Mode */}
      <div className={`text-center mb-10 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${isCinematic ? 'opacity-0 -translate-y-20 h-0 overflow-hidden m-0' : 'opacity-100 transform translate-y-0'}`}>
         <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-success/10 border border-success/20 text-success text-xs font-mono mb-6 animate-fade-in-down shadow-[0_0_20px_rgba(0,255,157,0.2)]">
            <Sparkles className="w-3 h-3 animate-pulse" />
            <span className="tracking-widest font-bold">RENDER COMPLETE</span>
         </div>
         <h1 className="text-6xl font-heading font-black mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white via-primary to-white animate-fade-in-up drop-shadow-2xl">
            Your Masterpiece
         </h1>
         <p className="text-text-secondary animate-fade-in-up delay-100 text-lg font-light">
            AI-orchestrated narrative ready for the world.
         </p>
      </div>

      {/* Main Video Container */}
      <div 
        className={`relative w-full transition-all duration-1000 ease-[cubic-bezier(0.85,0,0.15,1)] z-20 overflow-hidden group/container
        ${isCinematic ? 'max-w-none w-screen h-screen rounded-none' : 'max-w-6xl aspect-video rounded-[2.5rem] shadow-[0_20px_100px_rgba(0,0,0,0.6)] border border-white/10'}`}
        onMouseEnter={() => setShowControls(true)}
        onMouseMove={() => setShowControls(true)}
        onMouseLeave={() => isPlaying && setShowControls(false)}
      >
         
         {/* Video Player Window */}
         <div 
            className="relative w-full h-full bg-black cursor-pointer group"
            onClick={togglePlay}
         >
            {/* The Video Element */}
            {currentVideoUrl ? (
                <video 
                    ref={videoRef}
                    src={currentVideoUrl}
                    className="w-full h-full object-cover"
                    onTimeUpdate={handleTimeUpdate}
                    onEnded={handleEnded}
                    playsInline
                    autoPlay={isPlaying}
                />
            ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-[#050508] text-white font-mono text-sm gap-4">
                    <div className="w-16 h-16 rounded-full border-2 border-white/10 flex items-center justify-center animate-spin-slow">
                        <Film className="w-6 h-6 text-white/20" />
                    </div>
                    <span className="text-white/40 tracking-widest">VIDEO SOURCE OFFLINE</span>
                </div>
            )}

            {/* Gradient Overlay for Controls Visibility */}
            <div className={`absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent pointer-events-none transition-opacity duration-500 ${showControls ? 'opacity-100' : 'opacity-0'}`}></div>

            {/* Top Bar Info (Cinematic Mode) */}
            <div className={`absolute top-0 left-0 right-0 p-8 flex justify-between items-start transition-opacity duration-500 ${showControls ? 'opacity-100' : 'opacity-0'}`}>
                <div className="px-4 py-2 bg-black/40 backdrop-blur-md rounded-xl text-xs font-mono text-white/90 border border-white/10 flex items-center gap-3">
                   <div className="flex gap-1">
                      {storyState.scenes.map((_, i) => (
                          <div key={i} className={`w-1.5 h-1.5 rounded-full ${i === currentSceneIndex ? 'bg-primary shadow-[0_0_8px_rgba(0,212,255,0.8)]' : 'bg-white/20'}`}></div>
                      ))}
                   </div>
                   <span className="text-white/40">|</span>
                   <span>SCENE {currentSceneIndex + 1} / {storyState.scenes.length}</span>
                </div>
            </div>

            {/* Center Play Button (Only shows when paused) */}
            {!isPlaying && (
                <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
                   <div className="group/btn relative w-28 h-28 flex items-center justify-center pointer-events-auto transition-transform hover:scale-110 duration-300">
                        <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl group-hover/btn:blur-3xl group-hover/btn:bg-primary/40 transition-all duration-500"></div>
                        <div className="absolute inset-0 border border-white/20 rounded-full scale-110 animate-pulse"></div>
                        <button 
                            onClick={togglePlay}
                            className="relative w-24 h-24 bg-white/10 hover:bg-white/20 backdrop-blur-xl rounded-full flex items-center justify-center border border-white/30 group-hover/btn:border-primary/50 transition-all duration-300 shadow-2xl"
                        >
                            <Play className="w-10 h-10 text-white ml-2 fill-white" />
                        </button>
                   </div>
                </div>
            )}

            {/* Bottom Controls Bar */}
            <div 
                className={`absolute bottom-0 left-0 right-0 p-8 transition-all duration-500 ${showControls ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
                onClick={(e) => e.stopPropagation()} 
            >
                {/* Progress Bar Container */}
                <div 
                    ref={progressRef}
                    className="w-full h-2 bg-white/10 rounded-full mb-6 cursor-pointer relative group/progress hover:h-3 transition-all duration-300"
                    onClick={handleSeek}
                >
                    {/* Buffer Bar (Fake) */}
                    <div className="absolute inset-y-0 left-0 bg-white/5 w-3/4 rounded-full"></div>
                    
                    {/* Fill Bar */}
                    <div className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary to-secondary rounded-full relative transition-all duration-100 ease-linear shadow-[0_0_20px_rgba(0,212,255,0.5)]" style={{ width: `${progress}%` }}>
                        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-[0_0_15px_rgba(255,255,255,0.8)] scale-0 group-hover/progress:scale-100 transition-transform duration-200"></div>
                    </div>
                </div>

                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-6">
                        <button onClick={togglePlay} className="text-white hover:text-primary transition-colors focus:outline-none hover:scale-110 active:scale-95 duration-200">
                            {isPlaying ? <Pause className="w-8 h-8 fill-current" /> : <Play className="w-8 h-8 fill-current" />}
                        </button>
                        
                        <div className="flex items-center gap-2">
                            <button 
                                onClick={() => setCurrentSceneIndex(Math.max(0, currentSceneIndex - 1))}
                                disabled={currentSceneIndex === 0}
                                className="p-2 text-white/60 hover:text-white disabled:opacity-20 hover:bg-white/10 rounded-full transition-all"
                            >
                                <SkipBack className="w-5 h-5" />
                            </button>
                            <button 
                                onClick={() => setCurrentSceneIndex(Math.min(storyState.scenes.length - 1, currentSceneIndex + 1))}
                                disabled={currentSceneIndex === storyState.scenes.length - 1}
                                className="p-2 text-white/60 hover:text-white disabled:opacity-20 hover:bg-white/10 rounded-full transition-all"
                            >
                                <SkipForward className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="h-6 w-px bg-white/10 mx-2"></div>

                        <div className="flex items-center gap-4 group/volume">
                             <button onClick={toggleMute} className="text-white/80 hover:text-white transition-colors">
                                {isMuted ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
                             </button>
                        </div>

                        <div className="text-sm font-mono text-white/90 tracking-widest flex items-center gap-2 bg-black/40 px-4 py-1.5 rounded-full border border-white/10 backdrop-blur-md">
                            <Clock className="w-4 h-4 text-primary" />
                            {formatTime(currentTime)}
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <button 
                            onClick={() => setIsCinematic(!isCinematic)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all border tracking-wide uppercase group ${isCinematic ? 'bg-white text-black border-white hover:bg-gray-200' : 'bg-white/10 text-white border-white/10 hover:bg-white/20'}`}
                        >
                            {isCinematic ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                            {isCinematic ? 'Exit Cinema' : 'Cinematic Mode'}
                        </button>
                    </div>
                </div>
            </div>
         </div>
      </div>

      {/* Action Bar (Only visible in normal mode) */}
      <div className={`mt-10 flex gap-4 transition-all duration-700 delay-100 ${isCinematic ? 'opacity-0 translate-y-20 pointer-events-none' : 'opacity-100 translate-y-0'}`}>
           <button className="group relative px-10 py-4 bg-white text-black font-bold rounded-2xl overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(255,255,255,0.15)] hover:shadow-[0_0_50px_rgba(255,255,255,0.4)]">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/80 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
              <span className="relative flex items-center gap-3">
                <Download className="w-5 h-5" /> Download 4K
              </span>
           </button>
           
           <button className="px-10 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/10 font-medium rounded-2xl flex items-center gap-3 transition-all hover:border-primary/50 hover:text-primary active:scale-95 hover:shadow-[0_0_20px_rgba(0,212,255,0.1)]">
              <Share2 className="w-5 h-5" /> Share
           </button>

           <button onClick={onReset} className="px-6 py-4 bg-white/5 hover:bg-white/10 text-text-secondary hover:text-white border border-white/10 rounded-2xl transition-all active:scale-95 flex items-center justify-center">
                <RefreshCw className="w-5 h-5" />
           </button>
      </div>

    </div>
  );
};

export default FinalOutput;