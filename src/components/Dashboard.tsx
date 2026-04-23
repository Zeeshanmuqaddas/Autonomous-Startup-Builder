import { StartupPlan } from '@/types';
import {
  Briefcase,
  Target,
  Megaphone,
  CreditCard,
  Rocket,
  LayoutTemplate,
  CheckCircle2,
  TrendingUp,
} from 'lucide-react';

interface DashboardProps {
  plan: StartupPlan;
  onReset: () => void;
}

export function Dashboard({ plan, onReset }: DashboardProps) {
  return (
    <div className="min-h-screen bg-neutral-900 text-neutral-100 p-4 sm:p-8 font-sans selection:bg-indigo-500/30">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header Section */}
        <header className="flex flex-col md:flex-row md:items-start justify-between gap-6 pb-8 border-b border-neutral-800">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-sm font-medium mb-4 border border-indigo-500/20">
              <TrendingUp className="w-4 h-4" />
              Niche: {plan.niche}
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-2">
              {plan.product.name}
            </h1>
            <p className="text-xl text-neutral-400 max-w-2xl leading-relaxed">
              {plan.product.description}
            </p>
          </div>
          <button
            onClick={onReset}
            className="shrink-0 px-6 py-3 bg-white text-black font-semibold rounded-lg hover:bg-neutral-200 transition-colors focus:ring-2 focus:ring-white/50 focus:outline-none"
          >
            Generate Another
          </button>
        </header>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* USP / Core Focus - spans full width on mobile, 4 columns on desktop */}
          <div className="md:col-span-4 bg-neutral-800/50 border border-neutral-800 rounded-2xl p-6 flex flex-col">
            <div className="flex items-center gap-3 mb-4 text-emerald-400">
              <Target className="w-6 h-6" />
              <h2 className="text-lg font-semibold text-white">Unique Selling Proposition</h2>
            </div>
            <p className="text-neutral-300 leading-relaxed flex-grow">
              {plan.product.usp}
            </p>
          </div>

          {/* Pricing Strategy - spans 4 columns */}
          <div className="md:col-span-4 bg-neutral-800/50 border border-neutral-800 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-6 text-amber-400">
              <CreditCard className="w-6 h-6" />
              <h2 className="text-lg font-semibold text-white">Pricing Strategy</h2>
            </div>
            <div className="space-y-4">
              <div>
                <div className="text-sm text-neutral-500 mb-1">Suggested Price</div>
                <div className="text-3xl font-bold text-white">{plan.pricing.price}</div>
              </div>
              <div className="h-px w-full bg-neutral-800" />
              <div>
                <div className="text-sm text-neutral-500 mb-1">Margin</div>
                <div className="text-neutral-300">{plan.pricing.margin}</div>
              </div>
              <div className="h-px w-full bg-neutral-800" />
              <div>
                <div className="text-sm text-neutral-500 mb-1">Strategy</div>
                <div className="text-neutral-300 text-sm leading-relaxed">{plan.pricing.strategy}</div>
              </div>
            </div>
          </div>

          {/* Execution Plan - spans 4 columns */}
          <div className="md:col-span-4 bg-neutral-800/50 border border-neutral-800 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-6 text-blue-400">
              <Rocket className="w-6 h-6" />
              <h2 className="text-lg font-semibold text-white">Execution Plan</h2>
            </div>
            <ul className="space-y-4">
              {plan.execution_plan.map((step, idx) => (
                <li key={idx} className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-xs font-bold mt-0.5">
                    {idx + 1}
                  </div>
                  <span className="text-neutral-300 text-sm leading-relaxed">{step}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Mock Landing Page Preview - spans 8 columns */}
          <div className="md:col-span-8 bg-black/40 border border-neutral-800 rounded-2xl overflow-hidden flex flex-col">
            <div className="bg-neutral-900 border-b border-neutral-800 p-3 flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
              <div className="w-3 h-3 rounded-full bg-green-500/50" />
              <div className="ml-4 text-xs font-mono text-neutral-500 flex items-center gap-2">
                <LayoutTemplate className="w-3 h-3" />
                Landing Page Preview
              </div>
            </div>
            <div className="p-8 md:p-12 flex-grow flex flex-col justify-center items-center text-center relative overflow-hidden ring-1 ring-white/5 inset-0">
              <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/10 to-transparent pointer-events-none" />
              <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6 relative z-10 tracking-tight">
                {plan.landing_page.headline}
              </h1>
              <p className="text-xl text-neutral-400 max-w-2xl mb-10 relative z-10">
                {plan.landing_page.subheadline}
              </p>
              <div className="flex flex-wrap justify-center gap-4 mb-12 relative z-10">
                {plan.landing_page.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm text-neutral-300 bg-neutral-800/50 px-4 py-2 rounded-full border border-neutral-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    {feature}
                  </div>
                ))}
              </div>
              <button className="px-8 py-4 bg-indigo-600 text-white font-bold rounded-xl shadow-[0_0_40px_-10px_rgba(79,70,229,0.5)] hover:bg-indigo-500 transition-all relative z-10">
                {plan.landing_page.cta}
              </button>
            </div>
          </div>

          {/* Marketing & Ads - spans 4 columns */}
          <div className="md:col-span-4 bg-neutral-800/50 border border-neutral-800 rounded-2xl p-6 flex flex-col">
            <div className="flex items-center gap-3 mb-6 text-pink-400">
              <Megaphone className="w-6 h-6" />
              <h2 className="text-lg font-semibold text-white">Marketing</h2>
            </div>
            
            <div className="space-y-6 flex-grow">
              <div>
                <div className="text-sm font-semibold text-neutral-400 mb-2 uppercase tracking-wider">Target Audience</div>
                <div className="text-neutral-200">{plan.marketing.audience}</div>
              </div>
              
              <div>
                <div className="text-sm font-semibold text-neutral-400 mb-2 uppercase tracking-wider">Hook Angles</div>
                <ul className="space-y-2">
                  {plan.marketing.angles.map((angle, idx) => (
                    <li key={idx} className="flex gap-2 text-sm text-neutral-300">
                      <span className="text-pink-400 mt-1">&rarr;</span>
                      {angle}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="text-sm font-semibold text-neutral-400 mb-2 uppercase tracking-wider">Ad Copies</div>
                <div className="space-y-3">
                  {plan.marketing.ads.map((ad, idx) => (
                    <div key={idx} className="p-3 bg-neutral-900 rounded-lg text-sm text-neutral-300 italic border border-neutral-800 relative">
                       <span className="absolute -top-2 -left-2 w-5 h-5 bg-pink-500/20 text-pink-400 text-xs flex items-center justify-center rounded-full">
                        {idx + 1}
                       </span>
                      "{ad}"
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
