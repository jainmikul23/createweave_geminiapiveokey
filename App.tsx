import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import StoryInput from './components/StoryInput';
import Dashboard from './components/Dashboard';
import Composition from './components/Composition';
import FinalOutput from './components/FinalOutput';
import MongoViewer from './components/MongoViewer';
import Auth from './components/Auth';
import SettingsModal from './components/SettingsModal';
import { AppStage, StoryConfig, StoryState, SceneStatus, LogEntry, UserProfile } from './types';
import { DEFAULT_CONFIG, SAMPLE_THUMBNAILS } from './constants';
import { generateSceneVideo, generateStoryPlan, checkApiKey, promptApiKeySelection } from './services/gemini';

// --- CONFIGURATION ---
// User provided keys - used for Gemini Text Generation (Story Planning)
const API_KEYS = [
  "key_5a5e76158d3dadb6759f653b431720948c42bc60227dc608f54d0b77ecdd59b956676dde3de253a020a8a533cadcb1bfb6f8c2570fdb6737a8a80e8e34fc02b8",
  "key_a7634981ea0a450842ffa9d830f50093342160eaa7f4170535697ef3a711bac18edce00fc91492ca3925c2679fbb51fedb9c802664586cd04a405d4c2b503315",
  "key_8df800df1bf953834bb11e28d508180c356ba3bf876cf72c361a6599cc865f863d18a739c3c3404a9f54a6ba26854fdb970079c7f9057917fc5fc9137a54d42f"
];

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [stage, setStage] = useState<AppStage>(AppStage.INPUT);
  const [isMongoOpen, setIsMongoOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [showDemoBanner, setShowDemoBanner] = useState(true);
  
  // Dynamic User Profile State
  const [userProfile, setUserProfile] = useState<UserProfile>({
    firstName: 'Agent',
    lastName: 'Khatarnak',
    email: 'agent@cineweave.ai',
    plan: 'PRO'
  });

  const [storyState, setStoryState] = useState<StoryState>({
    id: 'story_init',
    config: DEFAULT_CONFIG,
    scenes: [],
    logs: [],
    isConnected: true
  });

  const addLog = (message: string, type: LogEntry['type'] = 'info') => {
    setStoryState(prev => ({
      ...prev,
      logs: [...prev.logs, {
        id: Math.random().toString(36),
        timestamp: new Date().toLocaleTimeString(),
        message,
        type
      }]
    }));
  };

  const startGeneration = async (config: StoryConfig) => {
    // Basic initialization check for Gemini Text capabilities
    const hasKey = await checkApiKey();
    if (!hasKey && API_KEYS.length === 0) {
        await promptApiKeySelection();
    }

    setStage(AppStage.GENERATING);
    setStoryState(prev => ({
      ...prev,
      id: `story_${Math.floor(Math.random() * 1000)}`,
      config,
      // Initialize with empty scenes, waiting for Gemini Planner
      scenes: [],
      logs: []
    }));

    addLog(`Initializing CineWeave Orchestrator...`, 'info');
    
    // Step 1: PLAN (Use Gemini)
    try {
        addLog(`Requesting Narrative Flow from Gemini 3 Flash...`, 'warning');
        const plan = await generateStoryPlan(config.prompt, config.visualStyle, config.tone);
        
        // Transform plan into Scenes
        const newScenes = plan.map((p, idx) => ({
            id: idx + 1,
            timeRange: p.timeRange,
            description: p.description,
            status: SceneStatus.QUEUED,
            progress: 0,
            error: undefined
        }));

        setStoryState(prev => ({ ...prev, scenes: newScenes }));
        addLog(`Narrative Structure Generated: 3 Linked Scenes`, 'success');

        // Step 2: EXECUTE (Use Simulated Video Provider)
        runParallelGeneration(newScenes, config);

    } catch (e) {
        addLog(`Planning Failed: ${e}`, 'error');
    }
  };

  const runParallelGeneration = async (scenes: any[], config: StoryConfig) => {
    addLog('🚀 Dispatching Scenes to Video Generation Engine...', 'warning');

    // Fire all 3 requests in parallel
    // We catch individual errors so one failure doesn't stop others
    Promise.all(scenes.map((scene, index) => {
        // Construct a rich visual prompt
        const visualPrompt = `${config.visualStyle} style. ${scene.description}. ${config.tone} atmosphere. High quality, cinematic 4k.`;
        return generateRealSegment(index, visualPrompt);
    })).then(() => {
        checkAllComplete();
    });
  };

  const generateRealSegment = async (index: number, fullPrompt: string): Promise<void> => {
    updateSceneStatus(index, SceneStatus.GENERATING);
    addLog(`[Segment ${index + 1}] Processing Video Tensor...`, 'info');

    // Fake progress for UX while waiting for "real" response
    let p = 0;
    const progressInterval = setInterval(() => {
        p += 2; // Faster progress for demo
        if (p > 95) p = 95; // Stall at 95% until done
        updateSceneProgress(index, p);
    }, 100);

    try {
        // CALL SERVICE (Now Simulated/Mocked)
        const videoUrl = await generateSceneVideo(fullPrompt);
        
        clearInterval(progressInterval);
        
        // Update State with Video URL
        setStoryState(prev => {
            const newScenes = [...prev.scenes];
            if (newScenes[index]) {
                newScenes[index] = { 
                    ...newScenes[index], 
                    status: SceneStatus.COMPLETED, 
                    progress: 100,
                    videoUrl: videoUrl,
                    thumbnailUrl: SAMPLE_THUMBNAILS[index] 
                };
            }
            return { ...prev, scenes: newScenes };
        });
        addLog(`[Segment ${index + 1}] Video Rendered Successfully.`, 'success');

    } catch (error: any) {
        clearInterval(progressInterval);
        updateSceneStatus(index, SceneStatus.FAILED);
        
        setStoryState(prev => {
             const newScenes = [...prev.scenes];
             if (newScenes[index]) newScenes[index].error = "Render failed";
             return { ...prev, scenes: newScenes };
        });
        addLog(`[Segment ${index + 1}] Generation Failed`, 'error');
    }
  };

  const updateSceneStatus = (index: number, status: SceneStatus) => {
    setStoryState(prev => {
      const newScenes = [...prev.scenes];
      if (!newScenes[index]) return prev;
      newScenes[index] = { 
        ...newScenes[index], 
        status, 
        thumbnailUrl: status === SceneStatus.COMPLETED ? SAMPLE_THUMBNAILS[index] : undefined 
      };
      return { ...prev, scenes: newScenes };
    });
  };

  const updateSceneProgress = (index: number, progress: number) => {
    setStoryState(prev => {
      const newScenes = [...prev.scenes];
      if (!newScenes[index]) return prev;
      newScenes[index] = { ...newScenes[index], progress };
      return { ...prev, scenes: newScenes };
    });
  };

  const checkAllComplete = () => {
    setStoryState(current => {
       const allComplete = current.scenes.every(s => s.status === SceneStatus.COMPLETED);
       if (allComplete) {
          setStage(AppStage.COMPOSING);
          addLog('All segments retrieved. Entering DataCraft composition...', 'success');
       }
       return current;
    });
  };

  const handleCompositionComplete = () => {
    setStage(AppStage.FINISHED);
  };

  const handleReset = () => {
    setStage(AppStage.INPUT);
    setStoryState(prev => ({ ...prev, scenes: [], logs: [] }));
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setIsSettingsOpen(false);
  };

  const handleRetryScene = async (sceneId: number) => {
    const index = sceneId - 1;
    if (index < 0 || index >= storyState.scenes.length) return;
    
    addLog(`Retrying Segment ${sceneId}...`, 'warning');
    const scene = storyState.scenes[index];
    const visualPrompt = `${storyState.config.visualStyle}. ${scene.description} (Retry)`;
    
    generateRealSegment(index, visualPrompt);
  };

  const handleSkipScene = (sceneId: number) => {
    const index = sceneId - 1;
    if (index < 0 || index >= storyState.scenes.length) return;

    addLog(`Skipping Segment ${sceneId}...`, 'info');
    updateSceneStatus(index, SceneStatus.COMPLETED);
    setTimeout(() => checkAllComplete(), 500);
  };

  // Auth Flow
  if (!isAuthenticated) {
    return (
      <div className="bg-background min-h-screen text-white font-body overflow-x-hidden selection:bg-primary selection:text-black">
        <Auth onLogin={() => setIsAuthenticated(true)} />
      </div>
    );
  }

  // Main App Flow
  return (
    <div className="min-h-screen bg-background text-white font-body selection:bg-primary selection:text-black overflow-x-hidden transition-colors duration-500">
      
      {showDemoBanner && (
        <div className="fixed top-16 left-0 right-0 z-40 bg-gradient-to-r from-primary/10 to-secondary/10 border-b border-white/5 py-1 text-center backdrop-blur-sm animate-fade-in-down">
          <p className="text-[10px] font-mono tracking-widest text-primary flex items-center justify-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse"></span>
            GEMINI FLASH + MOCK PIPELINE ACTIVE
            <button onClick={() => setShowDemoBanner(false)} className="ml-4 opacity-50 hover:opacity-100 transition-opacity">✕</button>
          </p>
        </div>
      )}

      <Header onOpenSettings={() => setIsSettingsOpen(true)} onOpenMongo={() => setIsMongoOpen(true)} />
      
      <main className="transition-all duration-500 ease-in-out">
        {stage === AppStage.INPUT && <StoryInput onGenerate={startGeneration} />}
        {stage === AppStage.GENERATING && (
            <Dashboard 
                storyState={storyState} 
                onViewMongo={() => setIsMongoOpen(true)} 
                onRetryScene={handleRetryScene}
                onSkipScene={handleSkipScene}
            />
        )}
        {stage === AppStage.COMPOSING && <Composition onExport={handleCompositionComplete} />}
        {stage === AppStage.FINISHED && <FinalOutput onReset={handleReset} storyState={storyState} />}
      </main>

      <MongoViewer isOpen={isMongoOpen} onClose={() => setIsMongoOpen(false)} />
      <SettingsModal 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)} 
        onLogout={handleLogout} 
        user={userProfile}
        onUpdateUser={setUserProfile}
      />
      
    </div>
  );
};

export default App;