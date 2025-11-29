import { useState } from 'react';
import UploadCard from './components/UploadCard';
import ResultDisplay from './components/ResultDisplay';
import HistoryList from './components/HistoryList';
import { detectDigitFromImage } from './lib/detectDigit';

interface DetectionResult {
  digit: number;
  confidence: number;
}

interface HistoryEntry {
  id: string;
  fileName: string;
  digit: number;
  confidence: number;
  timestamp: string;
}

function App() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedFileName, setSelectedFileName] = useState<string | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [result, setResult] = useState<DetectionResult | null>(null);
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  const handleImageSelected = (file: File) => {
    setSelectedFile(file);
    setSelectedFileName(file.name);
    setResult(null);
    setErrorMessage(null);
  };

  const handleClear = () => {
    setSelectedFile(null);
    setSelectedFileName(undefined);
    setResult(null);
    setErrorMessage(null);
  };

  const handleDetect = async () => {
    if (!selectedFile) {
      setErrorMessage('Please select an image first.');
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);

    try {
      const detectionResult = await detectDigitFromImage(selectedFile);
      
      setResult({
        digit: detectionResult.digit,
        confidence: detectionResult.confidence,
      });

      // Add to history
      const newEntry: HistoryEntry = {
        id: Date.now().toString(),
        fileName: selectedFileName || selectedFile.name,
        digit: detectionResult.digit,
        confidence: detectionResult.confidence,
        timestamp: new Date().toISOString(),
      };

      setHistory(prev => [newEntry, ...prev]);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to detect digit from image.';
      setErrorMessage(message);
      setResult(null);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <div className="max-w-3xl mx-auto px-4 py-8 flex flex-col gap-6">
        {/* Header */}
        <header className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Handwritten Number Identifier
          </h1>
          <p className="text-slate-600">
            Upload an image of a handwritten digit and detect the number with AI.
          </p>
        </header>

        {/* Upload Card */}
        <UploadCard
          onImageSelected={handleImageSelected}
          onClear={handleClear}
          onDetect={handleDetect}
          isLoading={isLoading}
          selectedFileName={selectedFileName}
          errorMessage={errorMessage || undefined}
        />

        {/* Result Display */}
        <ResultDisplay
          detectedNumber={result?.digit ?? null}
          confidence={result?.confidence}
          isLoading={isLoading}
        />

        {/* History List */}
        <HistoryList
          history={history.slice(0, 5).map(entry => ({
            id: entry.id,
            imageUrl: '', // Not needed for this implementation
            detectedNumber: entry.digit,
            confidence: entry.confidence,
            timestamp: new Date(entry.timestamp),
          }))}
        />
      </div>
    </div>
  );
}

export default App;
