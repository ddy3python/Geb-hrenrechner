import React from 'react';
import { AppMode, Language } from '../types';
import { translations } from '../i18n/translations';
import { Settings, Table, Download, Tag, ShoppingBag, Globe } from 'lucide-react';

interface HeaderProps {
  currentMode: AppMode;
  language: Language;
  onModeChange: (mode: AppMode) => void;
  onLanguageChange: (lang: Language) => void;
  onOpenSettings: () => void;
  onOpenFeeTable: () => void;
  onOpenApkInstall: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentMode,
  language,
  onModeChange,
  onLanguageChange,
  onOpenSettings,
  onOpenFeeTable,
  onOpenApkInstall,
}) => {
  const t = translations[language] || translations.de;

  const getTabActiveClass = (mode: AppMode) => {
    if (currentMode !== mode) return 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60 font-semibold';
    
    switch (mode) {
      case 'paypal':
        return 'bg-blue-600 text-white font-bold shadow-md shadow-blue-500/20';
      case 'kleinanzeigen':
        return 'bg-emerald-600 text-white font-bold shadow-md shadow-emerald-500/20';
      case 'ebay':
        return 'bg-rose-600 text-white font-bold shadow-md shadow-rose-500/20';
    }
  };

  const getLogoBg = () => {
    switch (currentMode) {
      case 'paypal':
        return 'bg-blue-600 shadow-blue-200 text-white';
      case 'kleinanzeigen':
        return 'bg-emerald-600 shadow-emerald-200 text-white';
      case 'ebay':
        return 'bg-rose-600 shadow-rose-200 text-white';
    }
  };

  const LANGUAGES: { code: Language; flag: string; label: string }[] = [
    { code: 'de', flag: '🇩🇪', label: 'DE' },
    { code: 'en', flag: '🇬🇧', label: 'EN' },
    { code: 'uk', flag: '🇺🇦', label: 'UA' },
  ];

  return (
    <header className="bg-white border border-slate-200 shadow-lg shadow-slate-200/50 rounded-2xl p-2.5 sm:p-3 mb-2.5 transition-all">
      <div className="flex items-center justify-between gap-2 mb-2">
        {/* Logo & App Title */}
        <div className="flex items-center gap-2">
          <div className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center shadow-md shrink-0 transition-colors ${getLogoBg()}`}>
            {currentMode === 'paypal' && (
              <span className="font-black italic text-lg tracking-tighter">PP</span>
            )}
            {currentMode === 'kleinanzeigen' && (
              <Tag className="w-4 h-4 text-white" />
            )}
            {currentMode === 'ebay' && (
              <ShoppingBag className="w-4 h-4 text-white" />
            )}
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h1 className="text-sm sm:text-base font-extrabold text-slate-800 tracking-tight leading-tight">
                Gebühren<span className={currentMode === 'paypal' ? 'text-blue-600' : currentMode === 'kleinanzeigen' ? 'text-emerald-600' : 'text-rose-600'}>Check</span>
              </h1>
              <span className="text-[9px] uppercase tracking-wider font-extrabold px-1.5 py-0.2 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
                {t.deBadge}
              </span>
            </div>
            <p className="text-[10px] text-slate-500 leading-none mt-0.5 font-medium">
              {currentMode === 'paypal' && t.paypalSub}
              {currentMode === 'kleinanzeigen' && t.kleinanzeigenSub}
              {currentMode === 'ebay' && t.ebaySub}
            </p>
          </div>
        </div>

        {/* Header Action Controls */}
        <div className="flex items-center gap-1.5 shrink-0">
          {/* Quick Language Toggle */}
          <div className="flex items-center bg-slate-100 p-0.5 rounded-xl border border-slate-200/80">
            {LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                onClick={() => onLanguageChange(lang.code)}
                title={lang.label}
                className={`text-[10px] font-black px-1.5 py-1 rounded-lg transition-all flex items-center gap-0.5 ${
                  language === lang.code
                    ? 'bg-white text-slate-900 shadow-sm border border-slate-200/80'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <span>{lang.flag}</span>
                <span className="hidden sm:inline">{lang.label}</span>
              </button>
            ))}
          </div>

          {/* Settings Icon Button */}
          <button
            onClick={onOpenSettings}
            title={t.settingsTitle}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 active:scale-95 transition-all text-slate-700 border border-slate-200/90 shadow-xs flex items-center justify-center cursor-pointer"
          >
            <Settings className="w-4 h-4 text-slate-700" />
          </button>
        </div>
      </div>

      {/* Secondary Quick Action Bar (Table & App) */}
      <div className="grid grid-cols-2 gap-1.5 mb-2.5 pt-1">
        <button
          onClick={onOpenFeeTable}
          title={t.tableBtn}
          className="py-1 px-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 active:scale-95 transition-all text-slate-700 flex items-center justify-center gap-1.5 text-xs font-extrabold border border-slate-200/80 shadow-xs"
        >
          <Table className="w-3.5 h-3.5 text-slate-600" />
          <span>{t.tableBtn}</span>
        </button>

        <button
          onClick={onOpenApkInstall}
          title={t.appBtn}
          className="py-1 px-2.5 rounded-xl bg-amber-50 hover:bg-amber-100/90 text-amber-900 active:scale-95 transition-all flex items-center justify-center gap-1.5 text-xs font-black border border-amber-200/90 shadow-xs"
        >
          <Download className="w-3.5 h-3.5 text-amber-600" />
          <span>{t.appBtn}</span>
        </button>
      </div>

      {/* Mode Switcher Navigation Pills */}
      <nav className="grid grid-cols-3 gap-1 bg-slate-100 p-0.5 rounded-xl border border-slate-200 text-xs">
        <button
          onClick={() => onModeChange('paypal')}
          className={`py-1.5 px-2 rounded-lg transition-all flex items-center justify-center gap-1 text-xs ${getTabActiveClass('paypal')}`}
        >
          <span className="font-black italic text-xs">P</span>
          <span className="truncate">{t.paypal}</span>
        </button>

        <button
          onClick={() => onModeChange('kleinanzeigen')}
          className={`py-1.5 px-2 rounded-lg transition-all flex items-center justify-center gap-1 text-xs ${getTabActiveClass('kleinanzeigen')}`}
        >
          <Tag className="w-3 h-3" />
          <span className="truncate">{t.kleinanzeigen}</span>
        </button>

        <button
          onClick={() => onModeChange('ebay')}
          className={`py-1.5 px-2 rounded-lg transition-all flex items-center justify-center gap-1 text-xs ${getTabActiveClass('ebay')}`}
        >
          <ShoppingBag className="w-3 h-3" />
          <span className="truncate">{t.ebay}</span>
        </button>
      </nav>
    </header>
  );
};
