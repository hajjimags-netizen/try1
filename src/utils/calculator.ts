import { Operation } from '../types';

/**
 * Format a number string for presentation with localized commas
 */
export function formatDisplayNumber(value: string): string {
  if (!value) return '0';
  if (value === 'Error' || value === 'Infinity' || value === '-Infinity' || value === 'NaN') {
    return value;
  }

  // Handle trailing decimal point or zeros after decimal during typing
  const parts = value.split('.');
  const integerPart = parts[0];
  const decimalPart = parts.length > 1 ? parts[1] : null;

  // Format integer part with commas
  const formattedInteger = new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 0,
  }).format(BigInt(integerPart === '' || integerPart === '-' ? '0' : integerPart));

  let result = integerPart === '-' && formattedInteger === '0' ? '-0' : formattedInteger;
  
  if (parts[0] === '' && value.startsWith('-')) {
    result = '-' + result;
  }

  if (decimalPart !== null) {
    return `${result}.${decimalPart}`;
  }

  return result;
}

/**
 * Perform precise arithmetic evaluation avoiding common floating point glitches
 */
export function calculate(a: number, b: number, op: Operation): number {
  let res = 0;
  switch (op) {
    case '+':
      res = a + b;
      break;
    case '-':
      res = a - b;
      break;
    case '×':
      res = a * b;
      break;
    case '÷':
      if (b === 0) return NaN;
      res = a / b;
      break;
    case '^':
      res = Math.pow(a, b);
      break;
    default:
      return b;
  }

  // Fix floating point precision precision (e.g. 0.1 + 0.2)
  return Number(Math.round(Number(res + 'e12')) + 'e-12');
}

/**
 * Web Audio API audio click for haptic tactile feedback
 */
let audioCtx: AudioContext | null = null;

export function triggerAudioFeedback(soundEnabled: boolean) {
  if (!soundEnabled) return;
  try {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    if (!audioCtx) return;

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(800, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(200, audioCtx.currentTime + 0.03);

    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.03);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + 0.03);
  } catch {
    // Ignore audio errors on unsupported browsers
  }
}
