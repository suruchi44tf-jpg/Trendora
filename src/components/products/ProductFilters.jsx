import { RotateCcw, X } from 'lucide-react';

const prices = [['all', 'All prices'], ['under-2000', 'Under ₹2,000'], ['2000-5000', '₹2,000 – ₹5,000'], ['5000-15000', '₹5,000 – ₹15,000'], ['above-15000', 'Above ₹15,000']];
const discounts = [['all', 'Any discount'], ['upto30', 'Up to 30%'], ['30', '30% and above'], ['40-50', '40–50%'], ['50-60', '50–60%'], ['60-70', '60–70%'], ['40', '40% and above'], ['50', '50% and above'], ['60', '60% and above']];
const filterLabels = { gender: 'Gender', category: 'Category', brand: 'Brand', price: 'Price', minPrice: 'Min', maxPrice: 'Max', discount: 'Discount', size: 'Size', color: 'Colour', rating: 'Rating' };

export default function ProductFilters({ filters, onChange, products = [], categories, showDiscount = true, showSize = true, showGender = true }) {
  const brands = [...new Set(products.map((product) => product.brand))].sort((a, b) => a.localeCompare(b));
  const categoryOptions = categories ?? [...new Set(products.map((product) => product.category))].sort((a, b) => a.localeCompare(b));
  const sizes = [...new Set(products.flatMap((product) => product.availableSizes))].sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  const colors = [...new Set(products.flatMap((product) => product.availableColors))].sort((a, b) => a.localeCompare(b));
  const update = (key, value) => onChange({ ...filters, [key]: value });
  const select = (key, label, options) => <label className="filter-select" key={key}><span>{label}</span><select aria-label={label} value={filters[key] ?? 'all'} onChange={(event) => update(key, event.target.value)}>{options.map(([value, text]) => <option key={value} value={value}>{text}</option>)}</select></label>;
  const clear = () => onChange({ gender: 'all', category: 'all', subcategory: 'all', brand: 'all', price: 'all', minPrice: '', maxPrice: '', discount: 'all', size: 'all', color: 'all', rating: 'all' });
  const activeEntries = Object.entries(filters).filter(([key, value]) => filterLabels[key] && value !== '' && value != null && value !== 'all');
  const remove = (key) => update(key, key === 'minPrice' || key === 'maxPrice' ? '' : 'all');

  return <div className="product-filter-panel">
    <div className="catalog-filters" aria-label="Product filters">
      {showGender && select('gender', 'Gender', [['all', 'All genders'], ['men', 'Men'], ['women', 'Women']])}
      {select('category', 'Category', [['all', 'All categories'], ...categoryOptions.map((value) => [value, value])])}
      {select('brand', 'Brand', [['all', 'All brands'], ...brands.map((value) => [value, value])])}
      {select('price', 'Price range', prices)}
      <div className="price-range-inputs" aria-label="Custom price range"><span>₹</span><input aria-label="Minimum price" type="number" min="0" inputMode="numeric" placeholder="Min" value={filters.minPrice ?? ''} onChange={(event) => update('minPrice', event.target.value)} /><span>–</span><input aria-label="Maximum price" type="number" min="0" inputMode="numeric" placeholder="Max" value={filters.maxPrice ?? ''} onChange={(event) => update('maxPrice', event.target.value)} /></div>
      {showSize && select('size', 'Size', [['all', 'All sizes'], ...sizes.map((value) => [value, value])])}
      {select('color', 'Colour', [['all', 'All colours'], ...colors.map((value) => [value, value])])}
      {showDiscount && select('discount', 'Discount', discounts)}
      {select('rating', 'Rating', [['all', 'Any rating'], ['4', '4.0+'], ['4.5', '4.5+']])}
      <button type="button" disabled={!activeEntries.length} onClick={clear} className="clear-filters"><RotateCcw size={13} /> Clear all</button>
    </div>
    {activeEntries.length > 0 && <div className="active-filter-chips" aria-label="Active filters">{activeEntries.map(([key, value]) => <button type="button" key={key} onClick={() => remove(key)}>{filterLabels[key]}: {value}<X size={12} aria-hidden="true" /></button>)}</div>}
  </div>;
}
