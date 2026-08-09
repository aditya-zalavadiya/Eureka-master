import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import {
  selectCartItems,
  selectCartTotal,
  updateQuantity,
  removeFromCart,
  clearCart
} from '../store/slices/cartSlice';
import styles from './Cart.module.css';

const Cart = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const subtotal = useSelector(selectCartTotal);
  
  const [checkoutComplete, setCheckoutComplete] = React.useState(false);
  const [simulatedOrderId, setSimulatedOrderId] = React.useState('');

  const handleQtyChange = (product, size, qty) => {
    dispatch(updateQuantity({ id: product.id, size, quantity: parseInt(qty) }));
  };

  const handleRemove = (id, size) => {
    dispatch(removeFromCart({ id, size }));
  };

  const handleCheckout = () => {
    const randomNum = Math.floor(100000 + Math.random() * 900000);
    setSimulatedOrderId(`NKE-${randomNum}`);
    setCheckoutComplete(true);
    dispatch(clearCart());
  };

  const formatPrice = (value) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2,
    }).format(value);
  };

  return (
    <div className={styles.cartPage}>
      <div className="container">
        {checkoutComplete && (
          <div className={styles.checkoutSuccess}>
            <h2 className={styles.successTitle}>Thank you for your order!</h2>
            <p className={styles.successText}>
              Your purchase is complete. Your simulated Order ID is <strong>{simulatedOrderId}</strong>. 
              You can track its status in the "View Order" tab with this ID and your email.
            </p>
            <Link to="/explore" className="btn-primary" style={{ marginTop: '16px' }} onClick={() => setCheckoutComplete(false)}>
              Continue Shopping
            </Link>
          </div>
        )}

        <div className={styles.cartLayout}>
          {/* Left Column: Bag Items list */}
          <div className={styles.bagCol}>
            <h1 className={styles.title}>Bag</h1>

            {cartItems.length === 0 ? (
              <div>
                <p className={styles.emptyText}>There are no items in your bag.</p>
                {!checkoutComplete && (
                  <Link to="/explore" className="btn-primary">
                    Shop Our Catalog
                  </Link>
                )}
              </div>
            ) : (
              <div className={styles.itemsList}>
                {cartItems.map((item) => (
                  <div key={`${item.product.id}-${item.selectedSize}`} className={styles.cartItem}>
                    {/* Item Image */}
                    <div className={styles.itemImageWrapper}>
                      <img src={item.product.image} alt={item.product.title} className={styles.itemImage} />
                    </div>

                    {/* Item Details */}
                    <div className={styles.itemDetails}>
                      <h4 className={styles.itemName}>{item.product.title}</h4>
                      <p className={styles.itemMeta}>
                        {item.product.gender === 'Unisex' ? 'Unisex' : `${item.product.gender}'s`} {item.product.category}
                      </p>
                      <p className={styles.itemMeta}>Size: <strong>{item.selectedSize}</strong></p>
                      
                      <div className={styles.selectors}>
                        <span className={styles.qtyLabel}>Quantity:</span>
                        <select
                          className={styles.qtySelect}
                          value={item.quantity}
                          onChange={(e) => handleQtyChange(item.product, item.selectedSize, e.target.value)}
                        >
                          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                            <option key={num} value={num}>{num}</option>
                          ))}
                        </select>
                      </div>

                      {/* Remove item button */}
                      <button
                        type="button"
                        className={styles.deleteBtn}
                        onClick={() => handleRemove(item.product.id, item.selectedSize)}
                        aria-label="Remove Item"
                      >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="3 6 5 6 21 6"></polyline>
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                          <line x1="10" y1="11" x2="10" y2="17"></line>
                          <line x1="14" y1="11" x2="14" y2="17"></line>
                        </svg>
                      </button>
                    </div>

                    {/* Item Price */}
                    <div className={styles.itemPrice}>
                      {formatPrice(item.product.price * item.quantity)}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Summary Panel */}
          <div className={styles.summaryCol}>
            <h2 className={styles.summaryTitle}>Summary</h2>
            
            <div className={styles.summaryRow}>
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>

            <div className={styles.summaryRow}>
              <span>Estimated Delivery & Handling</span>
              <span>Free</span>
            </div>

            <div className={`${styles.summaryRow} ${styles.totalRow}`}>
              <span>Total</span>
              <span>{formatPrice(subtotal)}</span>
            </div>

            <button
              type="button"
              className="btn-primary styles.checkoutBtn"
              style={{ width: '100%', padding: '16px', borderRadius: '30px' }}
              disabled={cartItems.length === 0}
              onClick={handleCheckout}
            >
              Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
