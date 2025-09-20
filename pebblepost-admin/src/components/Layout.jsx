import { useState, useEffect } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { 
  HomeIcon,
  InboxIcon,
  PhotoIcon,
  Cog6ToothIcon,
  ArrowUpTrayIcon,
  CurrencyDollarIcon
} from '@heroicons/react/24/outline';
import MediaUpload from './MediaUpload';
import { useMediaContext } from '../contexts/MediaContext';

const Layout = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [showUpload, setShowUpload] = useState(false);
  const { addUploadedFiles } = useMediaContext();

  // Listen for custom upload events
  useEffect(() => {
    const handleOpenUpload = () => setShowUpload(true);
    window.addEventListener('openUpload', handleOpenUpload);
    return () => window.removeEventListener('openUpload', handleOpenUpload);
  }, []);

  const navigation = [
    { name: 'Dashboard', href: '/', icon: HomeIcon, current: location.pathname === '/' },
    { name: 'Content Inbox', href: '/inbox', icon: InboxIcon, current: location.pathname === '/inbox' },
    { name: 'Media Library', href: '/library', icon: PhotoIcon, current: location.pathname === '/library' },
    { name: 'Pricing', href: '/pricing', icon: CurrencyDollarIcon, current: location.pathname === '/pricing' },
    { name: 'Settings', href: '/settings', icon: Cog6ToothIcon, current: location.pathname === '/settings' },
  ];

  const handleUpload = (files) => {
    console.log('Files uploaded:', files);
    
    // Files are already added to MediaContext by MediaUpload component
    // so we don't need to add them again here
    
    // Close upload modal
    setShowUpload(false);
    
    // Navigate to Content Inbox with the newly uploaded files
    navigate('/inbox', { 
      state: { 
        recentUpload: true, 
        uploadedFiles: files,
        selectedImageId: files[0]?.id // Auto-select first uploaded image
      } 
    });
    
    // Show success message or notification
    console.log(`Successfully uploaded ${files.length} file(s) and redirected to Content Inbox`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Sidebar */}
      <div className="hidden md:fixed md:inset-y-0 md:flex md:w-64 md:flex-col">
        <div className="flex min-h-0 flex-1 flex-col bg-white border-r border-gray-200">
          {/* Logo */}
          <div className="flex h-16 flex-shrink-0 items-center px-4 border-b border-gray-200">
            <h1 className="text-xl font-bold text-blue-600">ContentCraft</h1>
            <span className="ml-2 text-sm text-gray-500">AI</span>
          </div>

          {/* Navigation */}
          <nav className="mt-5 flex-1 space-y-1 px-2">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`${
                  item.current
                    ? 'bg-blue-50 border-blue-500 text-blue-700'
                    : 'border-transparent text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                } group flex items-center px-2 py-2 text-sm font-medium border-l-4 rounded-r-md`}
              >
                <item.icon
                  className={`${
                    item.current ? 'text-blue-500' : 'text-gray-400 group-hover:text-gray-500'
                  } mr-3 h-6 w-6 flex-shrink-0`}
                />
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Upload Button */}
          <div className="flex-shrink-0 px-4 pb-4">
            <button
              onClick={() => setShowUpload(true)}
              className="w-full flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <ArrowUpTrayIcon className="h-5 w-5 mr-2" />
              Upload Media
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden">
        <div className="bg-white border-b border-gray-200 px-4 py-2">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold text-blue-600">ContentCraft AI</h1>
            <button
              onClick={() => setShowUpload(true)}
              className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <ArrowUpTrayIcon className="h-4 w-4 mr-1" />
              Upload
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <div className="bg-white border-b border-gray-200">
          <nav className="flex space-x-1 px-4 py-2 overflow-x-auto">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`${
                  item.current
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:text-gray-900'
                } flex items-center px-3 py-2 text-sm font-medium rounded-md whitespace-nowrap`}
              >
                <item.icon className="h-4 w-4 mr-2" />
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="md:pl-64">
        <main className="flex-1">
          {children}
        </main>
      </div>

      {/* Upload Modal */}
      {showUpload && (
        <MediaUpload 
          onUpload={handleUpload}
          onClose={() => setShowUpload(false)}
        />
      )}
    </div>
  );
};

export default Layout;