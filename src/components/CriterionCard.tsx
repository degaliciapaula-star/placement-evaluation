import React from 'react';
import { RubricCriterion } from '../types';

interface CriterionCardProps {
  criterion: RubricCriterion;
  score: number;
  onScoreChange: (id: number, score: number) => void;
}

const CriterionCard: React.FC<CriterionCardProps> = ({ criterion, score, onScoreChange }) => {
  const getRange = (val: number) => {
    if (val === 0) return null;
    if (val <= 7) return 'Beginner';
    if (val <= 14) return 'Pre-Intermediate';
    return 'Intermediate';
  };

  const range = getRange(score);

  return (
    <div className={`p-8 rounded-3xl border-2 transition-all duration-300 ${
      score > 0 ? 'bg-white border-indigo-200 shadow-xl shadow-indigo-50/50' : 'bg-slate-50 border-slate-200 opacity-80'
    }`}>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-6">
        <div>
          <h3 className="text-xl font-black text-slate-900 flex items-center gap-3">
            <span className="text-indigo-600 font-mono text-sm bg-indigo-50 px-2 py-1 rounded">#{criterion.id}</span>
            {criterion.title}
          </h3>
          {range && (
            <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider mt-2 ${
              range === 'Beginner' ? 'bg-rose-100 text-rose-700' :
              range === 'Pre-Intermediate' ? 'bg-amber-100 text-amber-700' :
              'bg-emerald-100 text-emerald-700'
            }`}>
              {range}
            </span>
          )}
        </div>
        
        <div className="flex flex-wrap gap-1.5 p-1.5 bg-slate-100 rounded-2xl max-w-[450px]">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20].map((num) => (
            <button
              key={num}
              onClick={() => onScoreChange(criterion.id, num)}
              className={`w-9 h-9 rounded-xl font-black text-[11px] transition-all flex items-center justify-center ${
                score === num
                  ? 'bg-indigo-600 text-white scale-110 shadow-lg shadow-indigo-200'
                  : 'bg-white text-slate-400 hover:text-indigo-600 hover:shadow-sm'
              }`}
            >
              {num}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className={`p-4 rounded-2xl border text-[11px] leading-relaxed transition-all ${score >= 1 && score <= 7 ? 'bg-rose-50 border-rose-100 text-rose-900 font-medium' : 'bg-white border-slate-100 text-slate-400 opacity-60'}`}>
          <p className="font-black uppercase tracking-widest mb-2 text-[9px] text-rose-600/50">Beginner (1-7)</p>
          <p>{criterion.beginnerDesc}</p>
        </div>
        <div className={`p-4 rounded-2xl border text-[11px] leading-relaxed transition-all ${score >= 8 && score <= 14 ? 'bg-amber-50 border-amber-100 text-amber-900 font-medium' : 'bg-white border-slate-100 text-slate-400 opacity-60'}`}>
          <p className="font-black uppercase tracking-widest mb-2 text-[9px] text-amber-600/50">Basic/General (8-14)</p>
          <p>{criterion.preInterDesc}</p>
        </div>
        <div className={`p-4 rounded-2xl border text-[11px] leading-relaxed transition-all ${score >= 15 && score <= 20 ? 'bg-emerald-50 border-emerald-100 text-emerald-900 font-medium' : 'bg-white border-slate-100 text-slate-400 opacity-60'}`}>
          <p className="font-black uppercase tracking-widest mb-2 text-[9px] text-emerald-600/50">Advanced (15-20)</p>
          <p>{criterion.interDesc}</p>
        </div>
      </div>
    </div>
  );
};

export default CriterionCard;
