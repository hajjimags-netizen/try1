import React from 'react';
import { motion } from 'motion/react';
import { Delete, Divide, X as Multiply, Minus, Plus, Equal, Percent } from 'lucide-react';
import { CalcMode, Operation } from '../types';

interface KeypadProps {
  mode: CalcMode;
  activeOp: Operation;
  isClear: boolean; // True if AC, False if C
  onDigit: (digit: string) => void;
  onOperation: (op: Operation) => void;
  onEquals: () => void;
  onClear: () => void;
  onToggleSign: () => void;
  onPercent: () => void;
  onBackspace: () => void;
  onSciFunction: (fn: string) => void;
  onSoundTrigger: () => void;
}

export const Keypad: React.FC<KeypadProps> = ({
  mode,
  activeOp,
  isClear,
  onDigit,
  onOperation,
  onEquals,
  onClear,
  onToggleSign,
  onPercent,
  onBackspace,
  onSciFunction,
  onSoundTrigger,
}) => {
  const handleClick = (action: () => void) => {
    onSoundTrigger();
    action();
  };

  const buttonBaseClass =
    'relative flex items-center justify-center rounded-xl font-bold text-base sm:text-lg transition-all select-none shadow-sm active:scale-95 touch-manipulation focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500';

  const sciButtonClass =
    `${buttonBaseClass} h-10 text-xs sm:text-sm bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700`;

  const funcButtonClass =
    `${buttonBaseClass} h-14 sm:h-16 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 font-bold`;

  const digitButtonClass =
    `${buttonBaseClass} h-14 sm:h-16 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 hover:border-slate-300 dark:hover:bg-slate-800 font-bold shadow-sm`;

  const getOpButtonClass = (op: Operation) =>
    `${buttonBaseClass} h-14 sm:h-16 font-bold ${
      activeOp === op
        ? 'bg-indigo-700 text-white ring-2 ring-indigo-400'
        : 'bg-indigo-600 text-white hover:bg-indigo-700'
    }`;

  return (
    <div className="flex flex-col gap-2.5 sm:gap-3">
      {/* Scientific Keys Row if scientific mode is active */}
      {mode === 'scientific' && (
        <div className="grid grid-cols-4 sm:grid-cols-5 gap-2 pb-2 border-b border-slate-200/60 dark:border-slate-800/60">
          <button
            onClick={() => handleClick(() => onSciFunction('sin'))}
            className={sciButtonClass}
          >
            sin
          </button>
          <button
            onClick={() => handleClick(() => onSciFunction('cos'))}
            className={sciButtonClass}
          >
            cos
          </button>
          <button
            onClick={() => handleClick(() => onSciFunction('tan'))}
            className={sciButtonClass}
          >
            tan
          </button>
          <button
            onClick={() => handleClick(() => onSciFunction('sqr'))}
            className={sciButtonClass}
          >
            x²
          </button>

          <button
            onClick={() => handleClick(() => onSciFunction('sqrt'))}
            className={sciButtonClass}
          >
            √x
          </button>
          <button
            onClick={() => handleClick(() => onSciFunction('reciprocal'))}
            className={sciButtonClass}
          >
            1/x
          </button>
          <button
            onClick={() => handleClick(() => onOperation('^'))}
            className={`${buttonBaseClass} h-10 text-xs sm:text-sm ${
              activeOp === '^'
                ? 'bg-indigo-700 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            x^y
          </button>
          <button
            onClick={() => handleClick(() => onSciFunction('pi'))}
            className={sciButtonClass}
          >
            π
          </button>
          <button
            onClick={() => handleClick(() => onSciFunction('e'))}
            className={`${sciButtonClass} col-span-2 sm:col-span-1`}
          >
            e
          </button>
        </div>
      )}

      {/* Main Calculator Grid */}
      <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
        {/* Row 1 */}
        <motion.button
          whileTap={{ scale: 0.94 }}
          onClick={() => handleClick(onClear)}
          className={`${buttonBaseClass} h-14 sm:h-16 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 font-bold`}
        >
          {isClear ? 'AC' : 'C'}
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.94 }}
          onClick={() => handleClick(onToggleSign)}
          className={funcButtonClass}
        >
          +/-
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.94 }}
          onClick={() => handleClick(onPercent)}
          className={funcButtonClass}
        >
          <Percent className="w-5 h-5" />
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.94 }}
          onClick={() => handleClick(() => onOperation('÷'))}
          className={getOpButtonClass('÷')}
        >
          <Divide className="w-6 h-6" />
        </motion.button>

        {/* Row 2 */}
        <motion.button
          whileTap={{ scale: 0.94 }}
          onClick={() => handleClick(() => onDigit('7'))}
          className={digitButtonClass}
        >
          7
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.94 }}
          onClick={() => handleClick(() => onDigit('8'))}
          className={digitButtonClass}
        >
          8
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.94 }}
          onClick={() => handleClick(() => onDigit('9'))}
          className={digitButtonClass}
        >
          9
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.94 }}
          onClick={() => handleClick(() => onOperation('×'))}
          className={getOpButtonClass('×')}
        >
          <Multiply className="w-6 h-6" />
        </motion.button>

        {/* Row 3 */}
        <motion.button
          whileTap={{ scale: 0.94 }}
          onClick={() => handleClick(() => onDigit('4'))}
          className={digitButtonClass}
        >
          4
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.94 }}
          onClick={() => handleClick(() => onDigit('5'))}
          className={digitButtonClass}
        >
          5
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.94 }}
          onClick={() => handleClick(() => onDigit('6'))}
          className={digitButtonClass}
        >
          6
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.94 }}
          onClick={() => handleClick(() => onOperation('-'))}
          className={getOpButtonClass('-')}
        >
          <Minus className="w-6 h-6" />
        </motion.button>

        {/* Row 4 */}
        <motion.button
          whileTap={{ scale: 0.94 }}
          onClick={() => handleClick(() => onDigit('1'))}
          className={digitButtonClass}
        >
          1
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.94 }}
          onClick={() => handleClick(() => onDigit('2'))}
          className={digitButtonClass}
        >
          2
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.94 }}
          onClick={() => handleClick(() => onDigit('3'))}
          className={digitButtonClass}
        >
          3
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.94 }}
          onClick={() => handleClick(() => onOperation('+'))}
          className={getOpButtonClass('+')}
        >
          <Plus className="w-6 h-6" />
        </motion.button>

        {/* Row 5 */}
        <motion.button
          whileTap={{ scale: 0.94 }}
          onClick={() => handleClick(() => onDigit('0'))}
          className={digitButtonClass}
        >
          0
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.94 }}
          onClick={() => handleClick(() => onDigit('.'))}
          className={digitButtonClass}
        >
          .
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.94 }}
          onClick={() => handleClick(onBackspace)}
          className={funcButtonClass}
          title="Backspace"
        >
          <Delete className="w-5 h-5" />
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.94 }}
          onClick={() => handleClick(onEquals)}
          className={`${buttonBaseClass} h-14 sm:h-16 bg-gradient-to-r from-orange-500 to-amber-600 text-white hover:from-orange-600 hover:to-amber-700 shadow-md shadow-orange-500/20 font-bold`}
        >
          <Equal className="w-6 h-6" />
        </motion.button>
      </div>
    </div>
  );
};
