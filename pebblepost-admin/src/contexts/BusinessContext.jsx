import React, { createContext, useContext, useState, useEffect } from 'react';
import { INDUSTRY_TEMPLATES, getIndustryTemplate, generateBusinessProfile } from '../utils/businessProfiles';

const BusinessContext = createContext();

export const useBusinessContext = () => {
  const context = useContext(BusinessContext);
  if (!context) {
    throw new Error('useBusinessContext must be used within a BusinessProvider');
  }
  return context;
};

export const BusinessProvider = ({ children }) => {
  const [businessProfile, setBusinessProfile] = useState({
    businessName: "Sarah's Boutique",
    industry: "Retail - Fashion",
    businessType: "Small Business",
    targetAudience: "Women 25-45, Fashion-conscious",
    brandVoice: "Casual & Friendly",
    brandVoiceDescription: "Approachable, stylish, and empowering. We help women feel confident and beautiful through fashion that fits their lifestyle and budget.",
    defaultHashtags: "#SarahsBoutique #FashionFinds #StyleInspo #WomensFashion",
    preferredCaptionLength: "Medium (50-150 characters)",
    plan: "Professional",
    // Enhanced profile data
    monthlyUploadLimit: 2000,
    currentMonthUploads: 0,
    teamSize: 1,
    primaryPlatforms: ['Instagram', 'Facebook', 'Pinterest'],
    contentGoals: ['Brand Awareness', 'Sales', 'Community Building'],
    competitorAnalysis: true,
    advancedAnalytics: true
  });

  const [userProfile, setUserProfile] = useState({
    name: "Sarah",
    email: "sarah@sarahsboutique.com"
  });

  // Load from localStorage on mount
  useEffect(() => {
    const savedBusinessProfile = localStorage.getItem('contentcraft_business_profile');
    const savedUserProfile = localStorage.getItem('contentcraft_user_profile');
    
    if (savedBusinessProfile) {
      try {
        setBusinessProfile(JSON.parse(savedBusinessProfile));
      } catch (error) {
        console.warn('Failed to parse saved business profile');
      }
    }
    
    if (savedUserProfile) {
      try {
        setUserProfile(JSON.parse(savedUserProfile));
      } catch (error) {
        console.warn('Failed to parse saved user profile');
      }
    }
  }, []);

  // Save to localStorage when profiles change
  useEffect(() => {
    localStorage.setItem('contentcraft_business_profile', JSON.stringify(businessProfile));
  }, [businessProfile]);

  useEffect(() => {
    localStorage.setItem('contentcraft_user_profile', JSON.stringify(userProfile));
  }, [userProfile]);

  const updateBusinessProfile = (updates) => {
    setBusinessProfile(prev => ({ ...prev, ...updates }));
  };

  const updateUserProfile = (updates) => {
    setUserProfile(prev => ({ ...prev, ...updates }));
  };

  const getAIContext = () => {
    return {
      industry: businessProfile.industry,
      businessType: businessProfile.businessType,
      targetAudience: businessProfile.targetAudience,
      // Enhanced target audience fields
      targetAudienceWho: businessProfile.targetAudienceWho,
      targetAudienceGoal: businessProfile.targetAudienceGoal,
      targetAudienceHelp: businessProfile.targetAudienceHelp,
      // Business soul fields
      businessWhy: businessProfile.businessWhy,
      proudMoments: businessProfile.proudMoments,
      coreValues: businessProfile.coreValues,
      transformation: businessProfile.transformation,
      brandVoice: businessProfile.brandVoice,
      customBrandVoiceKeywords: businessProfile.customBrandVoiceKeywords,
      businessName: businessProfile.businessName,
      defaultHashtags: businessProfile.defaultHashtags,
      hashtagGroups: businessProfile.hashtagGroups
    };
  };

  const getIndustryInsights = () => {
    return getIndustryTemplate(businessProfile.industry);
  };

  const getBrandVoiceOptions = () => {
    const template = getIndustryTemplate(businessProfile.industry);
    return template.brandVoices || {};
  };

  const updateMonthlyUsage = (uploadCount) => {
    setBusinessProfile(prev => ({
      ...prev,
      currentMonthUploads: prev.currentMonthUploads + uploadCount
    }));
  };

  const getRemainingUploads = () => {
    return Math.max(0, businessProfile.monthlyUploadLimit - businessProfile.currentMonthUploads);
  };

  const isUploadLimitReached = () => {
    return businessProfile.currentMonthUploads >= businessProfile.monthlyUploadLimit;
  };

  const value = {
    businessProfile,
    userProfile,
    updateBusinessProfile,
    updateUserProfile,
    getAIContext,
    getIndustryInsights,
    getBrandVoiceOptions,
    updateMonthlyUsage,
    getRemainingUploads,
    isUploadLimitReached,
    // Export industry templates for components
    industryTemplates: INDUSTRY_TEMPLATES
  };

  return (
    <BusinessContext.Provider value={value}>
      {children}
    </BusinessContext.Provider>
  );
};

export default BusinessContext;