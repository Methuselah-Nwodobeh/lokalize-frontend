'use client';

import { useEffect, useState } from 'react';
import { Loader2, CheckCircle, AlertCircle, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { AnalysisData } from '../page';
import { analyzeForMultipleMarkets, AVAILABLE_MARKETS, MarketResult } from '../services/api';
import Image from 'next/image';

interface AnalysisProgressProps {
  data: AnalysisData;
  onComplete: (results: MarketResult[]) => void;
}

interface MarketProgress {
  code: string;
  name: string;
  flag: string;
  status: 'pending' | 'processing' | 'completed' | 'error';
  message?: string;
}

export default function AnalysisProgress({ data, onComplete }: AnalysisProgressProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [marketProgress, setMarketProgress] = useState<MarketProgress[]>([]);
  const [overallProgress, setOverallProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Initialize market progress
    const markets = AVAILABLE_MARKETS.filter(m => data.markets.includes(m.code));
    const initialProgress = markets.map(market => ({
      code: market.code,
      name: market.name,
      flag: market.flag,
      status: 'pending' as const
    }));
    setMarketProgress(initialProgress);

    // Start analysis
    performAnalysis();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);

  const performAnalysis = async () => {
    try {
      const results = await analyzeForMultipleMarkets(
        data.content,
        data.markets,
        (marketCode, status) => {
          // Update market progress
          setMarketProgress(prev => 
            prev.map(mp => 
              mp.code === marketCode 
                ? { ...mp, status: 'processing' as const, message: status }
                : mp
            )
          );
          
          // Update overall progress
          const currentIndex = data.markets.indexOf(marketCode);
          setCurrentStep(currentIndex + 1);
          setOverallProgress(((currentIndex + 1) / data.markets.length) * 100);
        }
      );

      // Mark all as completed
      setMarketProgress(prev => 
        prev.map(mp => {
          const result = results.find(r => r.id === mp.code);
          return {
            ...mp,
            status: result?.status === 'error' ? 'error' : 'completed',
            message: result?.status === 'error' ? result.error : 'Analysis complete'
          };
        })
      );

      // Filter out failed results but still complete
      const successfulResults = results.filter(r => r.status === 'success');
      
      // Add a small delay for better UX
      setTimeout(() => {
        onComplete(successfulResults);
      }, 1000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Analysis failed');
      console.error('Analysis error:', err);
    }
  };


  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 section-gradient"></div>
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-64 h-64 bg-green-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-64 h-64 bg-yellow-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
        <div className="max-w-2xl w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-2xl p-8"
          >
            {/* Header */}
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="h-8 w-8 text-white animate-spin-slow" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">
                Analyzing Your Content
              </h2>
              <p className="text-gray-600">
                Processing cultural validation for {data.markets.length} market{data.markets.length > 1 ? 's' : ''}
              </p>
            </div>

            {/* Progress Bar */}
            <div className="mb-8">
              <div className="flex justify-between text-sm text-gray-500 mb-2">
                <span>Progress</span>
                <span>{Math.round(overallProgress)}%</span>
              </div>
              <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-green-500 to-green-600"
                  initial={{ width: 0 }}
                  animate={{ width: `${overallProgress}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>

            {/* Market Progress */}
            <div className="space-y-3 mb-8">
              {marketProgress.map((market, index) => (
                <motion.div
                  key={market.code}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`p-4 rounded-lg border ${
                    market.status === 'completed' 
                      ? 'border-green-200 bg-green-50'
                      : market.status === 'error'
                      ? 'border-red-200 bg-red-50'
                      : market.status === 'processing'
                      ? 'border-blue-200 bg-blue-50'
                      : 'border-gray-200 bg-gray-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-8 rounded overflow-hidden">
                        <Image
                          src={market.flag}
                          alt={`${market.name} flag`}
                          width={40}
                          height={32}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <p className="font-medium text-slate-900">{market.name}</p>
                        <p className="text-sm text-gray-500">
                          {market.message || 'Waiting to process...'}
                        </p>
                      </div>
                    </div>
                    <div>
                      {market.status === 'completed' && (
                        <CheckCircle className="h-6 w-6 text-green-500" />
                      )}
                      {market.status === 'error' && (
                        <AlertCircle className="h-6 w-6 text-red-500" />
                      )}
                      {market.status === 'processing' && (
                        <Loader2 className="h-6 w-6 text-blue-500 animate-spin" />
                      )}
                      {market.status === 'pending' && (
                        <div className="h-6 w-6 rounded-full border-2 border-gray-300" />
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Current Step */}
            <div className="text-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={currentStep}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="text-sm text-gray-600"
                >
                  {currentStep > 0 && currentStep <= data.markets.length
                    ? `Processing market ${currentStep} of ${data.markets.length}`
                    : 'Initializing analysis...'}
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Error Display */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg"
              >
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-red-900">Analysis Error</p>
                    <p className="text-sm text-red-700 mt-1">{error}</p>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* Tips */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-6 text-center"
          >
            <p className="text-sm text-gray-400">
              This analysis uses advanced AI to evaluate cultural compatibility
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}