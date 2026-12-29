import React, { useState } from 'react';
import { X, ExternalLink, Table } from 'lucide-react';
import { REGION_SURCHARGES } from '../data/feeRules';
import { Language } from '../types';
import { translations } from '../i18n/translations';

interface FeeTableModalProps {
  isOpen: boolean;
  onClose: () => void;
  language?: Language;
}

export const FeeTableModal: React.FC<FeeTableModalProps> = ({ isOpen, onClose, language = 'de' }) => {
  const [activeTab, setActiveTab] = useState<'paypal' | 'kleinanzeigen' | 'ebay'>('paypal');
  const t = translations[language] || translations.de;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border border-gray-200 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="p-4 bg-slate-900 text-white flex items-center justify-between shrink-0 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Table className="w-5 h-5 text-blue-400" />
            <h2 className="text-base font-extrabold tracking-tight">{t.feeTableTitle}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selection */}
        <div className="grid grid-cols-3 gap-1 p-2 bg-slate-100 border-b border-slate-200 text-xs shrink-0">
          <button
            onClick={() => setActiveTab('paypal')}
            className={`py-2 px-2 rounded-xl font-extrabold transition-all ${
              activeTab === 'paypal' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-200'
            }`}
          >
            PayPal
          </button>
          <button
            onClick={() => setActiveTab('kleinanzeigen')}
            className={`py-2 px-2 rounded-xl font-extrabold transition-all ${
              activeTab === 'kleinanzeigen' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-200'
            }`}
          >
            Kleinanzeigen
          </button>
          <button
            onClick={() => setActiveTab('ebay')}
            className={`py-2 px-2 rounded-xl font-extrabold transition-all ${
              activeTab === 'ebay' ? 'bg-rose-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-200'
            }`}
          >
            eBay.de
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-4 overflow-y-auto space-y-4 text-xs">
          {activeTab === 'paypal' && (
            <div className="space-y-3">
              <div className="bg-blue-50 p-3 rounded-2xl border border-blue-200">
                <h3 className="font-bold text-blue-900 text-sm mb-1">{t.paypalTableTitle}</h3>
                <p className="text-blue-800 text-[11px]">
                  {t.paypalTableSub}
                </p>
              </div>

              <div className="border rounded-2xl overflow-hidden divide-y">
                <div className="bg-gray-50 p-2.5 font-bold text-gray-700 grid grid-cols-2">
                  <span>{t.colTxType}</span>
                  <span className="text-right">{t.colFee}</span>
                </div>

                <div className="p-2.5 grid grid-cols-2 bg-emerald-50/50">
                  <span className="font-semibold text-emerald-900">🤝 {t.friendsAndFamily}</span>
                  <span className="text-right font-bold text-emerald-700">0,00 % + 0,00 € ({t.feeFreeBadge})</span>
                </div>

                <div className="p-2.5 grid grid-cols-2">
                  <span className="font-semibold text-gray-800">🛍️ {t.goodsAndServices}</span>
                  <span className="text-right font-bold text-gray-900">2,49 % + 0,35 €</span>
                </div>

                <div className="p-2.5 grid grid-cols-2">
                  <span className="font-semibold text-gray-800">🏢 {t.businessAccount}</span>
                  <span className="text-right font-bold text-gray-900">2,49 % + 0,35 €</span>
                </div>

                <div className="p-2.5 grid grid-cols-2">
                  <span className="font-semibold text-gray-800">📱 {t.qrCode}</span>
                  <span className="text-right font-bold text-gray-900">0,90 % + 0,10 €</span>
                </div>

                <div className="p-2.5 grid grid-cols-2">
                  <span className="font-semibold text-gray-800">☕ {t.microPayment} (&lt; 10 €)</span>
                  <span className="text-right font-bold text-gray-900">10,00 % + 0,10 €</span>
                </div>

                <div className="p-2.5 grid grid-cols-2">
                  <span className="font-semibold text-gray-800">🎁 {t.donation}</span>
                  <span className="text-right font-bold text-gray-900">1,50 % + 0,35 €</span>
                </div>
              </div>

              {/* Auslandsaufschläge */}
              <div className="border rounded-2xl overflow-hidden divide-y mt-3">
                <div className="bg-gray-50 p-2.5 font-bold text-gray-700 grid grid-cols-2">
                  <span>{t.colRegion}</span>
                  <span className="text-right">{t.colSurcharge}</span>
                </div>
                {Object.values(REGION_SURCHARGES).map((r) => (
                  <div key={r.id} className="p-2.5 grid grid-cols-2">
                    <span className="font-medium text-gray-800">{r.flag} {r.label}</span>
                    <span className="text-right font-bold text-gray-900">
                      {r.percent === 0 ? t.noSurcharge : `+ ${r.percent.toFixed(2)} %`}
                    </span>
                  </div>
                ))}
              </div>

              {/* External Link */}
              <a
                href="https://www.paypal.com/de/webapps/mpp/paypal-fees"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-blue-600 hover:text-blue-800 font-bold underline mt-2"
              >
                <span>{t.officialPaypalLink}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          )}

          {activeTab === 'kleinanzeigen' && (
            <div className="space-y-3">
              <div className="bg-emerald-50 p-3 rounded-2xl border border-emerald-200">
                <h3 className="font-bold text-emerald-900 text-sm mb-1">{t.kleinanzeigenTableTitle}</h3>
                <p className="text-emerald-800 text-[11px]">
                  {t.kleinanzeigenTableSub}
                </p>
              </div>

              <div className="border rounded-2xl p-3 space-y-2 bg-gray-50">
                <div className="font-bold text-gray-900 text-sm">{t.buyerFeeFormula}</div>
                <div className="text-emerald-700 font-extrabold text-base bg-white p-2.5 rounded-xl border border-emerald-200 text-center">
                  {t.buyerFeeFormulaText}
                </div>
                <ul className="space-y-1 text-gray-600 text-[11px] list-disc pl-4">
                  <li>{t.kleinanzeigenBullet1}</li>
                  <li>{t.kleinanzeigenBullet2}</li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'ebay' && (
            <div className="space-y-3">
              <div className="bg-rose-50 p-3 rounded-2xl border border-rose-200">
                <h3 className="font-bold text-rose-900 text-sm mb-1">{t.ebayTableTitle}</h3>
                <p className="text-rose-800 text-[11px]">
                  Übersicht der eBay.de Gebühren für Privat- und Gewerbeverkäufer inklusive Anzeigen & Auslandsversand.
                </p>
              </div>

              <div className="border rounded-2xl divide-y text-xs">
                <div className="p-2.5 bg-gray-50 font-bold text-gray-700 flex justify-between">
                  <span>Verkäufer / Option</span>
                  <span className="text-right">Gebühr</span>
                </div>
                <div className="p-2.5 flex justify-between bg-emerald-50/50">
                  <span className="font-semibold text-emerald-900">👤 Privatverkäufer (Inland DE)</span>
                  <span className="font-bold text-emerald-700">0,00 % (GRATIS)</span>
                </div>
                <div className="p-2.5 flex justify-between">
                  <span className="font-semibold text-gray-800">🏢 Gewerblicher Verkäufer</span>
                  <span className="font-bold text-gray-900">~11,00 % + 0,35 €</span>
                </div>
                <div className="p-2.5 flex justify-between">
                  <span className="font-semibold text-gray-800">🌍 Auslandsverkauf (Privat)</span>
                  <span className="font-bold text-gray-900">+ 5,00 %</span>
                </div>
                <div className="p-2.5 flex justify-between">
                  <span className="font-semibold text-gray-800">🌍 Auslandsverkauf (Gewerblich)</span>
                  <span className="font-bold text-gray-900">+ 3,00 %</span>
                </div>
                <div className="p-2.5 flex justify-between bg-amber-50/50">
                  <span className="font-semibold text-amber-950">🚀 Angebot bewerben (Anzeigen)</span>
                  <span className="font-bold text-amber-900">Gewählte % + 19% MwSt</span>
                </div>
              </div>

              <div className="border rounded-2xl p-3 space-y-2 bg-gray-50">
                <div className="font-bold text-gray-900 text-sm">{t.ebayFormulaTitle}</div>
                <div className="space-y-1 bg-white p-2.5 rounded-xl border border-gray-200 text-gray-800 font-semibold text-[11px]">
                  <div>1. Gesamtbetrag = Kaufpreis + Versandkosten</div>
                  <div>2. eBay Gebühr = Basisgebühr + Auslandsaufschlag + Anzeigengebühr</div>
                  <div>3. Auszahlung = Gesamtbetrag - eBay Gebühren</div>
                  <div className="text-rose-600 font-bold">4. Reingewinn = Auszahlung - tatsächliches Porto</div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-3 bg-gray-50 border-t flex justify-end shrink-0">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-900 text-white text-xs font-bold rounded-xl hover:bg-gray-800 transition-all"
          >
            {t.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
