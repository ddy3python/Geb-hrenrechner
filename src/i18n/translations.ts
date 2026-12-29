export type Language = 'de' | 'en' | 'uk';

export interface TranslationKeys {
  // General & Header
  appTitle: string;
  deBadge: string;
  paypalSub: string;
  kleinanzeigenSub: string;
  ebaySub: string;
  tableBtn: string;
  appBtn: string;
  settingsTitle: string;
  
  // Modes
  paypal: string;
  kleinanzeigen: string;
  ebay: string;

  // Offline Banner
  offlineBanner: string;

  // Common Inputs & Toggles
  amountLabel: string;
  itemPriceLabel: string;
  totalBuyerLabel: string;
  shippingLabel: string;
  feeFreeBadge: string;
  sellingPriceLabel: string;
  
  // Direction Toggle
  sellerMode: string;
  buyerMode: string;
  sellerModeDesc: string;
  buyerModeDesc: string;

  // PayPal specifics
  accountType: string;
  privateAccount: string;
  businessAccount: string;
  txType: string;
  goodsAndServices: string;
  friendsAndFamily: string;
  qrCode: string;
  microPayment: string;
  donation: string;
  regionLabel: string;
  germanyEwr: string;
  ukRegion: string;
  usaCaRegion: string;
  otherRegion: string;
  
  // PayPal Result Card
  netPayout: string;
  buyerTotalGross: string;
  paypalFee: string;
  effectiveFee: string;
  fixedFeeComponent: string;
  percentageComponent: string;
  surchargeComponent: string;
  paypalNoteForward: string;
  paypalNoteBackward: string;
  paypalFriendsNote: string;

  // Kleinanzeigen specifics
  sicherBezahlenBadge: string;
  shippingPickup: string;
  summaryTitle: string;
  itemPrice: string;
  shippingCost: string;
  buyerFee: string;
  totalBuyerAmount: string;
  kleinanzeigenNote: string;

  // eBay specifics
  sellerTypeLabel: string;
  privatSeller: string;
  gewerblichSeller: string;
  auslandsverkaufLabel: string;
  auslandsverkaufDesc: string;
  bewerbenLabel: string;
  bewerbenDesc: string;
  promotedRateLabel: string;
  customActualShippingCheck: string;
  customActualShippingLabel: string;
  customActualShippingDesc: string;
  ebayBaseFee: string;
  ebayIntlFee: string;
  ebayAdFee: string;
  ebayAdMwst: string;
  totalEbayFees: string;
  ebayFeeRateLabel: string;
  ebayDefaultFee: string;
  ebayPayout: string;
  pureProfit: string;
  ebayFeeComponent: string;
  ebayNote: string;

  // Expert Compensation Mode
  expertModeTitle: string;
  expertModeSubtitle: string;
  calcModeStandard: string;
  calcModeCompensator: string;
  realIntlShippingLabel: string;
  recommendedIntlShippingTitle: string;
  compensationExplanation: string;
  targetDomesticGain: string;
  intlBuyerPrice: string;

  // Presets & Buttons
  quickPresets: string;
  clearBtn: string;

  // Result Card Common
  breakdownSeller: string;
  breakdownBuyer: string;
  copyBtn: string;
  copiedBtn: string;

  // Settings Modal
  languageLabel: string;
  defaultModeLabel: string;
  themeLabel: string;
  lightTheme: string;
  darkTheme: string;
  systemTheme: string;
  closeBtn: string;
  saveBtn: string;
  settingsDesc: string;
  startModeLabel: string;
  paypalTab: string;
  kleinanzeigenTab: string;
  ebayTab: string;
  calcDirection: string;
  paypalStandards: string;
  kleinanzeigenStandards: string;
  ebayStandards: string;
  resetBtn: string;
  saveSettingsBtn: string;
  savedSuccess: string;
  portoSuffix: string;

  // Fee Table Modal
  feeTableTitle: string;
  paypalTableSection: string;
  kleinanzeigenTableSection: string;
  ebayTableSection: string;
  paypalTableTitle: string;
  paypalTableSub: string;
  colTxType: string;
  colFee: string;
  colRegion: string;
  colSurcharge: string;
  noSurcharge: string;
  officialPaypalLink: string;
  kleinanzeigenTableTitle: string;
  kleinanzeigenTableSub: string;
  buyerFeeFormula: string;
  buyerFeeFormulaText: string;
  kleinanzeigenBullet1: string;
  kleinanzeigenBullet2: string;
  ebayTableTitle: string;
  ebayTableSub: string;
  ebayFormulaTitle: string;
  ebayFormula1: string;
  ebayFormula2: string;
  ebayFormula3: string;
  ebayFormula4: string;

  // APK / PWA Modal
  apkModalTitle: string;
  apkModalHeader: string;
  apkStatusReady: string;
  apkStatusDesc: string;
  installDirectBtn: string;
  installedSuccess: string;
  twoWaysTitle: string;
  method1Title: string;
  method1Recommended: string;
  method1Desc: string;
  method2Title: string;
  method2Desc: string;
  alertManualInstall: string;
}

export const translations: Record<Language, TranslationKeys> = {
  de: {
    // General & Header
    appTitle: 'GebührenCheck',
    deBadge: 'DE 🇩🇪',
    paypalSub: 'PayPal • Gebührenrechner',
    kleinanzeigenSub: 'Kleinanzeigen • Sicher Bezahlen',
    ebaySub: 'eBay.de • Reingewinn-Rechner',
    tableBtn: 'Tabelle',
    appBtn: 'App',
    settingsTitle: 'Einstellungen',
    
    // Modes
    paypal: 'PayPal',
    kleinanzeigen: 'Kleinanzeigen',
    ebay: 'eBay.de',

    // Offline Banner
    offlineBanner: 'Offline-Modus aktiv – App funktioniert 100% ohne Internet!',

    // Common Inputs & Toggles
    amountLabel: 'BETRAG (€)',
    itemPriceLabel: 'Artikelpreis / Angebotspreis (€)',
    totalBuyerLabel: 'Käufer Gesamtzahlung (€)',
    shippingLabel: 'Liefergebühr / Versandkosten (€)',
    feeFreeBadge: 'Gebührenfrei',
    sellingPriceLabel: 'VERKAUFSPREIS',
    
    // Direction Toggle
    sellerMode: 'Ich erhalte (Verkäufer)',
    buyerMode: 'Ich sende (Käufer)',
    sellerModeDesc: 'Gib den Artikelpreis an, den du erhalten möchtest',
    buyerModeDesc: 'Gib den Gesamtbetrag an, den der Käufer zahlt',

    // PayPal specifics
    accountType: 'Konto-Typ',
    privateAccount: 'Privatkonto',
    businessAccount: 'Geschäftskonto',
    txType: 'Transaktionsart',
    goodsAndServices: 'Waren & Dienstleistungen',
    friendsAndFamily: 'Familie & Freunde (0 €)',
    qrCode: 'QR-Code',
    microPayment: 'Mikrozahlung',
    donation: 'Spende',
    regionLabel: 'Empfänger / Kundenregion',
    germanyEwr: 'Deutschland / EWR (0%)',
    ukRegion: 'Großbritannien (+1,29%)',
    usaCaRegion: 'USA & Kanada (+1,99%)',
    otherRegion: 'Andere Länder (+2,99%)',
    
    // PayPal Result Card
    netPayout: 'Netto-Erlös (Auszahlung)',
    buyerTotalGross: 'Soll-Käuferzahlung (Brutto)',
    paypalFee: 'PayPal Gebühr',
    effectiveFee: 'Effektive Gebühr',
    fixedFeeComponent: 'Fixe Gebühr',
    percentageComponent: 'Prozentuale Gebühr',
    surchargeComponent: 'Auslandsaufschlag',
    paypalNoteForward: 'Berechnung nach offiziellen PayPal Deutschland Gebühren (2,49% + 0,35 €).',
    paypalNoteBackward: 'Rückwärtsberechnung inkl. PayPal Gebühren und Auslandsaufschlägen.',
    paypalFriendsNote: 'Familie & Freunde Überweisungen sind innerhalb der EU kostenlos (0 € Gebühr).',

    // Kleinanzeigen specifics
    sicherBezahlenBadge: 'Sicher bezahlen',
    shippingPickup: '0 € (Abholung)',
    summaryTitle: 'Zusammenfassung der Kosten',
    itemPrice: 'Artikelpreis:',
    shippingCost: 'Liefergebühr (Versand):',
    buyerFee: 'Käuferschutz-Gebühr (4,5% + 0,50 €):',
    totalBuyerAmount: 'Gesamtsumme Käufer:',
    kleinanzeigenNote: 'Bei Kleinanzeigen "Sicher bezahlen" trägt der Käufer die Käuferschutzgebühr (4,5% + 0,50 €). Die Liefergebühr wird ohne zusätzliche Gebühren addiert.',

    // eBay specifics
    sellerTypeLabel: 'Verkäufer-Typ',
    privatSeller: 'Privat (0% Inland)',
    gewerblichSeller: 'Gewerblich (11% + 0,35 €)',
    auslandsverkaufLabel: 'Auslandsverkauf (International)',
    auslandsverkaufDesc: 'Internationale Verkaufsgebühr (5% Privat / 3% Gewerblich)',
    bewerbenLabel: 'Angebot bewerben (Anzeigen Standard)',
    bewerbenDesc: 'Werbegebühr auf Gesamtbetrag zzgl. 19% MwSt',
    promotedRateLabel: 'Anzeigen-Gebührensatz (%)',
    customActualShippingCheck: 'Abweichende Portokosten (Deine Selbstkosten)',
    customActualShippingLabel: 'Tatsächliches Porto / Selbstkosten (€)',
    customActualShippingDesc: 'Falls dein Porto abweicht von dem, was der Käufer zahlt (z.B. Käufer zahlt 5,00 €, Porto kostet dich 4,50 € oder 6,00 €)',
    ebayBaseFee: 'eBay Basis-Verkaufsprovision',
    ebayIntlFee: 'Auslandsgebühr',
    ebayAdFee: 'Anzeigengebühr (Netto)',
    ebayAdMwst: '19% MwSt auf Anzeigengebühr',
    totalEbayFees: 'Gesamte eBay Gebühren',
    ebayFeeRateLabel: 'eBay Gebührensatz',
    ebayDefaultFee: 'Standard (0% Privat / 11% Gewerblich)',
    ebayPayout: 'Auszahlung von eBay',
    pureProfit: 'Reingewinn (nach Versand)',
    ebayFeeComponent: 'eBay Gebühren',
    ebayNote: 'Seit März 2023 verkaufen Privatverkäufer auf eBay.de im Inland kostenlos (0% Gebühr). Bei Auslandsverkauf fallen 5% Gebühr an. Bei Bewerben (Anzeigen Standard) fällt der gewählte Prozentsatz zzgl. 19% MwSt an.',

    // Expert Compensation Mode
    expertModeTitle: 'Auslandsporto-Kompensation (Pro)',
    expertModeSubtitle: 'Berechne den optimalen Auslandsversandpreis auf eBay, um Gebühren & Zusatzporto exakt zu kompensieren',
    calcModeStandard: 'Standard Rechner',
    calcModeCompensator: 'Auslands-Kompensation (Pro)',
    realIntlShippingLabel: 'Tatsächliches Auslandsporto (Deine realen Kosten)',
    recommendedIntlShippingTitle: 'Empfohlener Versandpreis auf eBay (Ausland)',
    compensationExplanation: 'Trage diesen Versandpreis bei eBay für den Auslandsversand ein! Dadurch bleibt dein Reingewinn exakt gleich wie beim Inlandsverkauf.',
    targetDomesticGain: 'Ziel-Reingewinn (Inlandsverkauf)',
    intlBuyerPrice: 'Gesamtkaufpreis für Auslands-Käufer',

    // Presets
    quickPresets: 'Schnellwahl',
    clearBtn: 'Löschen',

    // Result Card Common
    breakdownSeller: 'Verkäufer Erlös',
    breakdownBuyer: 'Käufer Gesamtzahlung',
    copyBtn: 'Ergebnis kopieren',
    copiedBtn: 'Kopiert!',

    // Settings Modal
    languageLabel: 'Sprache / Language / Мова',
    defaultModeLabel: 'Standard-Rechner beim Start',
    themeLabel: 'Erscheinungsbild',
    lightTheme: 'Hell',
    darkTheme: 'Dunkel',
    systemTheme: 'System',
    closeBtn: 'Schließen',
    saveBtn: 'Speichern',
    settingsDesc: 'Passe deine Standardeinstellungen für jeden Rechner an. Diese Werte werden dauerhaft auf deinem Gerät gespeichert und beim Start oder Wechsel angewendet.',
    startModeLabel: 'Standard-Modus beim App-Start',
    paypalTab: 'PayPal Gebührenrechner',
    kleinanzeigenTab: 'Kleinanzeigen Sicher bezahlen',
    ebayTab: 'eBay.de Auslandsrechner',
    calcDirection: 'Standard Berechnungsrichtung',
    paypalStandards: 'PayPal Standards',
    kleinanzeigenStandards: 'Kleinanzeigen Standards',
    ebayStandards: 'eBay.de Standards',
    resetBtn: 'Zurücksetzen',
    saveSettingsBtn: 'Einstellungen Speichern',
    savedSuccess: 'Gespeichert!',
    portoSuffix: 'Porto',

    // Fee Table Modal
    feeTableTitle: 'Gebührentabelle Deutschland 🇩🇪',
    paypalTableSection: 'PayPal Deutschland Tarife',
    kleinanzeigenTableSection: 'Kleinanzeigen Sicher Bezahlen',
    ebayTableSection: 'eBay.de Gebühren',
    paypalTableTitle: 'PayPal Deutschland Standardgebühren',
    paypalTableSub: 'Offizielle Gebührenstruktur für inländische Zahlungen in Euro.',
    colTxType: 'Transaktionsart',
    colFee: 'Standard-Gebühr',
    colRegion: 'Grenzüberschreitende Region',
    colSurcharge: 'Zusatz-Aufschlag',
    noSurcharge: 'Kein Aufschlag',
    officialPaypalLink: 'Offizielle PayPal Deutschland Gebührenseite öffnen',
    kleinanzeigenTableTitle: 'Kleinanzeigen "Sicher bezahlen"',
    kleinanzeigenTableSub: 'Berechnung der Käuferschutz-Gebühr für Transaktionen über Online Payment Platform (OPP).',
    buyerFeeFormula: 'Formel für Käuferschutz-Gebühr:',
    buyerFeeFormulaText: '4,5 % des Verkaufspreises + 0,50 € Fixgebühr',
    kleinanzeigenBullet1: 'Käufer trägt die Gebühr: Sie wird automatisch zum Verkaufspreis hinzugerechnet.',
    kleinanzeigenBullet2: 'Verkäufer erhält 100%: Nach Bestätigung der Zustellung wird der volle Artikelpreis ausgezahlt.',
    ebayTableTitle: 'eBay.de Verkaufsgebühren (Ausland)',
    ebayTableSub: 'Berechnung der Gebühren und des Reingewinns beim Verkauf ins Ausland.',
    ebayFormulaTitle: 'Berechnungsformel:',
    ebayFormula1: '1. Gesamtbetrag = Artikelpreis + Versandkosten',
    ebayFormula2: '2. eBay Gebühr = 5 % von Gesamtbetrag',
    ebayFormula3: '3. eBay Auszahlung = Gesamtbetrag - eBay Gebühr',
    ebayFormula4: '4. Reingewinn = eBay Auszahlung - Versandkosten',

    // APK / PWA Modal
    apkModalTitle: '100% Offline & App Installation',
    apkModalHeader: 'App auf Android installieren',
    apkStatusReady: '100% Offline-fähig & App-Installation bereit!',
    apkStatusDesc: 'Service Worker, Caching & Manifest sind aktiv. Sobald du die App installierst, läuft sie vollständig ohne Internetverbindung (auch im Flugmodus)!',
    installDirectBtn: 'Direkt als App auf S25 installieren',
    installedSuccess: 'App wurde erfolgreich auf deinem Android-Gerät installiert!',
    twoWaysTitle: 'Zwei Wege zur Android App:',
    method1Title: 'Methode 1: Direkt im Browser (1-Klick WebAPK)',
    method1Recommended: 'Empfohlen',
    method1Desc: '1. Öffne das Browser-Menü (3 Punkte ⋮ oder Striche ≡).\n2. Klicke auf "App installieren" oder "Zum Startbildschirm hinzufügen".\n3. Android installiert automatisch eine voll funktionsfähige WebAPK auf dein Handy!',
    method2Title: 'Hinweis zu PWABuilder / URL nicht gefunden:',
    method2Desc: 'PWABuilder meldet "URL not found" oder "Timeout", weil Vorschaulinks aus der KI-Entwicklungsumgebung geschützt sind.\nEmpfehlung: Nutze Methode 1 oben – öffne diesen Link direkt auf deinem Handy in Chrome/Samsung Internet und tippe auf "App installieren"!',
    alertManualInstall: 'S25 Installation: Öffne das Browser-Menü (3 Punkte ⋮) und tippe auf "App installieren" oder "Zum Startbildschirm hinzufügen".',
  },
  en: {
    // General & Header
    appTitle: 'FeeCheck',
    deBadge: 'DE 🇩🇪',
    paypalSub: 'PayPal • Fee Calculator',
    kleinanzeigenSub: 'Kleinanzeigen • Safe Payment',
    ebaySub: 'eBay.de • Net Profit Calculator',
    tableBtn: 'Rates',
    appBtn: 'App',
    settingsTitle: 'Settings',

    // Modes
    paypal: 'PayPal',
    kleinanzeigen: 'Kleinanzeigen',
    ebay: 'eBay.de',

    // Offline Banner
    offlineBanner: 'Offline Mode Active – App works 100% without internet!',

    // Common Inputs & Toggles
    amountLabel: 'AMOUNT (€)',
    itemPriceLabel: 'Item Price (€)',
    totalBuyerLabel: 'Total Buyer Payment (€)',
    shippingLabel: 'Shipping Fee (€)',
    feeFreeBadge: 'Fee-Free',
    sellingPriceLabel: 'SELLING PRICE',

    // Direction Toggle
    sellerMode: 'I receive (Seller Mode)',
    buyerMode: 'I send (Buyer Mode)',
    sellerModeDesc: 'Enter the item price you want to receive net',
    buyerModeDesc: 'Enter the total amount sent by the buyer',

    // PayPal specifics
    accountType: 'Account Type',
    privateAccount: 'Personal Account',
    businessAccount: 'Business Account',
    txType: 'Transaction Type',
    goodsAndServices: 'Goods & Services',
    friendsAndFamily: 'Friends & Family (€0)',
    qrCode: 'QR Code',
    microPayment: 'Micro-payment',
    donation: 'Donation',
    regionLabel: 'Buyer / Customer Region',
    germanyEwr: 'Germany / EEA (0%)',
    ukRegion: 'United Kingdom (+1.29%)',
    usaCaRegion: 'USA & Canada (+1.99%)',
    otherRegion: 'Other Countries (+2.99%)',

    // PayPal Result Card
    netPayout: 'Net Payout (Receiver)',
    buyerTotalGross: 'Required Buyer Payment (Gross)',
    paypalFee: 'PayPal Fee',
    effectiveFee: 'Effective Fee',
    fixedFeeComponent: 'Fixed Fee',
    percentageComponent: 'Percentage Fee',
    surchargeComponent: 'Cross-Border Surcharge',
    paypalNoteForward: 'Calculated using standard PayPal Germany rates (2.49% + €0.35).',
    paypalNoteBackward: 'Reverse calculation including PayPal fees and cross-border surcharges.',
    paypalFriendsNote: 'Friends & Family payments within the EU are free (€0 fee).',

    // Kleinanzeigen specifics
    sicherBezahlenBadge: 'Safe Payment',
    shippingPickup: '0 € (Pickup)',
    summaryTitle: 'Cost Breakdown',
    itemPrice: 'Item Price:',
    shippingCost: 'Shipping Fee:',
    buyerFee: 'Buyer Protection Fee (4.5% + €0.50):',
    totalBuyerAmount: 'Total Buyer Amount:',
    kleinanzeigenNote: 'In Kleinanzeigen "Sicher bezahlen", the buyer pays the buyer protection fee (4.5% + €0.50). Shipping is added without extra fee markups.',

    // eBay specifics
    sellerTypeLabel: 'Seller Type',
    privatSeller: 'Private (0% Domestic)',
    gewerblichSeller: 'Commercial (11% + €0.35)',
    auslandsverkaufLabel: 'International Sale',
    auslandsverkaufDesc: 'International selling surcharge (5% Private / 3% Commercial)',
    bewerbenLabel: 'Promote Listing (Standard Ads)',
    bewerbenDesc: 'Ad promotion fee on total amount plus 19% VAT',
    promotedRateLabel: 'Promoted Ad Rate (%)',
    customActualShippingCheck: 'Custom Actual Shipping Cost (Your Expense)',
    customActualShippingLabel: 'Actual Postage / Expenses (€)',
    customActualShippingDesc: 'If actual shipping expense differs from what buyer pays (e.g., buyer pays €5.00, your real expense is €4.50 or €6.00)',
    ebayBaseFee: 'eBay Base Selling Fee',
    ebayIntlFee: 'International Fee',
    ebayAdFee: 'Ad Promotion Fee (Net)',
    ebayAdMwst: '19% VAT on Ad Fee',
    totalEbayFees: 'Total eBay Fees',
    ebayFeeRateLabel: 'eBay Fee Rate',
    ebayDefaultFee: 'Standard (0% Private / 11% Commercial)',
    ebayPayout: 'eBay Payout',
    pureProfit: 'Net Profit (after shipping)',
    ebayFeeComponent: 'eBay Fees',
    ebayNote: 'Private sellers on eBay.de sell domestic items for free (0% fee). International sales incur a 5% fee. Promoted listings incur the selected ad rate plus 19% VAT.',

    // Expert Compensation Mode
    expertModeTitle: 'International Shipping Compensator (Pro)',
    expertModeSubtitle: 'Calculate the exact international shipping price on eBay to offset extra fees and postage costs',
    calcModeStandard: 'Standard Calculator',
    calcModeCompensator: 'Intl Compensator (Pro)',
    realIntlShippingLabel: 'Actual International Postage Cost (Your real expense)',
    recommendedIntlShippingTitle: 'Recommended eBay Intl Shipping Price',
    compensationExplanation: 'Set this shipping price on your eBay listing for international buyers so your net profit remains exactly the same as a domestic sale!',
    targetDomesticGain: 'Target Net Profit (Domestic Sale)',
    intlBuyerPrice: 'Total Buyer Price (Intl Sale)',

    // Presets
    quickPresets: 'Presets',
    clearBtn: 'Clear',

    // Result Card Common
    breakdownSeller: 'Seller Receives',
    breakdownBuyer: 'Buyer Total',
    copyBtn: 'Copy Result',
    copiedBtn: 'Copied!',

    // Settings Modal
    languageLabel: 'Language / Sprache / Мова',
    defaultModeLabel: 'Default Calculator Mode',
    themeLabel: 'Appearance Theme',
    lightTheme: 'Light',
    darkTheme: 'Dark',
    systemTheme: 'System',
    closeBtn: 'Close',
    saveBtn: 'Save',
    settingsDesc: 'Customize default settings for each calculator. Values are saved permanently on your device.',
    startModeLabel: 'Default Mode on Startup',
    paypalTab: 'PayPal Fee Calculator',
    kleinanzeigenTab: 'Kleinanzeigen Safe Payment',
    ebayTab: 'eBay.de Calculator',
    calcDirection: 'Default Calculation Direction',
    paypalStandards: 'PayPal Defaults',
    kleinanzeigenStandards: 'Kleinanzeigen Defaults',
    ebayStandards: 'eBay.de Defaults',
    resetBtn: 'Reset',
    saveSettingsBtn: 'Save Settings',
    savedSuccess: 'Saved!',
    portoSuffix: 'Shipping',

    // Fee Table Modal
    feeTableTitle: 'German Fee Overview 🇩🇪',
    paypalTableSection: 'PayPal Germany Rates',
    kleinanzeigenTableSection: 'Kleinanzeigen Safe Payment',
    ebayTableSection: 'eBay.de Selling Fees',
    paypalTableTitle: 'PayPal Germany Standard Rates',
    paypalTableSub: 'Official fee structure for domestic EUR transactions in Germany.',
    colTxType: 'Transaction Type',
    colFee: 'Standard Fee',
    colRegion: 'Cross-Border Region',
    colSurcharge: 'Additional Surcharge',
    noSurcharge: 'No Surcharge',
    officialPaypalLink: 'Open Official PayPal Germany Fee Page',
    kleinanzeigenTableTitle: 'Kleinanzeigen "Sicher bezahlen"',
    kleinanzeigenTableSub: 'Buyer protection fee calculation via Online Payment Platform (OPP).',
    buyerFeeFormula: 'Buyer Protection Formula:',
    buyerFeeFormulaText: '4.5% of sale price + €0.50 fixed fee',
    kleinanzeigenBullet1: 'Buyer pays the fee: Automatically added to total purchase price.',
    kleinanzeigenBullet2: 'Seller gets 100%: Full item price paid out upon delivery confirmation.',
    ebayTableTitle: 'eBay.de Sales Fees (International)',
    ebayTableSub: 'Calculation of fees and net profit for sales abroad.',
    ebayFormulaTitle: 'Calculation Formula:',
    ebayFormula1: '1. Total Amount = Item Price + Shipping Cost',
    ebayFormula2: '2. eBay Fee = 5% of Total Amount',
    ebayFormula3: '3. eBay Payout = Total Amount - eBay Fee',
    ebayFormula4: '4. Net Profit = eBay Payout - Shipping Cost',

    // APK / PWA Modal
    apkModalTitle: '100% Offline & App Installation',
    apkModalHeader: 'Install App on Android',
    apkStatusReady: '100% Offline Ready & PWA Installation!',
    apkStatusDesc: 'Service Worker & Manifest active. Installed app runs 100% without internet connection!',
    installDirectBtn: 'Install directly on Galaxy S25 / Android',
    installedSuccess: 'App successfully installed on your Android device!',
    twoWaysTitle: 'Two Ways to Get the Android App:',
    method1Title: 'Method 1: Direct WebAPK (1-Click in Browser)',
    method1Recommended: 'Recommended',
    method1Desc: '1. Open browser menu (3 dots ⋮ or lines ≡).\n2. Tap "Install App" or "Add to Home Screen".\n3. Android installs a full standalone WebAPK on your phone!',
    method2Title: 'Note regarding PWABuilder / URL Not Found:',
    method2Desc: 'PWABuilder reports "URL not found" due to preview sandbox URL protection.\nRecommendation: Use Method 1 above directly on your phone in Chrome / Samsung Internet!',
    alertManualInstall: 'S25 Installation: Open browser menu (3 dots ⋮) and tap "Install App" or "Add to Home Screen".',
  },
  uk: {
    // General & Header
    appTitle: 'GebührenCheck',
    deBadge: 'DE 🇩🇪',
    paypalSub: 'PayPal • Калькулятор комісій',
    kleinanzeigenSub: 'Kleinanzeigen • Безпечна оплата',
    ebaySub: 'eBay.de • Калькулятор чистого прибутку',
    tableBtn: 'Тарифна сітка',
    appBtn: 'Додаток',
    settingsTitle: 'Налаштування',

    // Modes
    paypal: 'PayPal',
    kleinanzeigen: 'Kleinanzeigen',
    ebay: 'eBay.de',

    // Offline Banner
    offlineBanner: 'Офлайн-режим активний – Додаток працює 100% без інтернету!',

    // Common Inputs & Toggles
    amountLabel: 'СУМА (€)',
    itemPriceLabel: 'Ціна товару (€)',
    totalBuyerLabel: 'Загальна сума покупця (€)',
    shippingLabel: 'Вартість доставки (€)',
    feeFreeBadge: 'Без комісії',
    sellingPriceLabel: 'ЦІНА ПРОДАЖУ',

    // Direction Toggle
    sellerMode: 'Я отримую (Режим продавця)',
    buyerMode: 'Я надсилаю (Режим покупця)',
    sellerModeDesc: 'Вкажіть ціну товару, яку бажаєте отримати чистою на рахунок',
    buyerModeDesc: 'Вкажіть загальну суму, яку сплачує покупець',

    // PayPal specifics
    accountType: 'Тип акаунту',
    privateAccount: 'Особистий акаунт',
    businessAccount: 'Бізнес-акаунт',
    txType: 'Тип транзакції',
    goodsAndServices: 'Товари та послуги',
    friendsAndFamily: 'Друзі та сім\'я (0 €)',
    qrCode: 'QR-код',
    microPayment: 'Мікроплатіж',
    donation: 'Пожертва',
    regionLabel: 'Регіон покупця / клієнта',
    germanyEwr: 'Німеччина / ЄЕЗ (0%)',
    ukRegion: 'Велика Британія (+1,29%)',
    usaCaRegion: 'США та Канада (+1,99%)',
    otherRegion: 'Інші країни (+2,99%)',

    // PayPal Result Card
    netPayout: 'Чиста виплата (Отримувач)',
    buyerTotalGross: 'Необхідна сума покупця (Брутто)',
    paypalFee: 'Комісія PayPal',
    effectiveFee: 'Ефективна комісія',
    fixedFeeComponent: 'Фіксована комісія',
    percentageComponent: 'Процентний відсоток',
    surchargeComponent: 'Міжнародна надбавка',
    paypalNoteForward: 'Розрахунок за офіційними тарифами PayPal Німеччина (2,49% + 0,35 €).',
    paypalNoteBackward: 'Зворотний розрахунок із урахуванням комісії PayPal та міжнародних надбавок.',
    paypalFriendsNote: 'Перекази "Друзі та сім\'я" у межах ЄС безкоштовні (0 € комісії).',

    // Kleinanzeigen specifics
    sicherBezahlenBadge: 'Sicher bezahlen',
    shippingPickup: '0 € (Самовивіз)',
    summaryTitle: 'Деталізація витрат',
    itemPrice: 'Ціна товару:',
    shippingCost: 'Вартість доставки:',
    buyerFee: 'Комісія захисту покупця (4,5% + 0,50 €):',
    totalBuyerAmount: 'Загальна сума покупця:',
    kleinanzeigenNote: 'У Kleinanzeigen "Sicher bezahlen" комісію за захист покупця (4,5% + 0,50 €) сплачує покупець. Доставка додається без додаткових комісій.',

    // eBay specifics
    sellerTypeLabel: 'Тип продавця',
    privatSeller: 'Приватний (0% в Німеччині)',
    gewerblichSeller: 'Комерційний (11% + 0,35 €)',
    auslandsverkaufLabel: 'Продаж за кордон (Міжнародний)',
    auslandsverkaufDesc: 'Міжнародна комісія (5% Приватний / 3% Комерційний)',
    bewerbenLabel: 'Рекламувати оголошення (Anzeigen)',
    bewerbenDesc: 'Комісія за рекламу від загальної суми + 19% ПДВ',
    promotedRateLabel: 'Ставка реклами (%)',
    customActualShippingCheck: 'Свої фактичні витрати на доставку',
    customActualShippingLabel: 'Фактична вартість доставки / Витрати (€)',
    customActualShippingDesc: 'Якщо ваша реальна вартість доставки відрізняється від сплаченої покупцем (наприклад, покупець платить 5,00 €, а ваша вартість 4,50 € або 6,00 €)',
    ebayBaseFee: 'Базова комісія eBay',
    ebayIntlFee: 'Міжнародна комісія',
    ebayAdFee: 'Комісія за рекламу (Нетто)',
    ebayAdMwst: '19% ПДВ на комісію реклами',
    totalEbayFees: 'Всього комісій eBay',
    ebayFeeRateLabel: 'Ставка комісії eBay',
    ebayDefaultFee: 'Стандарт (0% Приватний / 11% Комерційний)',
    ebayPayout: 'Виплата від eBay',
    pureProfit: 'Чистий прибуток (після доставки)',
    ebayFeeComponent: 'Комісії eBay',
    ebayNote: 'З березня 2023 приватні продавці на eBay.de торгують в Німеччині безкоштовно (0%). При продажу за кордон стягується 5%. Рекламування оголошення сплачує вибрану ставку + 19% ПДВ.',

    // Expert Compensation Mode
    expertModeTitle: 'Компенсація закордонної доставки (Pro)',
    expertModeSubtitle: 'Розрахуйте оптимальну ціну міжнародної доставки на eBay для повної компенсації комісій та реальних витрат',
    calcModeStandard: 'Стандартний калькулятор',
    calcModeCompensator: 'Компенсатор доставки (Pro)',
    realIntlShippingLabel: 'Реальна вартість закордонної доставки (Ваші витрати)',
    recommendedIntlShippingTitle: 'Рекомендована ціна доставки на eBay',
    compensationExplanation: 'Вкажіть цю ціну доставки для міжнародних покупців на eBay, щоб ваш чистий прибуток був точно таким самим, як і при продажу в Німеччині!',
    targetDomesticGain: 'Цільовий чистий прибуток (Продаж в Німеччині)',
    intlBuyerPrice: 'Загальна ціна для міжнародного покупця',

    // Presets
    quickPresets: 'Швидкі суми',
    clearBtn: 'Очистити',

    // Result Card Common
    breakdownSeller: 'Виплата продавцю',
    breakdownBuyer: 'Сума покупця',
    copyBtn: 'Скопіювати результат',
    copiedBtn: 'Скопійовано!',

    // Settings Modal
    languageLabel: 'Мова / Language / Sprache',
    defaultModeLabel: 'Режим калькулятора за замовчуванням',
    themeLabel: 'Оформлення',
    lightTheme: 'Світла',
    darkTheme: 'Темна',
    systemTheme: 'Системна',
    closeBtn: 'Закрити',
    saveBtn: 'Зберегти',
    settingsDesc: 'Налаштуйте значення за замовчуванням для кожного калькулятора. Вони зберігаються у вашому браузері.',
    startModeLabel: 'Режим за замовчуванням при запуску',
    paypalTab: 'Калькулятор комісії PayPal',
    kleinanzeigenTab: 'Kleinanzeigen Безпечна оплата',
    ebayTab: 'Калькулятор прибутку eBay.de',
    calcDirection: 'Напрямок розрахунку за замовчуванням',
    paypalStandards: 'Налаштування PayPal',
    kleinanzeigenStandards: 'Налаштування Kleinanzeigen',
    ebayStandards: 'Налаштування eBay.de',
    resetBtn: 'Скинути',
    saveSettingsBtn: 'Зберегти налаштування',
    savedSuccess: 'Збережено!',
    portoSuffix: 'Доставка',

    // Fee Table Modal
    feeTableTitle: 'Тарифи та комісії Німеччина 🇩🇪',
    paypalTableSection: 'Тарифи PayPal Німеччина',
    kleinanzeigenTableSection: 'Kleinanzeigen Безпечна оплата',
    ebayTableSection: 'Комісія eBay.de',
    paypalTableTitle: 'Стандартні тарифи PayPal Німеччина',
    paypalTableSub: 'Офіційні тарифи PayPal для платежів у євро в межах Німеччини та ЄС.',
    colTxType: 'Тип транзакції',
    colFee: 'Стандартна комісія',
    colRegion: 'Міжнародний регіон',
    colSurcharge: 'Додаткова надбавка',
    noSurcharge: 'Без надбавки',
    officialPaypalLink: 'Відкрити офіційну сторінку тарифів PayPal Німеччина',
    kleinanzeigenTableTitle: 'Kleinanzeigen "Sicher bezahlen"',
    kleinanzeigenTableSub: 'Розрахунок комісії захисту покупця через Online Payment Platform (OPP).',
    buyerFeeFormula: 'Формула комісії захисту покупця:',
    buyerFeeFormulaText: '4,5 % від ціни товару + 0,50 € фіксована комісія',
    kleinanzeigenBullet1: 'Комісію сплачує покупець: вона автоматично додається до ціни покупки.',
    kleinanzeigenBullet2: 'Продавець отримує 100%: повна вартість товару виплачується після підтвердження доставки.',
    ebayTableTitle: 'Комісія з продажів eBay.de (Міжнародні)',
    ebayTableSub: 'Розрахунок комісій та чистого прибутку при продажу за кордон.',
    ebayFormulaTitle: 'Формула розрахунку:',
    ebayFormula1: '1. Загальна сума = Ціна товару + Доставка',
    ebayFormula2: '2. Комісія eBay = 5 % від Загальної суми',
    ebayFormula3: '3. Виплата eBay = Загальна сума - Комісія eBay',
    ebayFormula4: '4. Чистий прибуток = Виплата eBay - Реальні витрати на доставку',

    // APK / PWA Modal
    apkModalTitle: '100% Офлайн та встановлення додатка',
    apkModalHeader: 'Встановити додаток на Android',
    apkStatusReady: '100% Готово до роботи офлайн!',
    apkStatusDesc: 'Service Worker та кешування активовані. Додаток працюватиме 100% без інтернету (навіть у режимі польоту)!',
    installDirectBtn: 'Встановити прямо на Galaxy S25 / Android',
    installedSuccess: 'Додаток успішно встановлено на ваш Android!',
    twoWaysTitle: 'Два способи встановлення:',
    method1Title: 'Спосіб 1: Пряме встановлення з браузера (1 клік)',
    method1Recommended: 'Рекомендовано',
    method1Desc: '1. Відкрийте меню браузера (3 крапки ⋮ або ≡).\n2. Натисніть "Встановити додаток" або "Додати на головний екран".\n3. Android автоматично створить повноцінний додаток WebAPK!',
    method2Title: 'Примітка щодо PWABuilder / URL не знайдено:',
    method2Desc: 'PWABuilder може повідомляти про помилку URL через захист тестового середовища.\nРекомендація: Використовуйте Спосіб 1 вище безпосередньо на телефоні у Chrome / Samsung Internet!',
    alertManualInstall: 'Встановлення на S25 / Android: Відкрийте меню браузера (3 крапки ⋮) та натисніть "Встановити додаток" або "Додати на головний екран".',
  }
};
