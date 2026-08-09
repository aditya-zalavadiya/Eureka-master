import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectFilteredProducts, setSortBy, clearFilters } from '../store/slices/catalogSlice';
import SidebarFilters from '../components/SidebarFilters';
import ProductCard from '../components/ProductCard';
import styles from './Exploring.module.css';

const Exploring = () => {
  const dispatch = useDispatch();
  const filteredProducts = useSelector(selectFilteredProducts);
  const sortBy = useSelector((state) => state.catalog.sortBy);
  const filters = useSelector((state) => state.catalog.filters);

  const [showFilters, setShowFilters] = React.useState(true);

  const handleSortChange = (e) => {
    dispatch(setSortBy(e.target.value));
  };

  const getCatalogTitle = () => {
    if (filters.searchQuery) {
      return `Results for "${filters.searchQuery}" (${filteredProducts.length})`;
    }
    if (filters.categories.length > 0) {
      return `${filters.categories.join(', ')} (${filteredProducts.length})`;
    }
    if (filters.gender.length > 0) {
      return `${filters.gender.join(' & ')} Collection (${filteredProducts.length})`;
    }
    return `Summer Shoes (${filteredProducts.length})`;
  };

  return (
    <div className={styles.exploringPage}>
      <div className="container">
        {/* Control Header (Title, Filter Toggles, Sorting) */}
        <div className={styles.controlHeader}>
          <h1 className={styles.catalogTitle}>{getCatalogTitle()}</h1>
          
          <div className={styles.controls}>
            {/* Filter visibility toggle */}
            <button
              className={styles.controlBtn}
              onClick={() => setShowFilters(!showFilters)}
            >
              <span>{showFilters ? 'Hide Filters' : 'Show Filters'}</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="4" y1="21" x2="4" y2="14" />
                <line x1="4" y1="10" x2="4" y2="3" />
                <line x1="12" y1="21" x2="12" y2="12" />
                <line x1="12" y1="8" x2="12" y2="3" />
                <line x1="20" y1="21" x2="20" y2="16" />
                <line x1="20" y1="12" x2="20" y2="3" />
                <line x1="1" y1="14" x2="7" y2="14" />
                <line x1="9" y1="8" x2="15" y2="8" />
                <line x1="17" y1="16" x2="23" y2="16" />
              </svg>
            </button>

            {/* Sort by dropdown */}
            <div className={styles.sortDropdownWrapper}>
              <select
                className={styles.sortSelect}
                value={sortBy}
                onChange={handleSortChange}
              >
                <option value="Featured">Sort By: Featured</option>
                <option value="Newest">Sort By: Newest</option>
                <option value="Price: Low-High">Price: Low to High</option>
                <option value="Price: High-Low">Price: High to Low</option>
              </select>
              <span className={styles.sortArrow}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </span>
            </div>
          </div>
        </div>

        {/* Main Layout Body */}
        <div className={styles.layoutBody}>
          {showFilters && <SidebarFilters />}

          {filteredProducts.length > 0 ? (
            <div className={`${styles.catalogGrid} ${!showFilters ? styles.gridExpanded : ''}`}>
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className={styles.noProducts}>
              <p>No products found matching your search.</p>
              <button
                className={styles.clearAllBtn}
                onClick={() => dispatch(clearFilters())}
              >
                Clear All Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Exploring;
