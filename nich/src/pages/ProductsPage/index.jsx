import React, { useState } from 'react';
import { useGetProductsQuery } from '../../store/api/productsApi';
import ProductCard from '../../components/ProductCard';
import { useNotification } from '../../context/NotificationContext';
import styles from './ProductsPage.module.css';

const ProductsPage = () => {
  const { data: products = [], isLoading, error } = useGetProductsQuery();
  const { showNotification } = useNotification();
  
  const [filters, setFilters] = useState({
    priceFrom: '',
    priceTo: '',
    discounted: false,
    sortBy: 'default'
  });

  const handleFilterChange = (name, value) => {
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  if (isLoading) return <div className={styles.loading}>Loading products...</div>;
  if (error) return <div className={styles.error}>Error loading products</div>;

  // Фильтрация
  let filteredProducts = [...products];

  // Фильтр по цене
  if (filters.priceFrom) {
    filteredProducts = filteredProducts.filter(
      p => (p.discont_price || p.price) >= Number(filters.priceFrom)
    );
  }
  if (filters.priceTo) {
    filteredProducts = filteredProducts.filter(
      p => (p.discont_price || p.price) <= Number(filters.priceTo)
    );
  }

  // Фильтр по скидке
  if (filters.discounted) {
    filteredProducts = filteredProducts.filter(p => p.discont_price);
  }

  // Сортировка
  if (filters.sortBy === 'price-low') {
    filteredProducts.sort((a, b) => (a.discont_price || a.price) - (b.discont_price || b.price));
  } else if (filters.sortBy === 'price-high') {
    filteredProducts.sort((a, b) => (b.discont_price || b.price) - (a.discont_price || a.price));
  } else if (filters.sortBy === 'name') {
    filteredProducts.sort((a, b) => a.title.localeCompare(b.title));
  }

  return (
    <div className={styles.productsPage}>
      {/* Заголовок */}
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>All products</h1>
      </div>

      {/* Фильтры */}
      <div className={styles.filtersSection}>
        <div className={styles.filterGroup}>
          <h3 className={styles.filterTitle}>Price</h3>
          <div className={styles.priceInputs}>
            <input
              type="number"
              placeholder="from"
              className={styles.priceInput}
              value={filters.priceFrom}
              onChange={(e) => handleFilterChange('priceFrom', e.target.value)}
            />
            <span className={styles.priceDash}>-</span>
            <input
              type="number"
              placeholder="to"
              className={styles.priceInput}
              value={filters.priceTo}
              onChange={(e) => handleFilterChange('priceTo', e.target.value)}
            />
          </div>
        </div>

        <div className={styles.filterGroup}>
          <h3 className={styles.filterTitle}>Discounted items</h3>
          <div className={styles.checkboxContainer}>
            <input
              type="checkbox"
              id="discounted"
              className={styles.checkbox}
              checked={filters.discounted}
              onChange={(e) => handleFilterChange('discounted', e.target.checked)}
            />
            <label htmlFor="discounted" className={styles.checkboxLabel}>
              Show only discounted
            </label>
          </div>
        </div>

        <div className={styles.filterGroup}>
          <h3 className={styles.filterTitle}>Sorted</h3>
          <select
            className={styles.sortSelect}
            value={filters.sortBy}
            onChange={(e) => handleFilterChange('sortBy', e.target.value)}
          >
            <option value="default">by default</option>
            <option value="name">by name (A-Z)</option>
            <option value="price-low">by price (low to high)</option>
            <option value="price-high">by price (high to low)</option>
          </select>
        </div>
      </div>

      {/* Сетка товаров */}
      <div className={styles.productsGrid}>
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <ProductCard 
              key={product.id} 
              product={product}
              onAddToCart={() => showNotification(`${product.title} added to cart!`)}
            />
          ))
        ) : (
          <div className={styles.noProducts}>
            <h3>No products found</h3>
            <p>Try changing your filters</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductsPage;