import React, { useState, useEffect } from 'react';
import { CalculationDirection, Language, UserSettings } from '../types';
import { calculateKleinanzeigenFee } from '../data/feeRules';
import { translations } from '../i18n/translations';
import { ResultCard } from './ResultCard';
import { DirectionToggle } from './DirectionToggle';
import { QuickPresets } from './QuickPresets';
import { ShieldCheck, Tag, Truck, Info } from 'lucide-react';

interface KleinanzeigenCalculatorProps {
  settings: UserSettings;
  language?: Language;
}

export const KleinanzeigenCalculator: React.FC<KleinanzeigenCalculatorProps> = ({ settings, language = 'de' }) => {
  const [amountInput, setAmountInput] = useState<string>('30');
  const [shippingInput, setShippingInput] = useState<string>('0');
  const [direction, setDirection] = useState<CalculationDirection>(
    settings.kleinanzeigenDefaultDirection || settings.defaultDirection || 'forward'
  );

  const t = translations[language] || translations.de;

  useEffect(() => {
    if (settings.kleinanzeigenDefaultDirection) {
      setDirection(settings.kleinanzeigenDefaultDirection);
    }
  }, [settings]);

  const numericAmount = parseFloat(amountInput.replace(',', '.')) || 0;
  const numericShipping = parseFloat(shippingInput.replace(',', '.')) || 0;
  const result = calculateKleinanzeigenFee(numericAmount, direction, numericShipping);

  const handleAddPreset = (val: number) => {
    const nextVal = numericAmount + val;
    setAmountInput(nextVal.toString());
  };

  const handleClear = () => {
    setAmountInput('');
  };

  const SHIPPING_PRESETS = [
    { label: t.shippingPickup, value: 0 },
    { label: '2,25 € (BüWa)', value: 2.25 },
    { label: '3,99 € (Päckchen)', value: 3.99 },
    { label: '5,49 € (DHL 2kg)', value: 5.49 },
    { label: '6,99 € (DHL 5kg)', value: 6.99 },
  ];

  return (
    <div className="space-y-2.5 pb-6">
      {/* 1. INPUT FIELD SECTION */}
      <div className="bg-white p-3 sm:p-4 rounded-2xl border border-slate-200 shadow-md shadow-slate-200/40 space-y-3">
        {/* Main Amount Input */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label htmlFor="kleinanzeigen-amount-input" className="text-[11px] font-extrabold text-slate-500 uppercase tracking-wider flex items-center gap-1">
              {direction === 'forward' ? t.itemPriceLabel : t.totalBuyerLabel}
            </label>
            <span className="text-[10px] font-extrabold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-emerald-600" />
              {t.sicherBezahlenBadge}
            </span>
          </div>

          <div className="relative">
            <input
              id="kleinanzeigen-amount-input"
              type="number"
              step="any"
              inputMode="decimal"
              placeholder="0,00"
              value={amountInput}
              onChange={(e) => setAmountInput(e.target.value)}
              className="w-full text-2xl sm:text-3xl font-black text-slate-900 bg-slate-50 border-2 border-slate-200 focus:border-emerald-600 focus:bg-white rounded-xl py-1.5 px-3 pr-10 outline-none transition-all tabular-nums"
            />
            <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xl font-black text-slate-400 pointer-events-none">
              €
            </span>
          </div>

          {/* Quick Presets */}
          <div className="mt-1.5">
            <QuickPresets onAdd={handleAddPreset} onClear={handleClear} currentValue={numericAmount} language={language} />
          </div>
        </div>

        {/* Shipping / Liefergebühr Input */}
        <div className="pt-2 border-t border-slate-100">
          <div className="flex items-center justify-between mb-1">
            <label htmlFor="kleinanzeigen-shipping-input" className="text-[11px] font-bold text-slate-600 uppercase tracking-wider flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5 text-slate-500" />
              <span>{t.shippingLabel}</span>
            </label>
            <span className="text-[9px] text-slate-400 font-semibold bg-slate-100 px-1.5 py-0.5 rounded-md">
              {t.feeFreeBadge}
            </span>
          </div>

          <div className="relative">
            <input
              id="kleinanzeigen-shipping-input"
              type="number"
              step="any"
              inputMode="decimal"
              placeholder="0,00"
              value={shippingInput}
              onChange={(e) => setShippingInput(e.target.value)}
              className="w-full text-base font-bold text-slate-900 bg-slate-50 border border-slate-200 focus:border-emerald-600 focus:bg-white rounded-xl py-1.5 px-3 pr-8 outline-none transition-all tabular-nums"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-400 pointer-events-none">
              €
            </span>
          </div>

          {/* Shipping Quick Buttons */}
          <div className="flex flex-wrap gap-1 mt-1.5">
            {SHIPPING_PRESETS.map((p) => (
              <button
                key={p.label}
                onClick={() => setShippingInput(p.value.toString())}
                className={`text-[10px] px-2 py-0.5 rounded-lg border font-semibold transition-all ${
                  numericShipping === p.value
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 2. DIRECTION TOGGLE (Just below input field) */}
      <DirectionToggle
        mode="kleinanzeigen"
        language={language}
        direction={direction}
        onDirectionChange={setDirection}
        forwardLabel={t.sellerMode}
        backwardLabel={t.buyerMode}
        forwardSublabel={t.sellerModeDesc}
        backwardSublabel={t.buyerModeDesc}
      />

      {/* 3. RESULT CARD (Just below direction toggle) */}
      <ResultCard
        mode="kleinanzeigen"
        language={language}
        mainTitle={direction === 'forward' ? t.breakdownBuyer : t.breakdownSeller}
        mainAmount={direction === 'forward' ? result.totalBuyerPays : result.sellerReceives}
        subTitle={
          direction === 'forward'
            ? `Artikel ${result.price.toFixed(2)} € + Gebühr ${result.feeAmount.toFixed(2)} €${result.shippingCost > 0 ? ` + Versand ${result.shippingCost.toFixed(2)} €` : ''}`
            : `Käufer zahlt ${result.totalBuyerPays.toFixed(2)} €`
        }
        feeAmount={result.feeAmount}
        effectiveRate={result.price > 0 ? (result.feeAmount / result.price) * 100 : 0}
        leftBreakdownLabel={t.breakdownSeller}
        leftBreakdownValue={result.price}
        rightBreakdownLabel={t.breakdownBuyer}
        rightBreakdownValue={result.totalBuyerPays}
        noteText="Sicher bezahlen: 4,5% + 0,50 €"
      />

      {/* 4. BREAKDOWN DETAILS CARD (Showing shipping & fee calculation transparently) */}
      {numericShipping > 0 && (
        <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-sm text-xs space-y-1.5">
          <div className="font-extrabold text-slate-800 flex items-center gap-1">
            <Info className="w-3.5 h-3.5 text-blue-600" />
            <span>{t.summaryTitle}</span>
          </div>
          <div className="space-y-1 text-slate-600 text-[11px] pt-1">
            <div className="flex justify-between border-b border-slate-100 pb-1">
              <span>{t.itemPrice}</span>
              <span className="font-bold text-slate-900">{result.price.toFixed(2)} €</span>
            </div>
            <div className="flex justify-between border-b border-slate-100 pb-1">
              <span>{t.shippingCost}</span>
              <span className="font-bold text-slate-900">{result.shippingCost.toFixed(2)} €</span>
            </div>
            <div className="flex justify-between border-b border-slate-100 pb-1">
              <span>{t.buyerFee}</span>
              <span className="font-bold text-red-600">{result.feeAmount.toFixed(2)} €</span>
            </div>
            <div className="flex justify-between font-extrabold text-slate-900 pt-0.5">
              <span>{t.totalBuyerAmount}</span>
              <span className="text-emerald-700">{result.totalBuyerPays.toFixed(2)} €</span>
            </div>
          </div>
        </div>
      )}

      {/* 5. INFO BOX (Below result card) */}
      <div className="bg-emerald-50/80 p-3 rounded-2xl border border-emerald-200 text-xs text-emerald-950 space-y-1 shadow-sm">
        <div className="flex items-center gap-1.5 font-extrabold text-emerald-950">
          <Tag className="w-3.5 h-3.5 text-emerald-700" />
          <span>Kleinanzeigen "Sicher bezahlen" (DE 🇩🇪)</span>
        </div>
        <p className="text-[11px] text-emerald-900 leading-relaxed font-medium">
          {t.kleinanzeigenNote}
        </p>
      </div>
    </div>
  );
};
