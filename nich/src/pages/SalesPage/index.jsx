import React, { useState } from 'react';
import { useGetProductsQuery } from '../../store/api/productsApi';
import styles from './SalesPage.module.css';

const SalesPage = () => {
  const { data: products = [], isLoading, error } = useGetProductsQuery();
  
  const [sortBy, setSortBy] = useState('discount-high');
  const [priceRange, setPriceRange] = useState([0, 1000]);

  if (isLoading) return <div className={styles.loading}>Loading...</div>;
  if (error) return <div className={styles.error}>Error: {error.status}</div>;

  // Фильтруем товары со скидкой
  const discountedProducts = products.filter(p => p.discont_price && p.discont_price < p.price);

  // Фильтрация по цене
  let filteredProducts = discountedProducts.filter(
    p => p.discont_price >= priceRange[0] && p.discont_price <= priceRange[1]
  );

  // Сортировка
  if (sortBy === 'discount-high') {
    filteredProducts.sort((a, b) => {
      const discountA = (a.price - a.discont_price) / a.price;
      const discountB = (b.price - b.discont_price) / b.price;
      return discountB - discountA;
    });
  } else if (sortBy === 'price-low') {
    filteredProducts.sort((a, b) => a.discont_price - b.discont_price);
  } else if (sortBy === 'price-high') {
    filteredProducts.sort((a, b) => b.discont_price - a.discont_price);
  }

  return (
    <div className={styles.salesPage}>
      {/* Заголовок */}
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>All Sales</h1>
        <p className={styles.pageSubtitle}>Products with discount ({discountedProducts.length} items)</p>
      </div>

      {/* Фильтры */}
      <div className={styles.filters}>
        <div className={styles.filterGroup}>
          <h3>Price Range</h3>
          <div className={styles.priceFilter}>
            <input
              type="range"
              min="0"
              max="1000"
              value={priceRange[1]}
              onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
              className={styles.rangeSlider}
            />
            <div className={styles.priceValues}>
              <span>${priceRange[0]}</span>
              <span>${priceRange[1]}</span>
            </div>
          </div>
        </div>

        <div className={styles.filterGroup}>
          <h3>Sort by</h3>
          <select
            className={styles.sortSelect}
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="discount-high">Highest Discount</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Товары */}
      <div className={styles.productsGrid}>
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => {
            const discountPercent = Math.round((1 - product.discont_price / product.price) * 100);
            
            return (
              <div key={product.id} className={styles.productCard}>
                <div className={styles.imageContainer}>
                  <img 
                    src={`http://localhost:3333${product.image}`}
                    alt={product.title}
                    className={styles.productImage}
                  />
                  <div className={styles.discountBadge}>-{discountPercent}%</div>
                </div>
                <div className={styles.productInfo}>
                  <h3>{product.title}</h3>
                  <div className={styles.priceContainer}>
                    <span className={styles.currentPrice}>${product.discont_price}</span>
                    <span className={styles.oldPrice}>${product.price}</span>
                  </div>
                  <button className={styles.addToCart}>Add to Cart</button>
                </div>
              </div>
            );
          })
        ) : (
          <div className={styles.noProducts}>
            <h3>No discounted products found</h3>
            <p>Try changing your filters</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SalesPage;