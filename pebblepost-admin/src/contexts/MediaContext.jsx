import React, { createContext, useContext, useState, useEffect } from 'react';

const MediaContext = createContext();

export const useMediaContext = () => {
  const context = useContext(MediaContext);
  if (!context) {
    throw new Error('useMediaContext must be used within a MediaProvider');
  }
  return context;
};

export const MediaProvider = ({ children }) => {
  const [uploadedMedia, setUploadedMedia] = useState([]);
  const [totalUploads, setTotalUploads] = useState(0);

  // Load from localStorage on mount
  useEffect(() => {
    const savedMedia = localStorage.getItem('contentcraft_uploaded_media');
    const savedTotalUploads = localStorage.getItem('contentcraft_total_uploads');
    
    if (savedMedia) {
      try {
        const parsedMedia = JSON.parse(savedMedia);
        setUploadedMedia(parsedMedia);
      } catch (error) {
        console.warn('Failed to parse saved media');
      }
    }
    
    if (savedTotalUploads) {
      try {
        setTotalUploads(parseInt(savedTotalUploads, 10));
      } catch (error) {
        console.warn('Failed to parse saved total uploads');
      }
    }
  }, []);

  // Save to localStorage when media changes
  useEffect(() => {
    localStorage.setItem('contentcraft_uploaded_media', JSON.stringify(uploadedMedia));
  }, [uploadedMedia]);

  useEffect(() => {
    localStorage.setItem('contentcraft_total_uploads', totalUploads.toString());
  }, [totalUploads]);

  const addUploadedFiles = (files) => {
    const processedFiles = files.map(file => ({
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      file: file.file, // Store the original file for AI analysis
      originalFile: file.file,
      name: file.name,
      size: file.size,
      type: file.type,
      preview: file.preview,
      thumbnail: file.preview || `https://picsum.photos/400/300?random=${Date.now()}`,
      downloadUrl: file.preview, // Add download URL
      source: 'Direct Upload',
      uploadTime: 'Just now',
      timestamp: new Date(),
      title: file.name.replace(/\.[^/.]+$/, ""), // Remove file extension
      tags: file.aiAnalysis?.tags || ['#content', '#uploaded'],
      aiAnalysis: file.aiAnalysis,
      captions: file.captions || [],
      processedAt: file.processedAt || new Date().toISOString(),
      status: 'completed',
      // Add additional metadata for better display
      contentType: file.aiAnalysis?.businessContext || 'General Content',
      emotion: file.aiAnalysis?.emotionalTone || 'Professional'
    }));

    setUploadedMedia(prev => [
      ...processedFiles,
      ...prev // New uploads at the top
    ]);
    
    setTotalUploads(prev => prev + processedFiles.length);
    
    return processedFiles;
  };

  const removeMedia = (mediaId) => {
    setUploadedMedia(prev => prev.filter(media => media.id !== mediaId));
  };

  const updateMediaTags = (mediaId, newTags) => {
    setUploadedMedia(prev => 
      prev.map(media => 
        media.id === mediaId 
          ? { ...media, tags: newTags }
          : media
      )
    );
  };

  const updateMediaAnalysis = (mediaId, analysis) => {
    setUploadedMedia(prev => 
      prev.map(media => 
        media.id === mediaId 
          ? { ...media, aiAnalysis: analysis }
          : media
      )
    );
  };

  const getMediaByType = (type) => {
    return uploadedMedia.filter(media => media.type === type);
  };

  const getRecentUploads = (limit = 10) => {
    return uploadedMedia
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
      .slice(0, limit);
  };

  const getMediaStats = () => {
    const photos = uploadedMedia.filter(media => media.type === 'photo').length;
    const videos = uploadedMedia.filter(media => media.type === 'video').length;
    const withAI = uploadedMedia.filter(media => media.aiAnalysis).length;
    
    return {
      total: uploadedMedia.length,
      photos,
      videos,
      withAI,
      averageConfidence: withAI > 0 
        ? uploadedMedia
            .filter(media => media.aiAnalysis?.confidence)
            .reduce((sum, media) => sum + media.aiAnalysis.confidence, 0) / withAI
        : 0
    };
  };

  const clearAllMedia = () => {
    setUploadedMedia([]);
    setTotalUploads(0);
  };

  const value = {
    uploadedMedia,
    totalUploads,
    addUploadedFiles,
    removeMedia,
    updateMediaTags,
    updateMediaAnalysis,
    getMediaByType,
    getRecentUploads,
    getMediaStats,
    clearAllMedia
  };

  return (
    <MediaContext.Provider value={value}>
      {children}
    </MediaContext.Provider>
  );
};

export default MediaContext;