import { useMemo, useState } from 'react';
import { filterProducts, sortProducts } from '../utils/catalog.js';

export default function useCatalog(products,initialFilters={},initialSort='recommended') {
  const [filters,setFilters]=useState({gender:'all',category:'all',subcategory:'all',brand:'all',price:'all',minPrice:'',maxPrice:'',discount:'all',size:'all',color:'all',rating:'all',...initialFilters});
  const [sortBy,setSortBy]=useState(initialSort);
  const visibleProducts=useMemo(()=>sortProducts(filterProducts(products,filters),sortBy),[products,filters,sortBy]);
  return {filters,setFilters,sortBy,setSortBy,visibleProducts};
}
