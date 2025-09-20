import { useState, useEffect } from 'react';
import {
  UserIcon,
  BuildingOfficeIcon,
  CogIcon,
  BellIcon,
  CreditCardIcon,
  ShieldCheckIcon,
  ChartBarIcon,
  CheckCircleIcon,
  XMarkIcon,
  PlusIcon,
  TrashIcon
} from '@heroicons/react/24/outline';
import { useBusinessContext } from '../contexts/BusinessContext';
import { INDUSTRY_TEMPLATES, SUBSCRIPTION_TIERS, getIndustryTemplate } from '../utils/businessProfiles';
import SubscriptionManager from './SubscriptionManager';

const Settings = () => {
  const { 
    businessProfile, 
    userProfile, 
    updateBusinessProfile, 
    updateUserProfile,
    getBrandVoiceOptions 
  } = useBusinessContext();
  
  const [activeTab, setActiveTab] = useState('business');
  const [showSaveNotification, setShowSaveNotification] = useState(false);
  const [formData, setFormData] = useState({
    business: { 
      ...businessProfile,
      // Enhanced target audience fields
      targetAudienceWho: businessProfile.targetAudienceWho || '',
      targetAudienceGoal: businessProfile.targetAudienceGoal || '',
      targetAudienceHelp: businessProfile.targetAudienceHelp || '',
      // Business soul fields
      businessWhy: businessProfile.businessWhy || '',
      proudMoments: businessProfile.proudMoments || '',
      coreValues: businessProfile.coreValues || '',
      transformation: businessProfile.transformation || '',
      // Custom brand voice
      customBrandVoiceKeywords: businessProfile.customBrandVoiceKeywords || '',
      // Hashtag groups
      hashtagGroups: businessProfile.hashtagGroups || [
        { name: 'Brand Tags', hashtags: '#yourbrand #company' },
        { name: 'Industry Tags', hashtags: '#industry #professional' }
      ]
    },
    user: { ...userProfile }
  });

  const industryTemplate = getIndustryTemplate(formData.business.industry);
  const brandVoiceOptions = getBrandVoiceOptions();
  const currentTier = SUBSCRIPTION_TIERS[formData.business.plan] || SUBSCRIPTION_TIERS['Starter'];

  const tabs = [
    { id: 'business', name: 'Brand Profile', icon: BuildingOfficeIcon },
    { id: 'user', name: 'User Account', icon: UserIcon },
    { id: 'subscription', name: 'Subscription', icon: CreditCardIcon },
    { id: 'preferences', name: 'Preferences', icon: CogIcon },
    { id: 'notifications', name: 'Notifications', icon: BellIcon },
  ];

  const handleInputChange = (section, field, value) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const handleHashtagGroupChange = (index, field, value) => {
    const newGroups = [...formData.business.hashtagGroups];
    newGroups[index] = { ...newGroups[index], [field]: value };
    handleInputChange('business', 'hashtagGroups', newGroups);
  };

  const addHashtagGroup = () => {
    const newGroups = [...formData.business.hashtagGroups, { name: '', hashtags: '' }];
    handleInputChange('business', 'hashtagGroups', newGroups);
  };

  const removeHashtagGroup = (index) => {
    const newGroups = formData.business.hashtagGroups.filter((_, i) => i !== index);
    handleInputChange('business', 'hashtagGroups', newGroups);
  };

  const handleSave = (section) => {
    if (section === 'business') {
      updateBusinessProfile(formData.business);
    } else if (section === 'user') {
      updateUserProfile(formData.user);
    }
    
    setShowSaveNotification(true);
    setTimeout(() => setShowSaveNotification(false), 3000);
  };
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Brand Profile</h1>
        <p className="text-gray-600">Configure your hyper-personalized AI brand manager and strategic settings</p>
      </div>

      {/* Success Notification */}
      {showSaveNotification && (
        <div className="mb-6 bg-green-50 border border-green-200 rounded-md p-4">
          <div className="flex items-center">
            <CheckCircleIcon className="h-5 w-5 text-green-400 mr-2" />
            <p className="text-sm text-green-800">Settings saved successfully!</p>
          </div>
        </div>
      )}

      {/* Tab Navigation */}
      <div className="mb-8">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`group inline-flex items-center py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="h-5 w-5 mr-2" />
                  {tab.name}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Tab Content */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        {activeTab === 'business' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Business Foundation</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Business Name
                  </label>
                  <input
                    type="text"
                    value={formData.business.businessName}
                    onChange={(e) => handleInputChange('business', 'businessName', e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Industry
                  </label>
                  <select
                    value={formData.business.industry}
                    onChange={(e) => {
                      const newIndustry = e.target.value;
                      handleInputChange('business', 'industry', newIndustry);
                      // Reset brand voice when industry changes
                      const newTemplate = getIndustryTemplate(newIndustry);
                      const firstVoice = Object.keys(newTemplate.brandVoices)[0];
                      handleInputChange('business', 'brandVoice', firstVoice);
                    }}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {Object.keys(INDUSTRY_TEMPLATES).map(industry => (
                      <option key={industry} value={industry}>{industry}</option>
                    ))}
                  </select>
                  <p className="text-xs text-gray-500 mt-1">
                    {industryTemplate.description}
                  </p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Business Type
                  </label>
                  <select
                    value={formData.business.businessType}
                    onChange={(e) => handleInputChange('business', 'businessType', e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="Small Business">Small Business</option>
                    <option value="Medium Business">Medium Business</option>
                    <option value="Enterprise">Enterprise</option>
                    <option value="Agency">Agency</option>
                    <option value="Freelancer">Freelancer</option>
                    <option value="Non-Profit">Non-Profit</option>
                  </select>
                </div>
                
                <div className="md:col-span-2">
                  <h4 className="text-sm font-medium text-gray-700 mb-3">🎯 Target Audience Profile</h4>
                  <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Who are they?
                      </label>
                      <input
                        type="text"
                        value={formData.business.targetAudienceWho}
                        onChange={(e) => handleInputChange('business', 'targetAudienceWho', e.target.value)}
                        placeholder="e.g., Parents of preschoolers"
                        className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        What is their main goal?
                      </label>
                      <input
                        type="text"
                        value={formData.business.targetAudienceGoal}
                        onChange={(e) => handleInputChange('business', 'targetAudienceGoal', e.target.value)}
                        placeholder="e.g., To find a safe, happy, and educational environment for their child"
                        className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        How do we help them?
                      </label>
                      <input
                        type="text"
                        value={formData.business.targetAudienceHelp}
                        onChange={(e) => handleInputChange('business', 'targetAudienceHelp', e.target.value)}
                        placeholder="e.g., By sharing moments of joyful, play-based learning"
                        className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>
                
                {/* Business Soul & Mission */}
                <div className="md:col-span-2">
                  <h4 className="text-sm font-medium text-gray-700 mb-3">❤️ Business Soul & Mission</h4>
                  <div className="space-y-4 p-4 bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg border border-purple-200">
                    <div>
                      <label className="block text-sm font-medium text-purple-800 mb-2">
                        What is your "Why"? (Your deeper purpose)
                      </label>
                      <textarea
                        value={formData.business.businessWhy || ''}
                        onChange={(e) => handleInputChange('business', 'businessWhy', e.target.value)}
                        placeholder="e.g., We believe every child deserves to discover their unique potential in a loving, nurturing environment where learning feels like play."
                        rows={3}
                        className="w-full border border-purple-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-purple-800 mb-2">
                        What moments make you most proud?
                      </label>
                      <textarea
                        value={formData.business.proudMoments || ''}
                        onChange={(e) => handleInputChange('business', 'proudMoments', e.target.value)}
                        placeholder="e.g., When a shy child finds their confidence, when parents see their child light up with learning, when our community comes together to celebrate achievements."
                        rows={3}
                        className="w-full border border-purple-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-purple-800 mb-2">
                        What values define you?
                      </label>
                      <input
                        type="text"
                        value={formData.business.coreValues || ''}
                        onChange={(e) => handleInputChange('business', 'coreValues', e.target.value)}
                        placeholder="e.g., Excellence, Compassion, Innovation, Community, Growth"
                        className="w-full border border-purple-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-purple-800 mb-2">
                        What transformation do you create?
                      </label>
                      <textarea
                        value={formData.business.transformation || ''}
                        onChange={(e) => handleInputChange('business', 'transformation', e.target.value)}
                        placeholder="e.g., We transform curious minds into confident learners, worried parents into proud advocates, and individual students into a thriving community."
                        rows={2}
                        className="w-full border border-purple-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                  <p className="text-xs text-purple-600 mt-2">
                    💡 This information helps AI understand your business soul and create content that truly resonates with your mission
                  </p>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Brand Voice & Personality</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Brand Voice
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    {Object.entries(brandVoiceOptions).map(([voiceName, voiceData]) => (
                      <div
                        key={voiceName}
                        className={`border rounded-lg p-4 cursor-pointer transition-all ${
                          formData.business.brandVoice === voiceName
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                        onClick={() => handleInputChange('business', 'brandVoice', voiceName)}
                      >
                        <div className="flex items-center mb-2">
                          <input
                            type="radio"
                            checked={formData.business.brandVoice === voiceName}
                            onChange={() => handleInputChange('business', 'brandVoice', voiceName)}
                            className="h-4 w-4 text-blue-600"
                          />
                          <label className="ml-2 text-sm font-medium text-gray-900">
                            {voiceName}
                          </label>
                        </div>
                        <p className="text-xs text-gray-600 mb-2">{voiceData.tone}</p>
                        <p className="text-xs text-gray-500 italic">"{voiceData.example}"</p>
                      </div>
                    ))}
                    
                    {/* Custom Brand Voice Option */}
                    <div
                      className={`border rounded-lg p-4 cursor-pointer transition-all ${
                        formData.business.brandVoice === 'Custom'
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => handleInputChange('business', 'brandVoice', 'Custom')}
                    >
                      <div className="flex items-center mb-2">
                        <input
                          type="radio"
                          checked={formData.business.brandVoice === 'Custom'}
                          onChange={() => handleInputChange('business', 'brandVoice', 'Custom')}
                          className="h-4 w-4 text-blue-600"
                        />
                        <label className="ml-2 text-sm font-medium text-gray-900">
                          <PlusIcon className="h-4 w-4 inline mr-1" />
                          Create Custom Brand Voice
                        </label>
                      </div>
                      <p className="text-xs text-gray-600">Define your unique brand personality</p>
                    </div>
                  </div>
                  
                  {/* Custom Brand Voice Keywords Input */}
                  {formData.business.brandVoice === 'Custom' && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <label className="block text-sm font-medium text-blue-900 mb-2">
                        Brand Voice Keywords
                      </label>
                      <input
                        type="text"
                        value={formData.business.customBrandVoiceKeywords}
                        onChange={(e) => handleInputChange('business', 'customBrandVoiceKeywords', e.target.value)}
                        placeholder="Enter 3-5 descriptive keywords (e.g., Playful, Educational, Warm)"
                        className="w-full border border-blue-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      <p className="text-xs text-blue-700 mt-1">
                        These keywords will shape how AI generates content in your unique voice
                      </p>
                    </div>
                  )}
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <label className="block text-sm font-medium text-gray-700">
                      Hashtag Groups
                    </label>
                    <button
                      type="button"
                      onClick={addHashtagGroup}
                      className="inline-flex items-center px-3 py-1 border border-transparent text-sm font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                    >
                      <PlusIcon className="h-4 w-4 mr-1" />
                      Create New Group
                    </button>
                  </div>
                  
                  <div className="space-y-4">
                    {formData.business.hashtagGroups.map((group, index) => (
                      <div key={index} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                        <div className="flex items-center justify-between mb-3">
                          <input
                            type="text"
                            value={group.name}
                            onChange={(e) => handleHashtagGroupChange(index, 'name', e.target.value)}
                            placeholder="Group name (e.g., 'Brand Tags', 'Community Tags')"
                            className="flex-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                          {formData.business.hashtagGroups.length > 1 && (
                            <button
                              type="button"
                              onClick={() => removeHashtagGroup(index)}
                              className="ml-3 text-red-600 hover:text-red-500 p-1"
                            >
                              <TrashIcon className="h-5 w-5" />
                            </button>
                          )}
                        </div>
                        <input
                          type="text"
                          value={group.hashtags}
                          onChange={(e) => handleHashtagGroupChange(index, 'hashtags', e.target.value)}
                          placeholder="#hashtag1 #hashtag2 #hashtag3"
                          className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                    ))}
                  </div>
                  
                  <p className="text-xs text-gray-500 mt-2">
                    Organize your hashtags into groups for easier management and strategic posting
                  </p>
                </div>
              </div>
            </div>
            
            {/* Industry-Specific Content Types */}
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Content Strategy</h3>
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="text-sm font-medium text-gray-900 mb-3">
                  Recommended Content Types for {formData.business.industry}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {industryTemplate.contentTypes?.map((type, index) => (
                    <span key={index} className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                      {type}
                    </span>
                  ))}
                </div>
                
                <h4 className="text-sm font-medium text-gray-900 mb-2 mt-4">
                  Key Performance Indicators
                </h4>
                <div className="flex flex-wrap gap-2">
                  {industryTemplate.kpis?.map((kpi, index) => (
                    <span key={index} className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                      {kpi}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="flex justify-end pt-6 border-t border-gray-200">
              <button
                onClick={() => handleSave('business')}
                className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                Save Brand Profile
              </button>
            </div>
          </div>
        )}

        {activeTab === 'subscription' && (
          <SubscriptionManager 
            currentPlan={formData.business.plan}
            onPlanChange={(newPlan) => handleInputChange('business', 'plan', newPlan)}
          />
        )}

        {activeTab === 'user' && (
          <div className="space-y-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">User Account</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                <input
                  type="text"
                  value={formData.user.name}
                  onChange={(e) => handleInputChange('user', 'name', e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  value={formData.user.email}
                  onChange={(e) => handleInputChange('user', 'email', e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            
            <div className="flex justify-end pt-6 border-t border-gray-200">
              <button
                onClick={() => handleSave('user')}
                className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                Save User Account
              </button>
            </div>
          </div>
        )}

        {activeTab === 'preferences' && (
          <div className="space-y-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Content Preferences</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Preferred Caption Length
                </label>
                <select className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option>Short (under 50 characters)</option>
                  <option>Medium (50-150 characters)</option>
                  <option>Long (150+ characters)</option>
                  <option>Varies by platform</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Primary Social Platforms
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {['Instagram', 'Facebook', 'LinkedIn', 'TikTok', 'Twitter', 'Pinterest'].map(platform => (
                    <label key={platform} className="flex items-center">
                      <input type="checkbox" className="h-4 w-4 text-blue-600 border-gray-300 rounded" />
                      <span className="ml-2 text-sm text-gray-700">{platform}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'notifications' && (
          <div className="space-y-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Notification Settings</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-medium text-gray-900">Upload Notifications</h4>
                  <p className="text-sm text-gray-500">Get notified when new content is uploaded</p>
                </div>
                <input type="checkbox" className="h-4 w-4 text-blue-600 border-gray-300 rounded" defaultChecked />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-medium text-gray-900">AI Analysis Complete</h4>
                  <p className="text-sm text-gray-500">Get notified when AI analysis is finished</p>
                </div>
                <input type="checkbox" className="h-4 w-4 text-blue-600 border-gray-300 rounded" defaultChecked />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-medium text-gray-900">Weekly Summary</h4>
                  <p className="text-sm text-gray-500">Receive weekly content performance summary</p>
                </div>
                <input type="checkbox" className="h-4 w-4 text-blue-600 border-gray-300 rounded" />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-medium text-gray-900">Usage Alerts</h4>
                  <p className="text-sm text-gray-500">Alert when approaching plan limits</p>
                </div>
                <input type="checkbox" className="h-4 w-4 text-blue-600 border-gray-300 rounded" defaultChecked />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Settings;