import { useUIStore } from '../stores/useUIStore';

export default function EmptyState() {
  const { openNewConnectionModal } = useUIStore();
  
  return (
    <div className="flex flex-col items-center justify-center h-full">
      <div className="text-center max-w-md">
        <h2 className="text-3xl font-bold mb-3">No hosts yet.</h2>
        <p className="text-text/70 mb-8">
          Let's get started by adding your first server connection.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button 
            onClick={openNewConnectionModal}
            className="btn-primary inline-flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add New Connection
          </button>
          
          <button className="btn-secondary inline-flex items-center justify-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
            </svg>
            Import from .ssh/config
          </button>
        </div>
      </div>
    </div>
  );
}
