export interface HistoricalEra {
  id: string;
  name: string;
  description: string;
  promptModifier: string;
  image: string;
}

export interface AnalysisResult {
  text: string;
}

export enum AppMode {
  TIME_TRAVEL = 'TIME_TRAVEL',
  MAGIC_EDIT = 'MAGIC_EDIT',
  ANALYZE = 'ANALYZE',
}

export interface GeneratedImage {
  data: string; // base64
  mimeType: string;
}
