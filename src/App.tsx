import { useState } from 'react';
import { generateStartupPlan } from './lib/gemini';
import { StartupPlan } from './types';
import { Dashboard } from './components/Dashboard';
import { LoadingSequence } from './components/LoadingSequence';
import { Sparkles, TerminalSquare } from 'lucide-react';

export default function App() {
  const [input, setInput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [plan, setPlan] = useState<StartupPlan | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setIsGenerating(true);
    setError(null);

    try {
      const generatedPlan = await generateStartupPlan(input);
      setPlan(generatedPlan);
    } catch (err: any) {
      console.error('Generation failed:', err);
      setError(err.message || 'Failed to generate startup plan. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleReset = () => {
    setPlan(null);
    setInput('');
  };

  if (plan) {
    return <Dashboard plan={plan} onReset={handleReset} />;
  }

  return (
    <div className="min-h-screen bg-black text-neutral-200 flex flex-col font-sans selection:bg-indigo-500/30">
      
      {/* Header */}
      <header className="p-6 md:p-8 flex items-center justify-between z-10 relative">
        <div className="flex items-center gap-3">
          <TerminalSquare className="w-8 h-8 text-indigo-500" />
          <span className="text-xl font-bold tracking-tight text-white">Startup Builder</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col items-center justify-center p-6 relative z-10">
        
        {isGenerating ? (
          <div className="w-full max-w-2xl bg-neutral-900 border border-neutral-800 rounded-2xl p-12 shadow-2xl">
            <LoadingSequence />
          </div>
        ) : (
          <div className="w-full max-w-2xl text-center space-y-12">
            
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 text-indigo-400 font-medium text-sm border border-indigo-500/20">
                <Sparkles className="w-4 h-4" />
                Autonomous Multi-Agent System
              </div>
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white">
                From simple idea to <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-pink-500">fully fledged startup.</span>
              </h1>
              <p className="text-xl text-neutral-400 max-w-xl mx-auto leading-relaxed">
                Enter an industry, a problem you want to solve, or just "I want a business". 
                Our AI agents will handle the niche, product, marketing, and pricing.
              </p>
            </div>

            <form onSubmit={handleGenerate} className="flex flex-col gap-4 max-w-xl mx-auto">
              <div className="relative group">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="e.g. I want to build a tool for remote workers..."
                  className="w-full bg-neutral-900 border border-neutral-800 text-white rounded-xl px-6 py-4 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-lg placeholder:text-neutral-600"
                  disabled={isGenerating}
                />
              </div>
              
              <button
                type="submit"
                disabled={!input.trim() || isGenerating}
                className="w-full bg-white text-black font-semibold rounded-xl px-6 py-4 flex items-center justify-center gap-2 hover:bg-neutral-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed group text-lg"
              >
                Assemble Agents & Start
                <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
              </button>

              {error && (
                <div className="mt-4 p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                  {error}
                </div>
              )}
            </form>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 pt-16 border-t border-white/5 text-sm text-neutral-500">
              <div className="flex flex-col items-center gap-2">
                <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center bg-white/5">💼</div>
                <div className="font-medium text-neutral-300">Strategy</div>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center bg-white/5">🚀</div>
                <div className="font-medium text-neutral-300">Product</div>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center bg-white/5">📈</div>
                <div className="font-medium text-neutral-300">Marketing</div>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center bg-white/5">💰</div>
                <div className="font-medium text-neutral-300">Pricing</div>
              </div>
            </div>

          </div>
        )}
      </main>

      {/* Background Decor */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-indigo-500/20 blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute top-[20%] -right-[10%] w-[40%] h-[40%] bg-pink-500/20 blur-[120px] rounded-full mix-blend-screen" />
      </div>

    </div>
  );
}

