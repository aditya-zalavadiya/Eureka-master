import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toggleGenderFilter, clearFilters } from '../store/slices/catalogSlice';
import ProductCard from '../components/ProductCard';
import styles from './CategoryPage.module.css';

const Women = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Filter products for Women
  const products = useSelector((state) => state.catalog.products);
  const womenProducts = products.filter(p => p.gender === 'Women' || p.gender === 'Unisex');

  const handleShopWomen = () => {
    dispatch(clearFilters());
    dispatch(toggleGenderFilter('Women'));
    navigate('/explore');
  };

  return (
    <div className={styles.categoryPage}>
      {/* Promo banner */}
      <div className={styles.promoBanner}>
        <span>SUMMER SALE IS LIVE - ENJOY THE SHOPPING!</span>
      </div>

      <div className="container">
        {/* Main Hero Banner */}
        <div className={styles.heroBanner}>
          <img
            src="https://images.unsplash.com/photo-1571008887538-b36bb32f4571?w=1600&auto=format&fit=crop&q=80"
            alt="Women's collection"
            className={styles.heroImage}
          />
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>Summer sale is live!<br />enjoy the shopping!</h1>
            <button className="btn-primary" onClick={handleShopWomen}>Summer Shop</button>
          </div>
        </div>

        {/* Exclusive Title Banner */}
        <div className={styles.titleSection}>
          <span className={styles.subTitle}>Trending</span>
          <h2 className={styles.mainTitle}>EXCLUSIVE Shoes</h2>
        </div>

        {/* Women's Product Showcases */}
        <section className={styles.section}>
          <div className={styles.productsGrid}>
            {womenProducts.slice(0, 3).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Categories Section */}
        <section className={styles.section}>
          <h3 className={styles.sectionHeader}>Women Dress</h3>
          <div className={styles.grid3}>
            {/* Yoga */}
            <div className={styles.dressCard}>
              <img
                src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&auto=format&fit=crop&q=80"
                alt="Shop Yoga"
              />
              <button className="btn-secondary" style={{ position: 'absolute', bottom: '24px', left: '24px' }} onClick={handleShopWomen}>Shop Yoga</button>
            </div>

            {/* Activewear */}
            <div className={styles.dressCard}>
              <img
                src="https://images.unsplash.com/photo-1485727749690-d091e8284ef3?w=600&auto=format&fit=crop&q=80"
                alt="Shop Activewear"
              />
              <button className="btn-secondary" style={{ position: 'absolute', bottom: '24px', left: '24px' }} onClick={handleShopWomen}>Shop Activewear</button>
            </div>

            {/* Outdoor */}
            <div className={styles.dressCard}>
              <img
                src="https://images.unsplash.com/photo-1501555088652-021faa106b9b?w=600&auto=format&fit=crop&q=80"
                alt="Shop Outdoor"
              />
              <button className="btn-secondary" style={{ position: 'absolute', bottom: '24px', left: '24px' }} onClick={handleShopWomen}>Shop Outdoor</button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Women;
