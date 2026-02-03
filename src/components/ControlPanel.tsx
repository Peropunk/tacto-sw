import React from 'react';
import { Play, RotateCcw } from 'lucide-react';

interface ControlPanelProps {
  onRun: () => void;
  onReset: () => void;
  isRunning: boolean;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({ onRun, onReset, isRunning }) => {
  return (
    <div className="absolute top-4 right-4 flex gap-4 z-50">
      <button 
        onClick={onReset}
        disabled={isRunning}
        className="flex items-center gap-2 bg-gray-200 text-gray-700 hover:bg-gray-300 disabled:opacity-50 px-6 py-3 rounded-xl shadow-sm transition-all"
      >
        <RotateCcw size={24} />
        <span className="font-bold">Reset</span>
      </button>
      
      <button 
        onClick={onRun}
        disabled={isRunning}
        className="flex items-center gap-2 bg-green-500 text-white hover:bg-green-600 disabled:bg-green-400 px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all font-bold text-lg active:transform active:scale-95"
      >
        <Play size={32} fill="currentColor" />
        <span>{isRunning ? 'Running...' : 'Run Tacto'}</span>
      </button>
    </div>
  );
};
