import { StoryConfig } from "./types";

export const DEFAULT_CONFIG: StoryConfig = {
  prompt: '',
  visualStyle: 'Cinematic',
  tone: 'Fast-paced',
  duration: 20
};

export const VISUAL_STYLES = ['Cinematic', 'Anime', 'Documentary', 'Cyberpunk', 'Noir', 'Vaporwave'];
export const TONES = ['Fast-paced', 'Dramatic', 'Whimsical', 'Suspenseful', 'Melancholic', 'Upbeat'];

export const QUICK_EXAMPLES = [
  { label: "A robot's first day at school", prompt: "A shy robot enters a futuristic high school, trying to fit in with human students but accidentally causing electrical chaos." },
  { label: "Time traveler fixes mistake", prompt: "A desperate time traveler arrives in 1920s New York to stop a car crash, checking their quantum watch anxiously." },
  { label: "Chef's race against clock", prompt: "A master chef in a cyberpunk kitchen battles rising temperatures and a countdown timer to plate the perfect neon sushi." }
];

export const MOCK_MONGO_DOC = {
  _id: "story_101",
  cluster: "Cluster0",
  database: "DataCraft",
  collection: "Knowledge",
  connectionString: "mongodb+srv://aitr_mongo_db:Mikul0123%40@cluster0.goejux2.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0",
  metadata: {
    theme: "Cyberpunk Escape",
    visualStyle: "dark neon cinematic",
    tone: "fast paced, suspenseful"
  },
  narrative_flow: [
    { segment: 1, context_in: "INIT", context_out: "Aeron running" },
    { segment: 2, context_in: "Aeron running", context_out: "Drone pursuit" }
  ],
  status: "generating"
};

export const SAMPLE_THUMBNAILS = [
  "https://picsum.photos/400/225?random=1",
  "https://picsum.photos/400/225?random=2",
  "https://picsum.photos/400/225?random=3"
];

// High-quality public domain/creative commons clips for demo purposes
export const SAMPLE_VIDEOS = [
  "https://storage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
  "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4", 
  "https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
  "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
];