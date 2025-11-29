import React from 'react';

interface HistoryEntry {
  id: string;
  fileName?: string;
  digit: number;
  confidence: number;
  timestamp: string | Date;
}

// Legacy interface for backward compatibility
export interface HistoryItem {
  id: string;
  imageUrl: string;
  detectedNumber: number;
  confidence: number;
  timestamp: Date;
}

interface HistoryListProps {
  history: HistoryEntry[] | HistoryItem[];
  onItemClick?: (item: HistoryItem) => void;
  onClear?: () => void;
}

const HistoryList: React.FC<HistoryListProps> = ({
  history,
  onClear,
}) => {
  // Normalize history to support both new and legacy formats
  const normalizedHistory: HistoryEntry[] = history.map(item => {
    if ('detectedNumber' in item) {
      // Legacy format
      return {
        id: item.id,
        fileName: 'image.jpg',
        digit: item.detectedNumber,
        confidence: item.confidence,
        timestamp: item.timestamp,
      };
    }
    // New format
    return item as HistoryEntry;
  });

  // Show only last 5 entries
  const recentHistory = normalizedHistory.slice(0, 5);

  // If empty, show message
  if (recentHistory.length === 0) {
    return (
      <div className="mt-4">
        <p className="text-sm text-slate-500 text-center">
          No previous detections yet.
        </p>
      </div>
    );
  }

  const formatTimestamp = (timestamp: string | Date): string => {
    try {
      const date = typeof timestamp === 'string' ? new Date(timestamp) : timestamp;
      return date.toLocaleString();
    } catch {
      return 'Unknown time';
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm p-4 mt-4">
      {/* Title Row */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold text-gray-900">Recent Detections</h2>
        {onClear && history.length > 0 && (
          <button
            onClick={onClear}
            className="text-xs text-red-500 hover:text-red-700 transition-colors"
          >
            Clear All
          </button>
        )}
      </div>

      {/* History List */}
      <ul className="space-y-0">
        {recentHistory.map((entry, index) => (
          <li
            key={entry.id}
            className={`py-3 ${
              index !== 0 ? 'border-t border-slate-100' : ''
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              {/* Left: Digit Pill */}
              <div className="flex-shrink-0">
                <span className="inline-flex items-center justify-center rounded-full px-3 py-1 bg-blue-50 text-blue-600 font-semibold text-sm">
                  {entry.digit}
                </span>
              </div>

              {/* Middle: File name and confidence */}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {entry.fileName || 'image.jpg'}
                </p>
                <p className="text-xs text-slate-500">
                  Confidence: {(entry.confidence * 100).toFixed(1)}%
                </p>
              </div>

              {/* Right: Timestamp */}
              <div className="flex-shrink-0 text-right">
                <p className="text-xs text-slate-500">
                  {formatTimestamp(entry.timestamp)}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default HistoryList;
