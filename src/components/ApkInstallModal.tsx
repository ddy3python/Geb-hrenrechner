import React, { useState, useEffect } from 'react';
import { X, Smartphone, Download, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../i18n/translations';

interface ApkInstallModalProps {
  isOpen: boolean;
  onClose: () => void;
  language?: Language;
}

export const ApkInstallModal: React.FC<ApkInstallModalProps> = ({ isOpen, onClose, language = 'de' }) => {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [installed, setInstalled] = useState(false);
  const t = translations[language] || translations.de;

  useEffect(() => {
    const handler = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handler);
    window.addEventListener('appinstalled', () => {
      setInstalled(true);
    });

    return () => {
      window.removeEventListener('beforeinstallprompt', handler);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) {
      alert(t.alertManualInstall);
      return;
    }

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setInstalled(true);
    }
    setDeferredPrompt(null);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border border-gray-200 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="p-4 bg-slate-900 text-white flex items-center justify-between shrink-0 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Smartphone className="w-5 h-5 text-amber-400" />
            <h2 className="text-base font-extrabold tracking-tight">{t.apkModalTitle}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 overflow-y-auto space-y-3.5 text-xs">
          {/* Status Badge */}
          <div className="bg-emerald-50 p-3 rounded-2xl border border-emerald-200 text-emerald-950 flex items-start gap-2.5">
            <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-sm">{t.apkStatusReady}</div>
              <p className="text-[11px] text-emerald-800 mt-0.5 leading-relaxed">
                {t.apkStatusDesc}
              </p>
            </div>
          </div>

          {/* Native Install Button if prompt ready */}
          {deferredPrompt && !installed && (
            <button
              onClick={handleInstallClick}
              className="w-full py-3 px-4 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-extrabold text-sm rounded-2xl shadow-lg shadow-orange-500/25 flex items-center justify-center gap-2 transition-all active:scale-95"
            >
              <Download className="w-5 h-5 text-amber-100" />
              <span>{t.installDirectBtn}</span>
            </button>
          )}

          {installed && (
            <div className="bg-emerald-50 p-3 rounded-2xl border border-emerald-200 text-emerald-900 flex items-center gap-2 font-bold">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>{t.installedSuccess}</span>
            </div>
          )}

          {/* 2 Ways To Install */}
          <div className="space-y-2">
            <div className="font-extrabold text-slate-900 text-xs uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              {t.twoWaysTitle}
            </div>

            {/* Option 1 */}
            <div className="border rounded-2xl p-3 bg-slate-50 space-y-1.5">
              <div className="font-bold text-slate-900 text-[11px] flex items-center justify-between">
                <span>{t.method1Title}</span>
                <span className="text-[9px] bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full">{t.method1Recommended}</span>
              </div>
              <p className="text-[11px] text-slate-600 leading-relaxed whitespace-pre-line">
                {t.method1Desc}
              </p>
            </div>

            {/* Option 2 */}
            <div className="border rounded-2xl p-3 bg-white space-y-1.5">
              <div className="font-bold text-slate-900 text-[11px]">
                {t.method2Title}
              </div>
              <p className="text-[11px] text-slate-600 leading-relaxed whitespace-pre-line">
                {t.method2Desc}
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-3 bg-gray-50 border-t flex justify-end shrink-0">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-900 text-white text-xs font-bold rounded-xl hover:bg-slate-800 transition-all"
          >
            {t.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
};

