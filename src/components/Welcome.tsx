import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Welcome() {
  const [apiUrl, setApiUrl] = useState('');
  const navigate = useNavigate();

  const handleOfflineMode = () => {
    // Navigate to dashboard
    navigate('/dashboard');
  };

  const handleConnectApi = () => {
    // TODO: Connect to API and navigate
    console.log('Connecting to API:', apiUrl);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        {/* App Icon & Title */}
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-primary rounded-xl mx-auto mb-4 flex items-center justify-center">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <h1 className="text-4xl font-bold mb-2">Welcome to TerGO</h1>
          <p className="text-text/70">Secure SSH & SFTP Client</p>
        </div>

        {/* Mode Selection Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2  gap-6">
          {/* Offline Mode */}
          <div className="card-hover">
            <div className="flex items-start mb-4">
              <div className="w-12 h-12 bg-secondary border border-border rounded-lg flex items-center justify-center mr-4">
                <svg className="w-6 h-6 text-text" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold mb-2">Offline Mode</h3>
                <p className="text-text/70 text-sm mb-4">
                  Work locally with maximum privacy. Your connections and credentials are encrypted and stored securely on your machine.
                </p>
              </div>
            </div>
            <button 
              onClick={handleOfflineMode}
              className="btn-secondary w-full"
            >
              Start Offline
            </button>
          </div>

          {/* API Mode */}
          <div className="card-hover">
            <div className="flex items-start mb-4">
              <div className="w-12 h-12 bg-secondary border border-border rounded-lg flex items-center justify-center mr-4">
                <svg className="w-6 h-6 text-text" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold mb-2">Self-Hosted API</h3>
                <p className="text-text/70 text-sm mb-4">
                  Sync with your team. Connect to your TerGO backend server to share configurations and manage access.
                </p>
              </div>
            </div>
            
            <div className="mb-4">
              <label className="text-sm text-text/70 mb-2 block">API Server URL</label>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-text/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                </svg>
                <input
                  type="url"
                  value={apiUrl}
                  onChange={(e) => setApiUrl(e.target.value)}
                  placeholder="https://api.yourdomain.com"
                  className="input flex-1"
                />
              </div>
            </div>
            
            <button 
              onClick={handleConnectApi}
              disabled={!apiUrl}
              className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Connect →
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-text/50 text-sm">
          <a href="#" className="hover:text-text transition-colors">Privacy Policy</a>
          <span className="mx-2">·</span>
          <span>v1.0.0</span>
        </div>
      </div>
    </div>
  );
}
