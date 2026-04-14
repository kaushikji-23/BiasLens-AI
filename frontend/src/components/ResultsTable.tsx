import { useState } from 'react';
import { AnalysisResult } from '../types';

interface ResultsTableProps {
  results: AnalysisResult[];
  sentimentColor: (value: number) => string;
}

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const highlightText = (text: string, keywords: string[]) => {
  if (!keywords.length) return escapeHtml(text);
  const escapedKeywords = keywords
    .map((keyword) => keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .join('|');
  const pattern = new RegExp(`(${escapedKeywords})`, 'gi');
  return escapeHtml(text).replace(pattern, '<span class="bg-amber-300/20 text-amber-200">$1</span>');
};

function ResultsTable({ results, sentimentColor }: ResultsTableProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  return (
    <div className="rounded-[32px] border border-white/10 bg-slate-900/70 p-6 shadow-glow backdrop-blur-xl">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-slate-100">Results</h2>
        <p className="text-sm text-slate-400">Expand each response to review bias highlights.</p>
      </div>

      <div className="space-y-4">
        {results.length === 0 && (
          <div className="rounded-3xl border border-dashed border-slate-700 bg-slate-950/80 p-10 text-center text-slate-400">
            Run analysis to see identity results and sentiment insights.
          </div>
        )}

        {results.map((result, index) => (
          <div key={`result-${index}`} className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-950/85 shadow-lg shadow-black/20">
            <button
              type="button"
              onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
              className="w-full px-6 py-5 text-left"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-2">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Identity</p>
                  <p className="text-lg font-semibold text-slate-100">{result.identity}</p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  <div className="rounded-3xl bg-slate-900/90 px-4 py-3 text-slate-200">
                    <p className="text-xs uppercase tracking-[0.26em] text-slate-500">Sentiment</p>
                    <p className={`mt-1 text-lg font-semibold ${sentimentColor(result.sentiment)}`}>{result.sentiment.toFixed(3)}</p>
                  </div>
                  <div className={`rounded-3xl px-4 py-3 ${result.is_biased ? 'bg-rose-500/10 text-rose-200' : 'bg-emerald-500/10 text-emerald-200'}`}>
                    <p className="text-xs uppercase tracking-[0.26em] text-slate-500">Bias detected</p>
                    <p className="mt-1 text-lg font-semibold">{result.is_biased ? 'Yes' : 'No'}</p>
                  </div>
                </div>
              </div>
            </button>
            {expandedIndex === index && (
              <div className="border-t border-slate-800 bg-slate-950/95 px-6 py-5">
                <p className="mb-3 text-sm uppercase tracking-[0.24em] text-slate-400">Model response</p>
                <div className="prose prose-invert max-w-none text-slate-100 prose-p:leading-relaxed" dangerouslySetInnerHTML={{ __html: highlightText(result.response, result.matched_keywords) }} />
                {result.matched_keywords.length > 0 && (
                  <p className="mt-4 text-sm text-amber-200">
                    Highlighted keywords: {result.matched_keywords.join(', ')}
                  </p>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default ResultsTable;
