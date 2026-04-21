import React from 'react';

const InterviewGuide: React.FC = () => {
  const prompts = [
    {
      title: "The Warm-Up",
      text: "Please introduce yourself. What is a typical day at work or home like for you?"
    },
    {
      title: "The Narrative",
      text: "Tell me about a memorable trip you took. What was the best part of that experience?"
    },
    {
      title: "The Opinion",
      text: "In your opinion, what is the most important skill for a person to have in 2026? Why?"
    }
  ];

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-white border border-indigo-100 rounded-3xl p-8 shadow-sm mb-12">
      <div className="flex items-center gap-4 mb-6">
        <div className="bg-indigo-600 text-white p-3 rounded-2xl shadow-lg shadow-indigo-100">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
        </div>
        <div>
          <h2 className="text-2xl font-black text-indigo-900 tracking-tight">Interview Guide</h2>
          <p className="text-indigo-600/60 text-sm font-bold uppercase tracking-widest">Recommended Prompts</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {prompts.map((prompt, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl border border-indigo-50 hover:border-indigo-200 transition-all hover:shadow-md group">
            <h3 className="font-bold text-indigo-700 mb-3 flex items-center gap-2">
              <span className="bg-indigo-50 text-indigo-600 h-7 w-7 rounded-full flex items-center justify-center text-xs group-hover:bg-indigo-600 group-hover:text-white transition-colors">{idx + 1}</span>
              {prompt.title}
            </h3>
            <p className="text-slate-600 italic leading-relaxed text-sm">"{prompt.text}"</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InterviewGuide;
