import React, { useState } from 'react';
import { SIGHT_WORDS_DATA } from '../data/sightWordsData';
import { SightWordsTest } from '../types';

const SightWordsLaboratory: React.FC = () => {
  const [selectedLevel, setSelectedLevel] = useState(SIGHT_WORDS_DATA[0]);
  const [selectedTest, setSelectedTest] = useState<SightWordsTest>(SIGHT_WORDS_DATA[0].tests[0]);

  const handleLevelSelect = (levelCode: number) => {
    const level = SIGHT_WORDS_DATA.find(l => l.level === levelCode);
    if (level) {
      setSelectedLevel(level);
      setSelectedTest(level.tests[0]);
    }
  };

  return (
    <div className="space-y-12 animate-in fade-in duration-700 pb-20">
      {/* Header */}
      <div className="bg-indigo-900 rounded-[3rem] p-12 text-white shadow-2xl relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-4xl font-black mb-4 tracking-tight">Sight Words Laboratory</h2>
          <p className="text-indigo-200 text-lg font-medium max-w-2xl leading-relaxed">
            Access 50 specialized diagnostic test sheets across 5 levels of proficiency. 
            Use these to verify the "Physiological Bedrock" of student fluency.
          </p>
        </div>
        <div className="absolute top-0 right-0 p-12 opacity-10">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-48 w-48" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.673.337a4 4 0 01-2.506.326l-1.866-.373a2 2 0 00-1.022.547l-2.387 2.387a2 2 0 000 2.828l3.308 3.308a2 2 0 002.828 0l3.308-3.308a2 2 0 000-2.828l-2.387-2.387z" />
          </svg>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar - Level Selection */}
        <div className="space-y-4">
          <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] ml-4">Proficiency Levels</h3>
          <div className="space-y-2">
            {SIGHT_WORDS_DATA.map((lvl) => (
              <button
                key={lvl.level}
                onClick={() => handleLevelSelect(lvl.level)}
                className={`w-full text-left p-6 rounded-3xl transition-all border-2 ${
                  selectedLevel.level === lvl.level
                    ? 'bg-indigo-600 border-indigo-600 text-white shadow-xl shadow-indigo-200'
                    : 'bg-white border-slate-100 text-slate-600 hover:border-indigo-200 hover:bg-indigo-50/30'
                }`}
              >
                <div className="flex justify-between items-center mb-1">
                  <span className="font-black text-xs uppercase tracking-widest opacity-80">{lvl.level} Words</span>
                  {selectedLevel.level === lvl.level && <div className="h-2 w-2 bg-white rounded-full animate-pulse"></div>}
                </div>
                <div className="font-bold leading-tight">{lvl.title}</div>
              </button>
            ))}
          </div>

          <div className="mt-8 p-6 bg-slate-50 rounded-3xl border border-slate-100">
            <h4 className="font-black text-[10px] text-slate-400 uppercase tracking-widest mb-3">Diagnostic Impact</h4>
            <p className="text-sm text-slate-600 font-medium leading-relaxed italic">
              "{selectedLevel.impact}"
            </p>
          </div>
        </div>

        {/* Main Content - Test Selection & Preview */}
        <div className="lg:col-span-3 space-y-8">
          {/* Test Sheet Tabs */}
          <div className="flex flex-wrap gap-2 pb-4 border-b border-slate-100">
            {selectedLevel.tests.map((test) => (
              <button
                key={test.id}
                onClick={() => setSelectedTest(test)}
                className={`py-3 px-5 rounded-2xl font-black text-xs transition-all ${
                  selectedTest.id === test.id
                    ? 'bg-slate-900 text-white shadow-lg'
                    : 'bg-white text-slate-400 border border-slate-100 hover:bg-slate-50'
                }`}
              >
                Test {test.id}
              </button>
            ))}
          </div>

          {/* Test Preview Card */}
          <div id="test-sheet-to-print" className="bg-white rounded-[3rem] p-12 shadow-2xl border border-slate-100 relative overflow-hidden group">
            <div className="absolute top-0 right-0 px-8 py-4 bg-indigo-50 border-bl rounded-bl-[2rem] font-black text-indigo-600 text-[10px] uppercase tracking-widest">
              Level {selectedLevel.level} • SFA-Protocol
            </div>
            
            <div className="mb-12">
              <h3 className="text-4xl font-black text-slate-900 mb-2">{selectedTest.title}</h3>
              <p className="text-slate-400 font-bold uppercase tracking-wider text-sm">{selectedLevel.title}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {/* Word List Section */}
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-1 bg-indigo-600 rounded-full"></div>
                  <h4 className="font-black text-lg text-slate-900">Word Recognition List</h4>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {selectedTest.words.map((word, idx) => (
                    <div key={idx} className="bg-slate-50 p-4 rounded-2xl border border-slate-100 font-black text-slate-700 flex items-center justify-between group-hover:bg-indigo-50/50 transition-colors">
                      <span>{word}</span>
                      <span className="text-[10px] text-slate-300 font-mono">#{idx + 1}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Exercises Section */}
              <div className="space-y-10">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-1 bg-indigo-600 rounded-full"></div>
                  <h4 className="font-black text-lg text-slate-900">Exercise Protocol</h4>
                </div>
                
                <div className="space-y-8">
                  {selectedTest.exercises.map((ex, idx) => (
                    <div key={idx} className="relative pl-12 border-l-2 border-slate-100">
                      <div className="absolute left-0 top-0 -ml-1 h-2 w-2 rounded-full bg-indigo-600"></div>
                      <div className="font-black text-[10px] text-indigo-600 uppercase tracking-widest mb-2">Part {idx + 1}: {ex.type.toUpperCase()}</div>
                      <p className="text-lg text-slate-700 font-bold leading-relaxed mb-6">
                        {ex.prompt}
                      </p>
                      <div className="h-32 w-full border-b-2 border-slate-100 border-dashed"></div>
                    </div>
                  ))}
                </div>

                <div className="pt-8 border-t border-slate-100">
                  <button 
                    onClick={() => window.print()}
                    className="flex items-center gap-2 text-indigo-600 font-black text-sm hover:text-indigo-700 transition-colors group"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transform group-hover:-translate-y-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                    </svg>
                    Print this Diagnostic Sheet
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SightWordsLaboratory;
