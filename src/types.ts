import { Language } from './i18n/translations';

export type { Language };

export type AppMode = 'paypal' | 'kleinanzeigen' | 'ebay';

export type AccountType = 'privat' | 'geschaeft';

export type CalculationDirection = 'forward' | 'backward'; // forward = 'Ich erhalte' / 'Verkäufer-Sicht', backward = 'Rückwärts' / 'Sollen ankommen'

export type PaypalTransactionType = 
  | 'waren'             // Waren & Dienstleistungen
  | 'familie'           // Familie & Freunde (0 € Gebühr)
  | 'qr'                // QR-Code
  | 'sonstige'          // Sonstige Transaktionen
  | 'mikro'             // Mikrozahlung
  | 'spende'            // Spende
  | 'spende_g';         // Gemeinnützige Spende

export type RegionType = 
  | 'ewr'               // Inland / EWR (0%)
  | 'uk'                // Großbritannien (+1.29%)
  | 'usa_ca'            // USA & Kanada (+1.99%)
  | 'andere';           // Andere Märkte / Weltweit (+2.99%)

export interface PaypalFeeRule {
  percent: number;      // e.g. 2.49 for 2.49%
  fixed: number;        // e.g. 0.35 for 0.35 €
  name: string;
  description: string;
}

export interface RegionSurcharge {
  id: RegionType;
  label: string;
  flag: string;
  percent: number;      // e.g. 1.29 for +1.29%
}

export interface PaypalCalculationResult {
  grossAmount: number;   // Bruttobetrag (Sender zahlt / Zahlbetrag)
  feeAmount: number;     // PayPal Gebühr
  netAmount: number;     // Nettobetrag (Empfänger erhält)
  effectiveRate: number; // Effektiver Gebührensatz in %
  percentageFee: number; // Prozentualer Anteil
  fixedFee: number;      // Fixer Anteil (0.35 €)
  surchargeFee: number;  // Auslandsaufschlag
}

export interface KleinanzeigenCalculationResult {
  price: number;         // Angebotspreis / Artikelpreis
  shippingCost: number;  // Liefergebühr / Versandkosten
  feeAmount: number;     // Sicher Bezahlen Gebühr (4,5% + 0,50 €)
  totalBuyerPays: number;// Gesamtkosten Käufer (Artikelpreis + Gebühr + Liefergebühr)
  sellerReceives: number;// Auszahlung Verkäufer (Artikelpreis)
  direction: CalculationDirection;
}

export interface EbayCalculationResult {
  itemPrice: number;            // Artikelpreis
  shippingCost: number;         // Versandkosten / Porto
  totalAmount: number;          // Gesamtpreis (Artikel + Versand)
  sellerType: 'privat' | 'gewerblich';
  isInternational: boolean;     // Auslandsverkauf
  isPromoted: boolean;          // Bewerben
  promotedRatePercent: number;  // e.g. 10.0%
  
  // Fee Breakdown
  baseFeeRatePercent: number;   // 0% for privat, 11% for gewerblich
  baseFeeFixed: number;         // 0 € for privat, 0.35 € for gewerblich
  baseFeeAmount: number;        // Base eBay selling fee
  
  intlFeeRatePercent: number;   // e.g. 5.0% for privat, 3.0% for gewerblich
  intlFeeAmount: number;        // International fee
  
  promotedFeeNet: number;       // Net ad fee (totalAmount * rate)
  promotedFeeMwst: number;      // 19% MwSt on ad fee
  promotedFeeTotal: number;     // Net ad fee + MwSt
  
  totalFeeAmount: number;       // Total of all eBay fees
  ebayPayout: number;           // Auszahlung von eBay (totalAmount - totalFeeAmount)
  actualShippingCost: number;   // Tatsächliches Porto (Selbstkosten des Verkäufers)
  pureGain: number;             // Reingewinn (ebayPayout - actualShippingCost)
  feeRatePercent: number;       // Overall effective fee percentage
  feeAmount: number;            // Same as totalFeeAmount for backward compatibility
}

export interface EbayIntlCompensationResult {
  itemPrice: number;
  inlandShipping: number;
  realIntlShipping: number;
  targetPureGain: number;
  recommendedIntlShippingPrice: number;
  intlTotalAmount: number;
  domesticResult: EbayCalculationResult;
  intlResult: EbayCalculationResult;
  compensatedExtraAmount: number;
}

export interface UserSettings {
  defaultMode: AppMode;
  // PayPal mode defaults
  paypalDefaultDirection: CalculationDirection;
  paypalDefaultAccountType: AccountType;
  paypalDefaultTxType: PaypalTransactionType;
  paypalDefaultRegion: RegionType;
  // Kleinanzeigen mode defaults
  kleinanzeigenDefaultDirection: CalculationDirection;
  // eBay mode defaults
  ebayDefaultSellerType: 'privat' | 'gewerblich';
  ebayDefaultIsInternational: boolean;
  ebayDefaultIsPromoted: boolean;
  ebayDefaultPromotedRate: number; // 10.0 by default
  ebayDefaultCommercialRate: number; // 11.0 by default
  ebayDefaultFeeRate: number; // 5.0 or 11.0 by default
  ebayDefaultShippingCost: number; // 0.0 by default
  // Legacy alias fields for backward compatibility
  defaultAccountType?: AccountType;
  defaultPaypalTransactionType?: PaypalTransactionType;
  defaultRegion?: RegionType;
  defaultDirection?: CalculationDirection;
  defaultEbayFeeRate?: number;
  defaultEbayIntSurcharge?: number;
  theme: 'light' | 'dark' | 'system';
  language: Language;
}
