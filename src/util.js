const BN_DIGITS = '০১২৩৪৫৬৭৮৯';

export const bn = (value) => String(value).replace(/\d/g, (d) => BN_DIGITS[d]);

// ৳১২,৫০০ style, using the South Asian grouping (12,50,000).
export function taka(amount) {
  const n = Math.round(amount);
  const s = String(Math.abs(n));
  const last3 = s.slice(-3);
  const rest = s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',');
  return (n < 0 ? '−' : '') + '৳' + bn(rest ? rest + ',' + last3 : last3);
}

// Bangla digits typed into a price box are turned back into a number.
export const toNumber = (text) =>
  Number(String(text).replace(/[০-৯]/g, (d) => BN_DIGITS.indexOf(d)).replace(/[^\d.]/g, '')) || 0;
