import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { formatDisplayNumber } from '../utils/calculator';

interface DisplayProps {
  expression: string;
  displayValue: string;
  memoryValue: number;
  onMemoryClear: () => void;
  onMemoryRecall: () => void;
  onMemoryAdd: () => void;
  onMemorySubtract: () => void;
}

export const Display: React.FC<DisplayProps> = ({
  expression,
  displayValue,
  memoryValue,
  onMemoryClear,
  onMemoryRecall,
  onMemoryAdd,
  onMemorySubtract,
}) => {
  const [copied, setCopied] = useState(false);

  const formattedValue = formatDisplayNumber(displayValue);

  // Auto-scaling font size for long numbers
  const getFontSizeClass = (text: string) => {
    const len = text.length;
    if (len > 18) return 'text-xl sm:text-2xl';
    if (len > 13) return 'text-2xl sm:text-3xl';
    if (len > 9) return 'text-3xl sm:text-4xl';
    return 'text-4xl sm:text-5xl';
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(displayValue);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="flex flex-col justify-between p-4 sm:p-5 my-3 rounded-2xl bg-zinc-100 dark:bg-zinc-900/90 border border-zinc-200/80 dark:border-zinc-800 shadow-inner min-h-[140px] sm:min-h-[160px] transition-all">
      {/* Top Bar: Memory & Expression */}
      <div className="flex items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400 font-mono">
        <div className="flex items-center gap-1.5">
          {memoryValue !== 0 && (
            <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-600 dark:text-amber-400 font-bold text-[10px]">
              M: {formatDisplayNumber(memoryValue.toString())}
            </span>
          )}
        </div>
        <div className="truncate text-right max-w-[280px] sm:max-w-[340px] tracking-wide text-zinc-400 dark:text-zinc-500 h-5">
          {expression}
        </div>
      </div>

      {/* Main Display Value */}
      <div className="flex items-end justify-between gap-2 my-2 overflow-hidden">
        <button
          onClick={handleCopy}
          className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 hover:bg-zinc-200/50 dark:hover:bg-zinc-800 transition-all flex-shrink-0"
          title="Copy result"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
        </button>

        <div className={`font-mono font-medium tracking-tight text-right text-zinc-900 dark:text-zinc-50 truncate transition-all ${getFontSizeClass(formattedValue)}`}>
          {formattedValue}
        </div>
      </div>

      {/* Memory Bar Actions */}
      <div className="flex items-center justify-end gap-1 pt-2 border-t border-zinc-200/50 dark:border-zinc-800/60 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
        <button
          onClick={onMemoryClear}
          disabled={memoryValue === 0}
          className="px-2 py-0.5 rounded hover:bg-zinc-200 dark:hover:bg-zinc-800 disabled:opacity-40 disabled:hover:bg-transparent transition-all"
        >
          MC
        </button>
        <button
          onClick={onMemoryRecall}
          disabled={memoryValue === 0}
          className="px-2 py-0.5 rounded hover:bg-zinc-200 dark:hover:bg-zinc-800 disabled:opacity-40 disabled:hover:bg-transparent transition-all"
        >
          MR
        </button>
        <button
          onClick={onMemoryAdd}
          className="px-2 py-0.5 rounded hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-all"
        >
          M+
        </button>
        <button
          onClick={onMemorySubtract}
          className="px-2 py-0.5 rounded hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-all"
        >
          M-
        </button>
      </div>
    </div>
  );
};
