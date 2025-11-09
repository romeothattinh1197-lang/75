
import React from 'react';

interface ActionButtonsProps {
  successfulConversions: number;
  totalFiles: number;
  isZipping: boolean;
  onDownloadAll: () => void;
  onClearAll: () => void;
}

const ActionButtons: React.FC<ActionButtonsProps> = ({ successfulConversions, totalFiles, isZipping, onDownloadAll, onClearAll }) => {
  const canDownload = successfulConversions > 0 && !isZipping;
  const canClear = totalFiles > 0;

  return (
    <div className="flex flex-col sm:flex-row justify-between items-center bg-white p-4 rounded-lg shadow-sm border border-slate-200">
        <div className="text-sm text-slate-600 mb-3 sm:mb-0">
            <span className="font-semibold">{successfulConversions} / {totalFiles}</span> files converted successfully.
        </div>
        <div className="flex items-center space-x-3">
            <button
                onClick={onDownloadAll}
                disabled={!canDownload}
                className={`inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white transition-colors duration-200 ${
                canDownload
                    ? 'bg-sky-600 hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500'
                    : 'bg-sky-300 cursor-not-allowed'
                }`}
            >
                {isZipping ? (
                    <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Zipping...
                    </>
                ) : (
                     <>
                        <svg xmlns="http://www.w3.org/2000/svg" className="-ml-1 mr-2 h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                           <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                        Download All as ZIP
                     </>
                )}
            </button>
            <button
                onClick={onClearAll}
                disabled={!canClear}
                className={`px-4 py-2 border text-sm font-medium rounded-md transition-colors duration-200 ${
                    canClear ? 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500' : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                }`}
            >
                Clear All
            </button>
        </div>
    </div>
  );
};

export default ActionButtons;
