import React from 'react';
import Spinner from './Spinner';
import { DownloadIcon } from './icons/DownloadIcon';

interface ResultDisplayProps {
  isLoading: boolean;
  generatedImage: string | null;
  error: string | null;
  onDownload: () => void;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ isLoading, generatedImage, error, onDownload }) => {
  return (
    <div className="sticky top-6 bg-gray-900/50 rounded-lg p-4 h-[calc(100vh-3rem)] flex items-center justify-center">
      <div className="relative w-full h-full border-2 border-dashed border-gray-700 rounded-lg flex flex-col items-center justify-center text-center">
        {isLoading ? (
          <div className="flex flex-col items-center gap-4">
            <Spinner />
            <p className="text-gray-400">Conjuring your sculpture...</p>
            <p className="text-xs text-gray-500">This can take a moment.</p>
          </div>
        ) : error ? (
          <div className="p-4 text-red-400">
            <h3 className="font-bold">Generation Failed</h3>
            <p className="text-sm">{error}</p>
          </div>
        ) : generatedImage ? (
          <>
            <img
              src={generatedImage}
              alt="Generated sculpture"
              className="w-full h-full object-contain rounded-lg"
            />
            <button
              onClick={onDownload}
              className="absolute top-3 right-3 bg-gray-800/70 text-white p-2 rounded-full hover:bg-cyan-500 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-cyan-500"
              aria-label="Download image"
              title="Download Image"
            >
              <DownloadIcon className="w-5 h-5" />
            </button>
          </>
        ) : (
          <div className="text-gray-500">
            <p className="text-lg font-medium">Your sculpture will appear here</p>
            <p className="text-sm">Configure the settings and click "Generate"</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResultDisplay;
