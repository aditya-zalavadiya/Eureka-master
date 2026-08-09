import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import styles from './Homepage.module.css';

const Homepage = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.homepage}>
      {/* Promo Notification Banner */}
      <div className={styles.promoBanner}>
        <span className={styles.promoTitle}>Hello Nike App</span>
        <span className={styles.promoSub}>Download the app to access exclusive sales and drops.</span>
      </div>

      <div className="container">
        {/* Hero Section */}
        <section className={styles.hero}>
          <div className={styles.heroImageWrapper}>
            <img
              src="https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=1600&auto=format&fit=crop&q=80"
              alt="Summer sport"
              className={styles.heroImage}
            />
          </div>
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>Summer is here, and it's time to enjoy the sun!</h1>
            <p className={styles.heroSubtitle}>
              Summer is the season of possibilities. Get geared up with top-quality sportswear built to keep you cool, dry, and running.
            </p>
            <button className="btn-primary" onClick={() => navigate('/explore')}>Shop Now</button>
          </div>
        </section>

        {/* Featured Row */}
        <section className={styles.section}>
          <h2 className={styles.sectionHeader}>Featured</h2>
          <div className={styles.grid2}>
            {/* Card 1 */}
            <div className={styles.featuredCard}>
              <img
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&auto=format&fit=crop&q=80"
                alt="Nike App download"
              />
              <div className={styles.cardOverlay}>
                <h3 className={styles.cardTitle}>Download the Nike App</h3>
                <a href="https://nike.sng.link/Astn5/u5g4/008k" target="_blank" rel="noopener noreferrer" className="btn-primary">Download</a>
              </div>
            </div>

            {/* Card 2 */}
            <div className={styles.featuredCard}>
              <img
                src="https://images.unsplash.com/photo-1534215754734-18e55d13e346?w=800&auto=format&fit=crop&q=80"
                alt="Best of Hats"
              />
              <div className={styles.cardOverlay}>
                <h3 className={styles.cardTitle}>Best of Hats</h3>
                <button className="btn-primary" onClick={() => navigate('/explore')}>Shop Hats</button>
              </div>
            </div>
          </div>
        </section>

        {/* Workout Outfits */}
        <section className={styles.section}>
          <h2 className={styles.sectionHeader}>Work-Out Outfits</h2>
          <div className={styles.grid3}>
            {/* Men */}
            <div className={styles.categoryCard}>
              <img
                src="https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?w=600&auto=format&fit=crop&q=80"
                alt="Shop Men's Workout"
              />
              <button className="btn-secondary styles.categoryCardButton" style={{ position: 'absolute', bottom: '30px', left: '30px' }} onClick={() => navigate('/men')}>Shop Men's</button>
            </div>

            {/* Women */}
            <div className={styles.categoryCard}>
              <img
                src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&auto=format&fit=crop&q=80"
                alt="Shop Women's Workout"
              />
              <button className="btn-secondary styles.categoryCardButton" style={{ position: 'absolute', bottom: '30px', left: '30px' }} onClick={() => navigate('/women')}>Shop Women's</button>
            </div>

            {/* Kids */}
            <div className={styles.categoryCard}>
              <img
                src="https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=600&auto=format&fit=crop&q=80"
                alt="Shop Kids' Workout"
              />
              <button className="btn-secondary styles.categoryCardButton" style={{ position: 'absolute', bottom: '30px', left: '30px' }} onClick={() => navigate('/explore')}>Shop Kids'</button>
            </div>
          </div>
        </section>

        {/* Exclusive Sales Section */}
        <section className={styles.section}>
          <h2 className={styles.sectionHeader}>Don't Miss Exclusive Sales</h2>
          <div className={styles.exclusiveBanner}>
            <img
              src="https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=1600&auto=format&fit=crop&q=80"
              alt="Exclusive Summer possibilities"
            />
            <div className={styles.exclusiveContent}>
              <h3 className={styles.exclusiveTitle}>Summer Possibilities</h3>
              <p className={styles.exclusiveText}>
                We've got you covered this summer when it comes to shopping for gifts! Whether you're looking for something for yourself or a friend, we've got everything from premium running shoes to activewear tanks.
              </p>
              <button className="btn-secondary" onClick={() => navigate('/explore')}>Explore Gifts</button>
            </div>
          </div>
        </section>

        {/* More from Design Studio of Eureka */}
        <section className={styles.section}>
          <h2 className={styles.sectionHeader}>More from Design Studio of Eureka</h2>
          <div className={styles.grid3}>
            {/* Men Design */}
            <div className={styles.categoryCard}>
              <img
                src="https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=600&auto=format&fit=crop&q=80"
                alt="Men's collection"
              />
              <button className="btn-secondary" style={{ position: 'absolute', bottom: '30px', left: '30px' }} onClick={() => navigate('/men')}>Men's</button>
            </div>

            {/* Women Design */}
            <div className={styles.categoryCard}>
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80"
                alt="Women's collection"
              />
              <button className="btn-secondary" style={{ position: 'absolute', bottom: '30px', left: '30px' }} onClick={() => navigate('/women')}>Women's</button>
            </div>

            {/* Kids Design */}
            <div className={styles.categoryCard}>
              <img
                src="https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=600&auto=format&fit=crop&q=80"
                alt="Kids' collection"
              />
              <button className="btn-secondary" style={{ position: 'absolute', bottom: '30px', left: '30px' }} onClick={() => navigate('/explore')}>Kids'</button>
            </div>
          </div>
        </section>

        {/* Link directory columns */}
        <section className={styles.navDirectory}>
          <div className={styles.directoryCol}>
            <h4 className={styles.directoryTitle}>Icons</h4>
            <div className={styles.directoryList}>
              <Link to="/explore" className={styles.directoryLink}>Air Force 1</Link>
              <Link to="/explore" className={styles.directoryLink}>Huarache</Link>
              <Link to="/explore" className={styles.directoryLink}>Air Max 90</Link>
              <Link to="/explore" className={styles.directoryLink}>Air Max 97</Link>
            </div>
          </div>

          <div className={styles.directoryCol}>
            <h4 className={styles.directoryTitle}>Shoes</h4>
            <div className={styles.directoryList}>
              <Link to="/explore" className={styles.directoryLink}>All Shoes</Link>
              <Link to="/explore" className={styles.directoryLink}>Custom Shoes</Link>
              <Link to="/explore" className={styles.directoryLink}>Running Shoes</Link>
              <Link to="/explore" className={styles.directoryLink}>Basketball Shoes</Link>
            </div>
          </div>

          <div className={styles.directoryCol}>
            <h4 className={styles.directoryTitle}>Clothing</h4>
            <div className={styles.directoryList}>
              <Link to="/explore" className={styles.directoryLink}>All Clothing</Link>
              <Link to="/explore" className={styles.directoryLink}>Tops & T-Shirts</Link>
              <Link to="/explore" className={styles.directoryLink}>Trousers & Tights</Link>
              <Link to="/explore" className={styles.directoryLink}>Shorts</Link>
            </div>
          </div>

          <div className={styles.directoryCol}>
            <h4 className={styles.directoryTitle}>Kids</h4>
            <div className={styles.directoryList}>
              <Link to="/explore" className={styles.directoryLink}>Infant & Toddler Shoes</Link>
              <Link to="/explore" className={styles.directoryLink}>Kids' Shoes</Link>
              <Link to="/explore" className={styles.directoryLink}>Kids' Basketball Shoes</Link>
              <Link to="/explore" className={styles.directoryLink}>Kids' Running Shoes</Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Homepage;
