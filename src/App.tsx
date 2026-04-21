import React from 'react';
import PlacementEvaluation from './components/PlacementEvaluation';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <PlacementEvaluation />
      </div>
      <footer className="text-center py-12 text-slate-400 text-sm font-medium">
        <p>© 2026 Educational Proficiency Assessment Tool</p>
      </footer>
    </div>
  );
};

export default App;
