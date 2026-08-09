import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  toggleCategoryFilter,
  toggleGenderFilter,
  toggleKidsFilter,
  togglePriceFilter,
  toggleColorFilter,
} from '../store/slices/catalogSlice';
import styles from './SidebarFilters.module.css';

const SidebarFilters = () => {
  const dispatch = useDispatch();
  const filters = useSelector((state) => state.catalog.filters);

  // Available categories
  const categoriesList = [
    "Shoes",
    "Tops & T-Shirts",
    "Hoodies & Sweatshirts",
    "Jackets",
    "Trousers & Tights",
    "Accessories & Equipment"
  ];

  // Collapsible panel toggles
  const [collapsed, setCollapsed] = React.useState({
    gender: false,
    kids: false,
    price: false,
    color: false
  });

  const togglePanel = (panel) => {
    setCollapsed(prev => ({ ...prev, [panel]: !prev[panel] }));
  };

  const colorsList = [
    { name: 'Purple', hex: '#800080' },
    { name: 'Black', hex: '#000000' },
    { name: 'Orange', hex: '#FFA500' },
    { name: 'White', hex: '#FFFFFF' }
  ];

  return (
    <aside className={styles.sidebar}>
      {/* Categories list */}
      <ul className={styles.categoryList}>
        {categoriesList.map((cat) => (
          <li
            key={cat}
            className={`${styles.categoryItem} ${filters.categories.includes(cat) ? styles.categoryItemActive : ''}`}
            onClick={() => dispatch(toggleCategoryFilter(cat))}
          >
            {cat}
          </li>
        ))}
      </ul>

      {/* Gender filter */}
      <div className={styles.section}>
        <div className={styles.sectionHeader} onClick={() => togglePanel('gender')}>
          <span>Gender</span>
          <span>{collapsed.gender ? '+' : '-'}</span>
        </div>
        {!collapsed.gender && (
          <div className={styles.sectionContent}>
            {['Men', 'Women', 'Unisex'].map((g) => (
              <label key={g} className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkboxInput}
                  checked={filters.gender.includes(g)}
                  onChange={() => dispatch(toggleGenderFilter(g))}
                />
                <span>{g}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Kids filter */}
      <div className={styles.section}>
        <div className={styles.sectionHeader} onClick={() => togglePanel('kids')}>
          <span>Kids</span>
          <span>{collapsed.kids ? '+' : '-'}</span>
        </div>
        {!collapsed.kids && (
          <div className={styles.sectionContent}>
            {['Boys', 'Girls'].map((k) => (
              <label key={k} className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkboxInput}
                  checked={filters.kids.includes(k)}
                  onChange={() => dispatch(toggleKidsFilter(k))}
                />
                <span>{k}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Price filter */}
      <div className={styles.section}>
        <div className={styles.sectionHeader} onClick={() => togglePanel('price')}>
          <span>Shop By Price</span>
          <span>{collapsed.price ? '+' : '-'}</span>
        </div>
        {!collapsed.price && (
          <div className={styles.sectionContent}>
            {[
              { id: 'under_7500', label: 'Under ₹ 7 500.00' },
              { id: '7501_12999', label: '₹ 7 501.00 - ₹ 12 999.00' },
              { id: 'over_13000', label: 'Over ₹ 13 000.00' }
            ].map((p) => (
              <label key={p.id} className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkboxInput}
                  checked={filters.priceRanges.includes(p.id)}
                  onChange={() => dispatch(togglePriceFilter(p.id))}
                />
                <span>{p.label}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Colors filter */}
      <div className={styles.section}>
        <div className={styles.sectionHeader} onClick={() => togglePanel('color')}>
          <span>Colour</span>
          <span>{collapsed.color ? '+' : '-'}</span>
        </div>
        {!collapsed.color && (
          <div className={styles.colorGrid}>
            {colorsList.map((c) => {
              const active = filters.colors.includes(c.name);
              return (
                <button
                  key={c.name}
                  type="button"
                  className={`${styles.colorButton} ${active ? styles.colorButtonActive : ''}`}
                  onClick={() => dispatch(toggleColorFilter(c.name))}
                >
                  <div
                    className={styles.colorCircle}
                    style={{ backgroundColor: c.hex }}
                  />
                  <span className={styles.colorLabel}>{c.name}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </aside>
  );
};

export default SidebarFilters;
