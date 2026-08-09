import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './ProductCard.module.css';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/product/${product.id}`);
  };

  const formatPrice = (value) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2,
    }).format(value);
  };

  return (
    <div className={styles.card} onClick={handleCardClick}>
      <div className={styles.imgWrapper}>
        <img src={product.image} alt={product.title} loading="lazy" />
      </div>
      <div className={styles.info}>
        {product.tag && <div className={styles.tag}>{product.tag}</div>}
        <h4 className={styles.title}>{product.title}</h4>
        <p className={styles.category}>{product.gender === 'Unisex' ? 'Unisex' : `${product.gender}'s`} {product.category}</p>
        <p className={styles.colorCount}>
          {product.colors.length} {product.colors.length === 1 ? 'Color' : 'Colors'}
        </p>
        <div className={styles.price}>{formatPrice(product.price)}</div>
      </div>
    </div>
  );
};

export default ProductCard;
