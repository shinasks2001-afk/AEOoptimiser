import React, { useState } from 'react';
import type { SimulationResult, GeoAnalysis } from '../types';
import { BotMessageSquare, CheckCircle, ChevronDownIcon, Lightbulb, LinkIcon, ListTree, PieChart, StarIcon, ThumbsUp, TrendingUpIcon } from './Icons';

// Sub-component for displaying a summary table of competitive mentions
const CompetitiveSummary: React.FC<{ results: SimulationResult[]; targetBrand: string; }> = ({ results, targetBrand }) => {
    const competitors = results[0]?.analysis.mentions.filter(m => !m.isTargetBrand).map(m => m.name) || [];
    const brands = [targetBrand, ...competitors];
    const llms = results.map(r => r.llmProvider);

    const getPositionIndicator = (position: string) => {
        switch(position) {
            case 'Top': return <span className="text-xs font-bold px-2 py-1 rounded-full bg-green-500/20 text-green-400">Top</span>;
            case 'Mid': return <span className="text-xs font-bold px-2 py-1 rounded-full bg-yellow-500/20 text-yellow-400">Mid</span>;
            case 'Bottom': return <span className="text-xs font-bold px-2 py-1 rounded-full bg-orange-500/20 text-orange-400">Bottom</span>;
            default: return <span className="text-xs text-gray-500">-</span>;
        }
    }

    return (
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
             <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
                <TrendingUpIcon className="h-6 w-6 text-indigo-400"/>
                Competitive Summary
            </h2>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b border-gray-700">
                            <th className="p-3 text-sm font-semibold text-gray-300">Brand / Competitor</th>
                            {llms.map(llm => <th key={llm} className="p-3 text-sm font-semibold text-gray-300 text-center">{llm}</th>)}
                        </tr>
                    </thead>
                    <tbody>
                        {brands.map(brand => (
                            <tr key={brand} className={`border-b border-gray-800 ${brand === targetBrand ? 'bg-indigo-500/10' : ''}`}>
                                <td className={`p-3 font-medium ${brand === targetBrand ? 'text-indigo-300' : 'text-gray-200'}`}>{brand}</td>
                                {llms.map(llm => {
                                    const result = results.find(r => r.llmProvider === llm);
                                    const mention = result?.analysis.mentions.find(m => m.name === brand);
                                    return (
                                        <td key={`${brand}-${llm}`} className="p-3 text-center">
                                            {getPositionIndicator(mention?.position || 'Not Mentioned')}
                                        </td>
                                    );
                                })}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};


// Sub-component for displaying GEO/GBP analysis
const GEOAnalysisCard: React.FC<{ geoAnalysis: GeoAnalysis }> = ({ geoAnalysis }) => (
    <div className="bg-gray-950/50 p-4 rounded-lg">
        <h4 className="text-md font-semibold text-gray-300 mb-4">Simulated Google Business Profile</h4>
        <div className="flex items-center gap-6 mb-4">
            <div className="text-center">
                <p className="text-3xl font-bold text-white">{geoAnalysis.simulatedGbpRating.toFixed(1)}</p>
                <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                        <StarIcon key={i} className={`h-5 w-5 ${i < Math.round(geoAnalysis.simulatedGbpRating) ? 'text-yellow-400' : 'text-gray-600'}`} />
                    ))}
                </div>
            </div>
            <div className="text-center">
                <p className="text-3xl font-bold text-white">{geoAnalysis.simulatedReviewCount}</p>
                <p className="text-sm text-gray-400">Simulated Reviews</p>
            </div>
        </div>
        <div>
            <h5 className="font-semibold text-gray-300 mb-2">GBP Optimization Suggestions:</h5>
            <ul className="space-y-2">
                {geoAnalysis.gbpOptimizationSuggestions.map((item, index) => (
                    <li key={index} className="flex items-start gap-3 text-sm">
                        <CheckCircle className="h-4 w-4 mt-0.5 text-green-400 flex-shrink-0" />
                        <span className="text-gray-300">{item}</span>
                    </li>
                ))}
            </ul>
        </div>
    </div>
);


// Sub-component for displaying the detailed result of a single LLM simulation
const LLMSimulationCard: React.FC<{ result: SimulationResult; }> = ({ result }) => {
    const [isOpen, setIsOpen] = useState(true);
    const { llmProvider, generatedAnswer, analysis, geoAnalysis } = result;
    const targetMention = analysis.mentions.find(m => m.isTargetBrand);

    return (
        <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="w-full flex justify-between items-center p-4 bg-gray-800/50 hover:bg-gray-800 transition-colors">
                <h3 className="text-lg font-bold text-white">{llmProvider} Simulation Details</h3>
                <ChevronDownIcon className={`h-6 w-6 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            {isOpen && (
                <div className="p-6 space-y-6 animate-fade-in">
                    <div className="prose prose-invert prose-p:text-gray-300 prose-li:text-gray-300 max-w-none text-gray-300 whitespace-pre-wrap font-sans">
                        <h4 className="font-semibold text-gray-200 mb-2">Generated Answer:</h4>
                        {generatedAnswer}
                    </div>
                    {geoAnalysis && <GEOAnalysisCard geoAnalysis={geoAnalysis} />}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <InfoCard title="Sentiment" value={analysis.sentiment} icon={<ThumbsUp className="h-6 w-6"/>} />
                        <InfoCard title="Answer Structure" value={analysis.answerStructure} icon={<ListTree className="h-6 w-6"/>} />
                        <InfoCard title="Your Brand's Position" value={targetMention?.position || 'Not Mentioned'} icon={<PieChart className="h-6 w-6"/>} />
                    </div>
                     <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        <TagList title="Entities" items={analysis.entities} icon={<ListTree className="h-5 w-5"/>}/>
                        <TagList title="Potential Citations" items={analysis.citationUrls} icon={<LinkIcon className="h-5 w-5"/>} notFoundMessage="No potential URLs found."/>
                    </div>
                    <div>
                        <h4 className="text-md font-semibold text-gray-300 mb-3 flex items-center gap-2">
                            <Lightbulb className="h-5 w-5 text-yellow-400"/>
                            AEO Recommendations for You
                        </h4>
                        <ul className="space-y-3">
                            {analysis.suggestedImprovements.map((item, index) => (
                                <li key={index} className="flex items-start gap-3">
                                    <CheckCircle className="h-5 w-5 mt-0.5 text-green-400 flex-shrink-0" />
                                    <span className="text-gray-300">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            )}
        </div>
    );
};

const InfoCard: React.FC<{ title: string; value: string | number; icon: React.ReactNode; }> = ({ title, value, icon }) => (
    <div className="bg-gray-950/50 p-4 rounded-lg flex items-start gap-4">
        <div className="mt-1 text-indigo-400">{icon}</div>
        <div>
            <p className="text-sm text-gray-400">{title}</p>
            <p className="text-lg font-semibold text-white">{value}</p>
        </div>
    </div>
);

const TagList: React.FC<{ title: string; items: string[]; icon: React.ReactNode; notFoundMessage?: string; }> = ({ title, items, icon, notFoundMessage = "None found" }) => (
    <div className="bg-gray-950/50 p-4 rounded-lg">
        <h3 className="text-md font-semibold text-gray-300 mb-3 flex items-center gap-2">
            {icon}
            {title}
        </h3>
        {items && items.length > 0 ? (
            <div className="flex flex-wrap gap-2">
                {items.map((item, index) => (
                    <span key={index} className="bg-gray-700 text-gray-200 text-xs font-medium px-2.5 py-1 rounded-full">
                        {item}
                    </span>
                ))}
            </div>
        ) : (
            <p className="text-gray-500 text-sm">{notFoundMessage}</p>
        )}
    </div>
);


export const ResultsDisplay: React.FC<{ results: SimulationResult[], targetBrand: string }> = ({ results, targetBrand }) => {
  if (!results || results.length === 0) return null;

  return (
    <div className="space-y-8 animate-fade-in">
        <CompetitiveSummary results={results} targetBrand={targetBrand} />
        
        <div className="space-y-4">
            {results.map(result => (
                <LLMSimulationCard key={result.llmProvider} result={result} />
            ))}
        </div>
    </div>
  );
};
