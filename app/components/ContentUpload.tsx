'use client';

import { useState } from 'react';
import { ArrowLeft, Globe, FileText } from 'lucide-react';
import { motion } from 'framer-motion';
import { AnalysisData } from '../page';
import Image from 'next/image';
import { AVAILABLE_MARKETS, Market } from '../services/api';

interface ContentUploadProps {
  onAnalyze: (data: AnalysisData) => void;
  onBack: () => void;
}

interface MarketSelection {
  market: Market;
  selected: boolean;
  customLanguage?: string;
}

export default function ContentUpload({ onAnalyze, onBack }: ContentUploadProps) {
  const [content, setContent] = useState('');
  const [marketSelections, setMarketSelections] = useState<MarketSelection[]>(
    AVAILABLE_MARKETS.map(market => ({
      market,
      selected: false,
      customLanguage: undefined
    }))
  );


  const toggleMarket = (code: string) => {
    setMarketSelections(prev =>
      prev.map(selection =>
        selection.market.code === code
          ? { ...selection, selected: !selection.selected }
          : selection
      )
    );
  };

  const selectAll = () => {
    setMarketSelections(prev =>
      prev.map(selection => ({ ...selection, selected: true }))
    );
  };

  const clearAll = () => {
    setMarketSelections(prev =>
      prev.map(selection => ({ ...selection, selected: false }))
    );
  };

  const getSelectedMarkets = () => {
    return marketSelections
      .filter(s => s.selected)
      .map(s => s.market.code);
  };

  const handleAnalyze = () => {
    const selectedMarkets = getSelectedMarkets();
    if (content && selectedMarkets.length > 0) {
      onAnalyze({
        content,
        markets: selectedMarkets,
      });
    }
  };

  const selectedCount = marketSelections.filter(s => s.selected).length;

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 section-gradient"></div>
      
      {/* Top gradient stripe */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-green-500 via-yellow-500 to-red-500"></div>
      
      <div className="relative z-10 p-4 md:p-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors mb-4"
            >
              <ArrowLeft className="h-5 w-5" />
              Back to Home
            </button>
            <h1 className="text-4xl font-bold text-slate-900 mb-2">
              Cultural Content Analysis
            </h1>
            <p className="text-gray-600">
              Upload your content and select target markets for cultural validation
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Content Upload Section */}
            <div className="space-y-6">
              <div className="bg-white rounded-2xl shadow-xl p-6">
                <h2 className="text-xl font-semibold text-slate-900 mb-4 flex items-center gap-2">
                  <FileText className="h-5 w-5 text-green-600" />
                  Content Input
                </h2>
                
                {/* Text Input */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Enter your marketing content
                  </label>
                  <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Enter your marketing content here..."
                    className="w-full h-40 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
                  />
                </div>
              </div>
            </div>

            {/* Market Selection Section */}
            <div className="space-y-6">
              <div className="bg-white rounded-2xl shadow-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-slate-900 flex items-center gap-2">
                    <Globe className="h-5 w-5 text-green-600" />
                    Target Markets ({selectedCount} selected)
                  </h2>
                  <div className="flex gap-2">
                    <button
                      onClick={selectAll}
                      className="text-sm px-3 py-1 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                    >
                      Select All
                    </button>
                    <button
                      onClick={clearAll}
                      className="text-sm px-3 py-1 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
                    >
                      Clear
                    </button>
                  </div>
                </div>

                <div className="space-y-3 max-h-[500px] overflow-y-auto">
                  {marketSelections.map((selection) => (
                    <motion.div
                      key={selection.market.code}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
                        selection.selected
                          ? 'border-green-500 bg-green-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div onClick={() => toggleMarket(selection.market.code)}>
                        <div className="flex items-start gap-3">
                          <div className="w-12 h-9 rounded overflow-hidden shadow-sm flex-shrink-0">
                            <Image
                              src={selection.market.flag}
                              alt={`${selection.market.name} flag`}
                              width={48}
                              height={36}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <h3 className="font-semibold text-slate-900">
                                {selection.market.name}
                              </h3>
                              <div className="flex items-center gap-2">
                                <span className="text-sm text-gray-500">
                                  {selection.market.languageName}
                                </span>
                                <div
                                  className={`w-5 h-5 rounded-full border-2 ${
                                    selection.selected
                                      ? 'bg-green-500 border-green-500'
                                      : 'border-gray-300'
                                  } transition-colors`}
                                >
                                  {selection.selected && (
                                    <svg
                                      className="w-full h-full text-white p-0.5"
                                      fill="currentColor"
                                      viewBox="0 0 20 20"
                                    >
                                      <path
                                        fillRule="evenodd"
                                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                        clipRule="evenodd"
                                      />
                                    </svg>
                                  )}
                                </div>
                              </div>
                            </div>
                            <p className="text-sm text-gray-600 mt-1">
                              {selection.market.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Analyze Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAnalyze}
                disabled={!content || selectedCount === 0}
                className={`w-full py-4 px-6 rounded-xl font-semibold text-white transition-all ${
                  content && selectedCount > 0
                    ? 'bg-gradient-to-r from-green-600 to-green-500 hover:from-green-700 hover:to-green-600 shadow-lg'
                    : 'bg-gray-300 cursor-not-allowed'
                }`}
              >
                {content && selectedCount > 0
                  ? `Analyze for ${selectedCount} Market${selectedCount > 1 ? 's' : ''}`
                  : 'Select content and markets to continue'}
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}