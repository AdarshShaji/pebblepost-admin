/**
 * Industry-specific business profiles and templates for ContentCraft AI
 * Based on PRD requirements for universal content creation platform
 */

export const INDUSTRY_TEMPLATES = {
  'Retail - Fashion': {
    description: 'Fashion retailers, boutiques, clothing brands',
    brandVoices: {
      'Trendy & Aspirational': {
        tone: 'Inspirational, fashion-forward, confident',
        language: 'On-trend vocabulary, style-focused, empowering',
        emojiStyle: '✨👗💫🌟💎',
        example: 'Step into your power with pieces that speak your style language ✨'
      },
      'Casual & Friendly': {
        tone: 'Approachable, relatable, warm',
        language: 'Conversational, inclusive, supportive',
        emojiStyle: '😍💕👯‍♀️🛍️💃',
        example: 'Found the perfect outfit that makes you feel amazing? That\'s what we\'re here for! 💕'
      },
      'Luxury & Sophisticated': {
        tone: 'Elegant, exclusive, refined',
        language: 'Sophisticated vocabulary, quality-focused, timeless',
        emojiStyle: '🖤✨🥂💎🏆',
        example: 'Crafted for those who appreciate the art of exceptional design ✨'
      }
    },
    contentTypes: ['Product Shots', 'Lifestyle', 'Behind-the-Scenes', 'Styling Tips', 'Customer Features'],
    hashtags: ['#fashion', '#style', '#ootd', '#trendy', '#boutique', '#fashioninspo'],
    kpis: ['Engagement Rate', 'Click-through Rate', 'Conversion Rate', 'Brand Mention Growth']
  },

  'Restaurants & Food': {
    description: 'Restaurants, cafes, food trucks, catering services',
    brandVoices: {
      'Warm & Inviting': {
        tone: 'Welcoming, homey, community-focused',
        language: 'Comfort words, family-oriented, heartwarming',
        emojiStyle: '🏠❤️👨‍👩‍👧‍👦🍽️🔥',
        example: 'Made with love, served with care. Come join our family table ❤️'
      },
      'Gourmet & Professional': {
        tone: 'Expert, sophisticated, culinary-focused',
        language: 'Culinary terminology, quality-focused, artisanal',
        emojiStyle: '👨‍🍳🍷✨🎯🏆',
        example: 'Expertly crafted with locally-sourced ingredients and culinary passion 👨‍🍳'
      },
      'Fun & Energetic': {
        tone: 'Upbeat, playful, social',
        language: 'Enthusiastic, social-focused, celebratory',
        emojiStyle: '🎉🍕🎊🔥💯',
        example: 'Get ready to satisfy those cravings! Who\'s joining us tonight? 🎉'
      }
    },
    contentTypes: ['Food Photography', 'Behind-the-Kitchen', 'Chef Stories', 'Customer Reviews', 'Special Events'],
    hashtags: ['#foodie', '#restaurant', '#delicious', '#foodporn', '#chef', '#localeats'],
    kpis: ['Foot Traffic', 'Reservation Rate', 'Social Shares', 'Review Sentiment']
  },

  'Real Estate': {
    description: 'Real estate agents, property managers, home developers',
    brandVoices: {
      'Professional & Trustworthy': {
        tone: 'Reliable, knowledgeable, authoritative',
        language: 'Market terminology, professional, informative',
        emojiStyle: '🏡🔑📊💼🎯',
        example: 'Your dream home awaits. Let our expertise guide you to the perfect property 🔑'
      },
      'Lifestyle & Aspirational': {
        tone: 'Inspiring, emotional, lifestyle-focused',
        language: 'Home-focused, emotional triggers, lifestyle benefits',
        emojiStyle: '✨🏠💕🌟👨‍👩‍👧‍👦',
        example: 'Imagine coming home to this every day. Your new chapter starts here ✨'
      }
    },
    contentTypes: ['Property Tours', 'Market Updates', 'Client Success Stories', 'Neighborhood Highlights', 'Investment Tips'],
    hashtags: ['#realestate', '#dreamhome', '#property', '#investment', '#homebuying', '#realtor'],
    kpis: ['Lead Generation', 'Property Views', 'Consultation Bookings', 'Market Share']
  },

  'Health & Wellness': {
    description: 'Fitness centers, wellness coaches, health practitioners',
    brandVoices: {
      'Motivational & Empowering': {
        tone: 'Inspiring, supportive, achievement-focused',
        language: 'Transformation language, goal-oriented, positive',
        emojiStyle: '💪🔥⚡✨🏆',
        example: 'Every step forward is a victory. You\'ve got this! 💪'
      },
      'Calm & Nurturing': {
        tone: 'Peaceful, supportive, mindful',
        language: 'Wellness terminology, gentle, holistic',
        emojiStyle: '🧘‍♀️🌱💚🕊️☮️',
        example: 'Take a moment to breathe. Your wellness journey starts with self-compassion 🌱'
      },
      'Expert & Educational': {
        tone: 'Knowledgeable, scientific, authoritative',
        language: 'Health terminology, evidence-based, informative',
        emojiStyle: '📚💡🎯📊🔬',
        example: 'Science-backed strategies for optimal health and lasting results 💡'
      }
    },
    contentTypes: ['Workout Videos', 'Health Tips', 'Client Transformations', 'Educational Content', 'Wellness Challenges'],
    hashtags: ['#fitness', '#wellness', '#health', '#transformation', '#mindfulness', '#selfcare'],
    kpis: ['Member Retention', 'Class Attendance', 'Transformation Stories', 'Community Engagement']
  },

  'Professional Services': {
    description: 'Consultants, lawyers, accountants, agencies',
    brandVoices: {
      'Authoritative & Expert': {
        tone: 'Knowledgeable, professional, trustworthy',
        language: 'Industry terminology, expertise-focused, credible',
        emojiStyle: '📊💼🎯📈🏆',
        example: 'Strategic insights that drive measurable business results 📊'
      },
      'Approachable & Helpful': {
        tone: 'Friendly, supportive, accessible',
        language: 'Simplified explanations, helpful, relatable',
        emojiStyle: '🤝💡✨📞💬',
        example: 'Complex challenges made simple. We\'re here to help you succeed 🤝'
      }
    },
    contentTypes: ['Industry Insights', 'Case Studies', 'Educational Content', 'Team Highlights', 'Client Success'],
    hashtags: ['#business', '#consulting', '#expertise', '#success', '#strategy', '#professional'],
    kpis: ['Lead Quality', 'Consultation Bookings', 'Client Retention', 'Industry Authority']
  },

  'E-commerce': {
    description: 'Online retailers, product brands, marketplace sellers',
    brandVoices: {
      'Sales & Conversion-Focused': {
        tone: 'Persuasive, urgent, benefit-driven',
        language: 'Sales terminology, urgency, value-focused',
        emojiStyle: '🔥💯⏰🎁🛒',
        example: 'Limited time offer! Get yours before they\'re gone 🔥'
      },
      'Customer-Centric': {
        tone: 'Helpful, service-oriented, problem-solving',
        language: 'Solution-focused, customer benefits, supportive',
        emojiStyle: '❤️✨🎯💝👥',
        example: 'Designed with you in mind. Solutions that actually work ❤️'
      }
    },
    contentTypes: ['Product Demos', 'Customer Reviews', 'How-to Guides', 'Unboxing', 'Comparison Content'],
    hashtags: ['#shopping', '#deals', '#product', '#sale', '#quality', '#customerreview'],
    kpis: ['Conversion Rate', 'Cart Abandonment', 'Customer Lifetime Value', 'Return Rate']
  }
};

export const SUBSCRIPTION_TIERS = {
  'Starter': {
    price: 29,
    monthlyUploads: 500,
    features: [
      'Basic AI Analysis',
      'Standard Caption Generation',
      '3 Brand Voice Profiles',
      'Basic Analytics',
      '1 User Account',
      'Email Support'
    ],
    limitations: {
      advancedAnalytics: false,
      teamCollaboration: false,
      customBranding: false,
      apiAccess: false
    }
  },
  'Professional': {
    price: 79,
    monthlyUploads: 2000,
    features: [
      'Advanced AI Analysis',
      'Industry-Specific Insights',
      'Unlimited Brand Voices',
      'Performance Analytics',
      '5 User Accounts',
      'Priority Support',
      'Content Scheduling',
      'Export Tools'
    ],
    limitations: {
      whiteLabel: false,
      apiAccess: false,
      customIntegrations: false
    }
  },
  'Agency': {
    price: 199,
    monthlyUploads: 10000,
    features: [
      'Full AI Analysis Suite',
      'Client Management Dashboard',
      'White-label Options',
      'Advanced Collaboration',
      '25 User Accounts',
      'Dedicated Account Manager',
      'Custom Brand Templates',
      'Bulk Operations',
      'Limited API Access'
    ],
    limitations: {
      unlimitedUploads: false,
      onPremise: false
    }
  },
  'Enterprise': {
    price: 'Custom',
    monthlyUploads: 'Unlimited',
    features: [
      'Custom AI Training',
      'Full API Access',
      'On-premise Deployment',
      'Unlimited Users',
      'SLA Guarantees',
      'Custom Integrations',
      'Dedicated Support Team',
      'Advanced Security',
      'Custom Features'
    ],
    limitations: {}
  }
};

export const PLATFORM_OPTIMIZATION = {
  'Instagram': {
    imageRatio: '1:1 or 9:16',
    captionLength: '125-150 characters optimal',
    hashtagCount: '5-10 hashtags',
    bestTimes: ['11 AM - 1 PM', '7 PM - 9 PM'],
    contentTypes: ['Visual storytelling', 'Behind-the-scenes', 'Product showcase'],
    engagementFactors: ['Visual appeal', 'Story elements', 'User-generated content']
  },
  'LinkedIn': {
    imageRatio: '1.91:1 landscape',
    captionLength: '150-300 characters',
    hashtagCount: '3-5 hashtags',
    bestTimes: ['8 AM - 10 AM', '12 PM - 2 PM', '5 PM - 6 PM'],
    contentTypes: ['Professional insights', 'Industry news', 'Thought leadership'],
    engagementFactors: ['Professional value', 'Industry relevance', 'Expert positioning']
  },
  'Facebook': {
    imageRatio: '1.91:1 landscape',
    captionLength: '40-80 characters optimal',
    hashtagCount: '1-2 hashtags',
    bestTimes: ['1 PM - 3 PM', '6 PM - 9 PM'],
    contentTypes: ['Community building', 'Events', 'Customer stories'],
    engagementFactors: ['Community engagement', 'Emotional connection', 'Shareability']
  },
  'TikTok': {
    imageRatio: '9:16 vertical',
    captionLength: '100-150 characters',
    hashtagCount: '3-5 hashtags',
    bestTimes: ['6 AM - 10 AM', '7 PM - 9 PM'],
    contentTypes: ['Trending content', 'Entertainment', 'Quick tips'],
    engagementFactors: ['Trending audio', 'Entertainment value', 'Authenticity']
  },
  'Twitter': {
    imageRatio: '16:9 landscape',
    captionLength: '100-280 characters',
    hashtagCount: '1-2 hashtags',
    bestTimes: ['8 AM - 10 AM', '6 PM - 9 PM'],
    contentTypes: ['News updates', 'Quick thoughts', 'Conversations'],
    engagementFactors: ['Timeliness', 'Conversation starters', 'Thought leadership']
  }
};

export const getIndustryTemplate = (industry) => {
  return INDUSTRY_TEMPLATES[industry] || INDUSTRY_TEMPLATES['Professional Services'];
};

export const getSubscriptionTier = (tierName) => {
  return SUBSCRIPTION_TIERS[tierName] || SUBSCRIPTION_TIERS['Starter'];
};

export const getPlatformOptimization = (platform) => {
  return PLATFORM_OPTIMIZATION[platform] || PLATFORM_OPTIMIZATION['Instagram'];
};

export const generateBusinessProfile = (industry, businessType, targetAudience) => {
  const template = getIndustryTemplate(industry);
  
  return {
    industry,
    businessType,
    targetAudience,
    recommendedVoice: Object.keys(template.brandVoices)[0],
    contentTypes: template.contentTypes,
    suggestedHashtags: template.hashtags,
    kpis: template.kpis,
    platformPriority: ['Instagram', 'Facebook', 'LinkedIn']
  };
};