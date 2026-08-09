import { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { Display } from './components/Display';
import { Keypad } from './components/Keypad';
import { HistoryDrawer } from './components/HistoryDrawer';
import { HistoryItem, CalcMode, Operation } from './types';
import { calculate, formatDisplayNumber, triggerAudioFeedback } from './utils/calculator';

export default function App() {
  const [displayValue, setDisplayValue] = useState<string>('0');
  const [previousValue, setPreviousValue] = useState<string | null>(null);
  const [operation, setOperation] = useState<Operation>(null);
  const [expression, setExpression] = useState<string>('');
  const [waitingForOperand, setWaitingForOperand] = useState<boolean>(false);

  const [memoryValue, setMemoryValue] = useState<number>(0);
  const [mode, setMode] = useState<CalcMode>('standard');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [isDark, setIsDark] = useState<boolean>(true);
  const [showHistory, setShowHistory] = useState<boolean>(false);

  // Load history from localStorage
  const [history, setHistory] = useState<HistoryItem[]>(() => {
    try {
      const saved = localStorage.getItem('calc_history');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Save history to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('calc_history', JSON.stringify(history));
    } catch {
      // Ignore storage errors
    }
  }, [history]);

  // Sync dark mode class on root document
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const soundTrigger = useCallback(() => {
    triggerAudioFeedback(soundEnabled);
  }, [soundEnabled]);

  // Handle digit inputs
  const handleDigit = useCallback((digit: string) => {
    setDisplayValue((prev) => {
      if (waitingForOperand) {
        setWaitingForOperand(false);
        return digit === '.' ? '0.' : digit;
      }

      if (digit === '.') {
        if (prev.includes('.')) return prev;
        return prev + '.';
      }

      if (prev === '0') return digit;
      if (prev === '-0') return '-' + digit;

      // Limit length to 18 digits
      if (prev.replace('.', '').replace('-', '').length >= 18) return prev;

      return prev + digit;
    });
  }, [waitingForOperand]);

  // Handle operation selection
  const handleOperation = useCallback((op: Operation) => {
    if (op === null) return;

    if (previousValue !== null && !waitingForOperand && operation !== null) {
      const current = parseFloat(displayValue);
      const prev = parseFloat(previousValue);
      const result = calculate(prev, current, operation);

      if (isNaN(result)) {
        setDisplayValue('Error');
        setPreviousValue(null);
        setOperation(null);
        setExpression('');
        setWaitingForOperand(true);
        return;
      }

      const resStr = result.toString();
      setDisplayValue(resStr);
      setPreviousValue(resStr);
      setExpression(`${formatDisplayNumber(resStr)} ${op}`);
    } else {
      setPreviousValue(displayValue);
      setExpression(`${formatDisplayNumber(displayValue)} ${op}`);
    }

    setOperation(op);
    setWaitingForOperand(true);
  }, [displayValue, previousValue, operation, waitingForOperand]);

  // Handle equal calculation
  const handleEquals = useCallback(() => {
    if (previousValue === null || operation === null) return;

    const current = parseFloat(displayValue);
    const prev = parseFloat(previousValue);
    const result = calculate(prev, current, operation);

    if (isNaN(result)) {
      setDisplayValue('Error');
      setPreviousValue(null);
      setOperation(null);
      setExpression('');
      setWaitingForOperand(true);
      return;
    }

    const resStr = result.toString();
    const fullExpr = `${formatDisplayNumber(previousValue)} ${operation} ${formatDisplayNumber(displayValue)}`;

    setExpression(`${fullExpr} =`);
    setDisplayValue(resStr);

    // Save to history
    const newItem: HistoryItem = {
      id: Date.now().toString(),
      expression: fullExpr,
      result: resStr,
      timestamp: new Date(),
    };
    setHistory((prevHistory) => [newItem, ...prevHistory.slice(0, 49)]);

    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(true);
  }, [previousValue, displayValue, operation]);

  // Handle Clear / All Clear
  const handleClear = useCallback(() => {
    if (displayValue !== '0' && !waitingForOperand && previousValue !== null) {
      // Soft clear: clear entry
      setDisplayValue('0');
    } else {
      // All clear
      setDisplayValue('0');
      setPreviousValue(null);
      setOperation(null);
      setExpression('');
      setWaitingForOperand(false);
    }
  }, [displayValue, waitingForOperand, previousValue]);

  // Toggle plus/minus sign
  const handleToggleSign = useCallback(() => {
    setDisplayValue((prev) => {
      if (prev === '0' || prev === 'Error') return prev;
      if (prev.startsWith('-')) return prev.slice(1);
      return '-' + prev;
    });
  }, []);

  // Percentage logic
  const handlePercent = useCallback(() => {
    const val = parseFloat(displayValue);
    if (isNaN(val)) return;

    if (previousValue !== null && operation !== null) {
      // Calculate percentage of previous value (e.g. 100 + 10% -> 100 + 10)
      const prev = parseFloat(previousValue);
      const percentVal = (prev * val) / 100;
      setDisplayValue(percentVal.toString());
    } else {
      setDisplayValue((val / 100).toString());
    }
  }, [displayValue, previousValue, operation]);

  // Backspace logic
  const handleBackspace = useCallback(() => {
    if (waitingForOperand || displayValue === 'Error') return;

    setDisplayValue((prev) => {
      if (prev.length === 1 || (prev.length === 2 && prev.startsWith('-'))) {
        return '0';
      }
      return prev.slice(0, -1);
    });
  }, [waitingForOperand, displayValue]);

  // Scientific functions
  const handleSciFunction = useCallback((fn: string) => {
    const val = parseFloat(displayValue);
    if (isNaN(val) && fn !== 'pi' && fn !== 'e') return;

    let res = 0;
    let exprLabel = '';

    switch (fn) {
      case 'sin':
        res = Math.sin((val * Math.PI) / 180);
        exprLabel = `sin(${displayValue})`;
        break;
      case 'cos':
        res = Math.cos((val * Math.PI) / 180);
        exprLabel = `cos(${displayValue})`;
        break;
      case 'tan':
        res = Math.tan((val * Math.PI) / 180);
        exprLabel = `tan(${displayValue})`;
        break;
      case 'sqr':
        res = val * val;
        exprLabel = `sqr(${displayValue})`;
        break;
      case 'sqrt':
        if (val < 0) {
          setDisplayValue('Error');
          return;
        }
        res = Math.sqrt(val);
        exprLabel = `√(${displayValue})`;
        break;
      case 'reciprocal':
        if (val === 0) {
          setDisplayValue('Error');
          return;
        }
        res = 1 / val;
        exprLabel = `1/(${displayValue})`;
        break;
      case 'pi':
        res = Math.PI;
        exprLabel = 'π';
        break;
      case 'e':
        res = Math.E;
        exprLabel = 'e';
        break;
    }

    // Rounding fix
    const fixedRes = Number(Math.round(Number(res + 'e12')) + 'e-12').toString();
    setDisplayValue(fixedRes);
    setExpression(`${exprLabel} =`);
    setWaitingForOperand(true);
  }, [displayValue]);

  // Memory functions
  const handleMemoryClear = () => setMemoryValue(0);
  const handleMemoryRecall = () => {
    setDisplayValue(memoryValue.toString());
    setWaitingForOperand(true);
  };
  const handleMemoryAdd = () => {
    const val = parseFloat(displayValue);
    if (!isNaN(val)) setMemoryValue((prev) => prev + val);
  };
  const handleMemorySubtract = () => {
    const val = parseFloat(displayValue);
    if (!isNaN(val)) setMemoryValue((prev) => prev - val);
  };

  // Keyboard shortcut listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't capture keyboard shortcuts if user is typing in an input field
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) return;

      soundTrigger();

      if (e.key >= '0' && e.key <= '9') {
        handleDigit(e.key);
      } else if (e.key === '.') {
        handleDigit('.');
      } else if (e.key === '+') {
        handleOperation('+');
      } else if (e.key === '-') {
        handleOperation('-');
      } else if (e.key === '*') {
        handleOperation('×');
      } else if (e.key === '/') {
        e.preventDefault();
        handleOperation('÷');
      } else if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        handleEquals();
      } else if (e.key === 'Backspace') {
        handleBackspace();
      } else if (e.key === 'Escape' || e.key.toLowerCase() === 'c') {
        handleClear();
      } else if (e.key === '%') {
        handlePercent();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    handleDigit,
    handleOperation,
    handleEquals,
    handleBackspace,
    handleClear,
    handlePercent,
    soundTrigger,
  ]);

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex items-center justify-center p-3 sm:p-6 transition-colors font-sans select-none">
      <div className="relative w-full max-w-md bg-white dark:bg-slate-900/90 backdrop-blur-xl border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-6 shadow-2xl shadow-slate-300/40 dark:shadow-black/60 overflow-hidden transition-all">
        {/* Top Header */}
        <Header
          mode={mode}
          setMode={setMode}
          soundEnabled={soundEnabled}
          setSoundEnabled={setSoundEnabled}
          showHistory={showHistory}
          setShowHistory={setShowHistory}
          isDark={isDark}
          setIsDark={setIsDark}
          historyCount={history.length}
        />

        {/* Display Panel */}
        <Display
          expression={expression}
          displayValue={displayValue}
          memoryValue={memoryValue}
          onMemoryClear={handleMemoryClear}
          onMemoryRecall={handleMemoryRecall}
          onMemoryAdd={handleMemoryAdd}
          onMemorySubtract={handleMemorySubtract}
        />

        {/* Keypad */}
        <Keypad
          mode={mode}
          activeOp={operation}
          isClear={displayValue === '0' && previousValue === null}
          onDigit={handleDigit}
          onOperation={handleOperation}
          onEquals={handleEquals}
          onClear={handleClear}
          onToggleSign={handleToggleSign}
          onPercent={handlePercent}
          onBackspace={handleBackspace}
          onSciFunction={handleSciFunction}
          onSoundTrigger={soundTrigger}
        />

        {/* History Overlay Drawer */}
        <HistoryDrawer
          isOpen={showHistory}
          onClose={() => setShowHistory(false)}
          history={history}
          onSelectHistory={(item) => {
            setDisplayValue(item.result);
            setExpression(item.expression + ' =');
            setWaitingForOperand(true);
          }}
          onClearHistory={() => setHistory([])}
        />
      </div>
    </div>
  );
}
