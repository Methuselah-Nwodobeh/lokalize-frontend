export interface Market {
  code: string;
  name: string;
  fullName: string; // Full country name for API
  language: string;
  languageName: string;
  flag: string; // Path to flag image
  description: string;
}

export interface BackendResponse {
  status?: string;
  analysis?: {
    issues?: string[];
    recommendations?: string[];
  } | string | null;
  new_ad?: {
    new_ad?: string;
    translated_ad?: string;
    reasoning?: string;
  } | string | null;
  confidence_score?: number;
  compatibility_score?: number;
}

export interface MarketResult {
  id: string;
  name: string;
  score: number;
  confidenceScore: number;
  culturalIssues: string[];
  recommendations: string[];
  original: string;
  localized: string;
  language: string;
  status: 'success' | 'error' | 'processing';
  error?: string;
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://kw7zi013rc.execute-api.us-west-2.amazonaws.com/dev';

// MVP: Only 3 countries in specific order
export const AVAILABLE_MARKETS: Market[] = [
  { 
    code: 'GH', 
    name: 'Ghana',
    fullName: 'Ghana', // Full name for API
    language: 'en',
    languageName: 'English',
    flag: '/flags/gh.svg',
    description: 'Community values, heritage pride'
  },
  { 
    code: 'SA', 
    name: 'Saudi Arabia',
    fullName: 'Saudi Arabia', // Full name for API
    language: 'ar',
    languageName: 'Arabic',
    flag: '/flags/sa.svg',
    description: 'Modesty requirements, luxury market'
  },
  { 
    code: 'US', 
    name: 'United States',
    fullName: 'United States of America', // Full name for API
    language: 'en',
    languageName: 'English',
    flag: '/flags/us.svg',
    description: 'Individual expression, sustainability focus'
  }
];

export async function analyzeForMarket(
  content: string, 
  market: Market,
  onProgress?: (status: string) => void
): Promise<MarketResult> {
  try {
    if (onProgress) {
      onProgress(`Analyzing for ${market.name}...`);
    }

    const response = await fetch(`${API_BASE_URL}/analyze-and-generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ad_content: content,
        target_country: market.fullName, // Use full country name
        language: market.language
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.detail || `Failed to analyze for ${market.name}`);
    }

    const data: BackendResponse = await response.json();

    // Log the response for debugging
    console.log('API Response:', data);
    console.log('Raw compatibility_score:', data.compatibility_score);
    console.log('Raw confidence_score:', data.confidence_score);

    // Validate response structure
    if (!data || typeof data !== 'object') {
      throw new Error('Invalid response format from API');
    }

    // Helper function to format lists in text
    const formatListText = (text: string): string[] => {
      if (!text) return [];
      
      // Split by numbered lists (1. 2. 3. etc.) or dash-separated lists
      const numberedListRegex = /(\d+\.\s*)/g;
      const dashListRegex = /(\s*-\s*)/g;
      
      let items: string[] = [];
      
      // Check for numbered lists first
      if (numberedListRegex.test(text)) {
        items = text.split(numberedListRegex)
          .filter(item => item.trim() && !/^\d+\.\s*$/.test(item))
          .map(item => item.trim());
      }
      // Check for dash-separated lists
      else if (dashListRegex.test(text)) {
        items = text.split(dashListRegex)
          .filter(item => item.trim() && item.trim() !== '-')
          .map(item => item.trim());
      }
      // If no list indicators, treat as single item
      else {
        items = [text.trim()];
      }
      
      return items.filter(item => item.length > 0);
    };

    // Extract cultural issues and recommendations from structured analysis
    let culturalIssues: string[] = [];
    let recommendations: string[] = [];
    
    if (data.analysis && typeof data.analysis === 'object' && data.analysis.issues) {
      // Use structured analysis if available - format each item for lists
      culturalIssues = (data.analysis.issues || []).flatMap(issue => formatListText(issue));
      recommendations = (data.analysis.recommendations || []).flatMap(rec => formatListText(rec));
    } else if (data.analysis && typeof data.analysis === 'string') {
      // Parse string analysis if needed
      const analysisLines = data.analysis.split('\n').filter(line => line.trim());
      let currentSection = '';
      
      analysisLines.forEach(line => {
        if (line.toLowerCase().includes('cultural') || line.toLowerCase().includes('issue') || line.toLowerCase().includes('problem')) {
          currentSection = 'issues';
        } else if (line.toLowerCase().includes('recommend') || line.toLowerCase().includes('suggestion') || line.toLowerCase().includes('improve')) {
          currentSection = 'recommendations';
        } else if (line.trim() && currentSection === 'issues') {
          culturalIssues.push(...formatListText(line));
        } else if (line.trim() && currentSection === 'recommendations') {
          recommendations.push(...formatListText(line));
        }
      });
      
      // If no structured data found, format the whole analysis as cultural insight
      if (culturalIssues.length === 0) {
        culturalIssues.push(...formatListText(data.analysis));
      }
    }

    // Helper function to extract and format localized ad content
    const extractLocalizedContent = (rawContent: string): string => {
      if (!rawContent) return '';
      
      // Look for quoted content that represents the actual ad
      const quotedContentRegex = /"([^"]+)"/g;
      const quotedMatches = rawContent.match(quotedContentRegex);
      
      if (quotedMatches && quotedMatches.length > 0) {
        // Use the first or longest quoted content as the main ad
        const mainAd = quotedMatches.reduce((longest, current) => 
          current.length > longest.length ? current : longest
        ).replace(/"/g, '').trim();
        
        // Extract bullet points and format them
        const bulletRegex = /•\s*([^•\n]+)/g;
        const bullets = [];
        let match;
        
        while ((match = bulletRegex.exec(rawContent)) !== null) {
          bullets.push(match[1].trim());
        }
        
        // If we have bullets, format them as a list
        if (bullets.length > 0) {
          const bulletList = bullets.map(bullet => `• ${bullet}`).join('\n');
          return `${mainAd}\n\n${bulletList}`;
        }
        
        return mainAd;
      }
      
      // If no quoted content, look for structured content with explanations
      if (rawContent.includes('Here\'s') || rawContent.includes('This version:') || rawContent.includes('Alternative')) {
        // Split by common separators to find the actual ad content
        const sections = rawContent.split(/(?:Here's|This version:|Alternative option:)/i);
        
        for (const section of sections) {
          // Look for quoted content in each section
          const sectionQuoted = section.match(/"([^"]+)"/);
          if (sectionQuoted) {
            const adContent = sectionQuoted[1].trim();
            
            // Extract any bullet explanations that follow
            const bulletRegex = /•\s*([^•\n]+)/g;
            const explanations = [];
            let match;
            
            while ((match = bulletRegex.exec(section)) !== null) {
              explanations.push(match[1].trim());
            }
            
            if (explanations.length > 0) {
              const explanationList = explanations.map(exp => `• ${exp}`).join('\n');
              return `${adContent}\n\n**Why this works:**\n${explanationList}`;
            }
            
            return adContent;
          }
        }
      }
      
      // Fallback: format any bullet points found in the raw content
      const formattedItems = formatListText(rawContent);
      return formattedItems.length > 1 ? formattedItems.join('\n• ') : rawContent;
    };

    // Extract localized content from nested new_ad object
    let localizedContent = '';
    if (data.new_ad) {
      if (typeof data.new_ad === 'string') {
        localizedContent = extractLocalizedContent(data.new_ad);
      } else if (typeof data.new_ad === 'object') {
        // Use the new_ad field from the nested object, fallback to translated_ad
        const adText = data.new_ad.new_ad || data.new_ad.translated_ad || JSON.stringify(data.new_ad);
        localizedContent = extractLocalizedContent(adText);
      }
    } else {
      localizedContent = content; // Fallback to original
    }

    // Handle score scaling - API might return different scales
    const normalizeScore = (score: number | undefined, defaultValue: number = 75): number => {
      if (score === undefined || score === null) return defaultValue;
      
      // If score is between 0-1, multiply by 100 to get percentage
      if (score <= 1) {
        return Math.round(score * 100);
      }
      
      // If score is between 1-5 (like 3.0), convert to percentage scale
      if (score <= 5) {
        return Math.round((score / 5) * 100);
      }
      
      // If score is between 1-10, convert to percentage scale  
      if (score <= 10) {
        return Math.round((score / 10) * 100);
      }
      
      // If score is already 0-100, just round it and cap at 100
      return Math.min(Math.round(score), 100);
    };

    return {
      id: market.code,
      name: market.name,
      score: normalizeScore(data.compatibility_score),
      confidenceScore: normalizeScore(data.confidence_score),
      culturalIssues: culturalIssues.length > 0 ? culturalIssues : ['No specific cultural issues identified'],
      recommendations: recommendations.length > 0 ? recommendations : [
        'Adapt imagery to local preferences',
        'Consider local color symbolism',
        'Review messaging for cultural sensitivity'
      ],
      original: content,
      localized: localizedContent,
      language: market.languageName,
      status: 'success'
    };
  } catch (error) {
    console.error(`Error analyzing for ${market.name}:`, error);
    return {
      id: market.code,
      name: market.name,
      score: 0, // Error state = 0%
      confidenceScore: 0, // Error state = 0%
      culturalIssues: [],
      recommendations: [],
      original: content,
      localized: '',
      language: market.languageName,
      status: 'error',
      error: error instanceof Error ? error.message : 'Analysis failed'
    };
  }
}

export async function analyzeForMultipleMarkets(
  content: string,
  marketCodes: string[],
  onProgress?: (market: string, status: string) => void
): Promise<MarketResult[]> {
  const results: MarketResult[] = [];
  const markets = AVAILABLE_MARKETS.filter(m => marketCodes.includes(m.code));

  for (const market of markets) {
    const result = await analyzeForMarket(
      content, 
      market,
      (status) => onProgress?.(market.code, status)
    );
    results.push(result);
    
    // Add a small delay between requests to avoid rate limiting
    if (markets.indexOf(market) < markets.length - 1) {
      await new Promise(resolve => setTimeout(resolve, 500));
    }
  }

  return results;
}