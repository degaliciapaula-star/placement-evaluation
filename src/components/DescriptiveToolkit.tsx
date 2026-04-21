import React from 'react';

interface DescriptiveToolkitProps {
  observations: Record<string, number>;
  onChange: (key: string, value: number) => void;
}

const DescriptiveToolkit: React.FC<DescriptiveToolkitProps> = ({ observations, onChange }) => {
  const benchmarks = [
    {
      id: 'modifierPrecision',
      title: 'Modifier Precision',
      levels: [
        { value: 0, label: 'Basic', desc: 'General terms (e.g., "Very happy")', points: 0 },
        { value: 1, label: 'Emerging', desc: 'Varied synonyms used', points: 2 },
        { value: 2, label: 'Nuanced', desc: 'Precise modifiers ("exceptionally")', points: 5 },
      ]
    },
    {
      id: 'adjectiveQualitative',
      title: 'Qualitative Adjectives',
      levels: [
        { value: 0, label: 'Functional', desc: 'Labeling the world only', points: 0 },
        { value: 1, label: 'Descriptive', desc: 'Capturing basic qualities', points: 2 },
        { value: 2, label: 'Vivid', desc: 'Three-dimensional storytelling', points: 5 },
      ]
    },
    {
      id: 'adverbialNuance',
      title: 'Adverbial Range',
      levels: [
        { value: 0, label: 'Lagging', desc: 'Minimal use of Manner/Time', points: 0 },
        { value: 1, label: 'Standard', desc: 'Consistent use of -ly adverbs', points: 2 },
        { value: 2, label: 'Polished', desc: 'Significant adverbial complexity', points: 5 },
      ]
    }
  ];

  return (
    <div className="bg-slate-900 rounded-[3rem] p-8 text-white shadow-2xl relative overflow-hidden border border-white/5">
      <div className="relative z-10">
        <div className="flex items-center gap-4 mb-8">
          <div className="bg-emerald-500/20 p-3 rounded-2xl backdrop-blur-md border border-emerald-400/20">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-emerald-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.828 2.828a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
            </svg>
          </div>
          <div>
            <h2 className="text-3xl font-black tracking-tight text-white uppercase italic">Dimension IV: Descriptive Expansion</h2>
            <p className="text-emerald-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-1">Qualitative Precision & Detail Layer</p>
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
                  currentLevel === 2 ? 'border-emerald-500/30 bg-emerald-500/5 shadow-[0_0_30px_-10px_rgba(16,185,129,0.15)]' :
                  currentLevel === 1 ? 'border-amber-500/30 bg-amber-500/5' :
                  'border-white/5'
                }`}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="font-black text-xl text-white tracking-tight leading-tight">{bm.title}</h3>
                    <div className={`px-2 py-0.5 rounded-lg text-[9px] font-black uppercase tracking-widest bg-emerald-500/20 text-emerald-400 border border-emerald-500/20`}>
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
                      className={`px-6 py-3 rounded-xl text-xs font-black transition-all duration-300 uppercase tracking-widest min-w-[100px] ${
                        currentLevel === lvl.value
                          ? (lvl.value === 2 ? 'bg-emerald-600 text-white shadow-lg' :
                             lvl.value === 1 ? 'bg-amber-500 text-white shadow-lg' :
                             'bg-rose-500 text-white shadow-lg')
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
      <div className={`absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/4 w-[40rem] h-[40rem] rounded-full blur-[130px] opacity-10 pointer-events-none transition-colors duration-1000 ${
        Object.values(observations).some(v => v === 2) ? 'bg-emerald-600' : 'bg-indigo-600'
      }`}></div>
    </div>
  );
};

export default DescriptiveToolkit;
