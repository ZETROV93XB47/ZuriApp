export const formatPrice = (price: number, currency = '€'): string => {
  if (price % 1 === 0) return `${currency}${price}`;
  return `${currency}${price.toFixed(2)}`;
};

export const formatCount = (n: number): string => {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}k`;
  return `${n}`;
};

export const computeRemaining = (endsAt: string): { d: number; h: number; m: number; s: number; total: number } => {
  const total = Math.max(0, new Date(endsAt).getTime() - Date.now());
  const d = Math.floor(total / (1000 * 60 * 60 * 24));
  const h = Math.floor((total / (1000 * 60 * 60)) % 24);
  const m = Math.floor((total / (1000 * 60)) % 60);
  const s = Math.floor((total / 1000) % 60);
  return { d, h, m, s, total };
};

export const pad2 = (n: number): string => String(n).padStart(2, '0');
