import React from 'react';
import { Sparkles } from 'lucide-react';

export default function Header() {
  return (
    <div className="text-center mb-14 lg:mb-20 animate-fade-in-up">
      <div className="flex flex-col items-center justify-center mb-6">
        <div className="flex items-center justify-center mb-4">
          <Sparkles className="w-10 h-10 text-coral mr-3 animate-pulse-slow" />
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-800 playfair-display">
            Excel to JSON
          </h1>
        </div>
        <p className="text-xl sm:text-2xl text-gray-700 font-light tracking-wide max-w-2xl mx-auto mt-2">
          Transform your spreadsheets into elegant JSON data
        </p>
      </div>
    </div>
  );
}