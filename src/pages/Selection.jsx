import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart } from '../store/slices/cartSlice';
import ProductCard from '../components/ProductCard';
import styles from './Selection.module.css';

const Selection = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const products = useSelector((state) => state.catalog.products);

  const product = products.find((p) => p.id === parseInt(id));

  // Selection states
  const [selectedSize, setSelectedSize] = React.useState('');
  const [activeTab, setActiveTab] = React.useState('details');
  const [showToast, setShowToast] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState('');

  if (!product) {
    return (
      <div className="container" style={{ padding: '80px 0', textAlign: 'center' }}>
        <h2>Product not found.</h2>
        <Link to="/explore" className="btn-primary" style={{ marginTop: '20px' }}>Back to Shop</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      setErrorMsg('Please select a size before adding to bag.');
      return;
    }
    setErrorMsg('');
    dispatch(addToCart({ product, size: selectedSize }));
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const formatPrice = (value) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2,
    }).format(value);
  };

  // Find related products (same category, excluding current product)
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  return (
    <div className={styles.selectionPage}>
      <div className="container">
        {/* Detail sub-headers tabs */}
        <div className={styles.subHeader}>
          <div className={styles.tabs}>
            <button
              className={`${styles.tabBtn} ${activeTab === 'details' ? styles.tabBtnActive : ''}`}
              onClick={() => setActiveTab('details')}
            >
              Details
            </button>
            <button
              className={`${styles.tabBtn} ${activeTab === 'delivery' ? styles.tabBtnActive : ''}`}
              onClick={() => setActiveTab('delivery')}
            >
              Delivery and Payment
            </button>
            <button
              className={`${styles.tabBtn} ${activeTab === 'refund' ? styles.tabBtnActive : ''}`}
              onClick={() => setActiveTab('refund')}
            >
              Refund
            </button>
          </div>
          <span className={styles.deliveryNotice}>Standard delivery in 2-7 days</span>
        </div>

        {/* Main Product Grid */}
        <div className={styles.productGrid}>
          {/* Images Gallery */}
          <div className={styles.imagesCol}>
            <div className={styles.mainImageWrapper}>
              <img src={product.image} alt={product.title} className={styles.mainImage} />
            </div>
          </div>

          {/* Details Info Column */}
          <div className={styles.infoCol}>
            <div>
              {product.tag && <span className={styles.tag}>{product.tag}</span>}
              <h1 className={styles.productName}>{product.title}</h1>
              <p className={styles.category}>{product.gender === 'Unisex' ? 'Unisex' : `${product.gender}'s`} {product.category}</p>
              <div className={styles.price}>{formatPrice(product.price)}</div>
            </div>

            {/* Ratings stars */}
            <div className={styles.ratingRow}>
              <div className={styles.stars}>
                <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
              </div>
              <span>4.7 / 5 (415 Reviews)</span>
            </div>

            {/* Sizes Selection */}
            <div className={styles.sizeSelection}>
              <span className={styles.sectionLabel}>Select Size</span>
              <div className={styles.sizesGrid}>
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    className={`${styles.sizeBtn} ${selectedSize === size ? styles.sizeBtnActive : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Actions: Add to cart */}
            <div>
              <button
                type="button"
                className="btn-primary"
                style={{ width: '100%', borderRadius: '30px', padding: '16px' }}
                onClick={handleAddToCart}
              >
                Add to Bag
              </button>
              
              {errorMsg && (
                <div style={{ color: 'red', marginTop: '8px', fontSize: '14px', fontWeight: '500' }}>
                  {errorMsg}
                </div>
              )}

              {showToast && (
                <div className={styles.toast}>
                  ✓ Successfully added to your bag!
                </div>
              )}
            </div>

            {/* Description Tab Switcher Contents */}
            <div className={styles.descriptionBox}>
              {activeTab === 'details' && (
                <p>{product.description}</p>
              )}
              {activeTab === 'delivery' && (
                <p>
                  We offer Standard Delivery (2-7 business days) and Express Delivery (1-3 business days) options. 
                  Member accounts qualify for FREE shipping on all orders. Returns and exchanges are free within 30 days.
                </p>
              )}
              {activeTab === 'refund' && (
                <p>
                  Returns are free for website Members to start a free return. 
                  Ensure that the items are unworn and in their original packaging with tags attached. Refunds are processed within 5-7 business days.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Related Products Showcase */}
        {relatedProducts.length > 0 && (
          <div className={styles.relatedProducts}>
            <h3 className={styles.relatedHeader}>Related Products</h3>
            <div className={styles.relatedGrid}>
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Selection;
