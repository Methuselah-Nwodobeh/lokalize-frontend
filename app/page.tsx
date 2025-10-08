'use client';

import { useState } from 'react';
import LandingPage from './components/LandingPage';
import ContentUpload from './components/ContentUpload';
import AnalysisProgress from './components/AnalysisProgress';
import ResultsDashboard from './components/ResultsDashboard';
import { MarketResult, analyzeForMarket, AVAILABLE_MARKETS } from './services/api';

export type AppState = 'landing' | 'upload' | 'analyzing' | 'results';

export interface AnalysisData {
  content: string;
  markets: string[];
  fileUrl?: string;
}

interface AnalysisResults {
  markets: MarketResult[];
}

export default function Home() {
  const [appState, setAppState] = useState<AppState>('landing');
  const [analysisData, setAnalysisData] = useState<AnalysisData | null>(null);
  const [results, setResults] = useState<AnalysisResults | null>(null);

  const handleStartAnalysis = () => {
    setAppState('upload');
  };

  const handleAnalyzeContent = (data: AnalysisData) => {
    setAnalysisData(data);
    setAppState('analyzing');
  };

  const handleAnalysisComplete = (marketResults: MarketResult[]) => {
    setResults({ markets: marketResults });
    setAppState('results');
  };

  const handleBackToUpload = () => {
    setAppState('upload');
  };

  const handleBackToLanding = () => {
    setAppState('landing');
    setAnalysisData(null);
    setResults(null);
  };

  const handleRegenerate = async (marketCode: string, originalContent: string) => {
    if (!results) return;
    
    const market = AVAILABLE_MARKETS.find(m => m.code === marketCode);
    if (!market) return;

    // Set the market to processing state
    setResults(prev => {
      if (!prev) return prev;
      return {
        ...prev,
        markets: prev.markets.map(m => 
          m.id === marketCode 
            ? { ...m, status: 'processing' as const }
            : m
        )
      };
    });

    try {
      // Regenerate analysis for the specific market
      const regeneratedResult = await analyzeForMarket(originalContent, market);
      
      // Update the results with the new data
      setResults(prev => {
        if (!prev) return prev;
        return {
          ...prev,
          markets: prev.markets.map(m => 
            m.id === marketCode ? regeneratedResult : m
          )
        };
      });
    } catch (error) {
      console.error('Regeneration failed:', error);
      // Reset to original state on error
      setResults(prev => {
        if (!prev) return prev;
        return {
          ...prev,
          markets: prev.markets.map(m => 
            m.id === marketCode 
              ? { ...m, status: 'error' as const, error: 'Regeneration failed' }
              : m
          )
        };
      });
    }
  };

  return (
    <main className="min-h-screen bg-gray-50">
      {appState === 'landing' && (
        <LandingPage onStart={handleStartAnalysis} />
      )}
      {appState === 'upload' && (
        <ContentUpload 
          onAnalyze={handleAnalyzeContent}
          onBack={handleBackToLanding}
        />
      )}
      {appState === 'analyzing' && analysisData && (
        <AnalysisProgress 
          data={analysisData}
          onComplete={handleAnalysisComplete}
        />
      )}
      {appState === 'results' && results && (
        <ResultsDashboard 
          results={results}
          onBack={handleBackToUpload}
          onRegenerate={handleRegenerate}
        />
      )}
    </main>
  );
}