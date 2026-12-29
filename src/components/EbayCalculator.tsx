import React, { useState, useEffect } from 'react';
import { Language, UserSettings } from '../types';
import { calculateEbayFee, calculateEbayIntlCompensation, formatEuro } from '../data/feeRules';
import { translations } from '../i18n/translations';
import { ResultCard } from './ResultCard';
import { QuickPresets } from './QuickPresets';
import { ShoppingBag, Truck, User, Briefcase, Globe, Sparkles, Check, HelpCircle, Calculator, Zap, ArrowRight, ShieldCheck } from 'lucide-react';

interface EbayCalculatorProps {
  settings: UserSettings;
  language?: Language;
}

export const EbayCalculator: React.FC<EbayCalculatorProps> = ({ settings, language = 'de' }) => {
  const t = translations[language] || translations.de;

  // Active Sub-Mode: 'standard' | 'compensator'
  const [calcSubMode, setCalcSubMode] = useState<'standard' | 'compensator'>('standard');

  // 1. Seller Type: Privat vs Gewerblich
  const [sellerType, setSellerType] = useState<'privat' | 'gewerblich'>(
    settings.ebayDefaultSellerType ?? 'privat'
  );

  // 2. Financial Inputs
  const [itemPriceInput, setItemPriceInput] = useState<string>('100');
  const [shippingInput, setShippingInput] = useState<string>(
    (settings.ebayDefaultShippingCost ?? 5).toString()
  );

  // 3. Auslandsverkauf Checkbox (Standard mode)
  const [isInternational, setIsInternational] = useState<boolean>(
    settings.ebayDefaultIsInternational ?? false
  );

  // 4. Bewerben Checkbox & Rate
  const [isPromoted, setIsPromoted] = useState<boolean>(
    settings.ebayDefaultIsPromoted ?? false
  );
  const [promotedRate, setPromotedRate] = useState<number>(
    settings.ebayDefaultPromotedRate ?? 10.0
  );

  // 5. Commercial Rate (for Gewerblich)
  const [commercialRate, setCommercialRate] = useState<number>(
    settings.ebayDefaultCommercialRate ?? 11.0
  );

  // 6. Real International Shipping Cost (for Compensator Mode)
  const [realIntlShippingInput, setRealIntlShippingInput] = useState<string>('12');

  // 7. Optional custom actual shipping cost (Porto-Selbstkosten)
  const [hasCustomActualShipping, setHasCustomActualShipping] = useState<boolean>(false);
  const [actualShippingInput, setActualShippingInput] = useState<string>(
    (settings.ebayDefaultShippingCost ?? 5).toString()
  );

  useEffect(() => {
    if (settings.ebayDefaultSellerType) {
      setSellerType(settings.ebayDefaultSellerType);
    }
    if (settings.ebayDefaultShippingCost !== undefined) {
      const shipStr = settings.ebayDefaultShippingCost.toString();
      setShippingInput(shipStr);
      setActualShippingInput(shipStr);
    }
    if (settings.ebayDefaultIsInternational !== undefined) {
      setIsInternational(settings.ebayDefaultIsInternational);
    }
    if (settings.ebayDefaultIsPromoted !== undefined) {
      setIsPromoted(settings.ebayDefaultIsPromoted);
    }
    if (settings.ebayDefaultPromotedRate !== undefined) {
      setPromotedRate(settings.ebayDefaultPromotedRate);
    }
    if (settings.ebayDefaultCommercialRate !== undefined) {
      setCommercialRate(settings.ebayDefaultCommercialRate);
    }
  }, [settings]);

  const numericPrice = parseFloat(itemPriceInput.replace(',', '.')) || 0;
  const numericShipping = parseFloat(shippingInput.replace(',', '.')) || 0;
  const numericActualShipping = hasCustomActualShipping
    ? (parseFloat(actualShippingInput.replace(',', '.')) || 0)
    : numericShipping;
  const numericRealIntlShipping = parseFloat(realIntlShippingInput.replace(',', '.')) || 0;

  // Standard Mode Calculation
  const result = calculateEbayFee(numericPrice, numericShipping, {
    sellerType,
    isInternational,
    isPromoted,
    promotedRatePercent: promotedRate,
    commercialRatePercent: commercialRate,
    actualShippingCost: hasCustomActualShipping ? numericActualShipping : undefined,
  });

  // Expert Compensation Mode Calculation
  const compResult = calculateEbayIntlCompensation(numericPrice, numericShipping, numericRealIntlShipping, {
    sellerType,
    isPromoted,
    promotedRatePercent: promotedRate,
    commercialRatePercent: commercialRate,
  });

  const handleAddPresetPrice = (val: number) => {
    const nextVal = numericPrice + val;
    setItemPriceInput(nextVal.toString());
  };

  const handleClearPrice = () => {
    setItemPriceInput('');
  };

  // Build a concise subTitle for ResultCard
  const buildSubTitle = () => {
    const parts: string[] = [];
    if (sellerType === 'privat') {
      parts.push('Privat (0% Inland)');
    } else {
      parts.push(`Gewerblich (${commercialRate}% + 0,35 €)`);
    }
    if (isInternational) {
      parts.push(`Ausland (+${result.intlFeeRatePercent}%)`);
    }
    if (isPromoted) {
      parts.push(`Bewerben (${promotedRate}% + 19% MwSt)`);
    }
    return parts.join(' • ');
  };

  return (
    <div className="space-y-2.5 pb-6">
      {/* MODE TOGGLE SWITCH: Standard vs Auslands-Kompensation */}
      <div className="bg-slate-100 p-1 rounded-2xl border border-slate-200 grid grid-cols-2 gap-1">
        <button
          type="button"
          onClick={() => setCalcSubMode('standard')}
          className={`py-2 px-3 rounded-xl font-extrabold text-xs transition-all flex items-center justify-center gap-1.5 ${
            calcSubMode === 'standard'
              ? 'bg-white text-slate-900 shadow-sm border border-slate-200/80'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Calculator className="w-3.5 h-3.5 text-rose-600" />
          <span>{t.calcModeStandard}</span>
        </button>

        <button
          type="button"
          onClick={() => setCalcSubMode('compensator')}
          className={`py-2 px-3 rounded-xl font-extrabold text-xs transition-all flex items-center justify-center gap-1.5 ${
            calcSubMode === 'compensator'
              ? 'bg-rose-900 text-white shadow-md shadow-rose-900/20'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Zap className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
          <span>{t.calcModeCompensator}</span>
        </button>
      </div>

      {/* 1. SELLER TYPE TOGGLE (Privat / Gewerblich) */}
      <div className="bg-white p-1.5 rounded-2xl border border-slate-200 shadow-md shadow-slate-200/40">
        <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider px-2 pt-1 block mb-1">
          {t.sellerTypeLabel}
        </label>
        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={() => setSellerType('privat')}
            className={`py-2 px-3 rounded-xl flex items-center justify-center gap-2 font-extrabold text-xs transition-all ${
              sellerType === 'privat'
                ? 'bg-rose-900 text-white shadow-md shadow-rose-900/20'
                : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200/60'
            }`}
          >
            <User className="w-4 h-4 shrink-0" />
            <span>{t.privatSeller}</span>
          </button>

          <button
            type="button"
            onClick={() => setSellerType('gewerblich')}
            className={`py-2 px-3 rounded-xl flex items-center justify-center gap-2 font-extrabold text-xs transition-all ${
              sellerType === 'gewerblich'
                ? 'bg-rose-900 text-white shadow-md shadow-rose-900/20'
                : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200/60'
            }`}
          >
            <Briefcase className="w-4 h-4 shrink-0" />
            <span>{t.gewerblichSeller}</span>
          </button>
        </div>
      </div>

      {/* ========================================================= */}
      {/* STANDARD MODE LAYOUT                                      */}
      {/* ========================================================= */}
      {calcSubMode === 'standard' && (
        <>
          {/* INPUT FIELDS SECTION */}
          <div className="bg-white p-3 sm:p-4 rounded-2xl border border-slate-200 shadow-md shadow-slate-200/40 space-y-2.5">
            {/* Field 1: Artikelpreis */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label htmlFor="ebay-price-input" className="text-[11px] font-extrabold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                  <ShoppingBag className="w-3.5 h-3.5 text-rose-600" />
                  {t.sellingPriceLabel} (€)
                </label>
                <span className="text-[10px] font-extrabold text-rose-800 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-200">
                  eBay.de 🇩🇪
                </span>
              </div>

              <div className="relative">
                <input
                  id="ebay-price-input"
                  type="number"
                  step="any"
                  inputMode="decimal"
                  placeholder="0,00"
                  value={itemPriceInput}
                  onChange={(e) => setItemPriceInput(e.target.value)}
                  className="w-full text-2xl sm:text-3xl font-black text-slate-900 bg-slate-50 border-2 border-slate-200 focus:border-rose-600 focus:bg-white rounded-xl py-1.5 px-3 pr-10 outline-none transition-all tabular-nums"
                />
                <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xl font-black text-slate-400 pointer-events-none">
                  €
                </span>
              </div>

              <div className="mt-1.5">
                <QuickPresets onAdd={handleAddPresetPrice} onClear={handleClearPrice} currentValue={numericPrice} language={language} />
              </div>
            </div>

            {/* Field 2: Inland Versandkosten (Käufer zahlt) */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label htmlFor="ebay-shipping-input" className="text-[11px] font-extrabold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5 text-amber-600" />
                  {t.shippingLabel}
                </label>
                <span className="text-[10px] text-slate-400 font-medium">Addiert zu Gesamtbetrag</span>
              </div>

              <div className="relative">
                <input
                  id="ebay-shipping-input"
                  type="number"
                  step="any"
                  inputMode="decimal"
                  placeholder="0,00"
                  value={shippingInput}
                  onChange={(e) => {
                    const val = e.target.value;
                    setShippingInput(val);
                    if (!hasCustomActualShipping) {
                      setActualShippingInput(val);
                    }
                  }}
                  className="w-full text-lg sm:text-xl font-black text-slate-900 bg-slate-50 border-2 border-slate-200 focus:border-amber-600 focus:bg-white rounded-xl py-1 px-3 pr-10 outline-none transition-all tabular-nums"
                />
                <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-base font-bold text-slate-400 pointer-events-none">
                  €
                </span>
              </div>
            </div>

            {/* Field 2b: Abweichende Portokosten / Selbstkosten Toggle & Field */}
            <div className="pt-1.5 border-t border-slate-100 space-y-1.5">
              <div
                onClick={() => {
                  const nextState = !hasCustomActualShipping;
                  setHasCustomActualShipping(nextState);
                  if (nextState && (!actualShippingInput || actualShippingInput === '0')) {
                    setActualShippingInput(shippingInput);
                  }
                }}
                className={`p-2 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                  hasCustomActualShipping
                    ? 'bg-amber-50/80 border-amber-300 text-amber-950'
                    : 'bg-slate-50/60 border-slate-200 text-slate-600 hover:bg-slate-100/80'
                }`}
              >
                <div className="flex items-center gap-2">
                  <div className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors ${
                    hasCustomActualShipping ? 'bg-amber-600 border-amber-600 text-white' : 'border-slate-300 bg-white'
                  }`}>
                    {hasCustomActualShipping && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>
                  <span className="font-extrabold text-xs">{t.customActualShippingCheck}</span>
                </div>
                {hasCustomActualShipping && (
                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-200 shrink-0">
                    Aktiv
                  </span>
                )}
              </div>

              {hasCustomActualShipping && (
                <div className="p-2.5 bg-amber-50/40 rounded-xl border border-amber-200/80 space-y-1 animate-fade-in">
                  <label htmlFor="ebay-actual-shipping-input" className="text-[10.5px] font-extrabold text-amber-900 uppercase tracking-wider block">
                    {t.customActualShippingLabel}
                  </label>
                  <div className="relative">
                    <input
                      id="ebay-actual-shipping-input"
                      type="number"
                      step="any"
                      inputMode="decimal"
                      placeholder="0,00"
                      value={actualShippingInput}
                      onChange={(e) => setActualShippingInput(e.target.value)}
                      className="w-full text-base font-black text-amber-950 bg-white border border-amber-300 focus:border-amber-600 rounded-lg py-1 px-2.5 pr-8 outline-none tabular-nums"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-bold text-amber-500 pointer-events-none">
                      €
                    </span>
                  </div>
                  <p className="text-[10px] text-amber-800/80 leading-tight">
                    {t.customActualShippingDesc}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* OPTIONS & PROMOTION CARD (Auslandsverkauf & Bewerben) */}
          <div className="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-md shadow-slate-200/40 space-y-3">
            {/* Option A: Auslandsverkauf Checkbox */}
            <div
              onClick={() => setIsInternational(!isInternational)}
              className={`p-2.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                isInternational
                  ? 'bg-blue-50/80 border-blue-300 text-blue-950'
                  : 'bg-slate-50/60 border-slate-200 text-slate-700 hover:bg-slate-100/80'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <div className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                  isInternational ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-300 bg-white'
                }`}>
                  {isInternational && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </div>
                <div>
                  <div className="font-extrabold text-xs flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                    <span>{t.auslandsverkaufLabel}</span>
                  </div>
                  <p className="text-[10px] text-slate-500 mt-0.5">
                    {t.auslandsverkaufDesc}
                  </p>
                </div>
              </div>
              <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 border border-blue-200 shrink-0">
                +{sellerType === 'privat' ? '5,0%' : '3,0%'}
              </span>
            </div>

            {/* Option B: Angebot Bewerben (Promoted Listing) Checkbox */}
            <div className="space-y-2">
              <div
                onClick={() => setIsPromoted(!isPromoted)}
                className={`p-2.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                  isPromoted
                    ? 'bg-amber-50/80 border-amber-300 text-amber-950'
                    : 'bg-slate-50/60 border-slate-200 text-slate-700 hover:bg-slate-100/80'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                    isPromoted ? 'bg-amber-600 border-amber-600 text-white' : 'border-slate-300 bg-white'
                  }`}>
                    {isPromoted && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                  </div>
                  <div>
                    <div className="font-extrabold text-xs flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-400 shrink-0" />
                      <span>{t.bewerbenLabel}</span>
                    </div>
                    <p className="text-[10px] text-slate-500 mt-0.5">
                      {t.bewerbenDesc}
                    </p>
                  </div>
                </div>
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-200 shrink-0">
                  {promotedRate}% + 19% MwSt
                </span>
              </div>

              {/* Rate Selector when Bewerben is checked */}
              {isPromoted && (
                <div className="p-2.5 bg-amber-50/40 rounded-xl border border-amber-200/80 space-y-2 animate-fade-in">
                  <div className="flex items-center justify-between">
                    <label htmlFor="promoted-rate-input-std" className="text-[10px] font-extrabold text-amber-900 uppercase tracking-wider">
                      {t.promotedRateLabel}:
                    </label>
                    <div className="flex items-center gap-1">
                      <input
                        id="promoted-rate-input-std"
                        type="number"
                        step="0.5"
                        min="1"
                        max="100"
                        value={promotedRate}
                        onChange={(e) => setPromotedRate(parseFloat(e.target.value) || 0)}
                        className="w-16 text-center font-black text-amber-950 bg-white border border-amber-300 rounded-lg py-0.5 px-1 text-xs outline-none focus:border-amber-600"
                      />
                      <span className="font-extrabold text-amber-900 text-xs">%</span>
                    </div>
                  </div>

                  {/* Quick Presets for Promoted Rate */}
                  <div className="grid grid-cols-5 gap-1">
                    {[2.0, 5.0, 8.0, 10.0, 12.0].map((rate) => (
                      <button
                        key={rate}
                        type="button"
                        onClick={() => setPromotedRate(rate)}
                        className={`py-1 rounded-lg text-[11px] font-extrabold transition-all text-center ${
                          promotedRate === rate
                            ? 'bg-amber-600 text-white shadow-sm'
                            : 'bg-white text-slate-700 hover:bg-amber-100/60 border border-amber-200/60'
                        }`}
                      >
                        {rate}%
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Optional Rate Selector when Gewerblich is active */}
            {sellerType === 'gewerblich' && (
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-600">
                <span className="font-bold">Gewerblicher Gebührensatz:</span>
                <div className="flex items-center gap-1">
                  <input
                    type="number"
                    step="0.1"
                    value={commercialRate}
                    onChange={(e) => setCommercialRate(parseFloat(e.target.value) || 0)}
                    className="w-14 text-center font-bold text-slate-900 bg-slate-100 border border-slate-200 rounded-lg py-0.5 px-1 text-xs outline-none focus:border-rose-600"
                  />
                  <span className="font-extrabold text-slate-700">% + 0,35 €</span>
                </div>
              </div>
            )}
          </div>

          {/* RESULT CARD */}
          <ResultCard
            mode="ebay"
            language={language}
            mainTitle={t.pureProfit}
            mainAmount={result.pureGain}
            subTitle={buildSubTitle()}
            feeAmount={result.totalFeeAmount}
            effectiveRate={result.feeRatePercent}
            leftBreakdownLabel={t.ebayPayout}
            leftBreakdownValue={result.ebayPayout}
            rightBreakdownLabel="Gesamteinnahme"
            rightBreakdownValue={result.totalAmount}
            isZeroFee={result.totalFeeAmount === 0}
            noteText={`Reingewinn = Einnahme (${formatEuro(result.totalAmount)}) - eBay Gebühren (${formatEuro(result.totalFeeAmount)}) - Porto (${formatEuro(result.actualShippingCost)})`}
          />

          {/* DETAILED MATH BREAKDOWN */}
          <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-md shadow-slate-200/40 space-y-2 text-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-1.5 font-extrabold text-slate-800">
              <span>{t.summaryTitle}</span>
              <span className="text-rose-800 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-200 text-[10px]">
                {sellerType === 'privat' ? 'Privatverkäufer' : 'Gewerblicher Verkäufer'}
              </span>
            </div>

            <div className="space-y-1 text-slate-700 text-[11px]">
              <div className="flex justify-between items-center py-1 px-2 rounded-lg bg-slate-50 font-medium">
                <span>Gesamtbetrag (Artikel + Porto):</span>
                <span className="font-extrabold tabular-nums text-slate-900">{formatEuro(result.totalAmount)}</span>
              </div>

              <div className="flex justify-between items-center py-1 px-2 rounded-lg bg-slate-50 font-medium">
                <span>
                  {t.ebayBaseFee} ({sellerType === 'privat' ? '0%' : `${commercialRate}% + 0,35 €`}):
                </span>
                <span className={`font-extrabold tabular-nums ${sellerType === 'privat' ? 'text-emerald-700' : 'text-slate-900'}`}>
                  {sellerType === 'privat' ? '0,00 € (GRATIS)' : `- ${formatEuro(result.baseFeeAmount)}`}
                </span>
              </div>

              {isInternational && (
                <div className="flex justify-between items-center py-1 px-2 rounded-lg bg-blue-50 text-blue-900 font-medium">
                  <span>- {t.ebayIntlFee} ({result.intlFeeRatePercent}%):</span>
                  <span className="font-extrabold tabular-nums">- {formatEuro(result.intlFeeAmount)}</span>
                </div>
              )}

              {isPromoted && (
                <>
                  <div className="flex justify-between items-center py-1 px-2 rounded-lg bg-amber-50 text-amber-950 font-medium">
                    <span>- {t.ebayAdFee} ({promotedRate}%):</span>
                    <span className="font-extrabold tabular-nums">- {formatEuro(result.promotedFeeNet)}</span>
                  </div>

                  <div className="flex justify-between items-center py-1 px-2 rounded-lg bg-amber-50/70 text-amber-900 font-medium pl-4">
                    <span className="text-[10px]">- {t.ebayAdMwst}:</span>
                    <span className="font-bold tabular-nums text-[10px]">- {formatEuro(result.promotedFeeMwst)}</span>
                  </div>
                </>
              )}

              <div className="flex justify-between items-center py-1 px-2 rounded-lg bg-red-50 text-red-700 font-extrabold">
                <span>= {t.totalEbayFees}:</span>
                <span className="tabular-nums">- {formatEuro(result.totalFeeAmount)}</span>
              </div>

              <div className="flex justify-between items-center py-1 px-2 rounded-lg bg-emerald-50 text-emerald-950 font-bold">
                <span>= {t.ebayPayout}:</span>
                <span className="tabular-nums text-emerald-700">{formatEuro(result.ebayPayout)}</span>
              </div>

              <div className="flex justify-between items-center py-1 px-2 rounded-lg bg-amber-50 text-amber-900 font-medium">
                <span>- Tatsächliches Porto (Selbstkosten):</span>
                <span className="font-extrabold tabular-nums">- {formatEuro(result.actualShippingCost)}</span>
              </div>

              <div className="flex justify-between items-center py-1.5 px-2.5 rounded-xl bg-slate-900 text-white font-black text-xs shadow-md">
                <span>= {t.pureProfit}:</span>
                <span className="text-sm tabular-nums text-amber-300">{formatEuro(result.pureGain)}</span>
              </div>
            </div>
          </div>
        </>
      )}

      {/* ========================================================= */}
      {/* EXPERT COMPENSATOR MODE LAYOUT                            */}
      {/* ========================================================= */}
      {calcSubMode === 'compensator' && (
        <div className="space-y-3">
          {/* INTRO BANNER */}
          <div className="bg-gradient-to-r from-amber-500 via-rose-600 to-rose-900 p-3.5 rounded-2xl text-white shadow-lg space-y-1">
            <div className="flex items-center gap-1.5 font-black text-sm">
              <Zap className="w-4 h-4 fill-amber-300 text-amber-300" />
              <span>{t.expertModeTitle}</span>
            </div>
            <p className="text-[11px] text-amber-100 leading-snug">
              {t.expertModeSubtitle}
            </p>
          </div>

          {/* INPUT FORM FOR COMPENSATOR MODE */}
          <div className="bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-200 shadow-md shadow-slate-200/40 space-y-3">
            {/* 1. Artikelpreis */}
            <div>
              <label htmlFor="ebay-price-comp" className="text-[11px] font-extrabold text-slate-500 uppercase tracking-wider flex items-center gap-1 mb-1">
                <ShoppingBag className="w-3.5 h-3.5 text-rose-600" />
                1. {t.sellingPriceLabel} (€)
              </label>
              <div className="relative">
                <input
                  id="ebay-price-comp"
                  type="number"
                  step="any"
                  inputMode="decimal"
                  placeholder="0,00"
                  value={itemPriceInput}
                  onChange={(e) => setItemPriceInput(e.target.value)}
                  className="w-full text-xl sm:text-2xl font-black text-slate-900 bg-slate-50 border-2 border-slate-200 focus:border-rose-600 focus:bg-white rounded-xl py-1.5 px-3 pr-10 outline-none transition-all tabular-nums"
                />
                <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-lg font-black text-slate-400 pointer-events-none">
                  €
                </span>
              </div>
            </div>

            {/* 2. Inlandsversandpreis */}
            <div>
              <label htmlFor="ebay-inland-shipping-comp" className="text-[11px] font-extrabold text-slate-500 uppercase tracking-wider flex items-center gap-1 mb-1">
                <Truck className="w-3.5 h-3.5 text-slate-600" />
                2. Inlands-Porto (€)
              </label>
              <div className="relative">
                <input
                  id="ebay-inland-shipping-comp"
                  type="number"
                  step="any"
                  inputMode="decimal"
                  placeholder="0,00"
                  value={shippingInput}
                  onChange={(e) => setShippingInput(e.target.value)}
                  className="w-full text-lg font-black text-slate-900 bg-slate-50 border-2 border-slate-200 focus:border-slate-600 focus:bg-white rounded-xl py-1 px-3 pr-10 outline-none transition-all tabular-nums"
                />
                <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-400 pointer-events-none">
                  €
                </span>
              </div>
              <p className="text-[10px] text-slate-400 mt-0.5">
                Basis für deinen gewohnten Ziel-Reingewinn ({formatEuro(compResult.targetPureGain)})
              </p>
            </div>

            {/* 3. Reales Auslandsporto */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label htmlFor="ebay-real-intl-comp" className="text-[11px] font-extrabold text-blue-900 uppercase tracking-wider flex items-center gap-1">
                  <Globe className="w-3.5 h-3.5 text-blue-600" />
                  3. {t.realIntlShippingLabel} (€)
                </label>
                <span className="text-[10px] font-extrabold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200">
                  Deine Selbstkosten
                </span>
              </div>
              <div className="relative">
                <input
                  id="ebay-real-intl-comp"
                  type="number"
                  step="any"
                  inputMode="decimal"
                  placeholder="0,00"
                  value={realIntlShippingInput}
                  onChange={(e) => setRealIntlShippingInput(e.target.value)}
                  className="w-full text-xl font-black text-blue-950 bg-blue-50/50 border-2 border-blue-200 focus:border-blue-600 focus:bg-white rounded-xl py-1.5 px-3 pr-10 outline-none transition-all tabular-nums"
                />
                <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-lg font-black text-blue-400 pointer-events-none">
                  €
                </span>
              </div>
            </div>

            {/* Bewerben Toggle for Compensation */}
            <div className="pt-2 border-t border-slate-100 space-y-2">
              <div
                onClick={() => setIsPromoted(!isPromoted)}
                className={`p-2.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                  isPromoted
                    ? 'bg-amber-50/80 border-amber-300 text-amber-950'
                    : 'bg-slate-50/60 border-slate-200 text-slate-700 hover:bg-slate-100/80'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                    isPromoted ? 'bg-amber-600 border-amber-600 text-white' : 'border-slate-300 bg-white'
                  }`}>
                    {isPromoted && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                  </div>
                  <div className="font-extrabold text-xs flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-400 shrink-0" />
                    <span>{t.bewerbenLabel} ({promotedRate}%)</span>
                  </div>
                </div>
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-200 shrink-0">
                  {promotedRate}% + 19% MwSt
                </span>
              </div>

              {isPromoted && (
                <div className="flex items-center justify-between px-1">
                  <label htmlFor="promoted-rate-comp" className="text-[10px] font-bold text-slate-600">
                    Anzeigen-Satz:
                  </label>
                  <div className="flex items-center gap-1">
                    <input
                      id="promoted-rate-comp"
                      type="number"
                      step="0.5"
                      min="1"
                      max="100"
                      value={promotedRate}
                      onChange={(e) => setPromotedRate(parseFloat(e.target.value) || 0)}
                      className="w-16 text-center font-bold text-slate-900 bg-slate-100 border border-slate-200 rounded-lg py-0.5 px-1 text-xs outline-none"
                    />
                    <span className="font-extrabold text-slate-700 text-xs">%</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* COMPENSATOR HERO RESULT CARD */}
          <div className="bg-gradient-to-br from-amber-500 via-amber-600 to-rose-700 p-4 sm:p-5 rounded-3xl text-white shadow-xl space-y-3 relative overflow-hidden">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase tracking-wider bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-full text-white border border-white/30">
                ✨ Empfehlung für dein eBay-Angebot
              </span>
              <span className="text-[10px] font-extrabold bg-emerald-500 text-white px-2 py-0.5 rounded-full shadow-sm flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" />
                100% Kompensiert
              </span>
            </div>

            <div>
              <p className="text-xs text-amber-100 font-semibold mb-0.5">
                {t.recommendedIntlShippingTitle}:
              </p>
              <div className="text-4xl sm:text-5xl font-black tracking-tight text-white tabular-nums drop-shadow-sm flex items-baseline gap-2">
                <span>{formatEuro(compResult.recommendedIntlShippingPrice)}</span>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/20 text-xs text-amber-50 space-y-1.5 leading-snug">
              <div className="flex items-start gap-1.5">
                <HelpCircle className="w-4 h-4 text-amber-200 shrink-0 mt-0.5" />
                <p>
                  {t.compensationExplanation}
                </p>
              </div>
            </div>

            {/* Quick summary grid */}
            <div className="grid grid-cols-2 gap-2 pt-1 border-t border-white/20 text-xs">
              <div className="bg-black/20 p-2 rounded-xl border border-white/10">
                <span className="text-[10px] text-amber-200 block font-bold">Inland Reingewinn:</span>
                <span className="font-black text-sm text-white">{formatEuro(compResult.targetPureGain)}</span>
              </div>
              <div className="bg-emerald-950/40 p-2 rounded-xl border border-emerald-300/30">
                <span className="text-[10px] text-emerald-200 block font-bold">Ausland Reingewinn:</span>
                <span className="font-black text-sm text-emerald-300">{formatEuro(compResult.intlResult.pureGain)}</span>
              </div>
            </div>
          </div>

          {/* COMPARISON DETAILED TABLE */}
          <div className="bg-white p-3 sm:p-4 rounded-2xl border border-slate-200 shadow-md shadow-slate-200/40 space-y-2.5 text-xs">
            <div className="font-black text-slate-900 border-b border-slate-100 pb-1.5 flex items-center justify-between">
              <span>Direktvergleich: Inland vs. Ausland Kompensiert</span>
              <span className="text-[10px] text-amber-800 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200 font-bold">
                Transaktionsvergleich
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[11px]">
              {/* Inland Column */}
              <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200 space-y-1">
                <div className="font-extrabold text-slate-800 pb-1 border-b border-slate-200/80 flex items-center gap-1">
                  🇩🇪 Inlandsverkauf
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Kaufpreis:</span>
                  <span className="font-bold">{formatEuro(compResult.itemPrice)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Inland Porto:</span>
                  <span className="font-bold">+{formatEuro(compResult.inlandShipping)}</span>
                </div>
                <div className="flex justify-between text-slate-800 font-extrabold pt-0.5">
                  <span>Gesamtsumme:</span>
                  <span>{formatEuro(compResult.domesticResult.totalAmount)}</span>
                </div>
                <div className="flex justify-between text-red-600">
                  <span>eBay Gebühren:</span>
                  <span>-{formatEuro(compResult.domesticResult.totalFeeAmount)}</span>
                </div>
                <div className="flex justify-between text-emerald-700 font-bold">
                  <span>Auszahlung:</span>
                  <span>{formatEuro(compResult.domesticResult.ebayPayout)}</span>
                </div>
                <div className="flex justify-between text-amber-800">
                  <span>Reales Porto:</span>
                  <span>-{formatEuro(compResult.inlandShipping)}</span>
                </div>
                <div className="flex justify-between text-slate-900 font-black bg-white p-1 rounded border border-slate-200 mt-1">
                  <span>Reingewinn:</span>
                  <span className="text-emerald-700">{formatEuro(compResult.targetPureGain)}</span>
                </div>
              </div>

              {/* Ausland Compensated Column */}
              <div className="bg-amber-50/60 p-2.5 rounded-xl border border-amber-200 space-y-1">
                <div className="font-extrabold text-amber-950 pb-1 border-b border-amber-200 flex items-center gap-1">
                  🌍 Ausland Kompensiert
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Kaufpreis:</span>
                  <span className="font-bold">{formatEuro(compResult.itemPrice)}</span>
                </div>
                <div className="flex justify-between text-amber-900 font-black">
                  <span>Ausland Porto:</span>
                  <span>+{formatEuro(compResult.recommendedIntlShippingPrice)}</span>
                </div>
                <div className="flex justify-between text-amber-950 font-extrabold pt-0.5">
                  <span>Gesamtsumme:</span>
                  <span>{formatEuro(compResult.intlTotalAmount)}</span>
                </div>
                <div className="flex justify-between text-red-600">
                  <span>eBay Gebühren (incl. 5%):</span>
                  <span>-{formatEuro(compResult.intlResult.totalFeeAmount)}</span>
                </div>
                <div className="flex justify-between text-emerald-700 font-bold">
                  <span>Auszahlung:</span>
                  <span>{formatEuro(compResult.intlResult.ebayPayout)}</span>
                </div>
                <div className="flex justify-between text-blue-900 font-bold">
                  <span>Reales Auslandsporto:</span>
                  <span>-{formatEuro(compResult.realIntlShipping)}</span>
                </div>
                <div className="flex justify-between text-slate-900 font-black bg-amber-100 p-1 rounded border border-amber-300 mt-1">
                  <span>Reingewinn:</span>
                  <span className="text-emerald-700">{formatEuro(compResult.intlResult.pureGain)}</span>
                </div>
              </div>
            </div>

            <div className="text-[10.5px] text-slate-600 bg-slate-50 p-2 rounded-xl border border-slate-200 flex items-center gap-1.5 leading-tight">
              <ArrowRight className="w-4 h-4 text-amber-600 shrink-0" />
              <span>
                Durch den eingestellten Versandpreis von <strong>{formatEuro(compResult.recommendedIntlShippingPrice)}</strong> werden sowohl das höhere Auslandsporto ({formatEuro(compResult.realIntlShipping)}) als auch die zusätzlichen eBay-Prozentgebühren vollständig abgedeckt!
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
