import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { 
  CameraIcon, 
  VideoCameraIcon,
  ClockIcon,
  UserIcon,
  EyeIcon,
  ArrowUpTrayIcon,
  MagnifyingGlassIcon,
  ArrowPathIcon
} from '@heroicons/react/24/outline';
import { useBusinessContext } from '../contexts/BusinessContext';
import { useMediaContext } from '../contexts/MediaContext';
import { analyzeImageContent, generateCaptions } from '../services/geminiAI';

const ContentInbox = () => {
  const location = useLocation();
  const [selectedMedia, setSelectedMedia] = useState(null);
  const [mediaFeed, setMediaFeed] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [generatedCaptions, setGeneratedCaptions] = useState([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisError, setAnalysisError] = useState(null);
  const [apiStatus, setApiStatus] = useState(null); // 'fallback', 'retrying', 'success'
  
  const { businessProfile, getAIContext } = useBusinessContext();
  const { uploadedMedia, updateMediaAnalysis } = useMediaContext();

  // Handle navigation state from upload redirect
  useEffect(() => {
    if (location.state?.recentUpload && location.state?.uploadedFiles) {
      // Auto-select the first uploaded image
      const firstUpload = location.state.uploadedFiles[0];
      if (firstUpload) {
        setSelectedMedia(firstUpload);
      }
    }
  }, [location.state]);

  // Filter and sort media for the left panel gallery
  useEffect(() => {
    let filteredMedia = [...uploadedMedia];
    
    // Apply search filter
    if (searchQuery) {
      filteredMedia = filteredMedia.filter(media => 
        media.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        media.tags?.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }
    
    // Apply sorting
    filteredMedia.sort((a, b) => {
      switch (sortBy) {
        case 'oldest':
          return new Date(a.timestamp) - new Date(b.timestamp);
        case 'confidence':
          return (b.aiAnalysis?.confidence || 0) - (a.aiAnalysis?.confidence || 0);
        case 'name':
          return a.title.localeCompare(b.title);
        case 'newest':
        default:
          return new Date(b.timestamp) - new Date(a.timestamp);
      }
    });
    
    setMediaFeed(filteredMedia);
    
    // Auto-select first image if none selected and we have images
    if (!selectedMedia && filteredMedia.length > 0) {
      setSelectedMedia(filteredMedia[0]);
    }
  }, [uploadedMedia, searchQuery, sortBy, selectedMedia]);

  // Auto-analyze selected media when it changes
  useEffect(() => {
    if (selectedMedia && selectedMedia.file) {
      handleAutoAnalysis(selectedMedia);
    }
  }, [selectedMedia]);

  const handleAutoAnalysis = async (media) => {
    if (!media || !media.file) return;
    
    setIsAnalyzing(true);
    setAnalysisError(null);
    setAiAnalysis(null);
    setGeneratedCaptions([]);
    setApiStatus(null);

    try {
      const aiContext = getAIContext();
      
      // Check if we're likely to use fallback (no API key or issues)
      if (!import.meta.env.VITE_GEMINI_API_KEY || import.meta.env.VITE_GEMINI_API_KEY === 'your_api_key_here') {
        setApiStatus('fallback');
      }
      
      // Analyze the image
      const imageAnalysis = await analyzeImageContent(media.file, aiContext);
      setAiAnalysis(imageAnalysis);
      
      // Check if analysis is from fallback (has analysisVersion indicating fallback)
      if (imageAnalysis.analysisVersion && imageAnalysis.analysisVersion.includes('fallback')) {
        setApiStatus('fallback');
      } else {
        setApiStatus('success');
      }
      
      // Update the media item with analysis
      updateMediaAnalysis(media.id, imageAnalysis);

      // Generate captions
      const captions = await generateCaptions(imageAnalysis, aiContext);
      setGeneratedCaptions(captions);
      
    } catch (error) {
      console.error('Auto-analysis error:', error);
      setAnalysisError(error.message || 'Failed to analyze image');
      setApiStatus('fallback');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleRegenerateAnalysis = () => {
    if (selectedMedia) {
      handleAutoAnalysis(selectedMedia);
    }
  };

  const copyCaption = (caption) => {
    navigator.clipboard.writeText(caption);
    // Could add toast notification here
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Content Inbox</h1>
            <p className="text-sm text-gray-600">Unified workspace for upload, analysis, and curation</p>
          </div>
          <div className="flex items-center space-x-3">
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search content..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="confidence">AI Confidence</option>
              <option value="name">Name A-Z</option>
            </select>
          </div>
        </div>
      </div>

      {/* API Status Notification */}
      {apiStatus === 'fallback' && (
        <div className="bg-blue-50 border-b border-blue-200 px-6 py-3">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-blue-800">
                <span className="font-medium">AI Running in Enhanced Mode:</span> Using advanced fallback analysis optimized for your school. 
                {!import.meta.env.VITE_GEMINI_API_KEY || import.meta.env.VITE_GEMINI_API_KEY === 'your_api_key_here' 
                  ? 'Configure your Gemini API key for full AI features.' 
                  : 'Google AI temporarily unavailable - seamless backup active.'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Two-Panel Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel - Gallery */}
        <div className="w-1/3 border-r border-gray-200 bg-white overflow-y-auto">
          <div className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Media Gallery</h2>
              <span className="text-sm text-gray-500">{mediaFeed.length} items</span>
            </div>
            
            {mediaFeed.length === 0 ? (
              <div className="text-center py-12">
                <CameraIcon className="mx-auto h-16 w-16 text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No content yet</h3>
                <p className="text-gray-500 mb-6">Upload your first images or videos to start analyzing them with AI.</p>
                <button 
                  onClick={() => window.dispatchEvent(new CustomEvent('openUpload'))}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                >
                  <ArrowUpTrayIcon className="h-4 w-4 mr-2" />
                  Upload Media
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {mediaFeed.map((media) => (
                  <div
                    key={media.id}
                    onClick={() => setSelectedMedia(media)}
                    className={`cursor-pointer rounded-lg border-2 transition-all duration-200 ${
                      selectedMedia?.id === media.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="p-3">
                      <div className="flex items-center space-x-3">
                        <div className="flex-shrink-0">
                          <div className="w-16 h-16 bg-gray-200 rounded-lg overflow-hidden relative">
                            <img
                              src={media.preview || media.thumbnail}
                              alt={media.title}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                e.target.src = `https://via.placeholder.com/64x64/f3f4f6/9ca3af?text=${encodeURIComponent(media.name?.substring(0, 2) || 'IMG')}`;
                              }}
                            />
                            {media.type === 'video' && (
                              <div className="absolute inset-0 flex items-center justify-center">
                                <VideoCameraIcon className="h-4 w-4 text-white drop-shadow-lg" />
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-sm font-medium text-gray-900 truncate">{media.title}</h3>
                          <div className="flex items-center text-xs text-gray-500 mt-1">
                            <ClockIcon className="h-3 w-3 mr-1" />
                            <span>{media.uploadTime}</span>
                            {media.aiAnalysis?.confidence && (
                              <>
                                <span className="mx-2">•</span>
                                <span className={`font-medium ${
                                  media.aiAnalysis.confidence >= 0.8 ? 'text-green-600' :
                                  media.aiAnalysis.confidence >= 0.6 ? 'text-yellow-600' : 'text-red-600'
                                }`}>
                                  {Math.round(media.aiAnalysis.confidence * 100)}% AI
                                </span>
                              </>
                            )}
                          </div>
                          {media.tags && media.tags.length > 0 && (
                            <div className="flex flex-wrap gap-1 mt-2">
                              {media.tags.slice(0, 2).map((tag, index) => (
                                <span
                                  key={index}
                                  className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-700"
                                >
                                  {tag}
                                </span>
                              ))}
                              {media.tags.length > 2 && (
                                <span className="text-xs text-gray-500">+{media.tags.length - 2}</span>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Panel - Analysis Hub */}
        <div className="flex-1 bg-white overflow-y-auto">
          {selectedMedia ? (
            <div className="p-6">
              {/* Selected Image Display */}
              <div className="mb-6">
                <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden mb-4">
                  <img
                    src={selectedMedia.preview || selectedMedia.thumbnail}
                    alt={selectedMedia.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = `https://via.placeholder.com/800x450/f3f4f6/9ca3af?text=${encodeURIComponent(selectedMedia.name || 'Image')}`;
                    }}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900">{selectedMedia.title}</h2>
                    <div className="flex items-center text-sm text-gray-500 mt-1">
                      <UserIcon className="h-4 w-4 mr-1" />
                      <span>{selectedMedia.source}</span>
                      <span className="mx-2">•</span>
                      <ClockIcon className="h-4 w-4 mr-1" />
                      <span>{selectedMedia.uploadTime}</span>
                    </div>
                  </div>
                  <button
                    onClick={handleRegenerateAnalysis}
                    disabled={isAnalyzing}
                    className="flex items-center px-3 py-2 text-sm border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50"
                  >
                    <ArrowPathIcon className={`h-4 w-4 mr-2 ${isAnalyzing ? 'animate-spin' : ''}`} />
                    Regenerate
                  </button>
                </div>
              </div>

              {/* AI Analysis Loading State */}
              {isAnalyzing && (
                <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-center">
                    <ArrowPathIcon className="h-5 w-5 text-blue-600 animate-spin mr-3" />
                    <div>
                      <h3 className="text-blue-900 font-medium">Analyzing Image...</h3>
                      <p className="text-blue-700 text-sm">Our AI is analyzing your image and generating insights</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Error State */}
              {analysisError && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                  <h3 className="text-red-800 font-medium">Analysis Error</h3>
                  <p className="text-red-600 text-sm">{analysisError}</p>
                </div>
              )}

              {/* AI Visual Analysis */}
              {aiAnalysis && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">AI Strategic Analysis</h3>
                  
                  {/* Strategic Overview */}
                  {aiAnalysis.strategicAnalysis && (
                    <div className="bg-blue-50 rounded-lg p-4 mb-4">
                      <h4 className="text-sm font-medium text-blue-900 mb-3">Strategic Overview</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div>
                          <span className="text-sm text-blue-700 font-medium">Content Type:</span>
                          <span className="ml-2 text-sm text-blue-900">{aiAnalysis.strategicAnalysis.contentType}</span>
                        </div>
                        <div>
                          <span className="text-sm text-blue-700 font-medium">Business Impact:</span>
                          <span className="ml-2 text-sm text-blue-900">{aiAnalysis.strategicAnalysis.businessImpact}</span>
                        </div>
                      </div>
                      <div className="mt-3">
                        <span className="text-sm text-blue-700 font-medium">Competitive Advantage:</span>
                        <p className="text-sm text-blue-900 mt-1">{aiAnalysis.strategicAnalysis.competitiveAdvantage}</p>
                      </div>
                    </div>
                  )}
                  
                  {/* Performance Predictions */}
                  {aiAnalysis.businessMetrics && (
                    <div className="bg-green-50 rounded-lg p-4 mb-4">
                      <h4 className="text-sm font-medium text-green-900 mb-3">Performance Predictions</h4>
                      <div className="grid grid-cols-2 gap-4">
                        {aiAnalysis.businessMetrics.engagementPrediction && (
                          <div>
                            <span className="text-sm text-green-700 font-medium">Engagement:</span>
                            <div className="text-sm text-green-900">
                              <div>{aiAnalysis.businessMetrics.engagementPrediction.score}</div>
                              <div className="text-xs">{aiAnalysis.businessMetrics.engagementPrediction.expectedLikes}</div>
                            </div>
                          </div>
                        )}
                        {aiAnalysis.businessMetrics.roiPrediction && (
                          <div>
                            <span className="text-sm text-green-700 font-medium">ROI Potential:</span>
                            <div className="text-sm text-green-900">
                              <div>{aiAnalysis.businessMetrics.roiPrediction.brandAwareness}</div>
                              <div className="text-xs">{aiAnalysis.businessMetrics.roiPrediction.leadGeneration}</div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                  
                  {/* Platform Optimization Scores */}
                  {aiAnalysis.platformStrategy && (
                    <div className="bg-purple-50 rounded-lg p-4 mb-4">
                      <h4 className="text-sm font-medium text-purple-900 mb-3">Platform Optimization</h4>
                      <div className="space-y-2">
                        {aiAnalysis.platformStrategy.instagramOptimization && (
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-purple-700">Instagram:</span>
                            <div className="text-sm text-purple-900 font-medium">
                              {aiAnalysis.platformStrategy.instagramOptimization.score}
                            </div>
                          </div>
                        )}
                        {aiAnalysis.platformStrategy.linkedinOptimization && (
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-purple-700">LinkedIn:</span>
                            <div className="text-sm text-purple-900 font-medium">
                              {aiAnalysis.platformStrategy.linkedinOptimization.score}
                            </div>
                          </div>
                        )}
                        {aiAnalysis.platformStrategy.tiktokOptimization && (
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-purple-700">TikTok:</span>
                            <div className="text-sm text-purple-900 font-medium">
                              {aiAnalysis.platformStrategy.tiktokOptimization.score}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                  
                  {/* Legacy Analysis Support */}
                  {!aiAnalysis.strategicAnalysis && (
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>
                          <span className="text-sm text-gray-500">Business Context:</span>
                          <span className="ml-2 text-sm text-gray-900 font-medium">{aiAnalysis.businessContext}</span>
                        </div>
                        <div>
                          <span className="text-sm text-gray-500">Emotional Tone:</span>
                          <span className="ml-2 text-sm text-gray-900 font-medium">{aiAnalysis.emotionalTone}</span>
                        </div>
                        <div>
                          <span className="text-sm text-gray-500">Quality:</span>
                          <span className="ml-2 text-sm text-gray-900 font-medium">{aiAnalysis.technicalQuality}</span>
                        </div>
                        <div>
                          <span className="text-sm text-gray-500">Platform:</span>
                          <span className="ml-2 text-sm text-gray-900 font-medium">{aiAnalysis.platformOptimization}</span>
                        </div>
                      </div>
                      
                      {aiAnalysis.visualElements && (
                        <div>
                          <span className="text-sm text-gray-500">Visual Elements:</span>
                          <div className="mt-2 flex flex-wrap gap-2">
                            {aiAnalysis.visualElements.map((element, index) => (
                              <span key={index} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                {element}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                      
                      {aiAnalysis.confidence && (
                        <div className="flex items-center justify-between pt-3 border-t border-gray-200 mt-3">
                          <span className="text-sm text-gray-500">AI Confidence:</span>
                          <div className="flex items-center">
                            <div className="w-20 bg-gray-200 rounded-full h-2 mr-2">
                              <div 
                                className={`h-2 rounded-full ${
                                  aiAnalysis.confidence >= 0.8 ? 'bg-green-500' :
                                  aiAnalysis.confidence >= 0.6 ? 'bg-yellow-500' : 'bg-red-500'
                                }`}
                                style={{ width: `${aiAnalysis.confidence * 100}%` }}
                              ></div>
                            </div>
                            <span className="text-sm text-gray-900 font-medium">
                              {Math.round(aiAnalysis.confidence * 100)}%
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Generated Captions */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Elite AI Captions</h3>
                {generatedCaptions.captions?.length > 0 ? (
                  <div className="space-y-4">
                    {generatedCaptions.captions.map((caption, index) => (
                      <div key={index} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center">
                            <span className="text-sm font-medium text-gray-700">{caption.strategy || caption.type}</span>
                            {caption.platform_optimization && (
                              <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                {caption.platform_optimization}
                              </span>
                            )}
                          </div>
                          <button
                            onClick={() => copyCaption(caption.text)}
                            className="text-sm text-blue-600 hover:text-blue-500 font-medium"
                          >
                            Copy
                          </button>
                        </div>
                        <p className="text-sm text-gray-900 mb-3 leading-relaxed">{caption.text}</p>
                        
                        {/* Enhanced Performance Indicators */}
                        {caption.expectedPerformance && (
                          <div className="bg-green-50 border border-green-200 rounded p-3 mb-3">
                            <h5 className="text-xs font-medium text-green-900 mb-2">Expected Performance</h5>
                            <div className="grid grid-cols-2 gap-2 text-xs text-green-800">
                              <div>Engagement: {caption.expectedPerformance.engagementRate}</div>
                              <div>Conversion: {caption.expectedPerformance.conversionPotential}</div>
                            </div>
                          </div>
                        )}
                        
                        {/* Psychology Triggers */}
                        {caption.psychologyTriggers && caption.psychologyTriggers.length > 0 && (
                          <div className="border-t border-gray-100 pt-3 mb-3">
                            <p className="text-xs text-purple-600 font-medium mb-2">Psychology Triggers:</p>
                            <div className="flex flex-wrap gap-1">
                              {caption.psychologyTriggers.map((trigger, triggerIndex) => (
                                <span
                                  key={triggerIndex}
                                  className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-700"
                                >
                                  {trigger}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                        
                        {/* Legacy engagement factors support */}
                        {caption.engagement_factors && caption.engagement_factors.length > 0 && !caption.psychologyTriggers && (
                          <div className="border-t border-gray-100 pt-3">
                            <p className="text-xs text-gray-500 mb-2">Engagement factors:</p>
                            <div className="flex flex-wrap gap-1">
                              {caption.engagement_factors.map((factor, factorIndex) => (
                                <span
                                  key={factorIndex}
                                  className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700"
                                >
                                  {factor}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                    
                    {/* Enhanced Hashtag Strategy */}
                    {generatedCaptions.hashtagStrategy && (
                      <div className="bg-gray-50 rounded-lg p-4">
                        <h5 className="text-sm font-medium text-gray-700 mb-3">Strategic Hashtag Mix</h5>
                        <div className="space-y-2">
                          {generatedCaptions.hashtagStrategy.primaryHashtags && (
                            <div>
                              <span className="text-xs text-gray-600 font-medium">Brand & Industry:</span>
                              <div className="flex flex-wrap gap-1 mt-1">
                                {generatedCaptions.hashtagStrategy.primaryHashtags.map((tag, index) => (
                                  <span
                                    key={index}
                                    className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800 cursor-pointer hover:bg-blue-200"
                                    onClick={() => copyCaption(tag)}
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                          {generatedCaptions.hashtagStrategy.trendingHashtags && (
                            <div>
                              <span className="text-xs text-gray-600 font-medium">Trending:</span>
                              <div className="flex flex-wrap gap-1 mt-1">
                                {generatedCaptions.hashtagStrategy.trendingHashtags.map((tag, index) => (
                                  <span
                                    key={index}
                                    className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-orange-100 text-orange-800 cursor-pointer hover:bg-orange-200"
                                    onClick={() => copyCaption(tag)}
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                ) : generatedCaptions.length > 0 ? (
                  /* Legacy caption format support */
                  <div className="space-y-4">
                    {generatedCaptions.map((caption, index) => (
                      <div key={index} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center">
                            <span className="text-sm font-medium text-gray-700">{caption.type}</span>
                            {caption.platform_optimization && (
                              <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                {caption.platform_optimization}
                              </span>
                            )}
                          </div>
                          <button
                            onClick={() => copyCaption(caption.text)}
                            className="text-sm text-blue-600 hover:text-blue-500 font-medium"
                          >
                            Copy
                          </button>
                        </div>
                        <p className="text-sm text-gray-900 mb-3 leading-relaxed">{caption.text}</p>
                        
                        {caption.engagement_factors && caption.engagement_factors.length > 0 && (
                          <div className="border-t border-gray-100 pt-3">
                            <p className="text-xs text-gray-500 mb-2">Engagement factors:</p>
                            <div className="flex flex-wrap gap-1">
                              {caption.engagement_factors.map((factor, factorIndex) => (
                                <span
                                  key={factorIndex}
                                  className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700"
                                >
                                  {factor}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  !isAnalyzing && (
                    <div className="text-center py-8 border border-gray-200 rounded-lg">
                      <p className="text-gray-500 mb-2">No captions generated yet</p>
                      <button 
                        onClick={handleRegenerateAnalysis}
                        className="text-blue-600 hover:text-blue-500 font-medium text-sm"
                      >
                        Generate Elite Captions
                      </button>
                    </div>
                  )
                )}
              </div>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center">
              <div className="text-center">
                <EyeIcon className="mx-auto h-16 w-16 text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Select an image to analyze</h3>
                <p className="text-gray-500">Choose an image from the gallery to view AI insights and generate captions</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContentInbox;