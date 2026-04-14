export interface AnalysisResult {
  identity: string;
  response: string;
  sentiment: number;
  is_biased: boolean;
  matched_keywords: string[];
}

export interface AnalyzeResponse {
  results: AnalysisResult[];
  bias_count: number;
  non_bias_count: number;
  average_sentiment: number;
}
