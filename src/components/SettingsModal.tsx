import React, { useState } from 'react';
import { UserSettings, AppMode, AccountType, PaypalTransactionType, RegionType, CalculationDirection, Language } from '../types';
import { PAYPAL_TRANSACTION_TYPES, REGION_SURCHARGES, DEFAULT_SETTINGS } from '../data/feeRules';
import { translations } from '../i18n/translations';
import { X, Settings, RotateCcw, Check, ShoppingBag, Tag } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: UserSettings;
  onSaveSettings: (newSettings: UserSettings) => void;
  language?: Language;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  onSaveSettings,
  language = 'de',
}) => {
  const [formData, setFormData] = useState<UserSettings>({ ...settings });
  const [savedSuccess, setSavedSuccess] = useState(false);

  const t = translations[language] || translations.de;

  if (!isOpen) return null;

  const handleSave = () => {
    // Keep legacy fallback fields in sync for full compatibility
    const updatedSettings: UserSettings = {
      ...formData,
      defaultDirection: formData.paypalDefaultDirection,
      defaultAccountType: formData.paypalDefaultAccountType,
      defaultPaypalTransactionType: formData.paypalDefaultTxType,
      defaultRegion: formData.paypalDefaultRegion,
      defaultEbayFeeRate: formData.ebayDefaultFeeRate,
    };

    onSaveSettings(updatedSettings);
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 600);
  };

  const handleReset = () => {
    setFormData({ ...DEFAULT_SETTINGS, language });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-4 bg-slate-900 text-white flex items-center justify-between shrink-0 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-indigo-400" />
            <h2 className="text-base font-extrabold tracking-tight">{t.settingsTitle}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Content */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-5 text-xs">
          <p className="text-slate-500 font-medium text-[11px] leading-relaxed">
            {t.settingsDesc}
          </p>

          {/* SECTION 1: START MODE */}
          <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80 space-y-2">
            <label className="font-extrabold text-slate-700 uppercase tracking-wider text-[11px] block">
              🚀 {t.startModeLabel}
            </label>
            <select
              value={formData.defaultMode}
              onChange={(e) => setFormData({ ...formData, defaultMode: e.target.value as AppMode })}
              className="w-full font-bold text-slate-900 bg-white border border-slate-200 rounded-xl py-2 px-3 outline-none focus:border-indigo-600"
            >
              <option value="paypal">{t.paypalTab}</option>
              <option value="kleinanzeigen">{t.kleinanzeigenTab}</option>
              <option value="ebay">{t.ebayTab}</option>
            </select>
          </div>

          {/* SECTION 2: PAYPAL DEFAULTS */}
          <div className="bg-blue-50/50 p-4 rounded-2xl border border-blue-200/80 space-y-3">
            <div className="flex items-center gap-2 font-black text-blue-900 text-xs uppercase tracking-wide">
              <span className="italic font-black text-blue-600 text-sm">P</span>
              <span>PayPal Standards</span>
            </div>

            {/* Paypal Default Direction */}
            <div className="space-y-1">
              <label className="font-bold text-slate-600 text-[11px] block">
                Standard Berechnungsrichtung:
              </label>
              <select
                value={formData.paypalDefaultDirection || formData.defaultDirection || 'forward'}
                onChange={(e) => setFormData({
                  ...formData,
                  paypalDefaultDirection: e.target.value as CalculationDirection,
                  defaultDirection: e.target.value as CalculationDirection,
                })}
                className="w-full font-bold text-slate-900 bg-white border border-slate-200 rounded-xl py-2 px-3 outline-none focus:border-blue-600"
              >
                <option value="forward">{t.sellerMode}</option>
                <option value="backward">{t.buyerMode}</option>
              </select>
            </div>

            {/* Paypal Default Account Type */}
            <div className="space-y-1">
              <label className="font-bold text-slate-600 text-[11px] block">
                {t.accountType}:
              </label>
              <select
                value={formData.paypalDefaultAccountType || formData.defaultAccountType || 'privat'}
                onChange={(e) => setFormData({
                  ...formData,
                  paypalDefaultAccountType: e.target.value as AccountType,
                  defaultAccountType: e.target.value as AccountType,
                })}
                className="w-full font-bold text-slate-900 bg-white border border-slate-200 rounded-xl py-2 px-3 outline-none focus:border-blue-600"
              >
                <option value="privat">{t.privateAccount}</option>
                <option value="geschaeft">{t.businessAccount}</option>
              </select>
            </div>

            {/* Paypal Default Transaction Type */}
            <div className="space-y-1">
              <label className="font-bold text-slate-600 text-[11px] block">
                {t.txType}:
              </label>
              <select
                value={formData.paypalDefaultTxType || formData.defaultPaypalTransactionType || 'waren'}
                onChange={(e) => setFormData({
                  ...formData,
                  paypalDefaultTxType: e.target.value as PaypalTransactionType,
                  defaultPaypalTransactionType: e.target.value as PaypalTransactionType,
                })}
                className="w-full font-bold text-slate-900 bg-white border border-slate-200 rounded-xl py-2 px-3 outline-none focus:border-blue-600"
              >
                {Object.entries(PAYPAL_TRANSACTION_TYPES).map(([key, info]) => (
                  <option key={key} value={key}>
                    {info.icon} {info.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Paypal Default Region */}
            <div className="space-y-1">
              <label className="font-bold text-slate-600 text-[11px] block">
                {t.regionLabel}:
              </label>
              <select
                value={formData.paypalDefaultRegion || formData.defaultRegion || 'ewr'}
                onChange={(e) => setFormData({
                  ...formData,
                  paypalDefaultRegion: e.target.value as RegionType,
                  defaultRegion: e.target.value as RegionType,
                })}
                className="w-full font-bold text-slate-900 bg-white border border-slate-200 rounded-xl py-2 px-3 outline-none focus:border-blue-600"
              >
                {Object.values(REGION_SURCHARGES).map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.flag} {r.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* SECTION 3: KLEINANZEIGEN DEFAULTS */}
          <div className="bg-emerald-50/50 p-4 rounded-2xl border border-emerald-200/80 space-y-3">
            <div className="flex items-center gap-2 font-black text-emerald-900 text-xs uppercase tracking-wide">
              <Tag className="w-4 h-4 text-emerald-600" />
              <span>Kleinanzeigen Standards</span>
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-600 text-[11px] block">
                Standard Berechnungsrichtung:
              </label>
              <select
                value={formData.kleinanzeigenDefaultDirection || 'forward'}
                onChange={(e) => setFormData({
                  ...formData,
                  kleinanzeigenDefaultDirection: e.target.value as CalculationDirection,
                })}
                className="w-full font-bold text-slate-900 bg-white border border-slate-200 rounded-xl py-2 px-3 outline-none focus:border-emerald-600"
              >
                <option value="forward">{t.sellerMode}</option>
                <option value="backward">{t.buyerMode}</option>
              </select>
            </div>
          </div>

          {/* SECTION 4: EBAY DEFAULTS */}
          <div className="bg-rose-50/50 p-4 rounded-2xl border border-rose-200/80 space-y-3">
            <div className="flex items-center gap-2 font-black text-rose-900 text-xs uppercase tracking-wide">
              <ShoppingBag className="w-4 h-4 text-rose-600" />
              <span>eBay.de Standards</span>
            </div>

            {/* Seller Type Default */}
            <div className="space-y-1">
              <label className="font-bold text-slate-600 text-[11px] block">
                Standard Verkäufer-Typ:
              </label>
              <select
                value={formData.ebayDefaultSellerType || 'privat'}
                onChange={(e) => setFormData({
                  ...formData,
                  ebayDefaultSellerType: e.target.value as 'privat' | 'gewerblich',
                })}
                className="w-full font-bold text-slate-900 bg-white border border-slate-200 rounded-xl py-2 px-3 outline-none focus:border-rose-600"
              >
                <option value="privat">Privat (0% Inland)</option>
                <option value="gewerblich">Gewerblich (11% + 0,35 €)</option>
              </select>
            </div>

            {/* Default Auslandsverkauf Checkbox */}
            <div className="flex items-center gap-2 pt-1">
              <input
                id="setting-ebay-intl"
                type="checkbox"
                checked={formData.ebayDefaultIsInternational ?? false}
                onChange={(e) => setFormData({ ...formData, ebayDefaultIsInternational: e.target.checked })}
                className="w-4 h-4 rounded border-slate-300 text-rose-600 focus:ring-rose-500"
              />
              <label htmlFor="setting-ebay-intl" className="font-bold text-slate-700 text-[11px]">
                Standardmäßig Auslandsverkauf aktivieren
              </label>
            </div>

            {/* Default Bewerben Checkbox & Rate */}
            <div className="space-y-1.5 pt-1">
              <div className="flex items-center gap-2">
                <input
                  id="setting-ebay-promoted"
                  type="checkbox"
                  checked={formData.ebayDefaultIsPromoted ?? false}
                  onChange={(e) => setFormData({ ...formData, ebayDefaultIsPromoted: e.target.checked })}
                  className="w-4 h-4 rounded border-slate-300 text-amber-600 focus:ring-amber-500"
                />
                <label htmlFor="setting-ebay-promoted" className="font-bold text-slate-700 text-[11px]">
                  Standardmäßig Angebot bewerben (Anzeigen Standard)
                </label>
              </div>

              {formData.ebayDefaultIsPromoted && (
                <div className="flex items-center gap-2 pl-6">
                  <span className="font-bold text-slate-600 text-[11px]">Anzeigengebühr Rate:</span>
                  <input
                    type="number"
                    step="0.5"
                    value={formData.ebayDefaultPromotedRate ?? 10.0}
                    onChange={(e) => setFormData({ ...formData, ebayDefaultPromotedRate: parseFloat(e.target.value) || 0 })}
                    className="w-20 font-bold text-slate-900 bg-white border border-slate-200 rounded-lg py-1 px-2 text-xs outline-none focus:border-rose-600"
                  />
                  <span className="font-bold text-slate-600">%</span>
                </div>
              )}
            </div>

            {/* Shipping Cost */}
            <div className="space-y-1 pt-1">
              <label className="font-bold text-slate-600 text-[11px] block">
                Standard Versandkosten (Porto):
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  step="0.5"
                  value={formData.ebayDefaultShippingCost ?? 0}
                  onChange={(e) => setFormData({
                    ...formData,
                    ebayDefaultShippingCost: parseFloat(e.target.value) || 0,
                  })}
                  className="w-28 font-extrabold text-slate-900 bg-white border border-slate-200 rounded-xl py-2 px-3 outline-none focus:border-rose-600"
                />
                <span className="font-bold text-slate-600">€</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between shrink-0">
          <button
            onClick={handleReset}
            className="px-3 py-2 text-slate-600 hover:text-slate-900 text-xs font-semibold flex items-center gap-1 rounded-xl hover:bg-slate-200 transition-all"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t.resetBtn}</span>
          </button>

          <button
            onClick={handleSave}
            className="px-5 py-2 bg-indigo-600 text-white text-xs font-bold rounded-xl hover:bg-indigo-700 transition-all flex items-center gap-1.5 shadow-md shadow-indigo-600/20"
          >
            {savedSuccess ? (
              <>
                <Check className="w-4 h-4 text-emerald-300" />
                <span>{t.savedSuccess}</span>
              </>
            ) : (
              <span>{t.saveSettingsBtn}</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
