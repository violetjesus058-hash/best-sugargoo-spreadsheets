export const CATEGORY_VALUES = ['tees', 'hoodies', 'sweaters', 'shirts', 'pants', 'sneakers', 'bags', 'accessories'];
export const BUDGET_VALUES = ['', 'under-10', 'under-20', 'under-30', 'under-50'];
export const SEASON_VALUES = ['', 'spring', 'summer', 'autumn', 'winter'];

export function buildCatalogUrl(options = {}, campaign = 'catalog') {
  const params = new URLSearchParams({ view: 'styles', platform: 'sugargoo' });
  for (const key of ['category', 'price', 'season', 'use', 'brand', 'sort', 'page', 'limit']) {
    if (options[key] !== undefined && options[key] !== null && options[key] !== '') {
      params.set(key, String(options[key]));
    }
  }
  params.set('utm_source', 'best_sugargoo_spreadsheets');
  params.set('utm_medium', 'referral');
  params.set('utm_campaign', campaign);
  return 'https://productsite-8wf.pages.dev/?' + params.toString();
}

export function calculateBudget(values) {
  if (!Array.isArray(values) || values.length !== 4) return null;
  const amounts = values.map(value => {
    if (typeof value !== 'number' && typeof value !== 'string') return NaN;
    if (String(value).trim() === '') return NaN;
    return Number(value);
  });
  if (amounts.some(value => !Number.isFinite(value) || value < 0 || value > 100000)) return null;
  return amounts.reduce((sum, value) => sum + Math.round((value + Number.EPSILON) * 100), 0) / 100;
}
