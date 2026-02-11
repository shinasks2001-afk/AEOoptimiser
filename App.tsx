import React, { useState } from 'react';
import { SimulationSetup } from './components/QueryInput';
import { ResultsDisplay } from './components/ResultsDisplay';
import { LoadingSpinner } from './components/LoadingSpinner';
import { runMultiLLMSimulation } from './services/geminiService';
import type { SimulationResult } from './types';
import { AeoLogo } from './components/Icons';

const App: React.FC = () => {
  const [query, setQuery] = useState<string>('');
  const [brand, setBrand] = useState<string>('AEOoptimiser');
  const [competitors, setCompetitors] = useState<string[]>(['Semrush', 'Ahrefs', 'SimilarWeb']);
  const [targetLLMs, setTargetLLMs] = useState<string[]>(['Google Gemini', 'OpenAI GPT-4', 'Anthropic Claude 3']);
  const [mode, setMode] = useState<'AEO' | 'GEO'>('AEO');
  const [location, setLocation] = useState<string>('San Francisco');
  
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<SimulationResult[] | null>(null);

  const handleSimulate = async () => {
    if (!query.trim() || !brand.trim() || (mode === 'GEO' && !location.trim())) {
      setError('Please fill in all required fields to simulate.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setResults(null);

    try {
      const simulationResults = await runMultiLLMSimulation(query, brand, competitors, targetLLMs, mode, location);
      setResults(simulationResults);
    } catch (e: any) {
      console.error(e);
      setError('Failed to run simulation. Please check your API key and try again.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleExampleQuery = (exampleQuery: string, exampleBrand: string, exampleCompetitors: string[], exampleMode: 'AEO' | 'GEO' = 'AEO', exampleLocation: string = '') => {
    setQuery(exampleQuery);
    setBrand(exampleBrand);
    setCompetitors(exampleCompetitors);
    setMode(exampleMode);
    if(exampleMode === 'GEO') {
      setLocation(exampleLocation);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 antialiased">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <header className="flex flex-col md:flex-row justify-between items-center mb-10">
          <div className="flex items-center gap-3 mb-4 md:mb-0">
            <AeoLogo className="h-8 w-8 text-indigo-400" />
            <h1 className="text-3xl font-bold tracking-tight text-white">AEOoptimiser</h1>
            <span className="bg-indigo-500/20 text-indigo-400 text-xs font-medium px-2.5 py-1 rounded-full">v2.1</span>
          </div>
          <p className="text-gray-400 text-center md:text-right">Competitive LLM Query Simulator</p>
        </header>

        <main>
          <div className="max-w-6xl mx-auto">
            <p className="text-center text-gray-300 mb-6 max-w-4xl mx-auto">
              Enter your brand, competitors, and a query to see how you stack up in AI-generated answers across different language models.
            </p>
            
            <SimulationSetup 
              query={query} setQuery={setQuery}
              brand={brand} setBrand={setBrand}
              competitors={competitors} setCompetitors={setCompetitors}
              targetLLMs={targetLLMs} setTargetLLMs={setTargetLLMs}
              mode={mode} setMode={setMode}
              location={location} setLocation={setLocation}
              onSimulate={handleSimulate}
              isLoading={isLoading}
            />

            <div className="flex items-center justify-center flex-wrap gap-x-4 gap-y-2 mt-4 text-sm text-gray-400">
                <span>Try:</span>
                <button onClick={() => handleExampleQuery("best coffee shops", "Blue Bottle Coffee", ["Starbucks", "Peet's Coffee"], 'GEO', 'San Francisco')} className="hover:text-indigo-400 transition-colors">"best coffee in SF" (GEO)</button>
                <span className="hidden md:inline text-gray-600">|</span>
                <button onClick={() => handleExampleQuery("what is answer engine optimization", "AEOoptimiser", ["BrightEdge", "seoClarity"], 'AEO')} className="hover:text-indigo-400 transition-colors">"what is AEO?" (AEO)</button>
            </div>
            
            <div className="mt-12">
              {isLoading && <LoadingSpinner />}
              {error && <div className="text-center text-red-400 bg-red-500/10 p-4 rounded-lg">{error}</div>}
              {results && <ResultsDisplay results={results} targetBrand={brand} />}
              {!isLoading && !error && !results && (
                <div className="text-center text-gray-500 py-16">
                  <p>Your competitive simulation results will appear here.</p>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
