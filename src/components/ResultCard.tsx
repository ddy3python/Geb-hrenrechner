import React, { useState } from 'react';
import { Copy, Check, Sparkles, TrendingUp, HelpCircle } from 'lucide-react';
import { formatEuro } from '../data/feeRules';
import { AppMode, Language } from '../types';
import { translations } from '../i18n/translations';

interface ResultCardProps {
  mode: AppMode;
  language?: Language;
  mainTitle: string;
  mainAmount: number;
  subTitle?: string;
  feeAmount: number;
  effectiveRate?: number;
  leftBreakdownLabel: string;
  leftBreakdownValue: number;
  rightBreakdownLabel: string;
  rightBreakdownValue: number;
  noteText?: string;
  isZeroFee?: boolean;
}

export const ResultCard: React.FC<ResultCardProps> = ({
  mode,
  language = 'de',
  mainTitle,
  mainAmount,
  subTitle,
  feeAmount,
  effectiveRate,
  leftBreakdownLabel,
  leftBreakdownValue,
  rightBreakdownLabel,
  rightBreakdownValue,
  noteText,
  isZeroFee = false,
}) => {
  const [copied, setCopied] = useState(false);
  const t = translations[language] || translations.de;

  const handleCopy = () => {
    const textToCopy = `${mainTitle}: ${formatEuro(mainAmount)} | Gebühr: ${formatEuro(feeAmount)}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getThemeStyles = () => {
    switch (mode) {
      case 'paypal':
        return {
          cardBg: 'bg-white text-slate-900 border-slate-200/90 shadow-xl shadow-slate-200/60',
          accentBadge: 'bg-blue-50 text-blue-700 border-blue-200',
          numberColor: 'text-slate-900',
          feePill: 'bg-slate-50 text-slate-800 border-slate-200',
          feeAmountColor: 'text-red-500',
          pillBg: 'bg-slate-50 border-slate-200/80 text-slate-800',
          copyBtn: 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200',
        };
      case 'kleinanzeigen':
        return {
          cardBg: 'bg-white text-slate-900 border-emerald-200/90 shadow-xl shadow-emerald-100/60',
          accentBadge: 'bg-emerald-50 text-emerald-800 border-emerald-200',
          numberColor: 'text-emerald-950',
          feePill: 'bg-emerald-50 text-emerald-900 border-emerald-200',
          feeAmountColor: 'text-red-500',
          pillBg: 'bg-slate-50 border-slate-200/80 text-slate-800',
          copyBtn: 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border-emerald-200',
        };
      case 'ebay':
        return {
          cardBg: 'bg-white text-slate-900 border-rose-200/90 shadow-xl shadow-rose-100/60',
          accentBadge: 'bg-rose-50 text-rose-800 border-rose-200',
          numberColor: 'text-slate-900',
          feePill: 'bg-rose-50 text-rose-900 border-rose-200',
          feeAmountColor: 'text-red-500',
          pillBg: 'bg-slate-50 border-slate-200/80 text-slate-800',
          copyBtn: 'bg-rose-50 hover:bg-rose-100 text-rose-800 border-rose-200',
        };
    }
  };

  const theme = getThemeStyles();

  return (
    <div className={`p-3 sm:p-4 rounded-2xl border relative transition-all duration-300 ${theme.cardBg}`}>
      {/* Header Row */}
      <div className="flex items-start justify-between gap-2 mb-0.5">
        <div>
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              {mainTitle}
            </span>
            {isZeroFee && (
              <span className="text-[9px] bg-emerald-100 text-emerald-800 border border-emerald-200 px-1.5 py-0.2 rounded-full font-bold">
                0 € ({t.feeFreeBadge})
              </span>
            )}
          </div>
          {subTitle && <p className="text-[10px] text-slate-500 font-medium">{subTitle}</p>}
        </div>

        {/* Copy Button */}
        <button
          onClick={handleCopy}
          className={`px-2 py-0.5 rounded-lg text-[11px] font-semibold flex items-center gap-1 border transition-all active:scale-95 ${theme.copyBtn}`}
          title={t.copyBtn}
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 text-emerald-600" />
              <span className="text-emerald-700 font-bold text-[10px]">{t.copiedBtn}</span>
            </>
          ) : (
            <>
              <Copy className="w-3 h-3 text-slate-500" />
              <span>{t.copyBtn}</span>
            </>
          )}
        </button>
      </div>

      {/* Main Hero Number */}
      <div className="my-1.5 flex items-baseline justify-between gap-2">
        <div className={`text-3xl sm:text-4xl font-black tracking-tight tabular-nums ${theme.numberColor}`}>
          {formatEuro(mainAmount)}
        </div>

        {/* Fee Indicator Pill */}
        <div className={`px-2.5 py-1 rounded-xl border text-right shrink-0 ${theme.feePill}`}>
          <div className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">{t.paypalFee}</div>
          <div className={`text-xs font-bold leading-tight ${theme.feeAmountColor}`}>
            -{formatEuro(feeAmount)}
            {effectiveRate !== undefined && effectiveRate > 0 && (
              <span className="text-[9px] font-medium text-slate-500 ml-0.5">
                ({effectiveRate.toFixed(1)}%)
              </span>
            )}
          </div>
        </div>
      </div>

      {/* 2-Column Breakdown Metrics */}
      <div className="grid grid-cols-2 gap-2 mt-2 pt-2 border-t border-slate-100 text-xs">
        <div className={`p-2 rounded-xl border ${theme.pillBg}`}>
          <div className="text-[9px] text-slate-400 font-bold uppercase tracking-wider truncate">{leftBreakdownLabel}</div>
          <div className="text-xs sm:text-sm font-bold mt-0.5 tabular-nums text-slate-900">{formatEuro(leftBreakdownValue)}</div>
        </div>

        <div className={`p-2 rounded-xl border ${theme.pillBg}`}>
          <div className="text-[9px] text-slate-400 font-bold uppercase tracking-wider truncate">{rightBreakdownLabel}</div>
          <div className="text-xs sm:text-sm font-bold mt-0.5 tabular-nums text-slate-900">{formatEuro(rightBreakdownValue)}</div>
        </div>
      </div>

      {/* Optional Note / Explanation Footer */}
      {noteText && (
        <div className="mt-2 text-[9px] text-slate-600 font-medium flex items-center gap-1.5 bg-slate-50 p-1.5 rounded-lg border border-slate-200/80">
          <HelpCircle className="w-3 h-3 text-slate-400 shrink-0" />
          <span className="truncate">{noteText}</span>
        </div>
      )}
    </div>
  );
};
