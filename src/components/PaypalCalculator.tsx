import React, { useState, useEffect } from 'react';
import { 
  AccountType, 
  CalculationDirection, 
  Language, 
  PaypalTransactionType, 
  RegionType, 
  UserSettings 
} from '../types';
import { 
  calculatePaypalFee, 
  PAYPAL_TRANSACTION_TYPES, 
  REGION_SURCHARGES 
} from '../data/feeRules';
import { translations } from '../i18n/translations';
import { ResultCard } from './ResultCard';
import { DirectionToggle } from './DirectionToggle';
import { QuickPresets } from './QuickPresets';
import { User, Briefcase } from 'lucide-react';

interface PaypalCalculatorProps {
  settings: UserSettings;
  language?: Language;
}

export const PaypalCalculator: React.FC<PaypalCalculatorProps> = ({ settings, language = 'de' }) => {
  const [amountInput, setAmountInput] = useState<string>('50');
  const [direction, setDirection] = useState<CalculationDirection>(
    settings.paypalDefaultDirection || settings.defaultDirection || 'forward'
  );
  const [accountType, setAccountType] = useState<AccountType>(
    settings.paypalDefaultAccountType || settings.defaultAccountType || 'privat'
  );
  const [txType, setTxType] = useState<PaypalTransactionType>(
    settings.paypalDefaultTxType || settings.defaultPaypalTransactionType || 'waren'
  );
  const [region, setRegion] = useState<RegionType>(
    settings.paypalDefaultRegion || settings.defaultRegion || 'ewr'
  );

  const t = translations[language] || translations.de;

  // Sync settings whenever default settings change
  useEffect(() => {
    if (settings.paypalDefaultDirection) setDirection(settings.paypalDefaultDirection);
    if (settings.paypalDefaultAccountType) setAccountType(settings.paypalDefaultAccountType);
    if (settings.paypalDefaultTxType) setTxType(settings.paypalDefaultTxType);
    if (settings.paypalDefaultRegion) setRegion(settings.paypalDefaultRegion);
  }, [settings]);

  const numericAmount = parseFloat(amountInput.replace(',', '.')) || 0;

  const result = calculatePaypalFee(
    numericAmount,
    direction,
    txType,
    accountType,
    region
  );

  const handleAddPreset = (val: number) => {
    const nextVal = numericAmount + val;
    setAmountInput(nextVal.toString());
  };

  const handleClear = () => {
    setAmountInput('');
  };

  const isFamilie = txType === 'familie';

  return (
    <div className="space-y-2.5 pb-6">
      {/* 1. INPUT FIELD SECTION */}
      <div className="bg-white p-3 sm:p-4 rounded-2xl border border-slate-200 shadow-md shadow-slate-200/40">
        <div className="flex items-center justify-between mb-1">
          <label htmlFor="paypal-amount-input" className="text-[11px] font-extrabold text-slate-500 uppercase tracking-wider">
            {t.amountLabel} — {direction === 'forward' ? 'Brutto' : 'Netto'}
          </label>
          <span className="text-[10px] font-extrabold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200">
            PayPal EUR (€)
          </span>
        </div>

        <div className="relative">
          <input
            id="paypal-amount-input"
            type="number"
            step="any"
            inputMode="decimal"
            placeholder="0,00"
            value={amountInput}
            onChange={(e) => setAmountInput(e.target.value)}
            className="w-full text-2xl sm:text-3xl font-black text-slate-900 bg-slate-50 border-2 border-slate-200 focus:border-blue-600 focus:bg-white rounded-xl py-1.5 px-3 pr-10 outline-none transition-all tabular-nums"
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

      {/* 2. DIRECTION TOGGLE (Just below input field) */}
      <DirectionToggle
        mode="paypal"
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
        mode="paypal"
        language={language}
        mainTitle={direction === 'forward' ? t.netPayout : t.buyerTotalGross}
        mainAmount={direction === 'forward' ? result.netAmount : result.grossAmount}
        subTitle={
          direction === 'forward'
            ? `Bei Zahlbetrag von ${numericAmount.toFixed(2)} €`
            : `Damit exakt ${numericAmount.toFixed(2)} € bei dir ankommen`
        }
        feeAmount={result.feeAmount}
        effectiveRate={result.effectiveRate}
        leftBreakdownLabel="Brutto"
        leftBreakdownValue={result.grossAmount}
        rightBreakdownLabel="Netto"
        rightBreakdownValue={result.netAmount}
        isZeroFee={isFamilie}
        noteText={
          isFamilie
            ? t.paypalFriendsNote
            : `PayPal-Gebühr: ${result.percentageFee.toFixed(2)} € + ${result.fixedFee.toFixed(2)} € Fixgebühr${
                result.surchargeFee > 0 ? ` + ${result.surchargeFee.toFixed(2)} € Ausland` : ''
              }`
        }
      />

      {/* 4. PARAMETERS & OPTIONS (Below result card) */}
      <div className="bg-white p-3 sm:p-4 rounded-2xl border border-slate-200 shadow-md shadow-slate-200/40 space-y-3">
        {/* Kontotyp */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] font-extrabold text-slate-500 uppercase tracking-wider">
              {t.accountType}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-1 bg-slate-100 p-0.5 rounded-xl border border-slate-200">
            <button
              type="button"
              onClick={() => setAccountType('privat')}
              className={`py-1.5 px-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                accountType === 'privat'
                  ? 'bg-white text-blue-900 shadow-sm border border-slate-200 font-extrabold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <User className="w-3.5 h-3.5 text-blue-600" />
              <span>{t.privateAccount}</span>
            </button>
            <button
              type="button"
              onClick={() => setAccountType('geschaeft')}
              className={`py-1.5 px-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                accountType === 'geschaeft'
                  ? 'bg-white text-blue-900 shadow-sm border border-slate-200 font-extrabold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5 text-indigo-600" />
              <span>{t.businessAccount}</span>
            </button>
          </div>
        </div>

        {/* Transaktionsart Selector */}
        <div>
          <label htmlFor="paypal-tx-type" className="text-[10px] font-extrabold text-slate-500 uppercase tracking-wider block mb-1">
            {t.txType}
          </label>
          <select
            id="paypal-tx-type"
            value={txType}
            onChange={(e) => setTxType(e.target.value as PaypalTransactionType)}
            className="w-full text-xs font-bold text-slate-900 bg-slate-50 border border-slate-200 rounded-xl py-2 px-2.5 outline-none focus:border-blue-600 focus:bg-white"
          >
            {Object.entries(PAYPAL_TRANSACTION_TYPES).map(([key, info]) => (
              <option key={key} value={key}>
                {info.icon} {info.name} — {info.description}
              </option>
            ))}
          </select>
        </div>

        {/* Region / Auslandsaufschlag Selector */}
        <div>
          <label htmlFor="paypal-region" className="text-[10px] font-extrabold text-slate-500 uppercase tracking-wider block mb-1">
            {t.regionLabel}
          </label>
          <select
            id="paypal-region"
            value={region}
            onChange={(e) => setRegion(e.target.value as RegionType)}
            className="w-full text-xs font-bold text-slate-900 bg-slate-50 border border-slate-200 rounded-xl py-2 px-2.5 outline-none focus:border-blue-600 focus:bg-white"
          >
            {Object.values(REGION_SURCHARGES).map((r) => (
              <option key={r.id} value={r.id}>
                {r.flag} {r.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};
