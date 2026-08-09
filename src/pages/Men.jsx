import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toggleGenderFilter, clearFilters } from '../store/slices/catalogSlice';
import ProductCard from '../components/ProductCard';
import styles from './CategoryPage.module.css';

const Men = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Filter products for Men
  const products = useSelector((state) => state.catalog.products);
  const menProducts = products.filter(p => p.gender === 'Men' || p.gender === 'Unisex');

  const handleShopMen = () => {
    dispatch(clearFilters());
    dispatch(toggleGenderFilter('Men'));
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
            src="https://images.unsplash.com/photo-1490168195846-cf43514d539c?w=1600&auto=format&fit=crop&q=80"
            alt="Men's collection"
            className={styles.heroImage}
          />
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>Summer sale is live!<br />enjoy the shopping!</h1>
            <button className="btn-primary" onClick={handleShopMen}>Summer Shop</button>
          </div>
        </div>

        {/* Exclusive Title Banner */}
        <div className={styles.titleSection}>
          <span className={styles.subTitle}>Trending</span>
          <h2 className={styles.mainTitle}>EXCLUSIVE Shoes</h2>
        </div>

        {/* Men's Product Showcases */}
        <section className={styles.section}>
          <div className={styles.productsGrid}>
            {menProducts.slice(0, 3).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Categories Section */}
        <section className={styles.section}>
          <h3 className={styles.sectionHeader}>Men Dress</h3>
          <div className={styles.grid3}>
            {/* Suits */}
            <div className={styles.dressCard}>
              <img
                src="https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&auto=format&fit=crop&q=80"
                alt="Shop Suits"
              />
              <button className="btn-secondary" style={{ position: 'absolute', bottom: '24px', left: '24px' }} onClick={handleShopMen}>Shop Suits</button>
            </div>

            {/* Summer */}
            <div className={styles.dressCard}>
              <img
                src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&auto=format&fit=crop&q=80"
                alt="Shop Summer"
              />
              <button className="btn-secondary" style={{ position: 'absolute', bottom: '24px', left: '24px' }} onClick={handleShopMen}>Shop Summer</button>
            </div>

            {/* Hike */}
            <div className={styles.dressCard}>
              <img
                src="https://images.unsplash.com/photo-1551632811-561732d1e306?w=600&auto=format&fit=crop&q=80"
                alt="Shop Hike"
              />
              <button className="btn-secondary" style={{ position: 'absolute', bottom: '24px', left: '24px' }} onClick={handleShopMen}>Shop for Hike</button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Men;
