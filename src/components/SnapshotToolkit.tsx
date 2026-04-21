import React from 'react';

interface SnapshotToolkitProps {
  observations: Record<string, number>;
  onChange: (key: string, value: number) => void;
}

const SnapshotToolkit: React.FC<SnapshotToolkitProps> = ({ observations, onChange }) => {
  const benchmarks = [
    {
      id: 'snapshotSummarization',
      title: 'Snapshot Summarization',
      levels: [
        { value: 0, label: 'Noisy', desc: 'Fragmented mental video', points: 0 },
        { value: 1, label: 'Filtering', desc: 'Identifying core descriptors', points: 2 },
        { value: 2, label: 'Frozen', desc: 'Managed mental images', points: 5 },
      ]
    },
    {
      id: 'narrativeFlow',
      title: 'Linear Sequencing',
      levels: [
        { value: 0, label: 'Loose', desc: 'Fails to maintain thread', points: 0 },
        { value: 1, label: 'Logical', desc: 'Chronological stills', points: 2 },
        { value: 2, label: 'Seamless', desc: 'High-order storytelling', points: 5 },
      ]
    },
    {
      id: 'circumlocution',
      title: 'Linguistic Resilience',
      levels: [
        { value: 0, label: 'Quitting', desc: 'Silenced by gaps', points: 0 },
        { value: 1, label: 'Searching', desc: 'Internal translation delay', points: 2 },
        { value: 2, label: 'Resilient', desc: 'Uses "easy" words for flow', points: 5 },
      ]
    }
  ];

  return (
    <div className="bg-slate-900 rounded-[3rem] p-8 text-white shadow-2xl relative overflow-hidden border border-white/5">
      <div className="relative z-10">
        <div className="flex items-center gap-4 mb-8">
          <div className="bg-rose-500/20 p-3 rounded-2xl backdrop-blur-md border border-rose-400/20">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-rose-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <div>
            <h2 className="text-3xl font-black tracking-tight text-white uppercase italic">Dimension V: Narrative Snapshots</h2>
            <p className="text-rose-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-1">Storytelling Mastery & Snapshot Training</p>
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
                  currentLevel === 2 ? 'border-rose-500/30 bg-rose-500/5 shadow-[0_0_30px_-10px_rgba(244,63,94,0.3)]' :
                  'border-white/5'
                }`}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="font-black text-xl text-white tracking-tight leading-tight">{bm.title}</h3>
                    <div className={`px-2 py-0.5 rounded-lg text-[9px] font-black uppercase tracking-widest bg-rose-500/20 text-rose-400 border border-rose-500/20`}>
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
                          ? 'bg-rose-600 text-white shadow-lg'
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

        <div className="mt-8 p-6 rounded-[2rem] bg-rose-500/5 border border-rose-500/20 flex flex-col md:flex-row items-center gap-6">
          <div className="bg-rose-500/20 p-4 rounded-2xl shrink-0">
             <span className="text-rose-300 font-black text-xl italic whitespace-nowrap uppercase tracking-tighter leading-none">Resilience Milestone</span>
          </div>
          <p className="text-xs font-medium text-rose-200/80 leading-relaxed italic">
            <strong>Linguistic Resilience:</strong> The ability to maintain storytelling through circumlocution marks the transition from a passive learner to a resilient communicator.
          </p>
        </div>
      </div>
      
      {/* Dynamic glow */}
      <div className={`absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/2 w-[40rem] h-[40rem] rounded-full blur-[140px] opacity-10 pointer-events-none transition-colors duration-1000 ${
        Object.values(observations).some(v => v === 2) ? 'bg-rose-600' : 'bg-indigo-600'
      }`}></div>
    </div>
  );
};

export default SnapshotToolkit;
