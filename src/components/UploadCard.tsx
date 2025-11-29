import React, { useState, useRef } from 'react';
import ImagePreview from './ImagePreview';

interface UploadCardProps {
  onImageSelected: (file: File) => void;
  onClear: () => void;
  onDetect: () => void;
  isLoading: boolean;
  selectedFileName?: string;
  errorMessage?: string;
}

const UploadCard: React.FC<UploadCardProps> = ({
  onImageSelected,
  onClear,
  onDetect,
  isLoading,
  selectedFileName,
  errorMessage,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [internalError, setInternalError] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB
  const ALLOWED_TYPES = ['image/jpeg', 'image/png'];

  const validateFile = (file: File): string | null => {
    if (!ALLOWED_TYPES.includes(file.type)) {
      return 'Please upload a JPEG or PNG image.';
    }
    if (file.size > MAX_FILE_SIZE) {
      return 'File size must be 5 MB or less.';
    }
    return null;
  };

  const handleFileSelection = (file: File) => {
    setInternalError('');
    
    const error = validateFile(file);
    if (error) {
      setInternalError(error);
      return;
    }

    setSelectedFile(file);
    
    // Create preview URL
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    
    onImageSelected(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      handleFileSelection(files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileSelection(files[0]);
    }
  };

  const handleClickDropZone = () => {
    fileInputRef.current?.click();
  };

  const handleClear = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setInternalError('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    onClear();
  };

  const handleRemovePreview = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    handleClear();
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const displayError = errorMessage || internalError;

  return (
    <div className="max-w-2xl mx-auto mt-6">
      <div className="bg-white rounded-2xl shadow-md p-6 space-y-4">
        {/* Section Header */}
        <div>
          <h2 className="text-lg font-semibold text-gray-900">Upload Image</h2>
          <p className="text-sm text-slate-500 mt-1">
            Upload a JPEG or PNG image that clearly shows a single handwritten digit.
          </p>
        </div>

        {/* Drag and Drop Area */}
        <div
          className={`border-2 border-dashed rounded-xl p-6 transition-colors cursor-pointer ${
            isDragging
              ? 'border-primary bg-blue-50'
              : 'border-slate-300 hover:bg-blue-50'
          }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={handleClickDropZone}
        >
          <div className="text-center">
            <div className="text-4xl mb-3">📷</div>
            <p className="text-base font-medium text-gray-700 mb-1">
              Drop image here or click to browse
            </p>
            <p className="text-sm text-slate-500">JPEG / PNG up to 5 MB</p>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            className="hidden"
            accept="image/jpeg,image/png"
            onChange={handleFileChange}
          />
        </div>

        {/* Error Message */}
        {displayError && (
          <div className="text-sm text-red-500 font-medium">{displayError}</div>
        )}

        {/* Image Preview */}
        {previewUrl && selectedFile && (
          <div className="mt-4">
            <ImagePreview imageUrl={previewUrl} onRemove={handleRemovePreview} />
          </div>
        )}

        {/* Action Buttons Row */}
        <div className="flex items-center justify-between pt-2">
          <div className="text-sm text-slate-600">
            {selectedFile ? (
              <span>
                {selectedFileName || selectedFile.name} ({formatFileSize(selectedFile.size)})
              </span>
            ) : (
              <span>No file selected</span>
            )}
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleClear}
              disabled={!selectedFile || isLoading}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Clear
            </button>
            <button
              onClick={onDetect}
              disabled={!selectedFile || isLoading}
              className="px-4 py-2 text-sm font-medium text-white bg-primary rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Detecting…' : 'Detect Number'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadCard;
