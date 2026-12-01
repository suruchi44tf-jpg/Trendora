export { filterProducts, sortProducts, getProductsByCollection, groupProductsByBrand } from './catalog.js';

export const normalizeText = (value) => String(value ?? '').normalize('NFKC').toLocaleLowerCase().trim();
