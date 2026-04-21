import React from 'react';

interface VisualizingToolkitProps {
  observations: Record<string, number>;
  onChange: (key: string, value: number) => void;
}

const VisualizingToolkit: React.FC<VisualizingToolkitProps> = ({ observations, onChange }) => {
  const items = [
    {
      id: 'stateVsAction',
      title: 'State vs. Action',
      desc: 'Can the learner separate "The boy is sitting" [State] and "He is reading" [Action]?',
    },
    {
      id: 'rapidLatency',
      title: 'Retrieval Latency',
      desc: 'Speed of transition from mental image to sound. Monitor Noun → Verb drops.',
    },
    {
      id: 'noSubvocalization',
      title: 'Cognitive Mode',
      desc: 'Direct reaction to mental imagery vs. silent internal translation (mouthing).',
    }
  ];

  const levels = [
    { value: 0, label: 'Lagging', color: 'rose', points: 0 },
    { value: 1, label: 'Emerging', color: 'amber', points: 2 },
    { value: 2, label: 'Mastered', color: 'emerald', points: 5 },
  ];

  return (
    <div className="bg-slate-900 rounded-[3rem] p-8 text-white shadow-2xl relative overflow-hidden border border-white/5">
      <div className="relative z-10">
        <div className="flex items-center gap-4 mb-8">
          <div className="bg-indigo-500/20 p-3 rounded-2xl backdrop-blur-md border border-indigo-400/20">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </div>
          <div>
            <h2 className="text-3xl font-black tracking-tight text-white uppercase italic">Dimension II: Visualizing Toolkit</h2>
            <p className="text-indigo-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-1">Retrieval Fluency & Monitoring Benchmarks</p>
          </div>
        </div>

        <div className="space-y-4">
          {items.map((item) => {
            const currentLevel = observations[item.id] ?? 0;
            const levelData = levels.find(l => l.value === currentLevel) || levels[0];
            
            return (
              <div
                key={item.id}
                className={`flex flex-col lg:flex-row lg:items-center justify-between gap-6 bg-white/5 rounded-3xl p-6 border-2 transition-all duration-500 overflow-visible ${
                  currentLevel === 2 ? 'border-emerald-500/30 bg-emerald-500/5 shadow-[0_0_30px_-10px_rgba(16,185,129,0.15)]' :
                  currentLevel === 1 ? 'border-amber-500/30 bg-amber-500/5' :
                  'border-white/5'
                }`}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="font-black text-xl text-white tracking-tight leading-tight">{item.title}</h3>
                    <div className={`px-2 py-0.5 rounded-lg text-[9px] font-black uppercase tracking-widest bg-${levelData.color}-500/20 text-${levelData.color}-400 border border-${levelData.color}-500/20`}>
                      {levelData.label}
                    </div>
                  </div>
                  <p className="text-sm font-medium text-slate-400 whitespace-normal leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="flex gap-2 bg-black/30 p-1.5 rounded-[1.25rem] border border-white/5 shrink-0 h-fit">
                  {levels.map((lvl) => (
                    <button
                      key={lvl.value}
                      onClick={() => onChange(item.id, lvl.value)}
                      className={`px-6 py-3 rounded-xl text-xs font-black transition-all duration-300 uppercase tracking-widest whitespace-nowrap ${
                        currentLevel === lvl.value
                          ? (lvl.value === 0 ? 'bg-rose-500 text-white shadow-lg' :
                             lvl.value === 1 ? 'bg-amber-500 text-white shadow-lg' :
                             'bg-emerald-500 text-white shadow-lg')
                          : 'text-slate-500 hover:text-slate-300 hover:bg-white/10'
                      }`}
                    >
                      {lvl.label}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      
      {/* Dynamic glow */}
      <div className={`absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/3 w-[40rem] h-[40rem] rounded-full blur-[120px] opacity-10 pointer-events-none transition-colors duration-1000 ${
        Object.values(observations).some(v => v === 2) ? 'bg-emerald-600' : 
        Object.values(observations).some(v => v === 1) ? 'bg-amber-600' : 'bg-indigo-600'
      }`}></div>
    </div>
  );
};

export default VisualizingToolkit;
