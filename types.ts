export interface MentionAnalysis {
  name: string;
  isTargetBrand: boolean;
  mentioned: boolean;
  position: 'Top' | 'Mid' | 'Bottom' | 'Not Mentioned';
}

export interface GeoAnalysis {
  simulatedGbpRating: number;
  simulatedReviewCount: number;
  gbpOptimizationSuggestions: string[];
}

export interface SimulationResult {
  llmProvider: string;
  generatedAnswer: string;
  analysis: {
    mentions: MentionAnalysis[];
    citationUrls: string[];
    entities: string[];
    answerStructure: string;
    sentiment: 'Positive' | 'Neutral' | 'Negative' | 'Mixed';
    suggestedImprovements: string[];
  };
  geoAnalysis?: GeoAnalysis;
}
