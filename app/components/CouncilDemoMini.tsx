"use client";

import React, { useEffect, useState } from 'react';

const agents = [
  { id: 'mistral', name: "Mistral", role: "Privacy", icon: "🌪️", color: "text-red-400" },
  { id: 'anthropic', name: "Anthropic", role: "Equity", icon: "🧠", color: "text-emerald-400" },
  { id: 'gemini', name: "Gemini", role: "Risk Data", icon: "✨", color: "text-blue-400" },
  { id: 'llama', name: "Llama 3", role: "Core Logic", icon: "🦙", color: "text-slate-400" },
  { id: 'hume', name: "Hume.AI", role: "Empathy", icon: "🗣️", color: "text-purple-400" },
  { id: 'nvidia', name: "Nvidia", role: "Sim/Digital", icon: "👁️", color: "text-green-400" },
  { id: 'cohere', name: "Cohere", role: "Enterprise", icon: "🔗", color: "text-slate-400" },
  { id: 'hermes', name: "Hermes", role: "Ops Logic", icon: "⚕️", color: "text-yellow-400" },
  { id: 'openai', name: "OpenAI", role: "Reasoning", icon: "🤖", color: "text-slate-400" },
  { id: 'msft', name: "Microsoft", role: "Compliance", icon: "🟦", color: "text-blue-600" },
  { id: 'aws', name: "AWS", role: "Compute", icon: "☁️", color: "text-orange-400" },
  { id: 'databricks', name: "DataBricks", role: "Lakehouse", icon: "🧱", color: "text-red-500" }
];

export default function CouncilDemoMini() {
  const [activeAgent, setActiveAgent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveAgent((prev) => (prev + 1) % agents.length);
    }, 800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-slate-900/50 p-6 w-full max-w-[480px]">
      <div className="grid grid-cols-4 gap-3">
        {agents.map((agent, index) => {
          const isActive = index === activeAgent;
          
          return (
            <div 
              key={agent.id}
              className={`
                relative flex flex-col items-center justify-center p-2 rounded-lg border transition-all duration-500
                ${isActive 
                  ? 'bg-slate-800 border-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.2)] transform scale-105 z-10' 
                  : 'bg-slate-900/40 border-slate-800 opacity-60'
                }
              `}
            >
              <div className="text-2xl mb-1 filter drop-shadow-md">{agent.icon}</div>
              <div className="text-[9px] font-bold text-slate-300 uppercase tracking-tight leading-tight">{agent.name}</div>
              
              {isActive && (
                <div className="absolute inset-0 border-2 border-blue-500/30 rounded-lg animate-ping pointer-events-none" />
              )}
            </div>
          );
        })}
      </div>
      
      <div className="mt-6 flex items-center justify-between font-mono text-[10px] text-slate-500 border-t border-slate-800 pt-3">
        <div className="flex items-center gap-2">
           <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse"/>
           <span>Simulating...</span>
        </div>
        <div className="text-slate-400">
          {agents[activeAgent].name} Node Active
        </div>
      </div>
    </div>
  );
}
