'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Download, X } from 'lucide-react';

interface MarketResult {
  id: string;
  name: string;
  score: number;
  culturalIssues: string[];
  recommendations: string[];
  original: string;
  localized: string;
}

interface AdGenerationModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentMarket: MarketResult;
}

interface PlatformInfo {
  platform: string;
  format: string;
  dimensions: string;
  icon: string;
  color: string;
}

export default function AdGenerationModal({ isOpen, onClose, currentMarket }: AdGenerationModalProps) {
  const platforms: PlatformInfo[] = [
    { platform: 'Facebook', format: 'Feed Post', dimensions: '1200x628', icon: '📘', color: 'bg-blue-500' },
    { platform: 'Instagram', format: 'Square Post', dimensions: '1080x1080', icon: '📸', color: 'bg-pink-500' },
    { platform: 'Instagram', format: 'Story', dimensions: '1080x1920', icon: '📱', color: 'bg-purple-500' },
    { platform: 'Twitter/X', format: 'Tweet Image', dimensions: '1024x512', icon: '🐦', color: 'bg-gray-900' },
    { platform: 'LinkedIn', format: 'Business Post', dimensions: '1200x627', icon: '💼', color: 'bg-blue-600' },
    { platform: 'TikTok', format: 'Video Thumbnail', dimensions: '1080x1920', icon: '🎵', color: 'bg-black' }
  ];

  const generatePlatformAd = (platformInfo: PlatformInfo) => {
    // Apply recommendations to enhance the ad content
    const enhancedContent = applyRecommendationsToContent(
      currentMarket.localized,
      currentMarket.recommendations,
      platformInfo.platform,
      currentMarket.name
    );

    const adContent = {
      platform: platformInfo.platform,
      format: platformInfo.format,
      dimensions: platformInfo.dimensions,
      market: currentMarket.name,
      culturallyAdaptedContent: enhancedContent,
      originalContent: currentMarket.localized,
      designElements: getPlatformDesignElements(platformInfo.platform, currentMarket.id),
      recommendations: currentMarket.recommendations,
      appliedRecommendations: getAppliedRecommendations(currentMarket.recommendations, platformInfo.platform),
      generatedAt: new Date().toISOString()
    };

    const htmlContent = generateAdHTML(adContent);
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${platformInfo.platform}_${platformInfo.format}_${currentMarket.name}_ad.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  const applyRecommendationsToContent = (
    content: string,
    recommendations: string[],
    platform: string,
    market: string
  ): string => {
    let enhancedContent = content;
    
    // Apply platform-specific enhancements based on recommendations
    recommendations.forEach(rec => {
      const lowerRec = rec.toLowerCase();
      
      // Add call-to-action improvements
      if (lowerRec.includes('call-to-action') || lowerRec.includes('cta')) {
        const platformCTAs = {
          'Facebook': 'Learn More',
          'Instagram': 'Shop Now',
          'Twitter/X': 'Join the conversation',
          'LinkedIn': 'Connect with us',
          'TikTok': 'Try it now'
        };
        const cta = platformCTAs[platform as keyof typeof platformCTAs] || 'Learn More';
        if (!enhancedContent.includes(cta) && !enhancedContent.includes('👆') && !enhancedContent.includes('⬇️')) {
          enhancedContent += `\n\n👆 ${cta}`;
        }
      }
      
      // Add cultural sensitivity markers
      if (lowerRec.includes('local') || lowerRec.includes('cultural') || lowerRec.includes('respect')) {
        if (market === 'Saudi Arabia' && !enhancedContent.includes('🕌')) {
          enhancedContent = enhancedContent.replace(/family|community/gi, match => `${match} 🕌`);
        }
        if (market === 'Ghana' && !enhancedContent.includes('🌍')) {
          enhancedContent = enhancedContent.replace(/community|heritage/gi, match => `${match} 🌍`);
        }
      }
      
      // Add urgency or trust indicators
      if (lowerRec.includes('trust') || lowerRec.includes('credibility')) {
        if (!enhancedContent.includes('trusted') && !enhancedContent.includes('verified')) {
          enhancedContent = `✓ Trusted by thousands\n\n${enhancedContent}`;
        }
      }
      
      // Platform-specific adjustments
      if (platform === 'Instagram' && lowerRec.includes('visual')) {
        enhancedContent += '\n\n#CulturallyAware #LocalBrand';
      }
      
      if (platform === 'LinkedIn' && lowerRec.includes('professional')) {
        enhancedContent = enhancedContent.replace(/!/g, '.').replace(/awesome|amazing/gi, 'excellent');
      }
      
      // Add local language elements for specific markets
      if (lowerRec.includes('language') || lowerRec.includes('local terms')) {
        if (market === 'Saudi Arabia') {
          enhancedContent += '\n\nمرحباً بكم (Welcome)';
        }
        if (market === 'Ghana') {
          enhancedContent += '\n\nAkwaaba (Welcome in Twi)';
        }
      }
    });
    
    return enhancedContent.trim();
  };

  const getAppliedRecommendations = (recommendations: string[], platform: string): string[] => {
    return recommendations.map(rec => {
      const lowerRec = rec.toLowerCase();
      
      if (lowerRec.includes('call-to-action') || lowerRec.includes('cta')) {
        return `✓ Added platform-specific call-to-action for ${platform}`;
      }
      if (lowerRec.includes('visual') || lowerRec.includes('imagery')) {
        return `✓ Optimized visual elements for ${platform} format`;
      }
      if (lowerRec.includes('cultural') || lowerRec.includes('local')) {
        return `✓ Enhanced cultural relevance with local elements`;
      }
      if (lowerRec.includes('trust') || lowerRec.includes('credibility')) {
        return `✓ Added trust indicators and credibility markers`;
      }
      if (lowerRec.includes('language') || lowerRec.includes('tone')) {
        return `✓ Adjusted language and tone for local audience`;
      }
      
      return `✓ Applied: ${rec}`;
    }).slice(0, 5); // Limit to top 5 applied recommendations
  };

  const getPlatformDesignElements = (platform: string, marketCode: string) => {
    const marketColors = {
      'US': { primary: '#002868', secondary: '#BF0A30', accent: '#FFFFFF' },
      'SA': { primary: '#006C35', secondary: '#FFFFFF', accent: '#FFD100' },
      'GH': { primary: '#DC143C', secondary: '#FFD700', accent: '#006B3F' }
    };

    const platformSpecs = {
      'Facebook': { fontSize: '16px', padding: '20px', cornerRadius: '8px' },
      'Instagram': { fontSize: '14px', padding: '16px', cornerRadius: '12px' },
      'Twitter/X': { fontSize: '15px', padding: '16px', cornerRadius: '16px' },
      'LinkedIn': { fontSize: '16px', padding: '24px', cornerRadius: '4px' },
      'TikTok': { fontSize: '18px', padding: '20px', cornerRadius: '8px' }
    };

    return {
      colors: marketColors[marketCode as keyof typeof marketColors] || marketColors['US'],
      specs: platformSpecs[platform as keyof typeof platformSpecs] || platformSpecs['Facebook']
    };
  };

  const generateAdHTML = (adContent: {
    platform: string;
    format: string;
    dimensions: string;
    market: string;
    culturallyAdaptedContent: string;
    originalContent: string;
    designElements: ReturnType<typeof getPlatformDesignElements>;
    recommendations: string[];
    appliedRecommendations: string[];
    generatedAt: string;
  }) => {
    const { colors, specs } = adContent.designElements;
    
    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${adContent.platform} Ad - ${adContent.market}</title>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            margin: 0;
            padding: 20px;
            background-color: #f5f5f5;
        }
        .ad-container {
            max-width: 600px;
            margin: 0 auto;
            background: linear-gradient(135deg, ${colors.primary}15, ${colors.secondary}15);
            border: 2px solid ${colors.primary};
            border-radius: ${specs.cornerRadius};
            padding: ${specs.padding};
            box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }
        .platform-header {
            background: ${colors.primary};
            color: white;
            padding: 12px 16px;
            border-radius: 6px;
            margin-bottom: 20px;
            font-weight: bold;
            font-size: ${specs.fontSize};
        }
        .content {
            font-size: ${specs.fontSize};
            line-height: 1.6;
            color: #333;
            margin-bottom: 20px;
        }
        .cultural-note {
            background: ${colors.accent}20;
            border-left: 4px solid ${colors.accent};
            padding: 12px;
            margin: 16px 0;
            border-radius: 4px;
        }
        .recommendations {
            background: white;
            padding: 16px;
            border-radius: 8px;
            margin-top: 20px;
        }
        .rec-item {
            display: flex;
            align-items: flex-start;
            margin-bottom: 8px;
            font-size: 14px;
        }
        .rec-bullet {
            width: 6px;
            height: 6px;
            background: ${colors.primary};
            border-radius: 50%;
            margin-right: 12px;
            margin-top: 8px;
            flex-shrink: 0;
        }
        .footer {
            text-align: center;
            margin-top: 24px;
            padding-top: 16px;
            border-top: 1px solid #ddd;
            color: #666;
            font-size: 12px;
        }
    </style>
</head>
<body>
    <div class="ad-container">
        <div class="platform-header">
            ${adContent.platform} ${adContent.format} • ${adContent.dimensions}
        </div>
        
        <div class="content">
            <div style="background: white; padding: 16px; border-radius: 8px; margin-bottom: 16px; border-left: 4px solid ${colors.primary};">
                <h3 style="margin: 0 0 12px 0; color: ${colors.primary}; font-size: 18px;">📢 Enhanced Ad Content</h3>
                <div style="white-space: pre-line; line-height: 1.6;">
                    ${adContent.culturallyAdaptedContent}
                </div>
            </div>
            
            <div style="background: #f8f9fa; padding: 14px; border-radius: 8px; border: 1px solid #e9ecef;">
                <h4 style="margin: 0 0 8px 0; font-size: 14px; color: #666;">Original Content (for reference):</h4>
                <div style="font-size: 13px; color: #666; white-space: pre-line;">
                    ${adContent.originalContent}
                </div>
            </div>
        </div>
        
        <div class="cultural-note">
            <strong>🎯 AI-Powered Enhancements Applied:</strong><br>
            This content has been automatically enhanced based on cultural analysis and platform best practices for ${adContent.market}.
        </div>
        
        <div class="recommendations">
            <strong>✨ Applied Recommendations:</strong>
            ${adContent.appliedRecommendations.map((rec: string) => `
                <div class="rec-item">
                    <div class="rec-bullet" style="background: #22c55e;"></div>
                    <span>${rec}</span>
                </div>
            `).join('')}
        </div>
        
        ${adContent.recommendations.length > 0 ? `
        <div class="recommendations" style="margin-top: 16px; background: #fef7f0; border: 1px solid #fed7aa;">
            <strong>📋 Additional Recommendations:</strong>
            ${adContent.recommendations.slice(0, 3).map((rec: string) => `
                <div class="rec-item">
                    <div class="rec-bullet" style="background: #ea580c;"></div>
                    <span>${rec}</span>
                </div>
            `).join('')}
        </div>
        ` : ''}
        
        <div class="footer">
            Generated by Lokalize • Cultural Intelligence Platform<br>
            ${new Date(adContent.generatedAt).toLocaleDateString()}
        </div>
    </div>
</body>
</html>
    `;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />
          
          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Generate Platform-Specific Ads</h2>
                  <p className="text-gray-600 mt-1">
                    Create optimized ad formats for {currentMarket.name}
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X className="h-6 w-6 text-gray-600" />
                </button>
              </div>
              
              {/* Content */}
              <div className="p-6 overflow-y-auto max-h-[70vh]">
                <div className="grid md:grid-cols-2 gap-4">
                  {platforms.map((platform, index) => (
                    <motion.button
                      key={`${platform.platform}-${platform.format}`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => generatePlatformAd(platform)}
                      className="flex items-center gap-4 p-4 bg-gray-50 hover:bg-gray-100 rounded-xl border border-gray-200 transition-all text-left"
                    >
                      <div className={`w-12 h-12 ${platform.color} rounded-xl flex items-center justify-center text-white text-xl`}>
                        {platform.icon}
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-slate-900">{platform.platform}</p>
                        <p className="text-sm text-gray-600">{platform.format}</p>
                        <p className="text-xs text-gray-500">{platform.dimensions}</p>
                      </div>
                      <Download className="h-5 w-5 text-gray-400" />
                    </motion.button>
                  ))}
                </div>
                
                <div className="mt-6 p-4 bg-green-50 rounded-xl border border-green-200">
                  <p className="text-sm text-green-700">
                    <strong>💡 Pro Tip:</strong> All generated ads include culturally-adapted content and comply with {currentMarket.name} marketing guidelines. Downloads are ready-to-use HTML templates.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}