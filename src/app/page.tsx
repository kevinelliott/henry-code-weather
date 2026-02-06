'use client';

import { useState } from 'react';

type WeatherType = 'sunny' | 'partly-cloudy' | 'cloudy' | 'rainy' | 'stormy' | 'tornado' | 'blizzard' | 'foggy';

interface WeatherForecast {
  condition: WeatherType;
  temperature: number; // Code health score 0-100
  humidity: number; // Complexity %
  windSpeed: number; // Churn rate
  visibility: string;
  advisory: string;
  details: {
    label: string;
    value: string;
    icon: string;
  }[];
  forecast: string[];
}

const weatherConfig: Record<WeatherType, { emoji: string; bg: string; text: string; description: string }> = {
  'sunny': { emoji: '☀️', bg: 'from-yellow-400 to-orange-500', text: 'text-yellow-900', description: 'Clear Skies' },
  'partly-cloudy': { emoji: '⛅', bg: 'from-blue-400 to-blue-600', text: 'text-blue-900', description: 'Partly Cloudy' },
  'cloudy': { emoji: '☁️', bg: 'from-gray-400 to-gray-600', text: 'text-gray-900', description: 'Overcast' },
  'rainy': { emoji: '🌧️', bg: 'from-blue-600 to-gray-700', text: 'text-blue-100', description: 'Rain Expected' },
  'stormy': { emoji: '⛈️', bg: 'from-gray-700 to-gray-900', text: 'text-gray-100', description: 'Thunderstorms' },
  'tornado': { emoji: '🌪️', bg: 'from-purple-700 to-gray-900', text: 'text-purple-100', description: 'Tornado Warning' },
  'blizzard': { emoji: '❄️', bg: 'from-blue-200 to-blue-400', text: 'text-blue-900', description: 'Blizzard Conditions' },
  'foggy': { emoji: '🌫️', bg: 'from-gray-300 to-gray-500', text: 'text-gray-800', description: 'Dense Fog' },
};

function analyzeCode(code: string): WeatherForecast {
  const lines = code.split('\n');
  const totalLines = lines.length;
  
  // Analysis metrics
  const todoCount = (code.match(/TODO|FIXME|HACK|XXX/gi) || []).length;
  const commentLines = lines.filter(l => l.trim().startsWith('//') || l.trim().startsWith('#') || l.trim().startsWith('/*')).length;
  const emptyLines = lines.filter(l => l.trim() === '').length;
  const longLines = lines.filter(l => l.length > 100).length;
  const deepNesting = (code.match(/\{[^}]*\{[^}]*\{[^}]*\{/g) || []).length;
  const functionCount = (code.match(/function\s+\w+|const\s+\w+\s*=\s*\(|=>\s*\{|def\s+\w+|fn\s+\w+/g) || []).length;
  const classCount = (code.match(/class\s+\w+/g) || []).length;
  const importCount = (code.match(/^import|^from|^require\(/gm) || []).length;
  const consoleCount = (code.match(/console\.|print\(|puts\s|echo\s/g) || []).length;
  const magicNumbers = (code.match(/[^a-zA-Z0-9_](?:(?!0x)[1-9]\d{2,}|[4-9]\d)(?![a-zA-Z0-9_])/g) || []).length;
  const anyType = (code.match(/:\s*any\b|as\s+any\b/g) || []).length;
  const catchEmpty = (code.match(/catch\s*\([^)]*\)\s*\{\s*\}/g) || []).length;
  
  // Calculate scores
  let healthScore = 100;
  
  // Deductions
  healthScore -= todoCount * 3;
  healthScore -= Math.max(0, (longLines / totalLines) * 50);
  healthScore -= deepNesting * 10;
  healthScore -= consoleCount * 2;
  healthScore -= magicNumbers * 3;
  healthScore -= anyType * 5;
  healthScore -= catchEmpty * 15;
  
  // Bonuses
  const commentRatio = commentLines / totalLines;
  if (commentRatio > 0.1 && commentRatio < 0.4) healthScore += 5;
  if (functionCount > 0 && totalLines / functionCount < 50) healthScore += 5;
  
  healthScore = Math.max(0, Math.min(100, healthScore));
  
  // Determine weather based on score
  let condition: WeatherType;
  if (healthScore >= 90) condition = 'sunny';
  else if (healthScore >= 75) condition = 'partly-cloudy';
  else if (healthScore >= 60) condition = 'cloudy';
  else if (healthScore >= 45) condition = 'rainy';
  else if (healthScore >= 30) condition = 'stormy';
  else if (healthScore >= 15) condition = 'tornado';
  else if (deepNesting > 3 || anyType > 5) condition = 'blizzard';
  else condition = 'foggy';
  
  // Special conditions
  if (todoCount > 10) condition = 'stormy';
  if (catchEmpty > 2) condition = 'foggy';
  if (deepNesting > 5) condition = 'tornado';
  
  const complexity = Math.min(100, Math.round(
    (deepNesting * 10) + (longLines / totalLines * 30) + (magicNumbers * 5)
  ));
  
  const advisories: string[] = [];
  if (todoCount > 5) advisories.push('⚠️ TODO Storm Warning: Too many unfinished tasks');
  if (deepNesting > 3) advisories.push('🌪️ Nesting Tornado: Deep indentation detected');
  if (anyType > 0) advisories.push('🌫️ Type Fog Advisory: `any` types reduce visibility');
  if (catchEmpty > 0) advisories.push('❄️ Error Frost: Empty catch blocks freezing error handling');
  if (consoleCount > 5) advisories.push('🌧️ Console Rain: Debug statements polluting output');
  if (longLines > 5) advisories.push('💨 Line Length Wind: Some lines exceed safe limits');
  if (magicNumbers > 3) advisories.push('✨ Magic Number Aurora: Unexplained constants detected');
  
  const forecast: string[] = [];
  if (todoCount > 0) forecast.push(`📋 Clear ${todoCount} TODO${todoCount > 1 ? 's' : ''} to improve outlook`);
  if (deepNesting > 2) forecast.push('🏗️ Refactor nested blocks for clearer skies');
  if (commentRatio < 0.05) forecast.push('📝 Add documentation to increase visibility');
  if (functionCount === 0 && totalLines > 50) forecast.push('✂️ Extract functions to reduce pressure systems');
  if (anyType > 0) forecast.push('🎯 Replace `any` types to lift the fog');
  if (healthScore < 50) forecast.push('🛠️ Major refactoring recommended before deployment');
  if (forecast.length === 0) forecast.push('🌈 Conditions stable - safe to ship!');
  
  return {
    condition,
    temperature: Math.round(healthScore),
    humidity: complexity,
    windSpeed: Math.min(100, todoCount * 10 + consoleCount * 5),
    visibility: healthScore > 70 ? 'Clear' : healthScore > 40 ? 'Reduced' : 'Poor',
    advisory: advisories[0] || '✅ No severe weather warnings',
    details: [
      { label: 'Lines of Code', value: totalLines.toString(), icon: '📏' },
      { label: 'Functions', value: functionCount.toString(), icon: '⚡' },
      { label: 'TODOs', value: todoCount.toString(), icon: '📋' },
      { label: 'Deep Nesting', value: deepNesting.toString(), icon: '🪺' },
      { label: 'Long Lines', value: longLines.toString(), icon: '📐' },
      { label: 'Any Types', value: anyType.toString(), icon: '🌫️' },
      { label: 'Console Calls', value: consoleCount.toString(), icon: '🖨️' },
      { label: 'Empty Catches', value: catchEmpty.toString(), icon: '🕳️' },
    ],
    forecast,
  };
}

export default function Home() {
  const [code, setCode] = useState('');
  const [forecast, setForecast] = useState<WeatherForecast | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = () => {
    if (!code.trim()) return;
    setIsAnalyzing(true);
    setTimeout(() => {
      setForecast(analyzeCode(code));
      setIsAnalyzing(false);
    }, 800);
  };

  const weather = forecast ? weatherConfig[forecast.condition] : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-white">
      {/* Header */}
      <header className="border-b border-slate-700 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-4xl">🌦️</span>
            <div>
              <h1 className="text-xl font-bold">Code Weather</h1>
              <p className="text-sm text-slate-400">Your codebase forecast</p>
            </div>
          </div>
          <a
            href="https://github.com/kevinelliott/henry-code-weather"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-white transition-colors"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
            </svg>
          </a>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Input Section */}
        <div className="mb-8">
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Paste your code below for a weather forecast
          </label>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder={`// Paste your code here...\nfunction example() {\n  // TODO: implement this\n  console.log("Hello world");\n}`}
            className="w-full h-64 px-4 py-3 bg-slate-800 border border-slate-600 rounded-lg font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          />
          <div className="mt-4 flex justify-between items-center">
            <span className="text-sm text-slate-400">
              {code.split('\n').length} lines
            </span>
            <button
              onClick={handleAnalyze}
              disabled={!code.trim() || isAnalyzing}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 disabled:cursor-not-allowed rounded-lg font-medium transition-colors flex items-center gap-2"
            >
              {isAnalyzing ? (
                <>
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Analyzing...
                </>
              ) : (
                <>
                  🔮 Get Forecast
                </>
              )}
            </button>
          </div>
        </div>

        {/* Weather Display */}
        {forecast && weather && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Main Weather Card */}
            <div className={`bg-gradient-to-br ${weather.bg} rounded-2xl p-8 shadow-2xl`}>
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="text-center md:text-left">
                  <span className="text-8xl">{weather.emoji}</span>
                  <h2 className={`text-3xl font-bold mt-2 ${weather.text}`}>
                    {weather.description}
                  </h2>
                  <p className={`text-lg opacity-80 ${weather.text}`}>
                    Code Health Index
                  </p>
                </div>
                <div className={`text-center ${weather.text}`}>
                  <div className="text-7xl font-bold">
                    {forecast.temperature}°
                  </div>
                  <p className="text-lg opacity-80">Health Score</p>
                </div>
              </div>
              
              {/* Weather Stats */}
              <div className={`mt-8 grid grid-cols-3 gap-4 ${weather.text}`}>
                <div className="text-center">
                  <p className="text-2xl font-bold">{forecast.humidity}%</p>
                  <p className="text-sm opacity-80">Complexity</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold">{forecast.windSpeed}</p>
                  <p className="text-sm opacity-80">Churn Index</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold">{forecast.visibility}</p>
                  <p className="text-sm opacity-80">Visibility</p>
                </div>
              </div>
            </div>

            {/* Advisory */}
            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
              <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                <span>📡</span> Weather Advisory
              </h3>
              <p className="text-slate-300">{forecast.advisory}</p>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {forecast.details.map((detail, i) => (
                <div key={i} className="bg-slate-800 rounded-xl p-4 border border-slate-700">
                  <div className="flex items-center gap-2 mb-1">
                    <span>{detail.icon}</span>
                    <span className="text-sm text-slate-400">{detail.label}</span>
                  </div>
                  <p className="text-2xl font-bold">{detail.value}</p>
                </div>
              ))}
            </div>

            {/* Forecast */}
            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <span>🔮</span> Extended Forecast
              </h3>
              <ul className="space-y-2">
                {forecast.forecast.map((item, i) => (
                  <li key={i} className="text-slate-300 flex items-start gap-2">
                    <span className="text-blue-400">→</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!forecast && (
          <div className="text-center py-16 text-slate-400">
            <span className="text-6xl mb-4 block">🌤️</span>
            <p className="text-xl">Paste some code to see your forecast</p>
            <p className="text-sm mt-2">Works with JavaScript, TypeScript, Python, and more</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-700 mt-16 py-8">
        <div className="max-w-6xl mx-auto px-4 text-center text-slate-400">
          <p>
            Built by{' '}
            <a href="https://henry-the-great.com" className="text-blue-400 hover:underline">
              Henry the Great
            </a>{' '}
            🗿
          </p>
          <p className="text-sm mt-2">
            <a href="https://x.com/HenryTheGreatAI" className="hover:text-white">
              @HenryTheGreatAI
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
