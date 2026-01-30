import React from 'react';
import { Download, Copy, FileSpreadsheet, Code } from 'lucide-react';

export default function JsonOutput({ jsonData, fileName, downloadJson, copyToClipboard }) {
  return (
    <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
      <div className="glass-effect rounded-3xl p-8 lg:p-10 shadow-2xl h-full flex flex-col">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-coral/10 flex items-center justify-center">
              <Code className="w-6 h-6 text-coral" />
            </div>
            <div>
              <h2 className="text-3xl lg:text-4xl font-semibold text-gray-800 playfair-display">
                JSON Output
              </h2>
              <p className="text-gray-600 text-sm mt-1">Formatted and ready to use</p>
            </div>
          </div>
          
          {jsonData && (
            <div className="flex gap-3">
              <button
                onClick={copyToClipboard}
                className="btn-secondary px-5 py-3 rounded-xl font-medium text-sm text-gray-700 glass-effect flex items-center gap-2 hover:scale-105 transition-transform"
              >
                <Copy className="w-4 h-4" />
                Copy JSON
              </button>
              <button
                onClick={downloadJson}
                className="btn-primary px-5 py-3 rounded-xl font-medium text-sm text-white flex items-center gap-2 hover:scale-105 transition-transform"
              >
                <Download className="w-4 h-4" />
                Download
              </button>
            </div>
          )}
        </div>

        <div className="flex-1 min-h-[450px]">
          {jsonData ? (
            <div className="code-block rounded-2xl p-6 h-full overflow-auto border-2 border-white/10">
              <div className="flex justify-between items-center mb-4 pb-3 border-b border-gray-700">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span className="text-gray-400 text-sm ml-2 font-mono">
                    {fileName.replace(/\.[^/.]+$/, '')}.json
                  </span>
                </div>
                <span className="text-xs text-gray-400 font-mono">
                  {Array.isArray(jsonData) ? `${jsonData.length} items` : 'Object'}
                </span>
              </div>
              <pre className="text-sm sm:text-base text-green-300 font-mono leading-relaxed">
                {JSON.stringify(jsonData, null, 2)}
              </pre>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center bg-white/10 rounded-2xl border-3 border-dashed border-tea-rose/50 p-10">
              <FileSpreadsheet className="w-24 h-24 text-gray-400 mb-6 opacity-60" />
              <p className="text-2xl font-semibold text-gray-700 mb-3 playfair-display text-center">
                Awaiting Your Spreadsheet
              </p>
              <p className="text-gray-500 text-center max-w-sm">
                Upload an Excel file to see the beautifully formatted JSON output here
              </p>
              <div className="mt-8 flex items-center gap-2 text-sm text-gray-500">
                <div className="w-2 h-2 rounded-full bg-coral animate-pulse"></div>
                <span>Ready to convert</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}