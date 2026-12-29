import { 
  AccountType, 
  EbayCalculationResult, 
  EbayIntlCompensationResult,
  KleinanzeigenCalculationResult, 
  PaypalCalculationResult, 
  PaypalFeeRule, 
  PaypalTransactionType, 
  RegionSurcharge, 
  RegionType,
  UserSettings
} from '../types';

export const REGION_SURCHARGES: Record<RegionType, RegionSurcharge> = {
  ewr: {
    id: 'ewr',
    label: 'Deutschland / EWR',
    flag: '🇩🇪',
    percent: 0.0,
  },
  uk: {
    id: 'uk',
    label: 'Großbritannien (+1.29%)',
    flag: '🇬🇧',
    percent: 1.29,
  },
  usa_ca: {
    id: 'usa_ca',
    label: 'USA & Kanada (+1.99%)',
    flag: '🇺🇸',
    percent: 1.99,
  },
  andere: {
    id: 'andere',
    label: 'Andere Märkte / Weltweit (+2.99%)',
    flag: '🌐',
    percent: 2.99,
  },
};

export const PAYPAL_TRANSACTION_TYPES: Record<PaypalTransactionType, { name: string; icon: string; description: string }> = {
  waren: {
    name: 'Waren & Dienstleistungen',
    icon: '🛍️',
    description: 'Standard Käuferschutz (2,49% + 0,35 €)',
  },
  familie: {
    name: 'Familie & Freunde',
    icon: '🤝',
    description: 'Kostenlos im Inland (0,00% + 0,00 €)',
  },
  qr: {
    name: 'QR-Code',
    icon: '📱',
    description: 'Verkauf über QR-Code (0,90% / 1,10% + 0,10 €)',
  },
  sonstige: {
    name: 'Sonstige Transaktionen',
    icon: '💳',
    description: 'Kartenzahlungen & Sonstiges (2,49% + 0,35 €)',
  },
  mikro: {
    name: 'Mikrozahlung',
    icon: '☕',
    description: 'Kleine Beträge unter 10 € (10,00% + 0,10 €)',
  },
  spende: {
    name: 'Spende',
    icon: '🎁',
    description: 'Standard-Spenden (1,50% + 0,35 €)',
  },
  spende_g: {
    name: 'Gemeinnützige Spende',
    icon: '🏛️',
    description: 'Anerkannte Organisationen (1,50% + 0,35 €)',
  },
};

export const DEFAULT_SETTINGS: UserSettings = {
  defaultMode: 'paypal',
  // PayPal defaults
  paypalDefaultDirection: 'forward',
  paypalDefaultAccountType: 'privat',
  paypalDefaultTxType: 'waren',
  paypalDefaultRegion: 'ewr',
  // Kleinanzeigen defaults
  kleinanzeigenDefaultDirection: 'forward',
  // eBay defaults
  ebayDefaultSellerType: 'privat',
  ebayDefaultIsInternational: false,
  ebayDefaultIsPromoted: false,
  ebayDefaultPromotedRate: 10.0,
  ebayDefaultCommercialRate: 11.0,
  ebayDefaultFeeRate: 0.0,
  ebayDefaultShippingCost: 0.0,
  // Legacy alias fields for backward compatibility
  defaultAccountType: 'privat',
  defaultPaypalTransactionType: 'waren',
  defaultRegion: 'ewr',
  defaultDirection: 'forward',
  defaultEbayFeeRate: 5.0,
  defaultEbayIntSurcharge: 0.0,
  theme: 'light',
  language: 'de',
};

// Returns standard PayPal fee rule based on account type and transaction type
export function getPaypalFeeRule(txType: PaypalTransactionType, accType: AccountType): PaypalFeeRule {
  if (txType === 'familie') {
    return {
      percent: 0.0,
      fixed: 0.0,
      name: 'Familie & Freunde',
      description: 'Keine Gebühren für inländische Zahlungen'
    };
  }

  if (txType === 'mikro') {
    return {
      percent: 10.0,
      fixed: 0.10,
      name: 'Mikrozahlung',
      description: 'Optimiert für Kleinbeträge'
    };
  }

  if (txType === 'qr') {
    return {
      percent: 0.9,
      fixed: 0.10,
      name: 'QR-Code',
      description: 'QR-Code Bezahlung'
    };
  }

  if (txType === 'spende' || txType === 'spende_g') {
    return {
      percent: 1.5,
      fixed: 0.35,
      name: txType === 'spende_g' ? 'Gemeinnützige Spende' : 'Spende',
      description: 'Vergünstigter Spendentarif'
    };
  }

  // Standard Waren & Dienstleistungen / Sonstige
  if (accType === 'geschaeft') {
    return {
      percent: 2.49,
      fixed: 0.35,
      name: 'Geschäftskonto Standard',
      description: 'Standard Händlergebühr (Staffelung möglich)'
    };
  }

  return {
    percent: 2.49,
    fixed: 0.35,
    name: 'Privatkonto Standard',
    description: 'Standard Waren & Dienstleistungen'
  };
}

// Calculate PayPal fee
export function calculatePaypalFee(
  amount: number,
  direction: 'forward' | 'backward',
  txType: PaypalTransactionType,
  accType: AccountType,
  region: RegionType
): PaypalCalculationResult {
  const baseRule = getPaypalFeeRule(txType, accType);
  const regionSurcharge = REGION_SURCHARGES[region];
  
  // Total percentage = base percentage + region surcharge
  const totalPercentRate = baseRule.percent + (txType === 'familie' ? 0 : regionSurcharge.percent);
  const fixedFee = baseRule.fixed;

  if (amount <= 0) {
    return {
      grossAmount: 0,
      feeAmount: 0,
      netAmount: 0,
      effectiveRate: 0,
      percentageFee: 0,
      fixedFee: 0,
      surchargeFee: 0,
    };
  }

  let grossAmount = 0;
  let netAmount = 0;
  let feeAmount = 0;

  if (direction === 'forward') {
    // Input is Gross (Amount paid by sender)
    grossAmount = amount;
    const percentagePart = grossAmount * (totalPercentRate / 100);
    feeAmount = Math.round((percentagePart + fixedFee) * 100) / 100;
    netAmount = Math.max(0, Math.round((grossAmount - feeAmount) * 100) / 100);
  } else {
    // Input is desired Net (Amount receiver wants)
    netAmount = amount;
    if (totalPercentRate >= 100) {
      grossAmount = netAmount;
      feeAmount = 0;
    } else if (txType === 'familie') {
      grossAmount = netAmount;
      feeAmount = 0;
    } else {
      // Formula: Gross = (Net + Fixed) / (1 - Rate)
      const denominator = 1 - (totalPercentRate / 100);
      grossAmount = Math.round(((netAmount + fixedFee) / denominator) * 100) / 100;
      feeAmount = Math.round((grossAmount - netAmount) * 100) / 100;
    }
  }

  const surchargeFeePart = Math.round((grossAmount * (regionSurcharge.percent / 100)) * 100) / 100;
  const percentageFeePart = Math.round((grossAmount * (baseRule.percent / 100)) * 100) / 100;
  const effectiveRate = grossAmount > 0 ? Math.round(((feeAmount / grossAmount) * 100) * 100) / 100 : 0;

  return {
    grossAmount,
    feeAmount,
    netAmount,
    effectiveRate,
    percentageFee: percentageFeePart,
    fixedFee,
    surchargeFee: surchargeFeePart,
  };
}

// Kleinanzeigen "Sicher bezahlen" calculation (4.5% + 0.50 €)
export function calculateKleinanzeigenFee(
  amount: number,
  direction: 'forward' | 'backward',
  shippingCost: number = 0
): KleinanzeigenCalculationResult {
  const safeShipping = Math.max(0, shippingCost);

  if (amount <= 0) {
    return {
      price: 0,
      shippingCost: safeShipping,
      feeAmount: 0,
      totalBuyerPays: safeShipping,
      sellerReceives: 0,
      direction,
    };
  }

  const variableRate = 0.045; // 4.5%
  const fixedFee = 0.50; // 0,50 € (Kleinanzeigen updated standard)

  if (direction === 'forward') {
    // Input is Sale Price (Artikelpreis / Angebotspreis)
    const price = amount;
    // Fee is calculated strictly on item price, NOT on shipping
    const feeAmount = Math.round((price * variableRate + fixedFee) * 100) / 100;
    const totalBuyerPays = Math.round((price + feeAmount + safeShipping) * 100) / 100;
    const sellerReceives = price;

    return {
      price,
      shippingCost: safeShipping,
      feeAmount,
      totalBuyerPays,
      sellerReceives,
      direction,
    };
  } else {
    // Backward: Input is Total amount buyer pays
    const totalBuyerPays = amount;
    // Deduct shipping first, as shipping is not subject to the percentage fee
    const amountForPriceAndFee = Math.max(0, totalBuyerPays - safeShipping);
    // Price * 1.045 + 0.50 = amountForPriceAndFee => Price = (amountForPriceAndFee - 0.50) / 1.045
    const price = Math.max(0, Math.round(((amountForPriceAndFee - fixedFee) / (1 + variableRate)) * 100) / 100);
    const feeAmount = Math.round((amountForPriceAndFee - price) * 100) / 100;
    const sellerReceives = price;

    return {
      price,
      shippingCost: safeShipping,
      feeAmount,
      totalBuyerPays,
      sellerReceives,
      direction,
    };
  }
}

export interface EbayCalculationOptions {
  itemPrice?: number;
  shippingCost?: number;
  actualShippingCost?: number; // Optional actual postage expense paid by seller
  sellerType?: 'privat' | 'gewerblich';
  isInternational?: boolean;
  isPromoted?: boolean;
  promotedRatePercent?: number; // default 10.0
  commercialRatePercent?: number; // default 11.0
  commercialFixedFee?: number; // default 0.35
  customIntlRatePercent?: number; // optional override
}

// eBay.de calculation with Privat/Gewerblich, Auslandsverkauf & Promoted Listings (Bewerben)
export function calculateEbayFee(
  itemPrice: number,
  shippingCost: number,
  optionsOrRate?: number | EbayCalculationOptions
): EbayCalculationResult {
  let sellerType: 'privat' | 'gewerblich' = 'privat';
  let isInternational = false;
  let isPromoted = false;
  let promotedRatePercent = 10.0;
  let commercialRatePercent = 11.0;
  let commercialFixedFee = 0.35;
  let customIntlRate: number | undefined;
  let customActualShipping: number | undefined;

  if (typeof optionsOrRate === 'number') {
    // Backward compatibility call: calculateEbayFee(price, shipping, feeRate)
    if (optionsOrRate > 0) {
      isInternational = true;
      customIntlRate = optionsOrRate;
    }
  } else if (typeof optionsOrRate === 'object' && optionsOrRate !== null) {
    sellerType = optionsOrRate.sellerType || 'privat';
    isInternational = !!optionsOrRate.isInternational;
    isPromoted = !!optionsOrRate.isPromoted;
    if (optionsOrRate.promotedRatePercent !== undefined) promotedRatePercent = optionsOrRate.promotedRatePercent;
    if (optionsOrRate.commercialRatePercent !== undefined) commercialRatePercent = optionsOrRate.commercialRatePercent;
    if (optionsOrRate.commercialFixedFee !== undefined) commercialFixedFee = optionsOrRate.commercialFixedFee;
    if (optionsOrRate.customIntlRatePercent !== undefined) customIntlRate = optionsOrRate.customIntlRatePercent;
    if (optionsOrRate.actualShippingCost !== undefined) customActualShipping = optionsOrRate.actualShippingCost;
  }

  const safePrice = Math.max(0, itemPrice);
  const safeShipping = Math.max(0, shippingCost);
  const safeActualShipping = customActualShipping !== undefined ? Math.max(0, customActualShipping) : safeShipping;
  const totalAmount = Math.round((safePrice + safeShipping) * 100) / 100;

  if (totalAmount <= 0) {
    return {
      itemPrice: 0,
      shippingCost: safeShipping,
      actualShippingCost: safeActualShipping,
      totalAmount: 0,
      sellerType,
      isInternational,
      isPromoted,
      promotedRatePercent,
      baseFeeRatePercent: sellerType === 'gewerblich' ? commercialRatePercent : 0,
      baseFeeFixed: sellerType === 'gewerblich' ? commercialFixedFee : 0,
      baseFeeAmount: 0,
      intlFeeRatePercent: isInternational ? (customIntlRate ?? (sellerType === 'privat' ? 5.0 : 3.0)) : 0,
      intlFeeAmount: 0,
      promotedFeeNet: 0,
      promotedFeeMwst: 0,
      promotedFeeTotal: 0,
      totalFeeAmount: 0,
      ebayPayout: 0,
      pureGain: -safeActualShipping,
      feeRatePercent: 0,
      feeAmount: 0,
    };
  }

  // 1. Base eBay selling fee
  let baseFeeRatePercent = 0;
  let baseFeeFixed = 0;
  let baseFeeAmount = 0;

  if (sellerType === 'gewerblich') {
    baseFeeRatePercent = commercialRatePercent;
    baseFeeFixed = commercialFixedFee;
    baseFeeAmount = Math.round((totalAmount * (baseFeeRatePercent / 100) + baseFeeFixed) * 100) / 100;
  } else {
    // Privat seller in Germany: 0% base selling fee
    baseFeeRatePercent = 0;
    baseFeeFixed = 0;
    baseFeeAmount = 0;
  }

  // 2. International fee (Auslandsverkauf)
  let intlFeeRatePercent = 0;
  let intlFeeAmount = 0;

  if (isInternational) {
    intlFeeRatePercent = customIntlRate ?? (sellerType === 'privat' ? 5.0 : 3.0);
    intlFeeAmount = Math.round((totalAmount * (intlFeeRatePercent / 100)) * 100) / 100;
  }

  // 3. Promoted listing fee (Bewerben / Anzeigen Standard)
  let promotedFeeNet = 0;
  let promotedFeeMwst = 0;
  let promotedFeeTotal = 0;

  if (isPromoted && promotedRatePercent > 0) {
    // Ad rate applied to total transaction amount (item + shipping)
    promotedFeeNet = Math.round((totalAmount * (promotedRatePercent / 100)) * 100) / 100;
    // 19% German MwSt on ad fee
    promotedFeeMwst = Math.round((promotedFeeNet * 0.19) * 100) / 100;
    promotedFeeTotal = Math.round((promotedFeeNet + promotedFeeMwst) * 100) / 100;
  }

  // Total fees
  const totalFeeAmount = Math.round((baseFeeAmount + intlFeeAmount + promotedFeeTotal) * 100) / 100;
  const ebayPayout = Math.round((totalAmount - totalFeeAmount) * 100) / 100;
  const pureGain = Math.round((ebayPayout - safeActualShipping) * 100) / 100;
  const effectiveFeePercent = Math.round(((totalFeeAmount / totalAmount) * 100) * 100) / 100;

  return {
    itemPrice: safePrice,
    shippingCost: safeShipping,
    actualShippingCost: safeActualShipping,
    totalAmount,
    sellerType,
    isInternational,
    isPromoted,
    promotedRatePercent,
    baseFeeRatePercent,
    baseFeeFixed,
    baseFeeAmount,
    intlFeeRatePercent,
    intlFeeAmount,
    promotedFeeNet,
    promotedFeeMwst,
    promotedFeeTotal,
    totalFeeAmount,
    ebayPayout,
    pureGain,
    feeRatePercent: effectiveFeePercent,
    feeAmount: totalFeeAmount,
  };
}

// Expert Mode: Calculate recommended international shipping price on eBay to compensate international fees & postage
export function calculateEbayIntlCompensation(
  itemPrice: number,
  inlandShipping: number,
  realIntlShipping: number,
  options?: Omit<EbayCalculationOptions, 'itemPrice' | 'shippingCost' | 'isInternational'>
): EbayIntlCompensationResult {
  const sellerType = options?.sellerType || 'privat';
  const isPromoted = !!options?.isPromoted;
  const promotedRatePercent = options?.promotedRatePercent ?? 10.0;
  const commercialRatePercent = options?.commercialRatePercent ?? 11.0;
  const commercialFixedFee = options?.commercialFixedFee ?? 0.35;

  // 1. Calculate domestic baseline result
  const domesticResult = calculateEbayFee(itemPrice, inlandShipping, {
    sellerType,
    isInternational: false,
    isPromoted,
    promotedRatePercent,
    commercialRatePercent,
    commercialFixedFee,
  });

  const targetPureGain = domesticResult.pureGain;

  // 2. Fee percentage structure for international sale
  const baseFeeRatePercent = sellerType === 'gewerblich' ? commercialRatePercent : 0;
  const baseFeeFixed = sellerType === 'gewerblich' ? commercialFixedFee : 0;
  const intlFeeRatePercent = options?.customIntlRatePercent ?? (sellerType === 'privat' ? 5.0 : 3.0);
  const promotedFeeTotalRate = isPromoted ? (promotedRatePercent * 1.19) : 0;

  const totalFeeRatePercent = baseFeeRatePercent + intlFeeRatePercent + promotedFeeTotalRate;
  const rateFraction = Math.min(0.99, totalFeeRatePercent / 100);

  // 3. Formula for required Total Buyer Payment (Item Price + Intl Shipping Price):
  // (ItemPrice + S_intl) * (1 - rateFraction) - baseFeeFixed - realIntlShipping = targetPureGain
  // => (ItemPrice + S_intl) = (targetPureGain + realIntlShipping + baseFeeFixed) / (1 - rateFraction)
  const requiredTotalBuyerPays = Math.round(((targetPureGain + realIntlShipping + baseFeeFixed) / (1 - rateFraction)) * 100) / 100;

  // S_intl to charge on eBay
  const recommendedIntlShippingPrice = Math.max(0, Math.round((requiredTotalBuyerPays - itemPrice) * 100) / 100);

  // 4. Detailed calculation of the international transaction with this recommended shipping price
  const intlResult = calculateEbayFee(itemPrice, recommendedIntlShippingPrice, {
    sellerType,
    isInternational: true,
    isPromoted,
    promotedRatePercent,
    commercialRatePercent,
    commercialFixedFee,
  });

  // Re-calculate pureGain with seller's real international postage cost
  const actualIntlPureGain = Math.round((intlResult.ebayPayout - realIntlShipping) * 100) / 100;
  intlResult.pureGain = actualIntlPureGain;

  return {
    itemPrice,
    inlandShipping,
    realIntlShipping,
    targetPureGain,
    recommendedIntlShippingPrice,
    intlTotalAmount: itemPrice + recommendedIntlShippingPrice,
    domesticResult,
    intlResult,
    compensatedExtraAmount: Math.round((recommendedIntlShippingPrice - realIntlShipping) * 100) / 100,
  };
}

// Formatting currency in German format (e.g., 1.234,56 €)
export function formatEuro(value: number): string {
  if (isNaN(value)) return '0,00 €';
  return new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}
