import { useState, useEffect } from 'react';
import { Mail } from 'lucide-react';

export default function EmailModal({ isOpen, onClose, onSend, to, from, message, loading }) {
  const [editedMessage, setEditedMessage] = useState(message);

  useEffect(() => {
    setEditedMessage(message);
  }, [message]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-lg overflow-hidden border border-border">
        {/* Header */}
        <div className="px-6 py-4 border-b border-border bg-gray-50 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-text-primary"><Mail /> Send Offer via Email</h3>
          <button 
            onClick={onClose}
            className="text-text-muted hover:text-text-primary transition-colors text-xl leading-none"
          >
            &times;
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-[60px_1fr] gap-4 items-center">
            <label className="text-sm font-medium text-text-muted text-right">From:</label>
            <input 
              type="text" 
              value={from} 
              readOnly 
              className="w-full px-3 py-2 bg-gray-100 border border-gray-200 rounded text-sm text-text-secondary cursor-not-allowed"
            />
          </div>

          <div className="grid grid-cols-[60px_1fr] gap-4 items-center">
            <label className="text-sm font-medium text-text-muted text-right">To:</label>
            <input 
              type="text" 
              value={to} 
              readOnly 
              className="w-full px-3 py-2 bg-gray-100 border border-gray-200 rounded text-sm text-text-secondary cursor-not-allowed"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-text-muted block">Message Preview:</label>
            <textarea
              value={editedMessage}
              onChange={(e) => setEditedMessage(e.target.value)}
              rows={6}
              className="w-full px-3 py-2 border border-blue-200 rounded-lg text-sm text-text-primary focus:ring-2 focus:ring-primary focus:border-primary resize-none bg-blue-50/50"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-gray-50 border-t border-border flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-gray-200 rounded-md transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={() => onSend(editedMessage)}
            disabled={loading}
            className="px-4 py-2 bg-primary text-white text-sm font-medium rounded-md hover:bg-primary-dark transition-colors disabled:opacity-50 flex items-center gap-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Sending...
              </>
            ) : (
              <>
                <span>🚀</span> Send Offer
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
