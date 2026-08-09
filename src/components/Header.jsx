import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { selectCartCount } from '../store/slices/cartSlice';
import { selectCurrentUser, logout } from '../store/slices/sessionSlice';
import { setSearchQuery } from '../store/slices/catalogSlice';
import styles from './Header.module.css';

const Header = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const cartCount = useSelector(selectCartCount);
  const currentUser = useSelector(selectCurrentUser);
  const [localSearch, setLocalSearch] = React.useState('');

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    dispatch(setSearchQuery(localSearch));
    navigate('/explore');
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <header className={styles.headerWrapper}>
      {/* Top Utility Bar */}
      <div className={styles.utilityBar}>
        <div className={styles.utilityLinks}>
          <Link to="/troubleshooting" className={styles.utilityLink}>Help</Link>
          <span className={styles.divider}></span>
          <Link to="/view-order" className={styles.utilityLink}>View Order</Link>
          <span className={styles.divider}></span>
          {currentUser ? (
            <>
              <span className={styles.utilityLink}>Hi, {currentUser.name}</span>
              <span className={styles.divider}></span>
              <span onClick={handleLogout} className={styles.utilityLink}>Sign Out</span>
            </>
          ) : (
            <Link to="/login" className={styles.utilityLink}>Sign In</Link>
          )}
        </div>
      </div>

      {/* Main Header navigation */}
      <div className={styles.mainHeader}>
        {/* Brand Logo */}
        <Link to="/" className={styles.logoArea}>
          {/* Nike style simple Swoosh/Wordmark */}
          <svg width="60" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ transform: 'scale(1.4)' }}>
            <path d="M21 6.5C17.5 7.5 13.5 9 10 11.5L6.5 14C5 15 3.5 16 2.5 17C1.8 17.7 1.5 18.2 2 18.2C3 18.2 6.5 15.5 9.5 13C13.5 9.8 18 8 22 7.2C22.5 7.1 22 6.3 21 6.5Z" fill="var(--color-primary)"/>
          </svg>
          <span className={styles.logoText}>Eureka</span>
        </Link>

        {/* Categories Navigation */}
        <nav className={styles.nav}>
          <NavLink to="/" className={({ isActive }) => isActive ? `${styles.navLink} ${styles.activeNavLink}` : styles.navLink}>Home</NavLink>
          <NavLink to="/men" className={({ isActive }) => isActive ? `${styles.navLink} ${styles.activeNavLink}` : styles.navLink}>Men</NavLink>
          <NavLink to="/women" className={({ isActive }) => isActive ? `${styles.navLink} ${styles.activeNavLink}` : styles.navLink}>Women</NavLink>
          <NavLink to="/explore" className={({ isActive }) => isActive ? `${styles.navLink} ${styles.activeNavLink}` : styles.navLink}>Explore</NavLink>
          <NavLink to="/blog" className={({ isActive }) => isActive ? `${styles.navLink} ${styles.activeNavLink}` : styles.navLink}>Blog</NavLink>
          <NavLink to="/troubleshooting" className={({ isActive }) => isActive ? `${styles.navLink} ${styles.activeNavLink}` : styles.navLink}>Support</NavLink>
        </nav>

        {/* Actions Search, Cart */}
        <div className={styles.actions}>
          <form onSubmit={handleSearchSubmit} className={styles.searchWrapper}>
            <span className={styles.searchIcon}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </span>
            <input
              type="text"
              placeholder="Search products"
              className={styles.searchInput}
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
            />
          </form>

          {/* Cart Bag Icon */}
          <Link to="/cart" className={styles.iconButton} aria-label="Shopping Bag">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
            {cartCount > 0 && <span className={styles.badge}>{cartCount}</span>}
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
