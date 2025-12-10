import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useGetProductsQuery } from '../../store/api/productsApi';
import { addToCart } from '../../store/slices/cartSlice';
import { useNotification } from '../../context/NotificationContext';
import styles from './ProductDetailPage.module.css';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { showNotification } = useNotification();
  const { data: products = [], isLoading } = useGetProductsQuery();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);

  useEffect(() => {
    if (products.length > 0 && id) {
      const foundProduct = products.find(p => p.id === parseInt(id));
      setProduct(foundProduct);
    }
  }, [products, id]);

  const handleAddToCart = () => {
    if (!product) return;
    
    setIsAdding(true);
    dispatch(addToCart({
      id: product.id,
      title: product.title,
      price: product.discont_price || product.price,
      image: product.image,
      quantity: quantity,
    }));
    
    showNotification(`${quantity > 1 ? quantity + ' × ' : ''}${product.title} added to cart!`);
    
    setTimeout(() => {
      setIsAdding(false);
    }, 1000);
  };

  const handleBack = () => {
    navigate(-1);
  };

  if (isLoading) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner}></div>
        <h2>Loading product...</h2>
      </div>
    );
  }

  if (!product) {
    return (
      <div className={styles.notFound}>
        <h2>Product not found</h2>
        <button onClick={handleBack} className={styles.backButton}>
          ← Back to products
        </button>
      </div>
    );
  }

  const price = product.discont_price || product.price;
  const oldPrice = product.discont_price ? product.price : null;
  const discount = product.discont_price 
    ? Math.round((1 - product.discont_price / product.price) * 100)
    : null;

  return (
    <div className={styles.productDetailPage}>
      <button className={styles.backButton} onClick={handleBack}>
        ← Back to products
      </button>

      <div className={styles.productContainer}>
        {/* Левая часть - изображение */}
        <div className={styles.imageSection}>
          <div className={styles.mainImage}>
            <img 
              src={`http://localhost:3333${product.image}`}
              alt={product.title}
              onError={(e) => {
                e.target.src = `https://via.placeholder.com/500x400?text=${encodeURIComponent(product.title)}`;
              }}
            />
            {discount && (
              <div className={styles.discountBadge}>
                <span>-{discount}%</span>
              </div>
            )}
          </div>
        </div>

        {/* Правая часть - информация */}
        <div className={styles.infoSection}>
          <h1 className={styles.title}>{product.title}</h1>
          
          <div className={styles.priceSection}>
            <span className={styles.currentPrice}>${price}</span>
            {oldPrice && (
              <>
                <span className={styles.originalPrice}>${oldPrice}</span>
                <span className={styles.discountTag}>Save {discount}%</span>
              </>
            )}
          </div>

          <div className={styles.description}>
            <h3>Description</h3>
            <p>{product.description || 'No description available for this product.'}</p>
          </div>

          {/* Количество и кнопка */}
          <div className={styles.actions}>
            <div className={styles.quantityControl}>
              <span className={styles.quantityLabel}>Quantity:</span>
              <div className={styles.quantitySelector}>
                <button 
                  className={styles.quantityBtn}
                  onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                  disabled={quantity <= 1}
                >
                  −
                </button>
                <span className={styles.quantityValue}>{quantity}</span>
                <button 
                  className={styles.quantityBtn}
                  onClick={() => setQuantity(prev => prev + 1)}
                >
                  +
                </button>
              </div>
            </div>

            <button 
              className={`${styles.addToCartBtn} ${isAdding ? styles.adding : ''}`}
              onClick={handleAddToCart}
              disabled={isAdding}
            >
              {isAdding ? (
                <>
                  <span className={styles.spinnerSmall}></span>
                  Adding...
                </>
              ) : (
                `Add to Cart — $${(price * quantity).toFixed(2)}`
              )}
            </button>
          </div>

          {/* Дополнительная информация */}
          <div className={styles.detailsGrid}>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>SKU:</span>
              <span className={styles.detailValue}>#{product.id}</span>
            </div>
            {product.category && (
              <div className={styles.detailItem}>
                <span className={styles.detailLabel}>Category:</span>
                <span className={styles.detailValue}>{product.category}</span>
              </div>
            )}
            {product.weight && (
              <div className={styles.detailItem}>
                <span className={styles.detailLabel}>Weight:</span>
                <span className={styles.detailValue}>{product.weight}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;