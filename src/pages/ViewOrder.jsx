import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { lookupOrder, clearLookupResult, selectLookupResult } from '../store/slices/sessionSlice';
import styles from './ViewOrder.module.css';

const ViewOrder = () => {
  const dispatch = useDispatch();
  const lookupResult = useSelector(selectLookupResult);

  const [orderNumber, setOrderNumber] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [errorMsg, setErrorMsg] = React.useState('');

  React.useEffect(() => {
    // Clear lookup results when component mounts or unmounts
    dispatch(clearLookupResult());
  }, [dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!orderNumber || !email) {
      setErrorMsg('Please fill in both fields.');
      return;
    }
    setErrorMsg('');
    dispatch(lookupOrder({ orderNumber, email }));
  };

  const handleInputChange = () => {
    if (lookupResult) {
      dispatch(clearLookupResult());
    }
  };

  const formatPrice = (value) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(value);
  };

  return (
    <div className={styles.pageWrapper}>
      <div className="container">
        <div className={styles.centerBox}>
          <h1 className={styles.title}>View Your Order</h1>
          <p className={styles.intro}>
            To check the status of your order, or to start a return, please enter your order number and email address.
          </p>

          <form onSubmit={handleSubmit} className={styles.form}>
            {/* Order Number */}
            <div className={styles.field}>
              <label className={styles.label}>Order Number*</label>
              <input
                type="text"
                placeholder="e.g. NKE-129481"
                className={styles.input}
                value={orderNumber}
                onChange={(e) => { setOrderNumber(e.target.value); handleInputChange(); }}
              />
            </div>

            {/* Email Address */}
            <div className={styles.field}>
              <label className={styles.label}>Email Address*</label>
              <input
                type="email"
                placeholder="e.g. yeshwanthchecking12@outlook.com"
                className={styles.input}
                value={email}
                onChange={(e) => { setEmail(e.target.value); handleInputChange(); }}
              />
            </div>

            <button type="submit" className="btn-primary styles.submitBtn">
              Submit
            </button>
          </form>

          {errorMsg && <p className={styles.error} style={{ marginTop: '16px' }}>{errorMsg}</p>}

          {/* Form Result display */}
          {lookupResult === 'NOT_FOUND' && (
            <p className={styles.error} style={{ marginTop: '24px' }}>
              No order matching those details was found. Please double-check your Order ID and Email.
            </p>
          )}

          {lookupResult && lookupResult !== 'NOT_FOUND' && (
            <div className={styles.resultBox}>
              <h3 className={styles.resultTitle}>Order Details</h3>
              <div className={styles.orderHeader}>
                <div>
                  <strong>Order ID:</strong> {lookupResult.id}<br />
                  <span style={{ fontSize: '12px', color: '#666' }}>Placed on {lookupResult.date}</span>
                </div>
                <div>
                  <span className={styles.statusBadge}>{lookupResult.status}</span>
                </div>
              </div>

              <div className={styles.itemList}>
                {lookupResult.items.map((item, idx) => (
                  <div key={idx} className={styles.orderItem}>
                    <span>{item.title} (x{item.quantity}) - {item.size}</span>
                    <span>{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>

              <div className={styles.totalRow}>
                <span>Total Paid</span>
                <span>{formatPrice(lookupResult.total)}</span>
              </div>
            </div>
          )}

          <div className={styles.memberNotice}>
            <span>Returns are free for website Members. </span>
            <Link to="/login" className={styles.signinLink}>Sign in</Link>
            <span> to start a free return.</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewOrder;
