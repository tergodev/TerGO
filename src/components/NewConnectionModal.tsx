import { useState } from 'react';
import { useUIStore } from '../stores/useUIStore';
import { useHostStore } from '../stores/useHostStore';
import type { Host } from '../types';

export default function NewConnectionModal() {
  const { isNewConnectionModalOpen, closeNewConnectionModal } = useUIStore();
  const { addHost } = useHostStore();
  
  const [formData, setFormData] = useState({
    name: '',
    group_id: '',
    color: '#3B82F6',
    host: '',
    port: '22',
    username: '',
    auth_method: 'password' as 'key' | 'password' | 'agent',
    password: '',
    key_path: '',
    tags: [] as string[],
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);
  
  const colors = [
    { name: 'Blue', value: '#3B82F6' },
    { name: 'Green', value: '#10B981' },
    { name: 'Purple', value: '#8B5CF6' },
    { name: 'Orange', value: '#F97316' },
    { name: 'Red', value: '#EF4444' },
    { name: 'Gray', value: '#6B7280' },
  ];
  
  if (!isNewConnectionModalOpen) return null;
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      await addHost({
        name: formData.name,
        host: formData.host,
        port: parseInt(formData.port) || 22,
        username: formData.username,
        auth_method: formData.auth_method,
        key_path: formData.auth_method === 'key' ? formData.key_path : undefined,
        group_id: formData.group_id || undefined,
        tags: formData.tags,
        color: formData.color,
        icon: undefined,
      });
      
      closeNewConnectionModal();
      // Reset form
      setFormData({
        name: '',
        group_id: '',
        color: '#3B82F6',
        host: '',
        port: '22',
        username: '',
        auth_method: 'password',
        password: '',
        key_path: '',
        tags: [],
      });
    } catch (error) {
      console.error('Failed to save connection:', error);
    }
  };
  
  const handleTestConnection = async () => {
    setIsTesting(true);
    setTestResult(null);
    
    // Simulate testing
    setTimeout(() => {
      setTestResult({
        success: true,
        message: 'Connection test feature coming soon!'
      });
      setIsTesting(false);
    }, 1500);
  };
  
  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-secondary border border-border rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="text-xl font-semibold">New Connection</h2>
          <button
            onClick={closeNewConnectionModal}
            className="p-2 hover:bg-bg rounded-md transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        {/* Form */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-auto p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - General Details & Connection */}
            <div className="lg:col-span-2 space-y-6">
              {/* General Details Section */}
              <section>
                <div className="flex items-center gap-2 mb-4">
                  <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
                  </svg>
                  <h3 className="font-semibold">General Details</h3>
                </div>
                
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Connection Label</label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g., Production DB Server"
                        className="input w-full"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-2">Group</label>
                      <select
                        value={formData.group_id}
                        onChange={(e) => setFormData({ ...formData, group_id: e.target.value })}
                        className="input w-full"
                      >
                        <option value="">Servers</option>
                        <option value="production">Production</option>
                        <option value="staging">Staging</option>
                        <option value="development">Development</option>
                      </select>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Color Tag</label>
                    <div className="flex gap-2">
                      {colors.map((color) => (
                        <button
                          key={color.value}
                          type="button"
                          onClick={() => setFormData({ ...formData, color: color.value })}
                          className={`w-10 h-10 rounded-full transition-all ${
                            formData.color === color.value
                              ? 'ring-2 ring-offset-2 ring-offset-secondary ring-white scale-110'
                              : 'hover:scale-105'
                          }`}
                          style={{ backgroundColor: color.value }}
                          title={color.name}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </section>
              
              {/* Connection Section */}
              <section>
                <div className="flex items-center gap-2 mb-4">
                  <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
                  </svg>
                  <h3 className="font-semibold">Connection</h3>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium mb-2">Host / IP Address</label>
                    <div className="relative">
                      <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      <input
                        type="text"
                        value={formData.host}
                        onChange={(e) => setFormData({ ...formData, host: e.target.value })}
                        placeholder="192.168.1.1"
                        className="input w-full pl-9"
                        required
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Port</label>
                    <input
                      type="text"
                      value={formData.port}
                      onChange={(e) => {
                        const value = e.target.value;
                        // Only allow numbers or empty string
                        if (value === '' || /^\d+$/.test(value)) {
                          setFormData({ ...formData, port: value });
                        }
                      }}
                      placeholder="22"
                      className="input w-full"
                      required
                    />
                  </div>
                </div>
              </section>
              
              {/* Authentication Section */}
              <section>
                <div className="flex items-center gap-2 mb-4">
                  <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  <h3 className="font-semibold">Authentication</h3>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Username</label>
                    <div className="relative">
                      <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                      <input
                        type="text"
                        value={formData.username}
                        onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                        placeholder="root"
                        className="input w-full pl-9"
                        required
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Auth Method</label>
                    <div className="flex gap-1 bg-bg p-1 rounded-md">
                      {(['password', 'key', 'agent'] as const).map((method) => (
                        <button
                          key={method}
                          type="button"
                          onClick={() => setFormData({ ...formData, auth_method: method })}
                          className={`px-4 py-2 rounded-md flex-1 transition-all text-sm font-medium ${
                            formData.auth_method === method
                              ? 'bg-primary text-white'
                              : 'text-text/70 hover:text-text'
                          }`}
                        >
                          {method === 'key' ? 'Private Key' : method === 'agent' ? 'Keychain' : 'Password'}
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  {formData.auth_method === 'password' && (
                    <div>
                      <label className="block text-sm font-medium mb-2">Password</label>
                      <div className="relative">
                        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                        </svg>
                        <input
                          type={showPassword ? 'text' : 'password'}
                          value={formData.password}
                          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                          placeholder="••••••••••"
                          className="input w-full pl-9 pr-10"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-text/50 hover:text-text"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {showPassword ? (
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                            ) : (
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            )}
                          </svg>
                        </button>
                      </div>
                    </div>
                  )}
                  
                  {formData.auth_method === 'key' && (
                    <div>
                      <label className="block text-sm font-medium mb-2">Private Key Path</label>
                      <input
                        type="text"
                        value={formData.key_path}
                        onChange={(e) => setFormData({ ...formData, key_path: e.target.value })}
                        placeholder="~/.ssh/id_rsa"
                        className="input w-full"
                      />
                    </div>
                  )}
                </div>
              </section>
            </div>
            
            {/* Right Column - Advanced */}
            <div className="space-y-6">
              <section>
                <div className="flex items-center gap-2 mb-4">
                  <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                  </svg>
                  <h3 className="font-semibold">Advanced</h3>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-bg rounded-md">
                    <div className="flex items-center gap-2">
                      <svg className="w-4 h-4 text-text/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                      </svg>
                      <span className="text-sm font-medium">Use Proxy</span>
                    </div>
                    <label className="relative inline-block w-10 h-6">
                      <input type="checkbox" className="sr-only peer" />
                      <div className="w-full h-full bg-border rounded-full peer-checked:bg-primary transition-colors cursor-pointer"></div>
                      <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-4"></div>
                    </label>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-bg rounded-md">
                    <div className="flex items-center gap-2">
                      <svg className="w-4 h-4 text-text/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      <span className="text-sm font-medium">Use Jump Host</span>
                    </div>
                    <label className="relative inline-block w-10 h-6">
                      <input type="checkbox" className="sr-only peer" />
                      <div className="w-full h-full bg-border rounded-full peer-checked:bg-primary transition-colors cursor-pointer"></div>
                      <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-4"></div>
                    </label>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Keep-Alive Interval <span className="text-text/50 text-xs">seconds</span>
                    </label>
                    <input
                      type="text"
                      defaultValue="60"
                      onChange={(e) => {
                        const value = e.target.value;
                        // Only allow numbers or empty string
                        if (value === '' || /^\d+$/.test(value)) {
                          e.target.value = value;
                        } else {
                          e.target.value = e.target.value.replace(/\D/g, '');
                        }
                      }}
                      placeholder="60"
                      className="input w-full"
                    />
                    <p className="text-xs text-text/50 mt-1">Send a null packet to keep connection open.</p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Character Encoding</label>
                    <select className="input w-full">
                      <option>UTF-8</option>
                      <option>ASCII</option>
                      <option>ISO-8859-1</option>
                    </select>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </form>
        
        {/* Footer */}
        <div className="flex items-center justify-between p-4 border-t border-border">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-success"></div>
            <span className="text-sm text-text/70">
              {testResult ? testResult.message : 'Ready to connect'}
            </span>
          </div>
          
          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleTestConnection}
              disabled={isTesting}
              className="btn-secondary inline-flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              {isTesting ? 'Testing...' : 'Test Connection'}
            </button>
            
            <button
              type="submit"
              onClick={handleSubmit}
              className="btn-primary inline-flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
              </svg>
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
