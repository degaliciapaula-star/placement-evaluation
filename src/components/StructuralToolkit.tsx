import React from 'react';

interface StructuralToolkitProps {
  observations: Record<string, number>;
  onChange: (key: string, value: number) => void;
}

const StructuralToolkit: React.FC<StructuralToolkitProps> = ({ observations, onChange }) => {
  const benchmarks = [
    {
      id: 'syntacticLevel',
      title: 'Syntactic Development',
      levels: [
        { value: 0, label: 'Beginner', desc: 'Isolated Words / S+V', points: 0 },
        { value: 1, label: 'Basic', desc: 'S+V+O (Linear)', points: 2 },
        { value: 2, label: 'General', desc: 'S+V+O+C (Clausal)', points: 4 },
        { value: 3, label: 'Advanced', desc: 'Abstract Argumentation', points: 6 },
      ]
    },
    {
      id: 'narrativeShift',
      title: 'Logical Narrative Shift',
      levels: [
        { value: 0, label: 'Linear', desc: 'Temporal "and/but"', points: 0 },
        { value: 1, label: 'Causal', desc: 'Reasoning "because/so"', points: 5 },
      ]
    },
    {
      id: 'connectiveTissue',
      title: 'Connective Strategy',
      levels: [
        { value: 0, label: 'None', desc: 'Fragmented output', points: 0 },
        { value: 1, label: 'Common', desc: 'Listing Indicators', points: 2 },
        { value: 2, label: 'Logic', desc: 'Abstract Indicators', points: 4 },
      ]
    }
  ];

  return (
    <div className="bg-slate-900 rounded-[3rem] p-8 text-white shadow-2xl relative overflow-hidden border border-white/5">
      <div className="relative z-10">
        <div className="flex items-center gap-4 mb-8">
          <div className="bg-amber-500/20 p-3 rounded-2xl backdrop-blur-md border border-amber-400/20">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-amber-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          </div>
          <div>
            <h2 className="text-3xl font-black tracking-tight text-white uppercase italic">Dimension III: Structural Integrity</h2>
            <p className="text-amber-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-1">Linguistic Architecture & Connectivity</p>
          </div>
        </div>

        <div className="space-y-4">
          {benchmarks.map((bm) => {
            const currentLevel = observations[bm.id] ?? 0;
            const currentData = bm.levels.find(l => l.value === currentLevel) || bm.levels[0];

            return (
              <div
                key={bm.id}
                className={`flex flex-col lg:flex-row lg:items-center justify-between gap-6 bg-white/5 rounded-3xl p-6 border-2 transition-all duration-500 overflow-visible ${
                  currentLevel > 0 
                    ? 'border-amber-500/30 bg-amber-500/5 shadow-[0_0_30px_-10px_rgba(245,158,11,0.15)]' 
                    : 'border-white/5'
                }`}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="font-black text-xl text-white tracking-tight leading-tight">{bm.title}</h3>
                    <div className={`px-2 py-0.5 rounded-lg text-[9px] font-black uppercase tracking-widest bg-amber-500/20 text-amber-400 border border-amber-500/20`}>
                      {currentData.label} (+{currentData.points})
                    </div>
                  </div>
                  <p className="text-sm font-medium text-slate-400 whitespace-normal leading-relaxed">
                    {currentData.desc}
                  </p>
                </div>

                <div className="flex gap-2 bg-black/30 p-1.5 rounded-[1.25rem] border border-white/5 shrink-0 h-fit">
                  {bm.levels.map((lvl) => (
                    <button
                      key={lvl.value}
                      onClick={() => onChange(bm.id, lvl.value)}
                      className={`px-5 py-3 rounded-xl text-xs font-black transition-all duration-300 uppercase tracking-widest min-w-[90px] ${
                        currentLevel === lvl.value
                          ? 'bg-amber-600 text-white shadow-lg'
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

        <div className="mt-8 p-6 rounded-[2rem] bg-amber-500/5 border border-amber-500/20 flex flex-col md:flex-row items-center gap-6">
          <div className="bg-amber-500/20 p-4 rounded-2xl shrink-0">
             <span className="text-amber-300 font-black text-xl italic whitespace-nowrap">"AND" → "BECAUSE"</span>
          </div>
          <p className="text-xs font-medium text-amber-200/80 leading-relaxed italic">
            <strong>The Narrative Shift:</strong> Transitioning from sequencing ("and") to causal logic ("because") marks the liberation of cognitive bandwidth from retrieval to narrative construction.
          </p>
        </div>
      </div>

      <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50rem] h-[50rem] rounded-full blur-[150px] opacity-10 pointer-events-none transition-colors duration-1000 ${
        observations.narrativeShift === 1 ? 'bg-amber-600' : 'bg-indigo-600'
      }`}></div>
    </div>
  );
};

export default StructuralToolkit;
