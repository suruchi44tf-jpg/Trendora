export default function ProductSorting({value='recommended',onChange}) {
  return <label className="sort-control"><span>Sort by</span><select aria-label="Sort products" value={value} onChange={onChange}><option value="recommended">Recommended</option><option value="newest">Newest</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="highest-rated">Highest rated</option></select></label>;
}
