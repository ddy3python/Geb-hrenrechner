import React from 'react';
import { Delete } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../i18n/translations';

interface QuickPresetsProps {
  onAdd: (amount: number) => void;
  onClear: () => void;
  currentValue: number;
  language?: Language;
}

export const QuickPresets: React.FC<QuickPresetsProps> = ({ onAdd, onClear, currentValue, language = 'de' }) => {
  const presets = [5, 10, 20, 50, 100];
  const t = translations[language] || translations.de;

  return (
    <div className="flex items-center gap-1.5 overflow-x-auto py-1 no-scrollbar">
      {presets.map((val) => (
        <button
          key={val}
          type="button"
          onClick={() => onAdd(val)}
          className="px-3 py-1.5 text-xs font-bold rounded-xl bg-slate-100 hover:bg-slate-200 active:scale-95 transition-all text-slate-700 border border-slate-200/80 shrink-0"
        >
          +{val} €
        </button>
      ))}

      {currentValue > 0 && (
        <button
          type="button"
          onClick={onClear}
          className="px-3 py-1.5 text-xs font-bold rounded-xl bg-red-50 hover:bg-red-100 active:scale-95 transition-all text-red-600 border border-red-200 shrink-0 flex items-center gap-1 ml-auto"
        >
          <Delete className="w-3.5 h-3.5" />
          <span>{t.clearBtn}</span>
        </button>
      )}
    </div>
  );
};
