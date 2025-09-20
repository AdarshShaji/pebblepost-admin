import { useState, useEffect } from 'react';
import { 
  CameraIcon, 
  VideoCameraIcon, 
  UserGroupIcon,
  ClockIcon,
  EyeIcon,
  ArrowUpTrayIcon,
  ChartBarIcon,
  ArrowTrendingUpIcon,
  CalendarIcon,
  LightBulbIcon,
  StarIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';
import { useBusinessContext } from '../contexts/BusinessContext';
import { useMediaContext } from '../contexts/MediaContext';

const Dashboard = () => {
  const { businessProfile, getIndustryInsights, getRemainingUploads } = useBusinessContext();
  const { uploadedMedia, getMediaStats, getRecentUploads } = useMediaContext();
  
  // Get real statistics from uploaded media
  const mediaStats = getMediaStats();
  const recentUploads = getRecentUploads(5);
  const industryInsights = getIndustryInsights();
  const remainingUploads = getRemainingUploads();
  
  const [stats, setStats] = useState({
    totalContent: 0,
    thisWeek: 0,
    pendingReview: 0,
    engagementScore: 0,
    uploadUsage: 0
  });
  
  const [recommendations, setRecommendations] = useState([
    "Upload more lifestyle content for better engagement",
    "Try posting during peak hours (1-3 PM)",
    "Add more call-to-action captions",
    "Consider video content for higher reach"
  ]);
  
  // Update stats when media changes
  useEffect(() => {
    const avgConfidence = mediaStats.averageConfidence;
    const uploadUsagePercent = ((businessProfile.currentMonthUploads || 0) / businessProfile.monthlyUploadLimit) * 100;
    
    setStats({
      totalContent: mediaStats.total,
      thisWeek: mediaStats.total, // In a real app, you'd filter by date
      pendingReview: mediaStats.total - mediaStats.withAI, // Items without AI analysis
      engagementScore: avgConfidence > 0 ? Math.round(avgConfidence * 100) : 0,
      uploadUsage: Math.round(uploadUsagePercent)
    });
  }, [
    mediaStats.total, 
    mediaStats.withAI, 
    mediaStats.averageConfidence,
    businessProfile.currentMonthUploads, 
    businessProfile.monthlyUploadLimit
  ]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome back, {businessProfile.businessName}!
        </h1>
        <p className="text-gray-600">
          {businessProfile.businessType} • {businessProfile.industry} • {businessProfile.plan} Plan
        </p>
      </div>

      {/* Enhanced Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <CameraIcon className="h-8 w-8 text-blue-500" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total Content</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.totalContent}</p>
              <p className="text-xs text-gray-400">All time uploads</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <ChartBarIcon className="h-8 w-8 text-green-500" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Engagement Score</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.engagementScore}%</p>
              <p className="text-xs text-green-600">AI Confidence Average</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <EyeIcon className="h-8 w-8 text-orange-500" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Pending Review</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.pendingReview}</p>
              <p className="text-xs text-gray-400">Need AI analysis</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <ArrowTrendingUpIcon className={`h-8 w-8 ${stats.uploadUsage > 80 ? 'text-red-500' : 'text-purple-500'}`} />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Upload Usage</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.uploadUsage}%</p>
              <p className="text-xs text-gray-400">{remainingUploads} remaining</p>
            </div>
          </div>
        </div>
      </div>

      {/* Industry Insights & Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Quick Actions & Plan Info */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Quick Actions</h2>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              {businessProfile.plan} Plan
            </span>
          </div>
          <div className="space-y-3">
            <button 
              onClick={() => window.dispatchEvent(new CustomEvent('openUpload'))}
              className="w-full inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <ArrowUpTrayIcon className="h-4 w-4 mr-2" />
              Upload Media ({remainingUploads} remaining)
            </button>
            <button className="w-full inline-flex items-center justify-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
              <EyeIcon className="h-4 w-4 mr-2" />
              Review Content ({stats.pendingReview})
            </button>
            <button className="w-full inline-flex items-center justify-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
              <ChartBarIcon className="h-4 w-4 mr-2" />
              View Analytics
            </button>
          </div>
          
          {/* Plan Usage */}
          <div className="mt-6 pt-4 border-t border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Monthly Usage</span>
              <span className="text-sm font-medium text-gray-900">
                {businessProfile.currentMonthUploads || 0} / {businessProfile.monthlyUploadLimit}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className={`h-2 rounded-full ${
                  stats.uploadUsage > 90 ? 'bg-red-500' : 
                  stats.uploadUsage > 70 ? 'bg-yellow-500' : 'bg-blue-500'
                }`}
                style={{ width: `${Math.min(stats.uploadUsage, 100)}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Industry-Specific Recommendations */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center mb-4">
            <LightBulbIcon className="h-5 w-5 text-yellow-500 mr-2" />
            <h2 className="text-lg font-semibold text-gray-900">Content Recommendations</h2>
          </div>
          <p className="text-sm text-gray-600 mb-4">
            Based on your {businessProfile.industry} industry and {businessProfile.brandVoice} brand voice:
          </p>
          <div className="space-y-3">
            {recommendations.map((rec, index) => (
              <div key={index} className="flex items-start">
                <CheckCircleIcon className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-700">{rec}</span>
              </div>
            ))}
          </div>
          
          {/* Industry-Specific Tips */}
          <div className="mt-4 pt-4 border-t border-gray-200">
            <h3 className="text-sm font-medium text-gray-900 mb-2">
              {businessProfile.industry} Best Practices:
            </h3>
            <div className="space-y-2">
              {industryInsights.contentTypes?.slice(0, 3).map((type, index) => (
                <span key={index} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 mr-2">
                  {type}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Uploads Quick View */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Recent Uploads</h2>
          <button className="text-sm text-blue-600 hover:text-blue-500">
            View all →
          </button>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {recentUploads.length === 0 ? (
            <div className="col-span-5 text-center py-8">
              <CameraIcon className="mx-auto h-12 w-12 text-gray-400 mb-2" />
              <p className="text-sm text-gray-500">No uploads yet</p>
              <button 
                onClick={() => window.dispatchEvent(new CustomEvent('openUpload'))}
                className="mt-2 text-sm text-blue-600 hover:text-blue-500"
              >
                Upload your first media →
              </button>
            </div>
          ) : (
            recentUploads.map((upload) => (
              <div key={upload.id} className="group cursor-pointer">
                <div className="aspect-square bg-gray-200 rounded-lg overflow-hidden mb-2 relative">
                  <img
                    src={upload.preview || upload.thumbnail}
                    alt={upload.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                    onError={(e) => {
                      e.target.src = `https://via.placeholder.com/200x200/f3f4f6/9ca3af?text=${encodeURIComponent(upload.name?.substring(0, 2) || 'IMG')}`;
                    }}
                  />
                  {upload.type === 'video' && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <VideoCameraIcon className="h-8 w-8 text-white drop-shadow-lg" />
                    </div>
                  )}
                </div>
                <div className="text-xs text-gray-900 font-medium truncate">{upload.title}</div>
                <div className="text-xs text-gray-500">{upload.source}</div>
                <div className="text-xs text-gray-400 flex items-center justify-between">
                  <span className="flex items-center">
                    <ClockIcon className="h-3 w-3 mr-1" />
                    {upload.uploadTime}
                  </span>
                  {upload.aiAnalysis?.confidence && (
                    <span className="text-green-600 font-medium">
                      {Math.round(upload.aiAnalysis.confidence * 100)}%
                    </span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;