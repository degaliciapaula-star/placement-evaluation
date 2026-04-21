import React, { useState, useMemo, useEffect } from 'react';
import { RubricCriterion, EvaluationState, SavedEvaluation } from '../types';
import InterviewGuide from './InterviewGuide';
import CriterionCard from './CriterionCard';
import SightWordsLaboratory from './SightWordsLaboratory';
import VisualizingToolkit from './VisualizingToolkit';
import StructuralToolkit from './StructuralToolkit';
import DescriptiveToolkit from './DescriptiveToolkit';
import SnapshotToolkit from './SnapshotToolkit';

const CRITERIA: RubricCriterion[] = [
  { 
    id: 1, 
    title: "Dimension I: Quantitative Vocabulary", 
    beginnerDesc: "Tier 1: Survival needs/high-frequency nouns (≤ 100 words).", 
    preInterDesc: "Tier 2-3: Social interaction/daily activity (≤ 500 words).", 
    interDesc: "Tier 4+: Abstract academic/professional range (1000+ words)." 
  },
  { 
    id: 2, 
    title: "Dimension III: Structural Integrity", 
    beginnerDesc: "Isolated words or S+V combinations. Fragmented output.", 
    preInterDesc: "Connective Strategy: Causal reasoning ('Because/So/When').", 
    interDesc: "Abstract Argumentation: Logic indicators ('Although/Therefore')." 
  },
  { 
    id: 3, 
    title: "Dimension II: Visualizing & Retrieval", 
    beginnerDesc: "Retrieval Lag: Significant latency between image and sound.", 
    preInterDesc: "Accuracy-Oriented: Prioritizes precision over natural flow.", 
    interDesc: "Rapid Instantaneous Speech: Instant image-to-sound bypass." 
  },
  { 
    id: 4, 
    title: "Dimension IV: Descriptive Expansion", 
    beginnerDesc: "General high-frequency descriptors (e.g., 'good/happy').", 
    preInterDesc: "Standard Modifiers: Consistent use of specific adjectives.", 
    interDesc: "Nuanced Precision: Exceptional modifiers ('Significantly/Vivid')." 
  },
  { 
    id: 5, 
    title: "Dimension V: Narrative Snapshots", 
    beginnerDesc: "Fragmented stills; quits when vocabulary gap encountered.", 
    preInterDesc: "Summarization Mastery: Logical sequencing of core stills.", 
    interDesc: "Linguistic Resilience: Seamless flow via circumlocution." 
  },
];

const PlacementEvaluation: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'assessment' | 'laboratory' | 'history'>('assessment');
  const [state, setState] = useState<EvaluationState>({
    scores: {},
    visualizingObservations: {},
    structuralObservations: {},
    descriptiveObservations: {},
    snapshotObservations: {},
    comments: "",
    studentName: "",
    evaluatorName: ""
  });

  const [history, setHistory] = useState<SavedEvaluation[]>([]);

  // Persistence Logic
  useEffect(() => {
    const saved = localStorage.getItem('sfa_protocol_history');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse history', e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('sfa_protocol_history', JSON.stringify(history));
  }, [history]);

  const handleStateChange = (field: keyof EvaluationState, key: string, value: number) => {
    setState(prev => ({
      ...prev,
      [field]: {
        ...(prev[field] as Record<string, number>),
        [key]: value
      }
    }));
  };

  const handleScoreChange = (id: number, score: number) => {
    setState(prev => ({
      ...prev,
      scores: { ...prev.scores, [id]: score }
    }));
  };

  const totalScore = useMemo(() => {
    const scoresTotal = Object.values(state.scores).reduce((acc, curr) => acc + curr, 0);
    
    const calculateBonus = (observations: Record<string, number>) => 
      Object.values(observations).reduce((acc, val) => {
        if (val === 2) return acc + 5; 
        if (val === 1) return acc + 2; 
        return acc; 
      }, 0);

    const bonus = 
      calculateBonus(state.visualizingObservations) +
      calculateBonus(state.structuralObservations) +
      calculateBonus(state.descriptiveObservations) +
      calculateBonus(state.snapshotObservations);

    return Math.min(100, scoresTotal + bonus);
  }, [state.scores, state.visualizingObservations, state.structuralObservations, state.descriptiveObservations, state.snapshotObservations]);

  const placement = useMemo(() => {
    if (totalScore <= 40) return { level: "Foundation Level", focus: "Focus is on 'survival' English, building high-frequency vocabulary, and basic sentence construction.", color: "rose" };
    if (totalScore <= 70) return { level: "Beginner (A1-A2)", focus: "Student has the basics but lacks consistency. Focus is on past/future tenses and conversational confidence.", color: "amber" };
    return { level: "Intermediate (B1+)", focus: "Student is functional. Focus is on professional communication, nuanced grammar, and abstract discussion.", color: "emerald" };
  }, [totalScore]);

  const prescriptions = useMemo(() => {
    const list = [];
    const vocabScore = state.scores[1] || 0;
    const isVocabHigh = vocabScore > 10;
    const isVocabSufficient = vocabScore > 6;
    
    // 1. The Speed-First Protocol
    if (isVocabHigh && (state.visualizingObservations.rapidLatency ?? 0) < 2) {
      list.push({
        name: "The Speed-First Protocol",
        indication: "High vocabulary knowledge but high retrieval latency (frequent pauses).",
        mandate: "Rapid Visualization Word Card Training. Focus on Sound-Image-Meaning integration. The goal is to shorten the association path so that images trigger sounds instantly."
      });
    }

    // 2. The Expansion Protocol
    if ((state.visualizingObservations.rapidLatency ?? 0) === 2 && (state.descriptiveObservations.modifierPrecision ?? 0) < 2) {
      list.push({
        name: "The Expansion Protocol",
        indication: "High speaking speed but repetitive, Tier 1/2 vocabulary.",
        mandate: "Synonym/Antonym Mapping. Introduce 'Nuanced Modifiers' to move the learner from basic descriptors (e.g., 'big') to specific ones (e.g., 'massive' or 'towering')."
      });
    }

    // 3. The Storytelling Snapshot Protocol
    if (isVocabSufficient && ((state.snapshotObservations.narrativeFlow ?? 0) < 2 || (state.structuralObservations.narrativeShift ?? 0) < 1)) {
      list.push({
        name: "The Storytelling Snapshot Protocol",
        indication: "Sufficient vocabulary but fragmented narrative flow or lack of logical connection.",
        mandate: "Snapshot Textualization. Practice 'freezing' mental video into static snapshots and describing the State and Action of each using causal conjunctions (because, although, so)."
      });
    }

    return list;
  }, [state]);

  const allScored = useMemo(() => Object.keys(state.scores).length === 5, [state.scores]);

  const saveReport = () => {
    const newReport: SavedEvaluation = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toLocaleString(),
      state: { ...state },
      totalScore,
      level: placement.level
    };
    setHistory(prev => [newReport, ...prev]);
  };

  const loadReport = (report: SavedEvaluation) => {
    setState(report.state);
    setActiveTab('assessment');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const deleteReport = (id: string) => {
    setHistory(prev => prev.filter(r => r.id !== id));
  };

  return (
    <div className="space-y-12 animate-in fade-in duration-700">
      <style>
        {`
          @media print {
            .no-print { display: none !important; }
            .print-only { display: block !important; }
            body { background: white !important; }
            .shadow-2xl, .shadow-xl, .shadow-sm { box-shadow: none !important; }
            .rounded-[3rem], .rounded-[2.5rem], .rounded-3xl { border-radius: 0.5rem !important; }
            .border-b { border-bottom: 2px solid #e2e8f0 !important; }
            .print-card { border: 2px solid #e2e8f0 !important; padding: 2rem !important; background: white !important; }
          }
          .print-only { display: none; }
        `}
      </style>

      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-8 border-b border-slate-200 relative">
        <div className="absolute -top-6 -left-6 opacity-5 print:opacity-20 pointer-events-none no-print">
            <svg width="120" height="120" viewBox="0 0 100 100" className="text-indigo-600">
                <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="8" strokeDasharray="10 5" />
                <path d="M30 50 L45 65 L70 35" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
            </svg>
        </div>

        <div className="flex-1 space-y-6">
          <div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-2 leading-tight">Diagnostic Evaluation Protocol</h1>
            <p className="text-indigo-600 font-black uppercase tracking-[0.3em] text-xs">English Fundamental Strength & Sight Words Fluency (SFA-Protocol)</p>
          </div>
          
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-4 mb-2 block">Student Name</label>
              <input
                type="text"
                placeholder="Student Name..."
                className="w-full p-4 rounded-2xl border-2 border-slate-100 focus:border-indigo-500 focus:outline-none bg-slate-50 transition-all font-bold"
                value={state.studentName}
                onChange={(e) => setState(prev => ({ ...prev, studentName: e.target.value }))}
              />
            </div>
            <div className="flex-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-4 mb-2 block">Evaluator (Teacher)</label>
              <input
                type="text"
                placeholder="Evaluator name..."
                className="w-full p-4 rounded-2xl border-2 border-slate-100 focus:border-indigo-500 focus:outline-none bg-slate-50 transition-all font-bold"
                value={state.evaluatorName}
                onChange={(e) => setState(prev => ({ ...prev, evaluatorName: e.target.value }))}
              />
            </div>
          </div>
        </div>
        
        <div className="bg-white border-4 border-indigo-600 rounded-[2.5rem] px-10 py-6 flex flex-col items-center justify-center min-w-[200px] shadow-2xl shadow-indigo-100/50 transform hover:scale-105 transition-transform duration-500">
          <span className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.3em] mb-1">Total Score</span>
          <span className="text-6xl font-black text-slate-900 tracking-tighter">{totalScore}<span className="text-2xl text-slate-300 ml-1">/100</span></span>
        </div>
      </div>

      {/* Philosophy Section (Hidden during Print) */}
      <div className="bg-gradient-to-br from-indigo-900 to-indigo-950 rounded-[3rem] p-12 text-white shadow-2xl shadow-indigo-200 border border-indigo-800 no-print">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-black mb-8 flex items-center gap-4">
            <div className="bg-indigo-500/20 p-2 rounded-xl backdrop-blur-sm border border-indigo-400/20">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            SFA-Protocol: Assessment Philosophy
          </h2>
          <div className="space-y-6 text-indigo-100 leading-relaxed font-medium">
            <p className="text-xl text-white font-bold leading-snug">"Proficiency is a byproduct of Fundamental Strength."</p>
            <p>Unlike academic testing measuring passive knowledge, this diagnostic evaluates communicative competence and linguistic stamina.</p>
          </div>
        </div>
      </div>

      {/* Navigation Toggle */}
      <div className="flex justify-center mb-12 no-print">
        <div className="bg-slate-100 p-1.5 rounded-2xl flex gap-1 shadow-inner">
          <button onClick={() => setActiveTab('assessment')} className={`px-8 py-3 rounded-xl font-black text-sm transition-all flex items-center gap-2 ${activeTab === 'assessment' ? 'bg-white text-indigo-600 shadow-lg' : 'text-slate-500 hover:bg-slate-50'}`}>Assessment</button>
          <button onClick={() => setActiveTab('laboratory')} className={`px-8 py-3 rounded-xl font-black text-sm transition-all flex items-center gap-2 ${activeTab === 'laboratory' ? 'bg-white text-indigo-600 shadow-lg' : 'text-slate-500 hover:bg-slate-50'}`}>Laboratory</button>
          <button onClick={() => setActiveTab('history')} className={`px-8 py-3 rounded-xl font-black text-sm transition-all flex items-center gap-2 ${activeTab === 'history' ? 'bg-white text-indigo-600 shadow-lg' : 'text-slate-500 hover:bg-slate-50'}`}>History</button>
        </div>
      </div>

      {/* Main Content Area */}
      {activeTab === 'assessment' && (
        <div className="space-y-12">
          <div className="no-print">
            <InterviewGuide />
          </div>

          {/* Toolkits (Visible in Assessment Mode, Hidden in Print) */}
          <div className="no-print space-y-8">
            <VisualizingToolkit observations={state.visualizingObservations} onChange={(key, val) => handleStateChange('visualizingObservations', key, val)} />
            <StructuralToolkit observations={state.structuralObservations} onChange={(key, val) => handleStateChange('structuralObservations', key, val)} />
            <DescriptiveToolkit observations={state.descriptiveObservations} onChange={(key, val) => handleStateChange('descriptiveObservations', key, val)} />
            <SnapshotToolkit observations={state.snapshotObservations} onChange={(key, val) => handleStateChange('snapshotObservations', key, val)} />
          </div>

          {/* Rubric (Visible in Assessment Mode, Hidden in Print) */}
          <div className="space-y-6 no-print">
            <div className="flex items-center justify-between gap-4 px-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-1.5 bg-indigo-600 rounded-full"></div>
                <h2 className="text-3xl font-black text-slate-900 tracking-tight">Assessment Rubric</h2>
              </div>
              {!allScored && <span className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full font-black text-[10px] uppercase tracking-widest animate-pulse">{5 - Object.keys(state.scores).length} Pillars Remaining</span>}
            </div>
            <div className="grid grid-cols-1 gap-6">
              {CRITERIA.map(criterion => (
                <CriterionCard key={criterion.id} criterion={criterion} score={state.scores[criterion.id] || 0} onScoreChange={handleScoreChange} />
              ))}
            </div>
          </div>

          {/* Final Result Card (Always Visible) */}
          <div className={`p-10 rounded-[3rem] border-4 transition-all duration-700 ${placement.color === 'rose' ? 'bg-rose-50 border-rose-200' : placement.color === 'amber' ? 'bg-amber-50 border-amber-200' : 'bg-emerald-50 border-emerald-200'}`}>
            <div className="flex flex-col lg:flex-row gap-12 items-start">
              <div className="flex-1 space-y-8">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-2xl ${placement.color === 'rose' ? 'bg-rose-100 text-rose-600' : placement.color === 'amber' ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-600'}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h2 className="text-4xl font-black text-slate-900 tracking-tight">Level Recommendation</h2>
                    <div className="flex items-center gap-6 mt-1">
                      {state.studentName && <span className="text-slate-400 font-bold text-xs uppercase tracking-widest">Student: {state.studentName}</span>}
                      {state.evaluatorName && <span className="text-slate-400 font-bold text-xs uppercase tracking-widest">Evaluator: {state.evaluatorName}</span>}
                    </div>
                  </div>
                </div>
                
                <div>
                  <span className={`text-6xl font-black tracking-tighter ${placement.color === 'rose' ? 'text-rose-600' : placement.color === 'amber' ? 'text-amber-600' : 'text-emerald-600'}`}>
                    {placement.level}
                  </span>
                  <div className="mt-6 p-8 rounded-[2rem] bg-white/60 border-2 border-white backdrop-blur-xl shadow-xl shadow-slate-200/50 leading-relaxed font-bold text-slate-700 text-lg">
                    {placement.focus}
                    
                    {/* Diagnostic Summary */}
                    {(
                      Object.values(state.visualizingObservations).some(v => v > 0) || 
                      Object.values(state.structuralObservations).some(v => v > 0) ||
                      Object.values(state.descriptiveObservations).some(v => v > 0) ||
                      Object.values(state.snapshotObservations).some(v => v > 0)
                    ) && (
                      <div className="mt-8 pt-8 border-t border-slate-200/50 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                        {Object.values(state.visualizingObservations).some(v => v > 0) && (
                          <div className="space-y-3">
                            <span className="font-black text-indigo-600 uppercase tracking-widest text-[10px] block">Fluency Profile</span>
                            <div className="flex flex-wrap gap-2">
                              {Object.entries(state.visualizingObservations).map(([key, val]) => (val > 0 && 
                                <span key={key} className={`px-3 py-1 rounded-full text-[10px] font-black border flex items-center gap-1.5 ${val === 2 ? 'bg-emerald-500/10 text-emerald-700 border-emerald-500/20' : 'bg-amber-500/10 text-amber-700 border-amber-500/20'}`}>
                                  <div className={`h-1.5 w-1.5 rounded-full ${val === 2 ? 'bg-emerald-500' : 'bg-amber-500'}`}></div>
                                  {val === 2 ? 'Mastered' : 'Emerging'} {key === 'stateVsAction' ? 'State/Action' : key === 'rapidLatency' ? 'Retrieval' : 'Cognitive Mode'}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        {Object.values(state.structuralObservations).some(v => v > 0) && (
                          <div className="space-y-3">
                            <span className="font-black text-amber-600 uppercase tracking-widest text-[10px] block">Linguistic Architecture</span>
                            <div className="flex flex-wrap gap-2">
                              {Object.entries(state.structuralObservations).map(([key, val]) => (val > 0 &&
                                <span key={key} className="bg-amber-500/10 text-amber-700 px-3 py-1 rounded-full text-[10px] font-black border border-amber-500/20 flex items-center gap-1.5">
                                  <div className="h-1.5 w-1.5 rounded-full bg-amber-500"></div>
                                  {key === 'syntacticLevel' ? 'Syntactic Dev' : key === 'narrativeShift' ? 'Causal Logic' : 'Connective Strategy'}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        {Object.values(state.descriptiveObservations).some(v => v > 0) && (
                          <div className="space-y-3">
                            <span className="font-black text-emerald-600 uppercase tracking-widest text-[10px] block">Qualitative Nuance</span>
                            <div className="flex flex-wrap gap-2">
                              {Object.entries(state.descriptiveObservations).map(([key, val]) => (val > 0 &&
                                <span key={key} className={`px-3 py-1 rounded-full text-[10px] font-black border flex items-center gap-1.5 ${val === 2 ? 'bg-emerald-500/10 text-emerald-700 border-emerald-500/20' : 'bg-amber-500/10 text-amber-700 border-amber-500/20'}`}>
                                  <div className={`h-1.5 w-1.5 rounded-full ${val === 2 ? 'bg-emerald-500' : 'bg-amber-500'}`}></div>
                                  {val === 2 ? 'Nuanced' : 'Basic'} {key === 'modifierPrecision' ? 'Precision' : key === 'adjectiveQualitative' ? 'Adjectives' : 'Adverbs'}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        {Object.values(state.snapshotObservations).some(v => v > 0) && (
                          <div className="space-y-3">
                            <span className="font-black text-rose-600 uppercase tracking-widest text-[10px] block">Storytelling Mastery</span>
                            <div className="flex flex-wrap gap-2">
                              {Object.entries(state.snapshotObservations).map(([key, val]) => (val > 0 &&
                                <span key={key} className={`bg-rose-500/10 text-rose-700 px-3 py-1 rounded-full text-[10px] font-black border border-rose-500/20 flex items-center gap-1.5`}>
                                  <div className="h-1.5 w-1.5 rounded-full bg-rose-500"></div>
                                  {key === 'circumlocution' ? 'Resilience' : key === 'snapshotSummarization' ? 'Filtering' : 'Flow'}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Prescription Section */}
                {prescriptions.length > 0 && (
                  <div className="space-y-6">
                    <h3 className="font-black text-slate-900 uppercase tracking-widest text-xs ml-4">Initial Prescription</h3>
                    {prescriptions.map((p, idx) => (
                      <div key={idx} className="bg-white/80 border-2 border-slate-100 rounded-[2.5rem] p-8">
                        <span className="font-black text-indigo-600 text-lg tracking-tight block mb-2">{p.name}</span>
                        <p className="text-sm font-bold text-slate-600 italic mb-4">{p.indication}</p>
                        <p className="text-base font-bold text-slate-800 leading-relaxed">{p.mandate}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Growth Map Closing */}
                <div className="bg-slate-900 rounded-[2.5rem] p-10 text-white relative overflow-hidden group">
                  <h3 className="text-2xl font-black mb-6 tracking-tight">Long-Term Growth Map</h3>
                  <p className="text-lg font-medium text-slate-300 leading-relaxed italic">"English is no longer a subject of study, but a seamless tool for self-expression."</p>
                </div>

                <div className="space-y-4 no-print">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] ml-4 block">Evaluator Comments</label>
                  <textarea rows={5} placeholder="Recommendations..." className="w-full p-8 rounded-[2rem] border-2 border-slate-100 focus:border-indigo-500 focus:outline-none bg-white transition-all shadow-sm resize-none font-medium leading-relaxed" value={state.comments} onChange={(e) => setState(prev => ({ ...prev, comments: e.target.value }))} />
                </div>
              </div>

              {/* Sidebar Info & Controls */}
              <div className="w-full lg:w-80 space-y-8 no-print">
                <div className="bg-white rounded-[2.5rem] p-8 shadow-2xl shadow-indigo-100/50 border border-slate-100 sticky top-8">
                  <h3 className="font-black text-slate-400 mb-8 text-[10px] uppercase tracking-[0.3em]">Placement Matrix</h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3"><div className="h-3 w-3 bg-rose-500 rounded-full"></div><p className="font-black text-slate-900">0 – 40 Foundation</p></div>
                    <div className="flex items-center gap-3"><div className="h-3 w-3 bg-amber-500 rounded-full"></div><p className="font-black text-slate-900">41 – 70 Beginner</p></div>
                    <div className="flex items-center gap-3"><div className="h-3 w-3 bg-emerald-500 rounded-full"></div><p className="font-black text-slate-900">71 – 100 Intermediate</p></div>
                  </div>
                  
                  <div className="flex flex-col gap-4 mt-12">
                    <button onClick={() => { saveReport(); window.print(); }} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-black py-5 rounded-[1.5rem] shadow-xl shadow-indigo-200">Print & Save</button>
                    <button onClick={saveReport} className="w-full bg-slate-100 hover:bg-slate-200 text-slate-600 font-black py-4 rounded-[1.5rem]">Save Draft</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'laboratory' && <SightWordsLaboratory />}

      {activeTab === 'history' && (
        <div className="space-y-8">
           <div className="flex items-center justify-between px-4">
              <h2 className="text-3xl font-black text-slate-900">Assessment History</h2>
              <span className="bg-slate-100 text-slate-500 px-4 py-2 rounded-full font-black text-xs">{history.length} Reports</span>
            </div>
            {history.length === 0 ? (
              <div className="bg-white rounded-[3rem] p-20 text-center border-2 border-dashed border-slate-200 text-slate-400 font-bold">No saved evaluations found.</div>
            ) : (
              <div className="flex flex-col gap-4">
                {history.map(report => (
                  <div key={report.id} className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase mb-1">{report.timestamp}</p>
                      <h3 className="text-xl font-black text-slate-900">{report.state.studentName || 'Anonymous'}</h3>
                      <p className="text-sm font-bold text-slate-500">{report.level} ({report.totalScore}/100)</p>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => loadReport(report)} className="bg-indigo-600 text-white px-6 py-2 rounded-xl font-black text-xs uppercase">Open</button>
                      <button onClick={() => deleteReport(report.id)} className="bg-rose-50 text-rose-500 p-2 rounded-xl"><svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg></button>
                    </div>
                  </div>
                ))}
              </div>
            )}
        </div>
      )}
    </div>
  );
};

export default PlacementEvaluation;
