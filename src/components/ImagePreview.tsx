import React, { useEffect, useState } from 'react';

interface ImagePreviewProps {
  file?: File | null;
  previewUrl?: string;
  onRemove?: () => void;
  imageUrl?: string; // Keeping for backward compatibility
}

const ImagePreview: React.FC<ImagePreviewProps> = ({ 
  file, 
  previewUrl, 
  onRemove,
  imageUrl // Backward compatibility
}) => {
  const [localPreviewUrl, setLocalPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    // Use provided previewUrl or imageUrl first
    if (previewUrl || imageUrl) {
      setLocalPreviewUrl(previewUrl || imageUrl || null);
      return;
    }

    // Generate preview URL from file
    if (file) {
      const url = URL.createObjectURL(file);
      setLocalPreviewUrl(url);

      // Cleanup function to revoke object URL on unmount
      return () => {
        URL.revokeObjectURL(url);
      };
    }

    return undefined;
  }, [file, previewUrl, imageUrl]);

  // Don't render if no preview URL available
  if (!localPreviewUrl) {
    return null;
  }

  return (
    <div className="mt-4 rounded-xl overflow-hidden bg-slate-50 border border-slate-200">
      <div className="px-4 py-2 flex items-center justify-between">
        <span className="text-sm font-medium text-gray-700">Preview</span>
        {onRemove && (
          <button
            onClick={onRemove}
            className="text-red-500 hover:text-red-700 transition-colors"
            aria-label="Remove image"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        )}
      </div>
      <div className="bg-slate-100">
        <img
          src={localPreviewUrl}
          alt="Uploaded handwritten digit preview"
          className="w-full object-contain bg-slate-100"
          style={{ maxHeight: '240px' }}
        />
      </div>
    </div>
  );
};

export default ImagePreview;
