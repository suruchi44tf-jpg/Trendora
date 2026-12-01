export function filterProducts(items, filters = {}) {
  const minimumPrice = filters.minPrice === '' || filters.minPrice == null ? null : Number(filters.minPrice);
  const maximumPrice = filters.maxPrice === '' || filters.maxPrice == null ? null : Number(filters.maxPrice);
  return items.filter((product) => {
    if (filters.query) {
      const query = String(filters.query).normalize('NFKC').toLocaleLowerCase().trim();
      const searchable = [product.name, product.brand, product.category, product.subcategory, product.description].join(' ').normalize('NFKC').toLocaleLowerCase();
      if (!searchable.includes(query)) return false;
    }
    if (filters.gender && filters.gender !== 'all' && product.gender !== filters.gender) return false;
    if (filters.category && filters.category !== 'all' && product.category !== filters.category) return false;
    if (filters.subcategory && filters.subcategory !== 'all' && product.subcategory !== filters.subcategory) return false;
    if (filters.brand && filters.brand !== 'all' && product.brand !== filters.brand) return false;
    if (filters.size && filters.size !== 'all' && !product.availableSizes.includes(filters.size)) return false;
    if (filters.color && filters.color !== 'all' && !product.availableColors.some((color) => color.toLowerCase() === filters.color.toLowerCase())) return false;
    if (filters.rating && filters.rating !== 'all' && product.rating < Number(filters.rating)) return false;

    if (filters.discount && filters.discount !== 'all') {
      const discount = product.discountPercentage;
      if (filters.discount === 'upto30' && discount > 30) return false;
      if (filters.discount === '40-50' && (discount < 40 || discount > 50)) return false;
      if (filters.discount === '50-60' && (discount < 50 || discount > 60)) return false;
      if (filters.discount === '60-70' && (discount < 60 || discount > 70)) return false;
      if (/^\d+$/.test(filters.discount) && discount < Number(filters.discount)) return false;
    }
    if (minimumPrice !== null && product.price < minimumPrice) return false;
    if (maximumPrice !== null && product.price > maximumPrice) return false;
    if (filters.price === 'under-2000' && product.price >= 2000) return false;
    if (filters.price === '2000-5000' && (product.price < 2000 || product.price > 5000)) return false;
    if (filters.price === '5000-15000' && (product.price < 5000 || product.price > 15000)) return false;
    if (filters.price === 'above-15000' && product.price <= 15000) return false;
    return true;
  });
}

export function sortProducts(items, sortBy = 'recommended') {
  const copy = [...items];
  if (sortBy === 'newest') return copy.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  if (sortBy === 'price-low') return copy.sort((a, b) => a.price - b.price);
  if (sortBy === 'price-high') return copy.sort((a, b) => b.price - a.price);
  if (sortBy === 'highest-rated') return copy.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
  return copy.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured)
    || Number(b.isBestSeller) - Number(a.isBestSeller)
    || Number(b.isNew) - Number(a.isNew)
    || b.rating - a.rating
    || b.reviewCount - a.reviewCount);
}

export function getProductById(id, items) {
  return items.find((product) => product.id === id);
}

export function getProductsByCollection(tag, items) {
  return items.filter((product) => product.collectionTags.includes(tag));
}

export function groupProductsByBrand(items) {
  return items.reduce((groups, product) => {
    (groups[product.brand] ??= []).push(product);
    return groups;
  }, {});
}

export const formatPrice = (price) => `₹${new Intl.NumberFormat('en-IN').format(price)}`;
