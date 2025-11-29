import React from 'react';

interface ResultDisplayProps {
  result?: { digit: number; confidence: number } | null;
  isLoading?: boolean;
  detectedNumber?: number | null;
  confidence?: number;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({
  result,
  isLoading = false,
  detectedNumber,
  confidence,
}) => {
  // Support both new and legacy prop formats
  const hasResult = result || (detectedNumber !== null && detectedNumber !== undefined);
  const displayDigit = result?.digit ?? detectedNumber;
  const displayConfidence = result?.confidence ?? confidence;

  // Determine status chip
  const getStatusChip = () => {
    if (isLoading) {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
          Processing…
        </span>
      );
    }
    if (hasResult) {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
          Completed
        </span>
      );
    }
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600">
        Idle
      </span>
    );
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm p-4 mt-4">
      {/* Title Row */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold text-gray-900">Result</h2>
        {getStatusChip()}
      </div>

      {/* Content Area */}
      <div className="min-h-[120px] flex items-center justify-center">
        {isLoading ? (
          // Loading State
          <div className="text-center">
            <div className="inline-block w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mb-3"></div>
            <p className="text-sm text-slate-600">Analyzing image…</p>
          </div>
        ) : hasResult && displayDigit !== null && displayDigit !== undefined ? (
          // Result State
          <div className="text-center space-y-2">
            <div className="text-5xl font-bold text-blue-600">
              {displayDigit}
            </div>
            {displayConfidence !== undefined && (
              <p className="text-sm text-slate-700">
                Confidence: {(displayConfidence * 100).toFixed(1)}%
              </p>
            )}
            <p className="text-xs text-slate-500 mt-2">
              This is an estimate from the AI model.
            </p>
          </div>
        ) : (
          // Idle State
          <p className="text-sm text-slate-500 text-center">
            No result yet. Upload an image and click "Detect Number".
          </p>
        )}
      </div>
    </div>
  );
};

export default ResultDisplay;
