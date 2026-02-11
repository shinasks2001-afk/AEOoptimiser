import React from 'react';
import { SparklesIcon, ArrowRightIcon, UserIcon, UsersIcon, BotIcon, MapPinIcon } from './Icons';

interface SimulationSetupProps {
  query: string;
  setQuery: (query: string) => void;
  brand: string;
  setBrand: (brand: string) => void;
  competitors: string[];
  setCompetitors: (competitors: string[]) => void;
  targetLLMs: string[];
  setTargetLLMs: (llms: string[]) => void;
  mode: 'AEO' | 'GEO';
  setMode: (mode: 'AEO' | 'GEO') => void;
  location: string;
  setLocation: (location: string) => void;
  onSimulate: () => void;
  isLoading: boolean;
}

export const SimulationSetup: React.FC<SimulationSetupProps> = ({ 
    query, setQuery, brand, setBrand, competitors, setCompetitors, 
    targetLLMs, setTargetLLMs, mode, setMode, location, setLocation,
    onSimulate, isLoading 
}) => {
  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter' && query && brand) {
      onSimulate();
    }
  };
  
  const handleCompetitorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const competitorString = e.target.value;
    const competitorArray = competitorString.split(',').map(c => c.trim()).filter(Boolean);
    setCompetitors(competitorArray);
  };
  
  const allLLMs = ['Google Gemini', 'OpenAI GPT-4', 'Anthropic Claude 3', 'Perplexity AI'];

  const handleLLMChange = (llm: string) => {
    setTargetLLMs(prev => 
      prev.includes(llm) ? prev.filter(l => l !== llm) : [...prev, llm]
    );
  };

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 space-y-6">
      {/* Mode Selector */}
      <div className="flex items-center justify-center bg-gray-950 p-1 rounded-lg">
        <button onClick={() => setMode('AEO')} className={`px-4 py-2 text-sm font-semibold rounded-md w-1/2 transition-colors ${mode === 'AEO' ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:bg-gray-800'}`}>AEO (Global)</button>
        <button onClick={() => setMode('GEO')} className={`px-4 py-2 text-sm font-semibold rounded-md w-1/2 transition-colors ${mode === 'GEO' ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:bg-gray-800'}`}>GEO (Local)</button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Brand Input */}
        <div className="relative">
            <label htmlFor="brand-input" className="block text-sm font-medium text-gray-300 mb-2">Your Brand / Domain</label>
            <UserIcon className="absolute left-3 top-10 h-5 w-5 text-gray-500" />
            <input
                id="brand-input"
                type="text"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                placeholder="e.g., yourbrand.com"
                className="w-full bg-gray-950 border border-gray-700 rounded-lg pl-10 pr-4 py-2 text-white placeholder-gray-500 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                disabled={isLoading}
            />
        </div>
        
        {/* Competitors or Location Input */}
        {mode === 'AEO' ? (
          <div className="relative">
              <label htmlFor="competitors-input" className="block text-sm font-medium text-gray-300 mb-2">Competitors (comma-separated)</label>
              <UsersIcon className="absolute left-3 top-10 h-5 w-5 text-gray-500" />
              <input
                  id="competitors-input"
                  type="text"
                  value={competitors.join(', ')}
                  onChange={handleCompetitorChange}
                  placeholder="e.g., competitor1.com"
                  className="w-full bg-gray-950 border border-gray-700 rounded-lg pl-10 pr-4 py-2 text-white placeholder-gray-500 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  disabled={isLoading}
              />
          </div>
        ) : (
           <div className="relative">
              <label htmlFor="location-input" className="block text-sm font-medium text-gray-300 mb-2">Target Location</label>
              <MapPinIcon className="absolute left-3 top-10 h-5 w-5 text-gray-500" />
              <input
                  id="location-input"
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g., San Francisco"
                  className="w-full bg-gray-950 border border-gray-700 rounded-lg pl-10 pr-4 py-2 text-white placeholder-gray-500 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  disabled={isLoading}
              />
          </div>
        )}
      </div>

       {mode === 'GEO' && (
        <div className="relative">
          <label htmlFor="geo-competitors-input" className="block text-sm font-medium text-gray-300 mb-2">Local Competitors (comma-separated)</label>
          <UsersIcon className="absolute left-3 top-10 h-5 w-5 text-gray-500" />
          <input
              id="geo-competitors-input"
              type="text"
              value={competitors.join(', ')}
              onChange={handleCompetitorChange}
              placeholder="e.g., Local Coffee Shop, Cafe Central"
              className="w-full bg-gray-950 border border-gray-700 rounded-lg pl-10 pr-4 py-2 text-white placeholder-gray-500 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              disabled={isLoading}
          />
        </div>
      )}


      {/* Query Input */}
      <div className="relative">
        <label htmlFor="query-input" className="block text-sm font-medium text-gray-300 mb-2">Query</label>
        <SparklesIcon className="absolute left-4 top-10 h-5 w-5 text-gray-500" />
        <input
          id="query-input"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Enter a keyword or question to analyze..."
          className="w-full bg-gray-950 border border-gray-700 rounded-lg pl-11 pr-4 py-3 text-white placeholder-gray-500 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200"
          disabled={isLoading}
        />
      </div>

      {/* LLM Selector */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-3 flex items-center gap-2"><BotIcon className="h-5 w-5"/> Simulate on these LLMs</label>
        <div className="flex flex-wrap gap-3">
          {allLLMs.map(llm => (
            <label key={llm} className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={targetLLMs.includes(llm)}
                onChange={() => handleLLMChange(llm)}
                className="h-4 w-4 rounded bg-gray-700 border-gray-600 text-indigo-600 focus:ring-indigo-500"
                disabled={isLoading}
              />
              <span className="text-gray-200">{llm}</span>
            </label>
          ))}
        </div>
      </div>
      
      {/* Simulate Button */}
      <div className="pt-2">
        <button
          onClick={onSimulate}
          disabled={isLoading || !query || !brand || targetLLMs.length === 0}
          className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-900/50 disabled:text-gray-400 disabled:cursor-not-allowed text-white font-semibold py-3 px-4 rounded-md flex items-center justify-center gap-2 transition-all duration-200"
        >
          {isLoading ? 'Simulating...' : 'Run Competitive Analysis'}
          {!isLoading && <ArrowRightIcon className="h-5 w-5" />}
        </button>
      </div>
    </div>
  );
};
