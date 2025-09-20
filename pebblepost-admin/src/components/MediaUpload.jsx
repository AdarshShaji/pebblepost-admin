import { useState, useRef } from 'react';
import { 
  ArrowUpTrayIcon,
  PhotoIcon,
  VideoCameraIcon,
  XMarkIcon,
  CheckCircleIcon,
  BeakerIcon
} from '@heroicons/react/24/outline';
import { analyzeImageContent, generateCaptions } from '../services/geminiAI';
import { useBusinessContext } from '../contexts/BusinessContext';
import { useMediaContext } from '../contexts/MediaContext';

const MediaUpload = ({ onUpload, onClose }) => {
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [imageDescriptions, setImageDescriptions] = useState({});
  const fileInputRef = useRef(null);
  const { getAIContext } = useBusinessContext();
  const { addUploadedFiles } = useMediaContext();

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFiles(e.target.files);
    }
  };

  const handleFiles = (files) => {
    const fileArray = Array.from(files);
    const processedFiles = fileArray.map((file, index) => {
      const preview = file.type.startsWith('image/') ? URL.createObjectURL(file) : null;
      return {
        id: Date.now() + index,
        file,
        name: file.name,
        size: file.size,
        type: file.type.startsWith('image/') ? 'photo' : 'video',
        preview,
        thumbnail: preview, // Ensure thumbnail is same as preview for images
        status: 'pending'
      };
    });

    setUploadedFiles(prev => [...prev, ...processedFiles]);
  };

  const removeFile = (fileId) => {
    setUploadedFiles(prev => prev.filter(file => file.id !== fileId));
    // Also remove the description for this file
    setImageDescriptions(prev => {
      const updated = { ...prev };
      delete updated[fileId];
      return updated;
    });
  };

  const updateImageDescription = (fileId, description) => {
    setImageDescriptions(prev => ({
      ...prev,
      [fileId]: description
    }));
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handleUpload = async () => {
    if (uploadedFiles.length === 0) return;

    setUploading(true);
    setUploadProgress(0);
    const aiContext = getAIContext();

    // Process files with AI analysis
    for (let i = 0; i < uploadedFiles.length; i++) {
      const file = uploadedFiles[i];
      
      // Update progress
      setUploadProgress(Math.round(((i + 0.5) / uploadedFiles.length) * 100));
      
      setUploadedFiles(prev => 
        prev.map((f, index) => 
          index === i ? { ...f, status: 'analyzing' } : f
        )
      );

      try {
        let aiAnalysis = null;
        let captions = [];

        // Only analyze images with AI
        if (file.type === 'photo' && file.file.type.startsWith('image/')) {
          // Get user-provided description for context
          const userDescription = imageDescriptions[file.id] || '';
          
          // Create enhanced context with user description
          const enhancedContext = {
            ...aiContext,
            momentDescription: userDescription,
            userContext: userDescription ? `User describes this moment as: "${userDescription}"` : ''
          };
          
          // Analyze image content with enhanced context
          aiAnalysis = await analyzeImageContent(file.file, enhancedContext);
          
          // Generate captions based on analysis
          if (aiAnalysis) {
            captions = await generateCaptions(aiAnalysis, enhancedContext);
          }
        }

        // Update file with AI results
        setUploadedFiles(prev => 
          prev.map((f, index) => 
            index === i ? { 
              ...f, 
              status: 'completed',
              aiAnalysis,
              captions,
              momentDescription: imageDescriptions[file.id] || '',
              processedAt: new Date().toISOString()
            } : f
          )
        );

      } catch (error) {
        console.error('AI analysis failed for file:', file.name, error);
        setUploadedFiles(prev => 
          prev.map((f, index) => 
            index === i ? { 
              ...f, 
              status: 'completed',
              aiAnalysis: null,
              captions: [],
              error: 'AI analysis failed'
            } : f
          )
        );
      }

      // Simulate upload delay for UX
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Update final progress for this file
      setUploadProgress(Math.round(((i + 1) / uploadedFiles.length) * 100));
    }

    setUploading(false);
    setUploadProgress(100);

    // Call parent callback with processed files
    const completedFiles = uploadedFiles.map(f => ({
      ...f,
      status: 'completed' // Ensure all files are marked as completed
    }));
    
    if (onUpload) {
      onUpload(completedFiles);
    }

    // Store files in global media context
    if (completedFiles.length > 0) {
      addUploadedFiles(completedFiles);
    }

    // Auto-close after successful upload
    setTimeout(() => {
      if (onClose) onClose();
    }, 1500);
  };

  const onButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div className="relative top-20 mx-auto p-5 border w-11/12 max-w-4xl shadow-lg rounded-md bg-white">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Upload Media</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>

        {/* Upload Area */}
        <div
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            dragActive 
              ? 'border-blue-400 bg-blue-50' 
              : 'border-gray-300 hover:border-gray-400'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <ArrowUpTrayIcon className="mx-auto h-12 w-12 text-gray-400" />
          <div className="mt-4">
            <p className="text-lg text-gray-600">
              Drag and drop your files here, or{' '}
              <button
                type="button"
                className="text-blue-600 hover:text-blue-500 font-medium"
                onClick={onButtonClick}
              >
                click to browse
              </button>
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Supports JPG, PNG, HEIC, MP4, MOV files up to 50MB each
            </p>
          </div>
          
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/*,video/*"
            onChange={handleChange}
            className="hidden"
          />
        </div>

        {/* Upload Progress */}
        {uploading && (
          <div className="mt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-blue-700">Processing files...</span>
              <span className="text-sm text-blue-600">{uploadProgress}%</span>
            </div>
            <div className="w-full bg-blue-200 rounded-full h-2">
              <div 
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${uploadProgress}%` }}
              ></div>
            </div>
          </div>
        )}

        {/* File List */}
        {uploadedFiles.length > 0 && (
          <div className="mt-6">
            <h4 className="text-md font-medium text-gray-900 mb-4">
              Selected Files ({uploadedFiles.length})
            </h4>
            <div className="space-y-3 max-h-60 overflow-y-auto">
              {uploadedFiles.map((file) => (
                <div key={file.id} className="border border-gray-200 rounded-lg">
                  <div className="flex items-center space-x-4 p-3">
                    {/* File Preview/Icon */}
                    <div className="flex-shrink-0">
                      {file.type === 'photo' && file.preview ? (
                        <img
                          src={file.preview}
                          alt={file.name}
                          className="w-12 h-12 object-cover rounded-lg"
                        />
                      ) : file.type === 'photo' ? (
                        <PhotoIcon className="w-12 h-12 text-gray-400" />
                      ) : (
                        <VideoCameraIcon className="w-12 h-12 text-gray-400" />
                      )}
                    </div>

                    {/* File Details */}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {file.name}
                      </p>
                      <p className="text-sm text-gray-500">
                        {formatFileSize(file.size)} • {file.type}
                      </p>
                    </div>

                    {/* Status */}
                    <div className="flex-shrink-0">
                      {file.status === 'pending' && (
                        <button
                          onClick={() => removeFile(file.id)}
                          className="text-gray-400 hover:text-gray-600"
                          disabled={uploading}
                        >
                          <XMarkIcon className="h-5 w-5" />
                        </button>
                      )}
                      {file.status === 'analyzing' && (
                        <div className="flex items-center text-blue-600">
                          <BeakerIcon className="h-5 w-5 mr-1 animate-pulse" />
                          <span className="text-xs">Analyzing...</span>
                        </div>
                      )}
                      {file.status === 'uploading' && (
                        <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                      )}
                      {file.status === 'completed' && (
                        <div className="flex items-center">
                          <CheckCircleIcon className="h-5 w-5 text-green-500" />
                          {file.aiAnalysis && (
                            <span className="ml-1 text-xs text-green-600 font-medium">
                              AI ✓
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {/* Image Description Input - Only for images */}
                  {file.type === 'photo' && file.status === 'pending' && (
                    <div className="px-3 pb-3">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        📝 Describe this moment <span className="text-gray-500">(helps AI understand context)</span>
                      </label>
                      <textarea
                        placeholder="e.g., 'Students working together on a science project' or 'Achievement ceremony for top performers' or 'Happy moment during art class'"
                        value={imageDescriptions[file.id] || ''}
                        onChange={(e) => updateImageDescription(file.id, e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        rows="2"
                        disabled={uploading}
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        💡 Tip: The more context you provide, the better AI-generated content you'll get!
                      </p>
                    </div>
                  )}
                  
                  {/* Show description after upload */}
                  {file.momentDescription && file.status === 'completed' && (
                    <div className="px-3 pb-3 bg-gray-50 rounded-b-lg">
                      <p className="text-xs text-gray-600 font-medium">Moment Description:</p>
                      <p className="text-sm text-gray-800 italic">"{file.momentDescription}"</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex justify-end space-x-3 mt-6 pt-6 border-t border-gray-200">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            disabled={uploading}
          >
            Cancel
          </button>
          <button
            onClick={handleUpload}
            disabled={uploadedFiles.length === 0 || uploading}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {uploading ? 'Uploading...' : `Upload ${uploadedFiles.length} File${uploadedFiles.length !== 1 ? 's' : ''}`}
          </button>
        </div>
      </div>
    </div>
  );
};

export default MediaUpload;