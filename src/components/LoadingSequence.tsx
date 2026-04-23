import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BrainCircuit, Cpu, TrendingUp, DollarSign } from 'lucide-react';

const AGENTS = [
  { id: 'ceo',   name: 'CEO Agent',   role: 'Choosing Profitable Niche...', icon: TrendingUp, color: 'text-emerald-400' },
  { id: 'cto',   name: 'CTO Agent',   role: 'Defining Product & USP...',    icon: Cpu,        color: 'text-blue-400' },
  { id: 'cmo',   name: 'CMO Agent',   role: 'Crafting Ads & Landing Page...', icon: BrainCircuit, color: 'text-pink-400' },
  { id: 'cfo',   name: 'CFO Agent',   role: 'Calculating Pricing Strategy...', icon: DollarSign,   color: 'text-amber-400' },
];

export function LoadingSequence() {
  const [activeAgentIndex, setActiveAgentIndex] = useState(0);

  useEffect(() => {
    // Fake the progression of agents to make it feel like real-time multi-agent processing
    const interval = setInterval(() => {
      setActiveAgentIndex((prev) => (prev < AGENTS.length - 1 ? prev + 1 : prev));
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center text-center p-8">
      <div className="relative w-32 h-32 mb-8">
        <motion.div
           animate={{ rotate: 360 }}
           transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
           className="absolute inset-0 rounded-full border-t-2 border-r-2 border-indigo-500/30"
        />
        <motion.div
           animate={{ rotate: -360 }}
           transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
           className="absolute inset-4 rounded-full border-b-2 border-l-2 border-pink-500/30"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeAgentIndex}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {(() => {
                const ActiveIcon = AGENTS[activeAgentIndex].icon;
                return <ActiveIcon className={`w-10 h-10 ${AGENTS[activeAgentIndex].color}`} />;
              })()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="h-16 relative w-full max-w-sm">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeAgentIndex}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 flex flex-col items-center"
          >
            <h3 className="text-xl font-bold tracking-tight text-white mb-1">
              {AGENTS[activeAgentIndex].name}
            </h3>
            <p className="text-neutral-400">
              {AGENTS[activeAgentIndex].role}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
      
      <div className="mt-8 flex gap-2">
        {AGENTS.map((agent, index) => (
          <div
            key={agent.id}
            className={`w-2 h-2 rounded-full transition-colors duration-500 ${
              index <= activeAgentIndex ? 'bg-indigo-500' : 'bg-neutral-800'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
