import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Welcome from './components/Welcome';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import NewConnectionModal from './components/NewConnectionModal';

// Placeholder components
function Connections() {
  return (
    <div className="flex-1 flex flex-col">
      <header className="h-16 border-b border-border flex items-center px-6">
        <h1 className="text-xl font-semibold">Connections</h1>
      </header>
      <main className="flex-1 p-6">
        <p className="text-text/70">Connections list view - Coming soon</p>
      </main>
    </div>
  );
}

function Groups() {
  return (
    <div className="flex-1 flex flex-col">
      <header className="h-16 border-b border-border flex items-center px-6">
        <h1 className="text-xl font-semibold">Groups</h1>
      </header>
      <main className="flex-1 p-6">
        <p className="text-text/70">Groups management - Coming soon</p>
      </main>
    </div>
  );
}

function Settings() {
  return (
    <div className="flex-1 flex flex-col">
      <header className="h-16 border-b border-border flex items-center px-6">
        <h1 className="text-xl font-semibold">Settings</h1>
      </header>
      <main className="flex-1 p-6">
        <p className="text-text/70">Settings - Coming soon</p>
      </main>
    </div>
  );
}

// Layout wrapper for main app screens
function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      {children}
      <NewConnectionModal />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Welcome screen */}
        <Route path="/" element={<Welcome />} />
        
        {/* Main app with sidebar */}
        <Route path="/dashboard" element={<AppLayout><Dashboard /></AppLayout>} />
        <Route path="/connections" element={<AppLayout><Connections /></AppLayout>} />
        <Route path="/groups" element={<AppLayout><Groups /></AppLayout>} />
        <Route path="/settings" element={<AppLayout><Settings /></AppLayout>} />
        
        {/* Redirect unknown routes to welcome */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
