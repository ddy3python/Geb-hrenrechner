import React from 'react';
import { CalculationDirection, AppMode, Language } from '../types';
import { translations } from '../i18n/translations';
import { ArrowDownLeft, ArrowUpRight, ArrowRightLeft } from 'lucide-react';

interface DirectionToggleProps {
  direction: CalculationDirection;
  onDirectionChange: (direction: CalculationDirection) => void;
  mode: AppMode;
  language?: Language;
  forwardLabel?: string;
  backwardLabel?: string;
  forwardSublabel?: string;
  backwardSublabel?: string;
}

export const DirectionToggle: React.FC<DirectionToggleProps> = ({
  direction,
  onDirectionChange,
  mode,
  language = 'de',
  forwardLabel,
  backwardLabel,
  forwardSublabel,
  backwardSublabel,
}) => {
  const t = translations[language] || translations.de;

  const defaultForwardLabel = forwardLabel || t.sellerMode;
  const defaultBackwardLabel = backwardLabel || t.buyerMode;
  const defaultForwardSublabel = forwardSublabel || t.sellerModeDesc;
  const defaultBackwardSublabel = backwardSublabel || t.buyerModeDesc;

  const getActiveStyles = () => {
    switch (mode) {
      case 'paypal':
        return {
          forwardActive: 'bg-blue-600 text-white shadow-md shadow-blue-500/20 font-bold',
          backwardActive: 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20 font-bold',
          badge: 'bg-blue-100 text-blue-800 border-blue-200',
        };
      case 'kleinanzeigen':
        return {
          forwardActive: 'bg-emerald-600 text-white shadow-md shadow-emerald-500/20 font-bold',
          backwardActive: 'bg-teal-600 text-white shadow-md shadow-teal-500/20 font-bold',
          badge: 'bg-emerald-100 text-emerald-800 border-emerald-200',
        };
      case 'ebay':
        return {
          forwardActive: 'bg-rose-600 text-white shadow-md shadow-rose-500/20 font-bold',
          backwardActive: 'bg-amber-600 text-white shadow-md shadow-amber-500/20 font-bold',
          badge: 'bg-rose-100 text-rose-800 border-rose-200',
        };
    }
  };

  const styles = getActiveStyles();

  return (
    <div className="w-full my-2">
      <div className="flex items-center justify-between mb-1 px-1">
        <label className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400 flex items-center gap-1">
          <ArrowRightLeft className="w-3 h-3 text-slate-400" />
          {direction === 'forward' ? t.sellerMode : t.buyerMode}
        </label>
        <span className={`text-[9px] px-2 py-0.5 rounded-full font-bold border ${styles.badge}`}>
          {direction === 'forward' ? 'FWD' : 'REV'}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-1 bg-slate-100 p-0.5 rounded-xl border border-slate-200 shadow-sm">
        <button
          type="button"
          onClick={() => onDirectionChange('forward')}
          className={`py-1.5 px-2 rounded-lg text-xs transition-all flex flex-col items-center justify-center text-center ${
            direction === 'forward'
              ? styles.forwardActive
              : 'bg-transparent text-slate-600 hover:text-slate-900 font-semibold'
          }`}
        >
          <div className="flex items-center gap-1 font-extrabold text-[11px]">
            <ArrowDownLeft className="w-3.5 h-3.5 shrink-0" />
            <span>{defaultForwardLabel}</span>
          </div>
          <span className={`text-[9px] mt-0.5 opacity-80 font-normal line-clamp-1`}>
            {defaultForwardSublabel}
          </span>
        </button>

        <button
          type="button"
          onClick={() => onDirectionChange('backward')}
          className={`py-1.5 px-2 rounded-lg text-xs transition-all flex flex-col items-center justify-center text-center ${
            direction === 'backward'
              ? styles.backwardActive
              : 'bg-transparent text-slate-600 hover:text-slate-900 font-semibold'
          }`}
        >
          <div className="flex items-center gap-1 font-extrabold text-[11px]">
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
            <span>{defaultBackwardLabel}</span>
          </div>
          <span className={`text-[9px] mt-0.5 opacity-80 font-normal line-clamp-1`}>
            {defaultBackwardSublabel}
          </span>
        </button>
      </div>
    </div>
  );
};
