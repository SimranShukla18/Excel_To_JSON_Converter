import React, { useState, useCallback } from 'react';
import * as XLSX from 'xlsx';
import Header from './Header';
import UploadSection from './UploadSection';
import JsonOutput from './JsonOutput';

import '../index.css';

export default function ExcelToJsonConverter() {
  const [jsonData, setJsonData] = useState(null);
  const [fileName, setFileName] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const processFile = useCallback((file) => {
    setIsProcessing(true);
    setShowSuccess(false);
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];
        const json = XLSX.utils.sheet_to_json(worksheet);
        
        setJsonData(json);
        setFileName(file.name);
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);
      } catch (error) {
        alert('Error processing file. Please ensure it\'s a valid Excel file.');
      } finally {
        setIsProcessing(false);
      }
    };

    reader.readAsArrayBuffer(file);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    if (file && (file.name.endsWith('.xlsx') || file.name.endsWith('.xls') || file.name.endsWith('.csv'))) {
      processFile(file);
    } else {
      alert('Please upload a valid Excel or CSV file');
    }
  }, [processFile]);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleFileInput = useCallback((e) => {
    const file = e.target.files[0];
    if (file) {
      processFile(file);
    }
  }, [processFile]);

  const downloadJson = useCallback(() => {
    if (!jsonData) return;
    
    const dataStr = JSON.stringify(jsonData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName.replace(/\.[^/.]+$/, '') + '.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, [jsonData, fileName]);

  const copyToClipboard = useCallback(() => {
    if (!jsonData) return;
    
    navigator.clipboard.writeText(JSON.stringify(jsonData, null, 2));
    alert('JSON copied to clipboard!');
  }, [jsonData]);

  return (
    <div className="min-h-screen bg-[#faf8f8] transition-all duration-300">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#FFD4D1]/30 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-[#E37C78]/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <Header />
        
        {/* Success Notification */}
        {showSuccess && (
          <div className="fixed top-4 right-4 z-50 animate-slide-in">
            <div className="bg-white border-l-4 border-emerald-500 p-4 rounded-lg shadow-lg flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
              <div>
                <p className="font-medium text-gray-900">File converted successfully!</p>
                <p className="text-sm text-gray-600">{fileName}</p>
              </div>
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 mb-16 mt-10">
          {/* Left Column - Upload Section */}
          <div className="space-y-8">
            <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-gray-100 hover:shadow-xl transition-shadow duration-300">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Upload Excel File</h2>
                <p className="text-gray-600">Convert Excel (.xlsx, .xls) or CSV files to JSON format</p>
              </div>

              {/* Drag & Drop Area */}
              <div
                className={`relative border-3 border-dashed rounded-2xl p-8 md:p-12 text-center transition-all duration-300 ${
                  isDragging 
                    ? 'border-[#E37C78] bg-[#FFD4D1]/20 scale-[1.02]' 
                    : 'border-gray-300 hover:border-[#E37C78]/50 hover:bg-[#faf8f8]'
                } ${isProcessing ? 'opacity-70' : ''}`}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
              >
                <div className="space-y-4">
                  <div className="w-20 h-20 mx-auto rounded-full bg-[#FFD4D1] flex items-center justify-center">
                    {isProcessing ? (
                      <div className="w-10 h-10 border-3 border-[#E37C78] border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                      <svg className="w-10 h-10 text-[#E37C78]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
                      </svg>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <p className="text-lg font-medium text-gray-800">
                      {isDragging ? 'Drop your file here' : 'Drag & drop your file here'}
                    </p>
                    <p className="text-gray-500">or</p>
                  </div>

                  <label className="inline-flex items-center gap-2 px-6 py-3 bg-[#E37C78] text-white font-medium rounded-lg hover:bg-[#E37C78]/90 active:scale-95 transition-all duration-200 cursor-pointer shadow-md hover:shadow-lg">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path>
                    </svg>
                    Browse Files
                    <input
                      type="file"
                      className="hidden"
                      accept=".xlsx,.xls,.csv"
                      onChange={handleFileInput}
                      disabled={isProcessing}
                    />
                  </label>
                  
                  <p className="text-sm text-gray-500">
                    Supports: .xlsx, .xls, .csv (Max 10MB)
                  </p>
                </div>

                {fileName && (
                  <div className="mt-6 p-4 bg-gray-50 rounded-lg animate-fade-in">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-[#E37C78]/10 flex items-center justify-center">
                          <svg className="w-5 h-5 text-[#E37C78]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                          </svg>
                        </div>
                        <div>
                          <p className="font-medium text-gray-800 truncate max-w-[200px]">{fileName}</p>
                          <p className="text-sm text-gray-500">Ready for conversion</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Processing Indicator */}
              {isProcessing && (
                <div className="mt-6 space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-700">Processing file...</span>
                    <span className="font-medium text-[#E37C78]">Please wait</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-[#E37C78] rounded-full animate-pulse w-1/2"></div>
                  </div>
                </div>
              )}
            </div>

            {/* Info Card */}
            <div className="bg-gradient-to-br from-[#FFD4D1] to-white rounded-2xl p-6 border border-[#FFD4D1]">
              <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
                <svg className="w-5 h-5 text-[#E37C78]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                Quick Tips
              </h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#E37C78] mt-1.5 flex-shrink-0"></div>
                  <span>First row should contain column headers</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#E37C78] mt-1.5 flex-shrink-0"></div>
                  <span>Supports multiple sheets (first sheet used)</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#E37C78] mt-1.5 flex-shrink-0"></div>
                  <span>Data is converted to valid JSON format</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column - JSON Output */}
          <div className="space-y-8">
            <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-gray-100 h-full flex flex-col">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">JSON Output</h2>
                  <p className="text-gray-600">Converted data will appear here</p>
                </div>
                <div className="w-12 h-12 rounded-full bg-[#FFD4D1] flex items-center justify-center">
                  <svg className="w-6 h-6 text-[#E37C78]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path>
                  </svg>
                </div>
              </div>

              {/* JSON Preview Container */}
              <div className="flex-1 min-h-[400px] max-h-[600px] overflow-hidden rounded-xl border border-gray-200 bg-gray-50 flex flex-col">
                <div className="px-4 py-3 bg-gray-100 border-b border-gray-200 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                    <span className="text-sm font-medium text-gray-700 ml-2">
                      {fileName ? `${fileName.replace(/\.[^/.]+$/, '')}.json` : 'preview.json'}
                    </span>
                  </div>
                  {jsonData && (
                    <div className="text-xs text-gray-500">
                      {jsonData.length} records
                    </div>
                  )}
                </div>

                <div className="flex-1 overflow-auto p-4 font-mono text-sm">
                  {jsonData ? (
                    <pre className="text-gray-800 whitespace-pre-wrap break-words">
                      {JSON.stringify(jsonData, null, 2)}
                    </pre>
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center text-gray-400">
                      <svg className="w-16 h-16 mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                      </svg>
                      <p className="text-center">Upload an Excel file to see the JSON output</p>
                      <p className="text-sm mt-2">The converted data will appear here</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              {jsonData && (
                <div className="mt-6 pt-6 border-t border-gray-100">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={downloadJson}
                      className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-[#E37C78] to-[#E37C78]/90 text-white font-medium rounded-lg hover:from-[#E37C78]/90 hover:to-[#E37C78]/80 active:scale-[0.98] transition-all duration-200 shadow-md hover:shadow-lg"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
                      </svg>
                      Download JSON
                    </button>
                    <button
                      onClick={copyToClipboard}
                      className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-white border-2 border-[#E37C78] text-[#E37C78] font-medium rounded-lg hover:bg-[#FFD4D1]/20 active:scale-[0.98] transition-all duration-200"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
                      </svg>
                      Copy to Clipboard
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Stats Card */}
            {jsonData && (
              <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
                <h3 className="font-medium text-gray-800 mb-2 ">Conversion Summary</h3>
                <div className="grid grid-cols-2 gap-2 ">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="text-2xl font-bold text-[#E37C78]">{jsonData.length}</div>
                    <div className="text-sm text-gray-600">Total Records</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="text-2xl font-bold text-[#E37C78]">
                      {Object.keys(jsonData[0] || {}).length}
                    </div>
                    <div className="text-sm text-gray-600">Columns</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

 
 
      </div>

      {/* Footer */}
      <footer className="mt-20 py-6 border-t border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-gray-600 text-sm">
            <p>Excel to JSON Converter • Made with ❤️ using React & Tailwind CSS</p>
            <p className="mt-1">Convert your spreadsheets effortlessly</p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes slide-in {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-slide-in {
          animation: slide-in 0.3s ease-out;
        }
        
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}