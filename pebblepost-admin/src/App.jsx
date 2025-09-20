import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { BusinessProvider } from './contexts/BusinessContext';
import { MediaProvider } from './contexts/MediaContext';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import ContentInbox from './components/ContentInbox';
import MediaLibrary from './components/MediaLibrary';
import PricingPlans from './components/PricingPlans';
import Settings from './components/Settings';
import './App.css';

function App() {
  return (
    <BusinessProvider>
      <MediaProvider>
        <Router>
          <Layout>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/inbox" element={<ContentInbox />} />
              <Route path="/library" element={<MediaLibrary />} />
              <Route path="/pricing" element={<PricingPlans />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </Layout>
        </Router>
      </MediaProvider>
    </BusinessProvider>
  );
}

export default App;
