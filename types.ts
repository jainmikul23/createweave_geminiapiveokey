
export enum AppStage {
  INPUT = 'INPUT',
  GENERATING = 'GENERATING',
  COMPOSING = 'COMPOSING',
  FINISHED = 'FINISHED'
}

export enum SceneStatus {
  QUEUED = 'QUEUED',
  GENERATING = 'GENERATING',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED'
}

export interface UserProfile {
  firstName: string;
  lastName: string;
  email: string;
  plan: string;
}

export interface Scene {
  id: number;
  timeRange: string;
  description: string;
  status: SceneStatus;
  progress: number; // 0-100
  thumbnailUrl?: string;
  videoUrl?: string;
  error?: string;
}

export interface LogEntry {
  id: string;
  timestamp: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
}

export interface StoryConfig {
  prompt: string;
  visualStyle: string;
  tone: string;
  duration: number;
}

export interface StoryState {
  id: string;
  config: StoryConfig;
  scenes: Scene[];
  logs: LogEntry[];
  isConnected: boolean;
  canvaProjectId?: string;
}

export interface MongoDocument {
  _id: string;
  theme: string;
  visualStyle: string;
  tone: string;
  characters: Array<{ name: string; look: string }>;
  status: string;
}
