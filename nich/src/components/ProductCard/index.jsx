import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addToCart } from '../../store/slices/cartSlice';
import styles from './ProductCard.module.css';

const ProductCard = ({ product, onAddToCart }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isAdded, setIsAdded] = useState(false);

  const handleCardClick = (e) => {
    // Проверяем, не кликнули ли на кнопку "Add to Cart"
    if (e.target.closest(`.${styles.addToCart}`)) {
      return;
    }
    navigate(`/products/${product.id}`);
  };

  const handleAddToCart = (e) => {
    e.stopPropagation(); // Останавливаем всплытие, чтобы не сработал handleCardClick
    
    dispatch(addToCart({
      id: product.id,
      title: product.title,
      price: product.discont_price || product.price,
      image: product.image,
      quantity: 1,
    }));
    
    setIsAdded(true);
    
    // Вызываем callback для уведомления
    if (onAddToCart) {
      onAddToCart();
    }
    
    // Возвращаем кнопку в исходное состояние через 2 секунды
    setTimeout(() => setIsAdded(false), 2000);
  };

  const discountPercent = product.discont_price 
    ? Math.round((1 - product.discont_price / product.price) * 100)
    : 0;

  return (
    <div className={styles.productCard} onClick={handleCardClick}>
      <div className={styles.imageContainer}>
        <img 
          src={`http://localhost:3333${product.image}`}
          alt={product.title}
          className={styles.productImage}
          onError={(e) => {
            e.target.src = `https://via.placeholder.com/300x200?text=${encodeURIComponent(product.title)}`;
          }}
        />
        {discountPercent > 0 && (
          <div className={styles.discountBadge}>-{discountPercent}%</div>
        )}
      </div>
      
      <div className={styles.productInfo}>
        <h3 className={styles.productTitle}>{product.title}</h3>
        <p className={styles.productDescription}>
          {product.description?.substring(0, 60)}...
        </p>
        
        <div className={styles.priceContainer}>
          {product.discont_price ? (
            <>
              <span className={styles.currentPrice}>${product.discont_price}</span>
              <span className={styles.oldPrice}>${product.price}</span>
            </>
          ) : (
            <span className={styles.currentPrice}>${product.price}</span>
          )}
        </div>
        
        <button 
          className={`${styles.addToCart} ${isAdded ? styles.addedToCart : ''}`}
          onClick={handleAddToCart}
          disabled={isAdded}
        >
          {isAdded ? 'Added ✓' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;