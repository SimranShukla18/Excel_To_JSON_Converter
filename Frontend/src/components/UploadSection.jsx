import React from 'react';
import { Upload, FileSpreadsheet, CheckCircle2, CloudUpload } from 'lucide-react';

export default function UploadSection({
  isDragging,
  isProcessing,
  showSuccess,
  fileName,
  handleDrop,
  handleDragOver,
  handleDragLeave,
  handleFileInput
}) {
  return (
    <div className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
      <div className="glass-effect rounded-3xl p-8 lg:p-10 shadow-2xl h-full">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-xl bg-coral/10 flex items-center justify-center">
            <CloudUpload className="w-6 h-6 text-coral" />
          </div>
          <div>
            <h2 className="text-3xl lg:text-4xl font-semibold text-gray-800 playfair-display">
              Upload File
            </h2>
            <p className="text-gray-600 text-sm mt-1">Supported formats: .xlsx, .xls, .csv</p>
          </div>
        </div>
        
        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          className={`upload-zone border-4 border-dashed rounded-3xl p-12 lg:p-16 text-center cursor-pointer transition-all duration-300 ${
            isDragging 
              ? 'border-coral bg-white/50 shadow-xl scale-[1.02]' 
              : 'border-tea-rose bg-white/20 hover:border-coral/50'
          }`}
          style={{ minHeight: '320px' }}
        >
          <input
            type="file"
            id="fileInput"
            accept=".xlsx,.xls,.csv"
            onChange={handleFileInput}
            className="hidden"
          />
          
          <label htmlFor="fileInput" className="cursor-pointer flex flex-col items-center justify-center h-full">
            {isProcessing ? (
              <div className="animate-pulse-slow flex flex-col items-center">
                <FileSpreadsheet className="w-20 h-20 text-coral mb-6 file-icon" />
                <p className="text-xl font-medium text-gray-700">Processing your file...</p>
                <p className="text-sm text-gray-500 mt-2">This may take a moment</p>
              </div>
            ) : (
              <>
                <div className="relative mb-8">
                  <div className="absolute -inset-4 bg-coral/10 rounded-full blur-lg"></div>
                  <Upload className="relative w-20 h-20 text-coral file-icon" />
                </div>
                <p className="text-2xl font-semibold text-gray-800 mb-3 playfair-display">
                  Drop your Excel file here
                </p>
                <p className="text-lg text-coral font-medium mb-4">
                  or click to browse
                </p>
                <p className="text-sm text-gray-500 max-w-md mx-auto leading-relaxed">
                  Upload any Excel spreadsheet (.xlsx, .xls) or CSV file. 
                  The conversion to JSON happens automatically.
                </p>
              </>
            )}
          </label>
        </div>

        <div className="space-y-6 mt-8">
          {showSuccess && (
            <div className="glass-effect rounded-2xl p-5 border-l-4 border-coral success-badge">
              <div className="flex items-center">
                <CheckCircle2 className="w-6 h-6 text-coral mr-4" />
                <div>
                  <p className="font-semibold text-gray-800 text-lg">Conversion Successful!</p>
                  <p className="text-sm text-gray-600">Your Excel file has been converted to JSON</p>
                </div>
              </div>
            </div>
          )}

          {fileName && (
            <div className="bg-white/30 rounded-2xl p-5 animate-slide-in-right border border-white/40">
              <p className="text-sm text-gray-600 mb-2 uppercase tracking-wider font-medium">Current File</p>
              <div className="flex items-center gap-3">
                <FileSpreadsheet className="w-5 h-5 text-coral flex-shrink-0" />
                <p className="font-semibold text-gray-800 truncate text-lg">{fileName}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}