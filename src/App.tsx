import React, { useState, useEffect } from 'react';
import { WifiOff, ShieldCheck } from 'lucide-react';
import { AppMode, Language, UserSettings } from './types';
import { DEFAULT_SETTINGS } from './data/feeRules';
import { translations } from './i18n/translations';
import { Header } from './components/Header';
import { PaypalCalculator } from './components/PaypalCalculator';
import { KleinanzeigenCalculator } from './components/KleinanzeigenCalculator';
import { EbayCalculator } from './components/EbayCalculator';
import { FeeTableModal } from './components/FeeTableModal';
import { SettingsModal } from './components/SettingsModal';
import { ApkInstallModal } from './components/ApkInstallModal';

const LOCAL_STORAGE_KEY = 'paypal_gebuehrenrechner_settings_v2';

export default function App() {
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const [settings, setSettings] = useState<UserSettings>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_SETTINGS, ...JSON.parse(saved) };
      }
    } catch (e) {
      console.warn('Failed to parse saved settings', e);
    }
    return DEFAULT_SETTINGS;
  });

  const language = settings.language || 'de';
  const t = translations[language] || translations.de;

  const [currentMode, setCurrentMode] = useState<AppMode>(settings.defaultMode);
  const [isFeeTableOpen, setIsFeeTableOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isApkInstallOpen, setIsApkInstallOpen] = useState(false);

  const handleSaveSettings = (newSettings: UserSettings) => {
    setSettings(newSettings);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newSettings));
    } catch (e) {
      console.error('Failed to save settings to localStorage', e);
    }
  };

  const handleLanguageChange = (newLang: Language) => {
    const updated = { ...settings, language: newLang };
    handleSaveSettings(updated);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col items-center justify-start p-3 sm:p-5 select-none font-sans">
      {/* Mobile / Desktop Centered Container */}
      <main className="w-full max-w-md mx-auto flex flex-col my-auto py-2">
        {/* Offline Banner Notification */}
        {isOffline && (
          <div className="mb-3 p-2.5 bg-slate-900 text-amber-400 rounded-2xl text-xs font-semibold flex items-center justify-between border border-amber-500/30 shadow-md animate-fade-in">
            <div className="flex items-center gap-2">
              <WifiOff className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{t.offlineBanner}</span>
            </div>
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          </div>
        )}

        {/* Header */}
        <Header
          currentMode={currentMode}
          language={language}
          onModeChange={setCurrentMode}
          onLanguageChange={handleLanguageChange}
          onOpenSettings={() => setIsSettingsOpen(true)}
          onOpenFeeTable={() => setIsFeeTableOpen(true)}
          onOpenApkInstall={() => setIsApkInstallOpen(true)}
        />

        {/* Active View Mode */}
        {currentMode === 'paypal' && <PaypalCalculator settings={settings} language={language} />}
        {currentMode === 'kleinanzeigen' && <KleinanzeigenCalculator settings={settings} language={language} />}
        {currentMode === 'ebay' && <EbayCalculator settings={settings} language={language} />}

        {/* Footer info */}
        <footer className="mt-4 mb-2 text-center text-[11px] text-gray-500 space-y-1">
          <div className="flex items-center justify-center gap-1.5 font-medium flex-wrap">
            <span>Gebührenrechner Deutschland 🇩🇪</span>
            <span>•</span>
            <button
              onClick={() => setIsSettingsOpen(true)}
              className="text-slate-700 hover:text-slate-900 hover:underline font-bold"
            >
              {t.settingsTitle}
            </button>
            <span>•</span>
            <button
              onClick={() => setIsFeeTableOpen(true)}
              className="text-blue-700 hover:underline font-semibold"
            >
              {t.tableBtn}
            </button>
            <span>•</span>
            <button
              onClick={() => setIsApkInstallOpen(true)}
              className="text-amber-700 hover:underline font-semibold"
            >
              S25 App
            </button>
          </div>
          <p className="text-[10px] text-gray-400">
            Stand: 2026. Alle Angaben ohne Gewähr. Offizielle Gebühren von PayPal, Kleinanzeigen & eBay.de.
          </p>
        </footer>
      </main>

      {/* Modals */}
      <FeeTableModal
        isOpen={isFeeTableOpen}
        onClose={() => setIsFeeTableOpen(false)}
        language={language}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onSaveSettings={handleSaveSettings}
        language={language}
      />

      <ApkInstallModal
        isOpen={isApkInstallOpen}
        onClose={() => setIsApkInstallOpen(false)}
        language={language}
      />
    </div>
  );
}
