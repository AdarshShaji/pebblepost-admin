import { useState } from 'react';
import { useMediaContext } from '../contexts/MediaContext';
import { 
  MagnifyingGlassIcon, 
  FunnelIcon,
  CameraIcon,
  VideoCameraIcon,
  ClockIcon,
  UserIcon,
  ArrowDownTrayIcon,
  TagIcon,
  ArrowUpTrayIcon
} from '@heroicons/react/24/outline';

const MediaLibrary = () => {
  const { uploadedMedia, getMediaStats } = useMediaContext();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilters, setSelectedFilters] = useState({
    contentType: 'all',
    mediaType: 'all',
    dateRange: 'all'
  });

  // Use real uploaded media instead of mock data
  const mediaLibrary = uploadedMedia.map(media => ({
    ...media,
    contentType: media.aiAnalysis?.businessContext || 'Uncategorized',
    emotion: media.aiAnalysis?.emotionalTone || 'Unknown',
    downloadUrl: media.preview || media.thumbnail
  }));

  const sources = [...new Set(mediaLibrary.map(item => item.source))].filter(Boolean);
  const contentTypes = [...new Set(mediaLibrary.map(item => item.contentType))].filter(Boolean);
  const emotions = [...new Set(mediaLibrary.map(item => item.emotion))].filter(Boolean);

  const filteredMedia = mediaLibrary.filter(item => {
    const matchesSearch = searchQuery === '' || 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.tags && item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())));
    
    const matchesContentType = selectedFilters.contentType === 'all' || item.contentType === selectedFilters.contentType;
    const matchesMediaType = selectedFilters.mediaType === 'all' || item.type === selectedFilters.mediaType;
    
    return matchesSearch && matchesContentType && matchesMediaType;
  });

  const handleFilterChange = (filterType, value) => {
    setSelectedFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const clearFilters = () => {
    setSelectedFilters({
      contentType: 'all',
      mediaType: 'all',
      dateRange: 'all'
    });
    setSearchQuery('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Media Library</h1>
        <p className="text-gray-600">Search and browse your approved content collection</p>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Search by title, tags, or content..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Filter Controls */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Content Type</label>
            <select
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
              value={selectedFilters.contentType}
              onChange={(e) => handleFilterChange('contentType', e.target.value)}
            >
              <option value="all">All Types</option>
              {contentTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Media Type</label>
            <select
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
              value={selectedFilters.mediaType}
              onChange={(e) => handleFilterChange('mediaType', e.target.value)}
            >
              <option value="all">All Media</option>
              <option value="photo">Photos</option>
              <option value="video">Videos</option>
            </select>
          </div>

          <div className="flex items-end">
            <button
              onClick={clearFilters}
              className="w-full px-4 py-2 text-sm text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
            >
              Clear Filters
            </button>
          </div>
        </div>

        {/* Active Filters Display */}
        {(selectedFilters.contentType !== 'all' || selectedFilters.mediaType !== 'all' || searchQuery) && (
          <div className="mt-4 flex flex-wrap gap-2">
            {searchQuery && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800">
                Search: "{searchQuery}"
              </span>
            )}
            {selectedFilters.contentType !== 'all' && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-green-100 text-green-800">
                Type: {selectedFilters.contentType}
              </span>
            )}
            {selectedFilters.mediaType !== 'all' && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-purple-100 text-purple-800">
                Media: {selectedFilters.mediaType === 'photo' ? 'Photos' : 'Videos'}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Results Count */}
      <div className="mb-4">
        <p className="text-sm text-gray-600">
          Showing {filteredMedia.length} of {mediaLibrary.length} items
        </p>
      </div>

      {/* Media Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredMedia.map((media) => (
          <div key={media.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
            <div className="aspect-video bg-gray-200 relative">
              <img
                src={media.preview || media.thumbnail}
                alt={media.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = `https://via.placeholder.com/400x300/f3f4f6/9ca3af?text=${encodeURIComponent(media.name?.substring(0, 3) || 'IMG')}`;
                }}
              />
              {media.type === 'video' && (
                <div className="absolute top-2 left-2">
                  <VideoCameraIcon className="h-5 w-5 text-white drop-shadow-lg" />
                </div>
              )}
              <div className="absolute top-2 right-2">
                <button
                  className="p-1 bg-white bg-opacity-90 rounded-full hover:bg-opacity-100 transition-opacity"
                  title="Download"
                  onClick={() => {
                    if (media.downloadUrl && media.downloadUrl !== '#') {
                      const link = document.createElement('a');
                      link.href = media.downloadUrl;
                      link.download = media.name || 'download';
                      link.click();
                    }
                  }}
                >
                  <ArrowDownTrayIcon className="h-4 w-4 text-gray-600" />
                </button>
              </div>
            </div>
            
            <div className="p-4">
              <h3 className="font-medium text-gray-900 mb-2 line-clamp-2">{media.title}</h3>
              
              <div className="flex items-center text-sm text-gray-500 mb-3 space-x-3">
                <div className="flex items-center">
                  <UserIcon className="h-4 w-4 mr-1" />
                  <span className="truncate">{media.source}</span>
                </div>
                <div className="flex items-center">
                  <ClockIcon className="h-4 w-4 mr-1" />
                  {media.uploadTime}
                </div>
              </div>
              
              <div className="flex flex-wrap gap-1">
                {media.tags && media.tags.length > 0 ? (
                  <>
                    {media.tags.slice(0, 2).map((tag, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700"
                      >
                        <TagIcon className="h-3 w-3 mr-1" />
                        {tag}
                      </span>
                    ))}
                    {media.tags.length > 2 && (
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                        +{media.tags.length - 2}
                      </span>
                    )}
                  </>
                ) : (
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                    <TagIcon className="h-3 w-3 mr-1" />
                    {media.contentType}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* No Results */}
      {mediaLibrary.length === 0 ? (
        <div className="text-center py-12">
          <CameraIcon className="mx-auto h-16 w-16 text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No media in your library</h3>
          <p className="text-gray-500 mb-6">
            Upload your first images or videos to build your media library.
          </p>
          <button 
            onClick={() => window.dispatchEvent(new CustomEvent('openUpload'))}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
          >
            <ArrowUpTrayIcon className="h-4 w-4 mr-2" />
            Upload Media
          </button>
        </div>
      ) : filteredMedia.length === 0 ? (
        <div className="text-center py-12">
          <MagnifyingGlassIcon className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No media found</h3>
          <p className="mt-1 text-sm text-gray-500">
            Try adjusting your search terms or filters.
          </p>
        </div>
      ) : null}
    </div>
  );
};

export default MediaLibrary;