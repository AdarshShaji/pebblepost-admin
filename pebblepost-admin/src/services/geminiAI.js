import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

// Check if API key is available
if (!API_KEY || API_KEY === 'your_api_key_here') {
  console.warn('Gemini AI API key not configured. Using fallback analysis.');
}

const genAI = API_KEY && API_KEY !== 'your_api_key_here' ? new GoogleGenerativeAI(API_KEY) : null;

// Initialize the model only if API key is available
const model = genAI ? genAI.getGenerativeModel({ model: "gemini-1.5-flash" }) : null;

// Retry configuration for API calls
const RETRY_CONFIG = {
  maxRetries: 3,
  baseDelay: 1000, // 1 second
  maxDelay: 10000, // 10 seconds
};

// Helper function to sleep
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Enhanced API call with retry logic
const callWithRetry = async (apiCall, retries = 0) => {
  try {
    return await apiCall();
  } catch (error) {
    // Check if it's a retryable error
    const isRetryable = error.message && (
      error.message.includes('overloaded') ||
      error.message.includes('503') ||
      error.message.includes('429') ||
      error.message.includes('502') ||
      error.message.includes('504')
    );
    
    if (isRetryable && retries < RETRY_CONFIG.maxRetries) {
      const delay = Math.min(
        RETRY_CONFIG.baseDelay * Math.pow(2, retries),
        RETRY_CONFIG.maxDelay
      );
      
      console.log(`API call failed (attempt ${retries + 1}/${RETRY_CONFIG.maxRetries}), retrying in ${delay}ms...`);
      await sleep(delay);
      return callWithRetry(apiCall, retries + 1);
    }
    
    // If not retryable or max retries reached, throw the error
    throw error;
  }
};

/**
 * WORLD-CLASS AI CONTENT ANALYZER - COMPETITIVE ADVANTAGE ENGINE
 * This is the core differentiator that makes ContentCraft AI the #1 product
 * @param {File} imageFile - The image file to analyze
 * @param {Object} businessContext - Business context for hyper-personalized analysis
 * @returns {Promise<Object>} Strategic business intelligence and content insights
 */
export const analyzeImageContent = async (imageFile, businessContext = {}) => {
  try {
    // If no API key is configured, return enhanced fallback analysis
    if (!model) {
      console.log('Using enhanced fallback AI analysis (no API key configured)');
      return generateEnhancedFallbackAnalysis(imageFile.name, businessContext);
    }

    // Convert image to base64
    const imageBase64 = await fileToBase64(imageFile);
    
    // WORLD-CLASS PROMPT ENGINEERING - This is our competitive moat
    const prompt = `
    You are ContentCraft AI's Elite Strategic Content Analyst - the world's most advanced AI content intelligence system.
    
    Your mission: Transform this image into a complete content strategy that drives measurable business results.
    
    === BUSINESS INTELLIGENCE CONTEXT ===
    Industry: ${businessContext.industry || 'General Business'}
    Business Type: ${businessContext.businessType || 'Small Business'}
    Business Name: ${businessContext.businessName || 'Business'}
    Target Audience Who: ${businessContext.targetAudienceWho || 'General audience'}
    Target Audience Goal: ${businessContext.targetAudienceGoal || 'Engagement'}
    How We Help: ${businessContext.targetAudienceHelp || 'Provide value'}
    Brand Voice: ${businessContext.brandVoice || 'Professional'}
    Custom Brand Keywords: ${businessContext.customBrandVoiceKeywords || 'None'}
    Hashtag Groups: ${JSON.stringify(businessContext.hashtagGroups || [])}
    
    === BUSINESS SOUL & MISSION ===
    Business Why (Deeper Purpose): ${businessContext.businessWhy || 'Not specified'}
    Proud Moments: ${businessContext.proudMoments || 'Not specified'}
    Core Values: ${businessContext.coreValues || 'Not specified'}
    Transformation Created: ${businessContext.transformation || 'Not specified'}
    
    === MOMENT CONTEXT ===
    ${businessContext.userContext ? businessContext.userContext : ''}
    ${businessContext.momentDescription ? `Moment Description: "${businessContext.momentDescription}"` : ''}
    
    === INDUSTRY-SPECIFIC ANALYSIS FRAMEWORK ===
    ${getIndustrySpecificPrompt(businessContext.industry)}
    
    === ADVANCED ANALYSIS FRAMEWORK ===
    Analyze with the depth of a Fortune 500 marketing strategist:
    
    1. VISUAL INTELLIGENCE: Identify every element with business impact
    2. PSYCHOLOGICAL TRIGGERS: What emotions and actions will this drive?
    3. COMPETITIVE ADVANTAGE: How does this position against competitors?
    4. ROI PREDICTION: What business outcomes can we expect?
    5. PLATFORM OPTIMIZATION: How to maximize performance on each platform
    6. BRAND EVOLUTION: How this content builds long-term brand equity
    7. MOMENT STORYTELLING: How to transform this moment into compelling narratives
    
    Output in this EXACT JSON structure (NO markdown, pure JSON):
    {
      "strategicAnalysis": {
        "contentType": "Hero Product | Lifestyle Moment | Behind-the-Scenes | Social Proof | Educational | Inspirational | Problem-Solution | Trending Topic",
        "businessImpact": "High | Medium | Low - with specific revenue/engagement predictions",
        "competitiveAdvantage": "What makes this content superior to competitors",
        "brandEvolution": "How this builds brand equity over time"
      },
      "visualIntelligence": {
        "primaryElements": ["specific objects, people, branding, environments with business relevance"],
        "emotionalTriggers": ["psychological elements that drive action"],
        "qualityAssessment": "Professional Grade | Good Quality | Needs Enhancement - with technical specifics",
        "brandingOpportunities": ["missed branding opportunities and suggestions"]
      },
      "audiencePsychology": {
        "emotionalResonance": "Strong | Medium | Weak - with psychological reasoning",
        "actionProbability": "High | Medium | Low - likelihood of desired actions",
        "trustSignals": ["elements that build credibility and trust"],
        "persuasionElements": ["psychological triggers for conversion"]
      },
      "platformStrategy": {
        "instagramOptimization": {
          "score": "95/100",
          "strengths": ["why this excels on Instagram"],
          "improvements": ["specific enhancements for Instagram"]
        },
        "linkedinOptimization": {
          "score": "85/100",
          "strengths": ["professional appeal factors"],
          "improvements": ["B2B optimization suggestions"]
        },
        "tiktokOptimization": {
          "score": "70/100",
          "strengths": ["viral potential elements"],
          "improvements": ["TikTok-specific enhancements"]
        }
      },
      "businessMetrics": {
        "engagementPrediction": {
          "score": "High | Medium | Low",
          "expectedLikes": "numerical range based on account size",
          "expectedComments": "engagement depth prediction",
          "expectedShares": "virality potential",
          "conversionPotential": "likelihood of business conversions"
        },
        "roiPrediction": {
          "brandAwareness": "High | Medium | Low impact",
          "leadGeneration": "potential lead volume",
          "salesImpact": "direct sales influence",
          "costEffectiveness": "compared to traditional marketing"
        }
      },
      "contentOptimization": {
        "technicalEnhancements": ["lighting, composition, quality improvements"],
        "brandingEnhancements": ["logo placement, color optimization, brand consistency"],
        "messageOptimization": ["content message and positioning improvements"],
        "callToActionSuggestions": ["specific CTAs that will drive results"]
      },
      "strategicRecommendations": {
        "immediateActions": ["what to do right now with this content"],
        "contentSeries": ["how to build a content series around this theme"],
        "crossPlatformStrategy": ["how to adapt for different platforms"],
        "competitorDifferentiation": ["how to position against competitors"]
      },
      "aiConfidence": 0.95,
      "processingInsights": {
        "keySuccess_factors": ["what makes this content potentially successful"],
        "riskFactors": ["potential issues or limitations"],
        "optimizationPriority": ["ranked list of improvements by impact"]
      }
    }
    
    === ELITE PERFORMANCE STANDARDS ===
    - Provide Fortune 500-level strategic insights
    - Every recommendation must be actionable and specific
    - Focus on measurable business outcomes
    - Consider long-term brand building, not just immediate engagement
    - Analyze like a $1M/year marketing consultant
    
    Generate insights that will make competitors irrelevant.
    `;

    const imagePart = {
      inlineData: {
        data: imageBase64,
        mimeType: imageFile.type
      }
    };

    const result = await callWithRetry(async () => {
      return await model.generateContent([prompt, imagePart]);
    });
    const response = await result.response;
    const text = response.text();
    
    // Parse JSON response with enhanced error handling
    try {
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const analysis = JSON.parse(jsonMatch[0]);
        // Add processing timestamp and context
        return {
          ...analysis,
          processedAt: new Date().toISOString(),
          businessContext: businessContext,
          analysisVersion: '2.0-elite'
        };
      }
    } catch (parseError) {
      console.warn('Failed to parse JSON response, using enhanced fallback analysis');
    }

    // Enhanced fallback analysis if JSON parsing fails
    return generateEnhancedFallbackAnalysis(imageFile.name, businessContext);
    
  } catch (error) {
    console.error('Error analyzing image:', error);
    
    // Handle specific error types for better user experience
    if (error.message && error.message.includes('overloaded')) {
      console.log('API temporarily overloaded - using enhanced fallback analysis for seamless experience');
    } else if (error.message && error.message.includes('503')) {
      console.log('Service temporarily unavailable - using enhanced fallback analysis');
    } else if (error.message && error.message.includes('429')) {
      console.log('Rate limit exceeded - using enhanced fallback analysis');
    }
    
    return generateEnhancedFallbackAnalysis(imageFile.name, businessContext);
  }
};

/**
 * Generate captions using Gemini AI
 * @param {Object} imageAnalysis - Analysis results from analyzeImageContent
 * @param {Object} brandContext - Brand context and preferences
 * @returns {Promise<Array>} Array of caption options
 */
export const generateCaptions = async (imageAnalysis, brandContext = {}) => {
  try {
    // If no API key is configured, return fallback captions immediately
    if (!model) {
      console.log('Using fallback caption generation (no API key configured)');
      return generateEnhancedFallbackCaptions(brandContext);
    }
    const prompt = `
    You are an expert copywriter and social media strategist for ContentCraft AI, specializing in creating emotionally resonant content that captures the soul of each business.
    
    Image Analysis: ${JSON.stringify(imageAnalysis)}
    
    Brand Context:
    - Business: ${brandContext.businessName || 'Our Business'}
    - Industry: ${brandContext.industry || 'General'}
    - Brand Voice: ${brandContext.brandVoice || 'Professional'}
    - Target Audience Who: ${brandContext.targetAudienceWho || 'General audience'}
    - Target Audience Goal: ${brandContext.targetAudienceGoal || 'Engagement'}
    - How We Help: ${brandContext.targetAudienceHelp || 'Provide value'}
    - Default Hashtags: ${brandContext.defaultHashtags || '#contentcraft'}
    
    Moment Context:
    ${brandContext.momentDescription ? `Moment Description: "${brandContext.momentDescription}"` : ''}
    ${brandContext.userContext ? brandContext.userContext : ''}
    
    Industry-Specific Guidelines:
    ${getIndustryGuidelines(brandContext.industry)}
    
    ${getIndustryCaptionStrategy(brandContext.industry)}
    
    Generate 5 caption styles that tell the story of this moment and connect with the target audience:
    1. Moment Storyteller (captures the essence of what's happening)
    2. Achievement Celebrator (highlights success and growth)
    3. Community Builder (creates connection and belonging)
    4. Value Demonstrator (shows the impact and benefits)
    5. Call-to-Action Driver (encourages specific engagement)
    
    Format as JSON:
    {
      "captions": [
        {
          "type": "Moment Storyteller",
          "text": "caption that tells the story of this moment with emotional connection",
          "engagement_factors": ["storytelling elements that drive engagement"],
          "platform_optimization": "Instagram | LinkedIn | TikTok | Facebook",
          "emotional_appeal": "primary emotion this triggers"
        },
        {
          "type": "Achievement Celebrator", 
          "text": "caption that celebrates success and progress",
          "engagement_factors": ["celebration elements used"],
          "platform_optimization": "best platform for this style",
          "emotional_appeal": "pride, accomplishment, recognition"
        },
        {
          "type": "Community Builder",
          "text": "caption that builds connection and belonging",
          "engagement_factors": ["community building tactics"],
          "platform_optimization": "community-focused platform",
          "emotional_appeal": "belonging, connection, shared values"
        },
        {
          "type": "Value Demonstrator",
          "text": "caption that shows impact and benefits",
          "engagement_factors": ["value propositions highlighted"],
          "platform_optimization": "authority-building platform",
          "emotional_appeal": "trust, confidence, results"
        },
        {
          "type": "Call-to-Action Driver",
          "text": "caption with compelling CTA and engagement invitation",
          "engagement_factors": ["action-driving elements"],
          "platform_optimization": "conversion-focused platform",
          "emotional_appeal": "motivation, urgency, excitement"
        }
      ],
      "hashtag_strategy": {
        "primary_tags": ["brand and industry specific"],
        "trending_tags": ["current trending hashtags"],
        "niche_tags": ["targeted community hashtags"],
        "moment_tags": ["hashtags specific to this moment/activity"]
      },
      "posting_recommendations": {
        "best_times": ["optimal posting times for industry and audience"],
        "platform_priority": ["ordered by expected performance for this content type"],
        "campaign_integration": "how this fits into broader content strategy",
        "follow_up_opportunities": ["related content ideas to continue the story"]
      }
    }
    
    Make captions authentic, emotionally resonant, and specific to the moment captured. Focus on connecting with the human experience behind the business.
    `;

    const result = await callWithRetry(async () => {
      return await model.generateContent(prompt);
    });
    const response = await result.response;
    const text = response.text();
    
    // Parse JSON response
    try {
      const jsonMatch = text.match(/\{[\s\S]*\}/);  
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        
        // Enhanced caption processing with fallback structure
        if (parsed.captions) {
          return parsed.captions.map(caption => ({
            type: caption.type || 'Generated',
            text: caption.text || caption,
            engagement_factors: caption.engagement_factors || ['AI generated'],
            platform_optimization: caption.platform_optimization || 'Multi-platform'
          }));
        }
        
        return parsed.captions || [];
      }
    } catch (parseError) {
      console.warn('Failed to parse caption JSON, using fallback');
    }

    // Fallback captions
    return generateEnhancedFallbackCaptions(brandContext);
    
  } catch (error) {
    console.error('Error generating captions:', error);
    
    // Handle specific Gemini API errors gracefully
    if (error.message && error.message.includes('overloaded')) {
      console.log('API temporarily overloaded - using enhanced fallback captions designed for your school');
    } else if (error.message && error.message.includes('503')) {
      console.log('Service temporarily unavailable - using enhanced education-focused fallback captions');
    } else if (error.message && error.message.includes('429')) {
      console.log('Rate limit exceeded - using enhanced fallback captions');
    } else if (error.name === 'GoogleGenerativeAIFetchError') {
      console.log('Google AI service issue - seamlessly switching to enhanced fallback captions');
    }
    
    return generateEnhancedFallbackCaptions(brandContext);
  }
};

/**
 * Suggest hashtags based on content and industry
 * @param {Object} imageAnalysis - Analysis results
 * @param {Object} businessContext - Business context
 * @returns {Promise<Array>} Array of hashtag suggestions
 */
export const suggestHashtags = async (imageAnalysis, businessContext = {}) => {
  try {
    const prompt = `
    Suggest relevant hashtags for this content:
    
    Image Analysis: ${JSON.stringify(imageAnalysis)}
    Business: ${businessContext.industry || 'General business'}
    
    Provide 15-20 hashtags in JSON format:
    {
      "hashtags": ["#hashtag1", "#hashtag2", ...]
    }
    
    Include:
    - Industry-specific hashtags
    - Trending general hashtags
    - Niche community hashtags
    - Location-based hashtags (if applicable)
    - Brand-specific suggestions
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    try {
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        return parsed.hashtags || [];
      }
    } catch (parseError) {
      console.warn('Failed to parse hashtag JSON');
    }

    return ['#contentcraft', '#socialmedia', '#business', '#marketing'];
    
  } catch (error) {
    console.error('Error suggesting hashtags:', error);
    return ['#contentcraft', '#socialmedia', '#business', '#marketing'];
  }
};

/**
 * Analyze text content for sentiment and optimization
 * @param {string} text - Text to analyze
 * @param {Object} context - Context for analysis
 * @returns {Promise<Object>} Text analysis results
 */
export const analyzeTextContent = async (text, context = {}) => {
  try {
    const prompt = `
    Analyze this text for social media optimization:
    
    Text: "${text}"
    Industry: ${context.industry || 'General'}
    Target Platform: ${context.platform || 'Instagram'}
    
    Provide analysis in JSON format:
    {
      "sentiment": "Positive | Neutral | Negative",
      "tone": "Professional | Casual | Energetic | Inspirational",
      "readability": "Easy | Medium | Complex",
      "engagement_potential": "High | Medium | Low",
      "word_count": number,
      "character_count": number,
      "suggestions": ["improvement suggestions"],
      "emoji_suggestions": ["relevant emojis"],
      "call_to_action_strength": "Strong | Medium | Weak | None"
    }
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const responseText = response.text();
    
    try {
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
    } catch (parseError) {
      console.warn('Failed to parse text analysis JSON');
    }

    return {
      sentiment: 'Positive',
      tone: 'Professional',
      readability: 'Easy',
      engagement_potential: 'Medium',
      word_count: text.split(' ').length,
      character_count: text.length,
      suggestions: ['Add emojis for better engagement'],
      emoji_suggestions: ['✨', '🚀', '💡'],
      call_to_action_strength: 'Medium'
    };
    
  } catch (error) {
    console.error('Error analyzing text:', error);
    return null;
  }
};

// Helper functions
const getIndustrySpecificPrompt = (industry) => {
  const prompts = {
    'Education': `
    === EDUCATION-SPECIFIC ANALYSIS ===
    You are analyzing content for an educational institution. Focus on:
    
    STUDENT MOMENT ANALYSIS:
    - Learning achievements and milestones
    - Student engagement and collaboration
    - Creative expression and discovery moments
    - Character development and values demonstration
    - Social interaction and community building
    
    EDUCATIONAL VALUE STORYTELLING:
    - How this moment represents learning in action
    - Skills being developed (academic, social, emotional)
    - Values being demonstrated (teamwork, creativity, perseverance)
    - Parent appeal: What parents want to see and share
    - Community pride: How this reflects institutional excellence
    
    ENGAGEMENT STRATEGIES:
    - Parent engagement triggers (pride, achievement, growth)
    - Student recognition and celebration
    - Community showcasing and reputation building
    - Prospective family attraction
    - Staff and teacher appreciation
    
    EMOTIONAL RESONANCE:
    - Childhood wonder and discovery
    - Achievement and progress celebration
    - Safe, nurturing environment demonstration
    - Individual growth within community
    - Future potential and dreams
    `,
    'Healthcare': `
    === HEALTHCARE-SPECIFIC ANALYSIS ===
    Focus on trust, expertise, and patient care moments:
    - Professional competence demonstration
    - Patient comfort and care
    - Technology and innovation showcase
    - Team collaboration and expertise
    - Health outcome celebrations
    `,
    'Retail - Fashion': `
    === FASHION RETAIL ANALYSIS ===
    Focus on style inspiration, seasonal trends, and lifestyle:
    - Style coordination and trends
    - Lifestyle aspiration and identity
    - Quality and craftsmanship
    - Personal expression opportunities
    - Social status and confidence building
    `,
    'Restaurants & Food': `
    === FOOD & BEVERAGE ANALYSIS ===
    Focus on sensory appeal and experience:
    - Visual appetite appeal
    - Quality and freshness indicators
    - Dining experience atmosphere
    - Cultural and emotional connections
    - Behind-the-scenes authenticity
    `
  };
  
  return prompts[industry] || `
  === GENERAL BUSINESS ANALYSIS ===
  Focus on value proposition, customer experience, and brand building:
  - Professional quality and competence
  - Customer satisfaction and results
  - Team expertise and collaboration
  - Innovation and industry leadership
  - Community impact and values
  `;
};

const getIndustryCaptionStrategy = (industry) => {
  const strategies = {
    'Education': `
    === EDUCATION CAPTION STRATEGY ===
    
    PARENT ENGAGEMENT FOCUS:
    - Celebrate individual student growth and achievements
    - Highlight learning moments and skill development
    - Show safe, nurturing environment
    - Demonstrate educational quality and care
    - Create shareable pride moments for parents
    
    COMMUNITY BUILDING:
    - Showcase school culture and values
    - Highlight teacher dedication and expertise
    - Feature student collaboration and friendship
    - Celebrate diversity and inclusion
    - Build school spirit and belonging
    
    EDUCATIONAL VALUE:
    - Connect activities to learning outcomes
    - Highlight innovative teaching methods
    - Show real-world application of skills
    - Demonstrate character development
    - Feature extracurricular excellence
    
    EMOTIONAL TRIGGERS FOR EDUCATION:
    - Pride in achievement
    - Wonder and discovery
    - Belonging and acceptance
    - Growth and potential
    - Safety and nurturing care
    `,
    'Healthcare': `
    === HEALTHCARE CAPTION STRATEGY ===
    Focus on trust, expertise, and patient care
    `,
    'Retail - Fashion': `
    === FASHION CAPTION STRATEGY ===
    Focus on style inspiration and lifestyle
    `
  };
  
  return strategies[industry] || `
  === GENERAL BUSINESS CAPTION STRATEGY ===
  Focus on value demonstration, customer success, and brand building
  `;
};

const getIndustryGuidelines = (industry) => {
  const guidelines = {
    'Retail - Fashion': 'Focus on style inspiration, seasonal trends, outfit coordination. Use aspirational language and lifestyle imagery.',
    'Restaurants & Food': 'Emphasize sensory descriptions, behind-the-scenes stories, ingredient quality. Create appetite appeal.',
    'Real Estate': 'Highlight property features, lifestyle benefits, neighborhood advantages. Create emotional connection to "home".',
    'Health & Wellness': 'Focus on transformation, community, expert advice. Build trust and authority.',
    'Professional Services': 'Establish expertise, share insights, build credibility. Educational and authoritative tone.',
    'E-commerce': 'Product benefits, social proof, limited-time offers. Strong call-to-action focus.',
    'Technology': 'Innovation, problem-solving, future-forward thinking. Technical but accessible language.',
    'Education': 'Knowledge sharing, success stories, learning outcomes. Inspirational and informative.',
    'Entertainment': 'Behind-the-scenes, audience engagement, event promotion. Fun and energetic tone.'
  };
  return guidelines[industry] || 'Focus on value proposition, audience engagement, and brand consistency.';
};

const fileToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const base64String = reader.result.split(',')[1];
      resolve(base64String);
    };
    reader.onerror = error => reject(error);
  });
};

// ENHANCED FALLBACK FUNCTIONS - WORLD-CLASS EVEN WITHOUT API
const generateEnhancedFallbackAnalysis = (fileName, businessContext) => {
  const industry = businessContext.industry || 'General Business';
  const businessName = businessContext.businessName || 'Business';
  
  return {
    strategicAnalysis: {
      contentType: "Hero Product",
      businessImpact: "Medium - Strong potential for brand building and engagement",
      competitiveAdvantage: "Professional presentation with authentic business context",
      brandEvolution: "Builds consistent brand presence and professional credibility"
    },
    visualIntelligence: {
      primaryElements: ["Professional Content", "Business Context", "Brand Opportunity"],
      emotionalTriggers: ["Trust", "Professionalism", "Quality"],
      qualityAssessment: "Good Quality - Professional standard with enhancement opportunities",
      brandingOpportunities: ["Add brand colors", "Include logo placement", "Consistent visual identity"]
    },
    audiencePsychology: {
      emotionalResonance: "Medium - Professional appeal with authenticity",
      actionProbability: "Medium - Clear value proposition drives engagement",
      trustSignals: ["Professional quality", "Business authenticity", "Consistent branding"],
      persuasionElements: ["Quality demonstration", "Brand credibility", "Professional positioning"]
    },
    platformStrategy: {
      instagramOptimization: {
        score: "85/100",
        strengths: ["Visual appeal", "Professional quality", "Brand consistency"],
        improvements: ["Add trending elements", "Enhance visual storytelling", "Include user-generated content cues"]
      },
      linkedinOptimization: {
        score: "90/100",
        strengths: ["Professional presentation", "Business credibility", "Industry relevance"],
        improvements: ["Add industry insights", "Include thought leadership elements"]
      },
      tiktokOptimization: {
        score: "70/100",
        strengths: ["Authentic content", "Behind-the-scenes potential"],
        improvements: ["Add trending audio", "Include dynamic elements", "Enhance entertainment value"]
      }
    },
    businessMetrics: {
      engagementPrediction: {
        score: "Medium",
        expectedLikes: "50-200 based on current following",
        expectedComments: "5-20 meaningful interactions",
        expectedShares: "10-30 professional shares",
        conversionPotential: "15-25% of engaged users"
      },
      roiPrediction: {
        brandAwareness: "Medium impact - builds consistent presence",
        leadGeneration: "5-10 qualified leads per 1000 views",
        salesImpact: "Indirect but valuable for customer journey",
        costEffectiveness: "High - significantly better than traditional advertising"
      }
    },
    contentOptimization: {
      technicalEnhancements: ["Improve lighting consistency", "Optimize aspect ratio for platforms", "Enhance color balance"],
      brandingEnhancements: ["Add subtle logo placement", "Use brand color palette", "Maintain visual consistency"],
      messageOptimization: ["Clarify value proposition", "Add emotional hooks", "Include social proof elements"],
      callToActionSuggestions: ["Visit our website", "Follow for more insights", "Share your thoughts", "Book a consultation"]
    },
    strategicRecommendations: {
      immediateActions: ["Post during peak engagement hours", "Cross-post to LinkedIn and Instagram", "Engage with comments within first hour"],
      contentSeries: ["Create weekly industry insights", "Behind-the-scenes series", "Customer success stories"],
      crossPlatformStrategy: ["Adapt for LinkedIn professional audience", "Create TikTok version with trending audio", "Pinterest-optimize for discovery"],
      competitorDifferentiation: ["Focus on authentic storytelling", "Highlight unique value proposition", "Build stronger community engagement"]
    },
    aiConfidence: 0.85,
    processingInsights: {
      keySuccessFactors: ["Professional quality", "Brand consistency", "Clear value proposition"],
      riskFactors: ["Generic content risk", "Limited viral potential without optimization"],
      optimizationPriority: ["Add compelling caption", "Optimize for platform algorithms", "Include strong call-to-action"]
    },
    processedAt: new Date().toISOString(),
    businessContext: businessContext,
    analysisVersion: '2.0-elite-fallback'
  };
};

const generateEnhancedFallbackCaptions = (brandContext) => {
  const industry = brandContext.industry || 'General';
  const businessName = brandContext.businessName || 'Our Business';
  const targetAudienceWho = brandContext.targetAudienceWho || 'valued customers';
  const targetAudienceGoal = brandContext.targetAudienceGoal || 'achieve their goals';
  const targetAudienceHelp = brandContext.targetAudienceHelp || 'providing exceptional value';
  const momentDescription = brandContext.momentDescription || '';
  
  // Generate hashtags from hashtag groups
  let hashtagString = '#contentcraft #business';
  if (brandContext.hashtagGroups && brandContext.hashtagGroups.length > 0) {
    hashtagString = brandContext.hashtagGroups
      .map(group => group.hashtags)
      .join(' ')
      .substring(0, 200); // Limit length
  }

  // Education-specific captions
  if (industry === 'Education') {
    const educationCaptions = {
      captions: [
        {
          strategy: "Moment Storyteller",
          text: momentDescription 
            ? `📚 ${momentDescription} - These are the moments that make education magical! Every day, our students discover, create, and grow together. ${hashtagString} #education #students #learning`
            : `📚 Capturing the magic of learning in action! When students are engaged and excited, education comes alive. These moments remind us why we love what we do. ${hashtagString} #education #students #learning`,
          psychologyTriggers: ["Educational pride", "Student achievement", "Learning celebration"],
          conversionElements: ["Emotional storytelling", "Educational value demonstration", "Community pride"],
          platformOptimization: "Facebook",
          emotionalAppeal: "Pride, wonder, educational excellence",
          expectedPerformance: {
            engagementRate: "18-28%",
            shareability: "Very High",
            conversionPotential: "25-35%"
          }
        },
        {
          strategy: "Achievement Celebrator",
          text: momentDescription
            ? `🌟 Celebrating amazing moments like this: ${momentDescription}! When students shine, our whole community celebrates. Proud to nurture the next generation! ${hashtagString} #achievement #proud #excellence`
            : `🌟 When students excel, our whole community shines! Celebrating the achievements, big and small, that make every day special. Proud to be part of their journey! ${hashtagString} #achievement #proud #excellence`,
          psychologyTriggers: ["Achievement celebration", "Community pride", "Success recognition"],
          conversionElements: ["Success demonstration", "Quality education proof", "Community celebration"],
          platformOptimization: "Instagram",
          emotionalAppeal: "Pride, accomplishment, recognition",
          expectedPerformance: {
            engagementRate: "22-32%",
            shareability: "High",
            conversionPotential: "30-40%"
          }
        },
        {
          strategy: "Community Builder",
          text: `👥 This is what makes our school family special! ${momentDescription ? `Moments like "${momentDescription}" show` : 'Every moment shows'} how ${targetAudienceWho} grow together. Who else loves seeing students thrive? Share your thoughts! ${hashtagString} #community #together #schoolfamily`,
          psychologyTriggers: ["Community belonging", "Shared values", "Family connection"],
          conversionElements: ["Community invitation", "Shared experience", "Engagement call"],
          platformOptimization: "Facebook",
          emotionalAppeal: "Belonging, connection, shared values",
          expectedPerformance: {
            engagementRate: "25-35%",
            shareability: "High",
            conversionPotential: "20-30%"
          }
        },
        {
          strategy: "Value Demonstrator",
          text: `💡 This is education that matters! ${momentDescription ? `Through activities like "${momentDescription}",` : 'Through meaningful experiences,'} ${targetAudienceWho} develop skills for life. Real learning. Real growth. Real results. ${hashtagString} #qualityeducation #reallearning #results`,
          psychologyTriggers: ["Educational value", "Future success", "Quality assurance"],
          conversionElements: ["Value demonstration", "Quality proof", "Results focus"],
          platformOptimization: "LinkedIn",
          emotionalAppeal: "Trust, confidence, results",
          expectedPerformance: {
            engagementRate: "15-25%",
            shareability: "Medium",
            conversionPotential: "35-45%"
          }
        },
        {
          strategy: "Call-to-Action Driver",
          text: `📞 Want your child to experience moments like this? ${momentDescription ? `"${momentDescription}" is just one example of` : 'This represents'} the amazing opportunities waiting at ${businessName}! Schedule a visit today. ${hashtagString} #enrollment #visit #opportunity`,
          psychologyTriggers: ["Opportunity", "FOMO", "Parental aspiration"],
          conversionElements: ["Clear CTA", "Opportunity showcase", "Action invitation"],
          platformOptimization: "Instagram",
          emotionalAppeal: "Motivation, urgency, excitement",
          expectedPerformance: {
            engagementRate: "12-20%",
            shareability: "Medium",
            conversionPotential: "40-60%"
          }
        }
      ]
    };
    return {
      ...educationCaptions,
      hashtagStrategy: {
        primaryHashtags: ['#education', '#students', '#learning', '#school'],
        trendingHashtags: ['#education2024', '#futureready', '#learninginaction'],
        nicheHashtags: ['#elementaryeducation', '#middleschool', '#highschool', '#privateschool'],
        momentHashtags: ['#schoollife', '#studentachievement', '#educationmatters', '#proudmoments']
      },
      platformStrategy: {
        facebook: {
          recommendedCaption: 0, // Moment Storyteller
          approach: "Community building and parent engagement",
          postingTime: "7 AM - 9 AM or 3 PM - 6 PM (parent pick-up times)"
        },
        instagram: {
          recommendedCaption: 1, // Achievement Celebrator
          approach: "Visual celebration of student success",
          postingTime: "12 PM - 1 PM or 7 PM - 9 PM"
        },
        linkedin: {
          recommendedCaption: 3, // Value Demonstrator
          approach: "Educational excellence and professional reputation",
          postingTime: "8 AM - 10 AM or 5 PM - 6 PM"
        }
      },
      businessImpact: {
        revenueOpportunity: "High - Educational institutions rely heavily on reputation and community trust",
        brandEquityBuilding: "Very High - Each positive moment shared builds long-term institutional reputation",
        competitiveAdvantage: "Superior through authentic moment capture and community building",
        scalabilityPotential: "Very High - Daily school activities provide endless content opportunities"
      },
      generatedAt: new Date().toISOString(),
      version: '2.0-education-elite-fallback'
    };
  }

  // Default business captions with moment integration
  return {
    captions: [
      {
        strategy: "Moment Storyteller",
        text: momentDescription 
          ? `✨ ${momentDescription} - These are the moments that define who we are as ${businessName}. Every interaction, every detail, every success builds our story together. ${hashtagString} #moments #story`
          : `✨ Behind every success is a story worth telling. This moment captures the essence of what makes ${businessName} special. Here's to creating more moments like this! ${hashtagString} #moments #story`,
        psychologyTriggers: ["Storytelling", "Brand identity", "Emotional connection"],
        conversionElements: ["Brand narrative", "Emotional engagement", "Value demonstration"],
        platformOptimization: "Instagram",
        emotionalAppeal: "Connection, authenticity, brand pride",
        expectedPerformance: {
          engagementRate: "15-25%",
          shareability: "High",
          conversionPotential: "25-35%"
        }
      },
      {
        strategy: "Achievement Celebrator",
        text: `🎉 ${momentDescription ? `Celebrating moments like "${momentDescription}"` : 'Celebrating this incredible moment'} - when ${targetAudienceWho} ${targetAudienceGoal}, we all win! These successes fuel our passion for ${targetAudienceHelp}. ${hashtagString} #success #celebration`,
        psychologyTriggers: ["Achievement", "Shared success", "Community celebration"],
        conversionElements: ["Success demonstration", "Client focus", "Value delivery proof"],
        platformOptimization: "LinkedIn",
        emotionalAppeal: "Pride, accomplishment, shared success",
        expectedPerformance: {
          engagementRate: "12-20%",
          shareability: "Medium",
          conversionPotential: "30-40%"
        }
      },
      {
        strategy: "Community Builder",
        text: `🤝 ${momentDescription ? `Love this: "${momentDescription}"` : 'Moments like this remind us'} - we're more than a business, we're a community! Who else believes that ${targetAudienceGoal} starts with genuine connection? ${hashtagString} #community #connection`,
        psychologyTriggers: ["Community belonging", "Shared values", "Authentic relationships"],
        conversionElements: ["Community building", "Values alignment", "Engagement invitation"],
        platformOptimization: "Facebook",
        emotionalAppeal: "Belonging, connection, shared purpose",
        expectedPerformance: {
          engagementRate: "20-30%",
          shareability: "High",
          conversionPotential: "20-30%"
        }
      },
      {
        strategy: "Value Demonstrator",
        text: `💼 ${momentDescription ? `This moment - "${momentDescription}" - perfectly shows` : 'This perfectly demonstrates'} how we help ${targetAudienceWho} ${targetAudienceGoal} through ${targetAudienceHelp}. Real results. Real impact. Real difference. ${hashtagString} #results #impact`,
        psychologyTriggers: ["Value demonstration", "Results proof", "Professional competence"],
        conversionElements: ["Value proposition", "Results focus", "Professional credibility"],
        platformOptimization: "LinkedIn",
        emotionalAppeal: "Trust, confidence, professional results",
        expectedPerformance: {
          engagementRate: "10-18%",
          shareability: "Medium",
          conversionPotential: "35-45%"
        }
      },
      {
        strategy: "Call-to-Action Driver",
        text: `🚀 Ready to create moments like this? ${momentDescription ? `"${momentDescription}" could be` : 'This could be'} just the beginning of your success story with ${businessName}! Let's make it happen. Contact us today! ${hashtagString} #getstarted #opportunity`,
        psychologyTriggers: ["Opportunity", "Future success", "Action motivation"],
        conversionElements: ["Clear CTA", "Opportunity focus", "Success promise"],
        platformOptimization: "Instagram",
        emotionalAppeal: "Motivation, excitement, opportunity",
        expectedPerformance: {
          engagementRate: "8-15%",
          shareability: "Low",
          conversionPotential: "40-60%"
        }
      }
    ],
    hashtagStrategy: {
      primaryHashtags: brandContext.hashtagGroups?.map(g => g.hashtags).join(' ').split(' ').slice(0, 5) || ['#business', '#quality', '#service'],
      trendingHashtags: ['#trending2024', '#success', '#community', '#excellence'],
      nicheHashtags: [`#${industry.replace(/\s+/g, '').toLowerCase()}`, '#professional', '#results'],
      momentHashtags: ['#moments', '#story', '#authentic', '#realresults']
    },
    platformStrategy: {
      instagram: {
        recommendedCaption: 0, // Moment Storyteller
        approach: "Visual storytelling and brand narrative",
        postingTime: "11 AM - 1 PM or 7 PM - 9 PM"
      },
      linkedin: {
        recommendedCaption: 3, // Value Demonstrator
        approach: "Professional value demonstration",
        postingTime: "8 AM - 10 AM or 12 PM - 2 PM"
      },
      facebook: {
        recommendedCaption: 2, // Community Builder
        approach: "Community engagement and relationship building",
        postingTime: "9 AM - 10 AM or 6 PM - 8 PM"
      }
    },
    businessImpact: {
      revenueOpportunity: "Medium to High - Moment-based content creates emotional connections that drive business",
      brandEquityBuilding: "High - Authentic moments build stronger brand relationships than promotional content",
      competitiveAdvantage: "Superior through personal connection and authentic storytelling",
      scalabilityPotential: "High - Every business interaction can become compelling content"
    },
    generatedAt: new Date().toISOString(),
    version: '2.0-moment-elite-fallback'
  };
};

export default {
  analyzeImageContent,
  generateCaptions,
  suggestHashtags,
  analyzeTextContent
};