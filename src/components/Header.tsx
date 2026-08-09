import React from 'react';
import { Volume2, VolumeX, History, FlaskConical, Calculator as CalcIcon, Sun, Moon } from 'lucide-react';
import { CalcMode } from '../types';

interface HeaderProps {
  mode: CalcMode;
  setMode: (mode: CalcMode) => void;
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
  showHistory: boolean;
  setShowHistory: (show: boolean) => void;
  isDark: boolean;
  setIsDark: (isDark: boolean) => void;
  historyCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  mode,
  setMode,
  soundEnabled,
  setSoundEnabled,
  showHistory,
  setShowHistory,
  isDark,
  setIsDark,
  historyCount,
}) => {
  return (
    <header className="flex items-center justify-between pb-4 border-b border-zinc-200 dark:border-zinc-800 transition-colors">
      <div className="flex items-center gap-2">
        <div className="p-2 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
          <CalcIcon className="w-5 h-5" />
        </div>
        <h1 className="font-semibold text-lg text-zinc-800 dark:text-zinc-100 tracking-tight">
          Calculator
        </h1>
      </div>

      <div className="flex items-center gap-1.5">
        {/* Scientific mode toggle */}
        <button
          onClick={() => setMode(mode === 'standard' ? 'scientific' : 'standard')}
          className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
            mode === 'scientific'
              ? 'bg-amber-500 text-white shadow-sm'
              : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800'
          }`}
          title="Toggle Scientific Mode"
        >
          <FlaskConical className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">{mode === 'scientific' ? 'Sci' : 'Std'}</span>
        </button>

        {/* Sound toggle */}
        <button
          onClick={() => setSoundEnabled(!soundEnabled)}
          className={`p-2 rounded-lg text-xs font-medium transition-all ${
            soundEnabled
              ? 'text-amber-600 dark:text-amber-400 bg-amber-500/10'
              : 'text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800'
          }`}
          title={soundEnabled ? 'Mute Keypress Sounds' : 'Enable Keypress Sounds'}
        >
          {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
        </button>

        {/* Theme toggle */}
        <button
          onClick={() => setIsDark(!isDark)}
          className="p-2 rounded-lg text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all"
          title={isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
        >
          {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        {/* History drawer toggle */}
        <button
          onClick={() => setShowHistory(!showHistory)}
          className={`relative p-2 rounded-lg transition-all ${
            showHistory
              ? 'bg-amber-500 text-white shadow-sm'
              : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800'
          }`}
          title="View History"
        >
          <History className="w-4 h-4" />
          {historyCount > 0 && !showHistory && (
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber-500 text-white text-[10px] font-bold flex items-center justify-center">
              {historyCount > 9 ? '9+' : historyCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
};
