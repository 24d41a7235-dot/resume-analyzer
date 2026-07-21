import React, { useRef, useState } from 'react';
import { Upload, FileText, X, AlertCircle, CheckCircle2 } from 'lucide-react';

interface UploadBoxProps {
  selectedFile: File | null;
  onFileSelect: (file: File | null) => void;
}

export const UploadBox: React.FC<UploadBoxProps> = ({ selectedFile, onFileSelect }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validateAndSetFile = (file: File) => {
    setError(null);
    const fileExt = file.name.split('.').pop()?.toLowerCase();
    
    if (fileExt !== 'pdf' && fileExt !== 'docx') {
      setError('Unsupported file format. Only PDF and DOCX files are allowed.');
      onFileSelect(null);
      return;
    }

    // Max size: 10MB
    if (file.size > 10 * 1024 * 1024) {
      setError('File is too large. Maximum size allowed is 10MB.');
      onFileSelect(null);
      return;
    }

    onFileSelect(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onFileSelect(null);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const formatSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="w-full" id="upload-box-container">
      <label className="block text-sm font-semibold tracking-tight text-gray-900 mb-2">
        Upload Resume
      </label>
      
      <div
        onClick={!selectedFile ? triggerFileInput : undefined}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`relative flex min-h-[180px] cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-6 transition-all duration-200 ${
          selectedFile
            ? 'border-gray-300 bg-white cursor-default'
            : isDragging
            ? 'border-gray-900 bg-gray-50/50 scale-[0.99]'
            : 'border-gray-200 bg-white hover:border-gray-400'
        }`}
        id="drag-drop-zone"
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept=".pdf,.docx"
          className="hidden"
          id="resume-file-input"
        />

        {!selectedFile ? (
          <div className="flex flex-col items-center text-center">
            <div className="mb-3.5 flex h-12 w-12 items-center justify-center rounded-full bg-gray-50 border border-gray-100 text-gray-400">
              <Upload className="h-5 w-5" />
            </div>
            <p className="text-sm font-medium text-gray-700">
              Drag and drop your resume here, or <span className="text-gray-900 font-semibold underline underline-offset-2">browse files</span>
            </p>
            <p className="mt-1.5 font-mono text-[11px] text-gray-400 uppercase tracking-wider">
              Supports: PDF, DOCX (Max 10MB)
            </p>
          </div>
        ) : (
          <div className="flex w-full items-center justify-between gap-4 rounded-lg border border-gray-200 bg-gray-50/50 p-4 animate-fade-in">
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-gray-950 text-white shadow-sm">
                <FileText className="h-5.5 w-5.5 text-gray-100" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-gray-950 pr-2">
                  {selectedFile.name}
                </p>
                <p className="font-mono text-xs text-gray-500 mt-0.5 flex items-center gap-1.5">
                  <span>{formatSize(selectedFile.size)}</span>
                  <span className="inline-flex items-center gap-1 text-green-600 font-medium font-sans">
                    <CheckCircle2 className="h-3 w-3" /> Ready
                  </span>
                </p>
              </div>
            </div>

            <button
              onClick={handleClear}
              type="button"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-gray-200 bg-white text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-900"
              id="clear-file-btn"
              title="Remove file"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {error && (
        <div className="mt-3.5 flex items-start gap-2 rounded-lg bg-red-50/70 border border-red-100 p-3 text-xs text-red-700 animate-slide-up">
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-red-500" />
          <div className="font-medium">{error}</div>
        </div>
      )}
    </div>
  );
};
