export type CurrencyCode = "PKR" | "USD" | "GBP" | "AED" | "SAR" | "CAD" | "BDT";

export type Currency = {
  code: CurrencyCode;
  country: string;
  label: string;
  symbol: string;
  locale: string;
  /** PKR per 1 unit of this currency */
  rate: number;
  decimals: number;
};

export const currencies: Currency[] = [
  { code: "PKR", country: "Pakistan", label: "Pakistan (PKR ₨)", symbol: "₨", locale: "en-PK", rate: 1, decimals: 0 },
  { code: "USD", country: "United States", label: "United States (USD $)", symbol: "$", locale: "en-US", rate: 279, decimals: 0 },
  { code: "GBP", country: "United Kingdom", label: "United Kingdom (GBP £)", symbol: "£", locale: "en-GB", rate: 354, decimals: 0 },
  { code: "AED", country: "United Arab Emirates", label: "United Arab Emirates (AED د.إ)", symbol: "د.إ", locale: "en-AE", rate: 76, decimals: 0 },
  { code: "SAR", country: "Saudi Arabia", label: "Saudi Arabia (SAR ر.س)", symbol: "ر.س", locale: "en-SA", rate: 74, decimals: 0 },
  { code: "CAD", country: "Canada", label: "Canada (CAD $)", symbol: "$", locale: "en-CA", rate: 202, decimals: 0 },
  { code: "BDT", country: "Bangladesh", label: "Bangladesh (BDT ৳)", symbol: "৳", locale: "en-BD", rate: 2.29, decimals: 0 },
];

export const defaultCurrency = currencies[0];

export function getCurrency(code: CurrencyCode): Currency {
  return currencies.find((c) => c.code === code) ?? defaultCurrency;
}

export function convertFromPKR(amountPKR: number, currency: Currency): number {
  return amountPKR / currency.rate;
}

export function formatMoney(amountPKR: number, currency: Currency): string {
  const value = convertFromPKR(amountPKR, currency);
  try {
    return new Intl.NumberFormat(currency.locale, {
      style: "currency",
      currency: currency.code,
      minimumFractionDigits: currency.decimals,
      maximumFractionDigits: currency.decimals,
    }).format(value);
  } catch {
    return `${currency.symbol} ${Math.round(value).toLocaleString("en-US")}`;
  }
}

export function formatPKR(amount: number): string {
  return `Rs.${Math.round(amount).toLocaleString("en-US")}`;
}
