import React from 'react';
import { useGetProductsQuery, useGetCategoriesQuery } from '../../store/api/productsApi';
import { Link } from 'react-router-dom';
import styles from './HomePage.module.css';
import discountImage from '../../assets/images/hands-with-lopaty.png';

const HomePage = () => {
  const { data: products = [], isLoading: productsLoading } = useGetProductsQuery();
  const { data: categories = [], isLoading: categoriesLoading } = useGetCategoriesQuery();

  // Берем товары со скидкой для секции Sale
  const discountedProducts = products.filter(p => p.discont_price && p.discont_price < p.price);
  
  // Берем первые 4 категории для главной
  const featuredCategories = categories.slice(0, 4);

  if (productsLoading || categoriesLoading) {
    return <div className={styles.loading}>Loading...</div>;
  }

  return (
    <div className={styles.homePage}>
      {/* Hero Banner секция */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            Amazing Discounts on Garden Products!
          </h1>
          <button className={styles.ctaButton}>
            Check out
          </button>
        </div>
      </section>

      {/* Секция категорий */}
      <section className={styles.categories}>
        <div className={styles.categoriesHeader}>
          <h2 className={styles.categoriesTitle}>Categories</h2>
          <div className={styles.divider}></div>
          <Link to="/categories" className={styles.allCategoriesBtn}>
            All Categories
          </Link>
        </div>
        
        <div className={styles.categoriesGrid}>
          {featuredCategories.map(category => (
            <div key={category.id} className={styles.categoryCard}>
              <img 
                src={`http://localhost:3333${category.image}`}
                alt={category.title}
                className={styles.categoryImage}
              />
              <h3 className={styles.categoryName}>{category.title}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Зеленая секция с формой */}
      <section className={styles.discountSection}>
        <div className={styles.discountContent}>
          <h2 className={styles.discountTitle}>5% off on the first order</h2>
          
          <div className={styles.discountMain}>
            {/* Левая часть - картинка (можно добавить свою) */}
            <div className={styles.discountLeft}>
              <img 
                src={discountImage} 
                alt="Special offer" 
                className={styles.discountImg}
              />
            </div>
            
            {/* Правая часть - форма */}
            <div className={styles.discountForm}>
              <input 
                type="text" 
                placeholder="Name" 
                className={styles.formInput}
              />
              <input 
                type="tel" 
                placeholder="Phone Number" 
                className={styles.formInput}
              />
              <input 
                type="email" 
                placeholder="Email" 
                className={styles.formInput}
              />
              <button className={styles.discountButton}>
                Get a discount
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Секция Sale (товары со скидкой) */}
      <section className={styles.saleSection}>
        <div className={styles.saleHeader}>
          <h2 className={styles.saleTitle}>Sale</h2>
          <div className={styles.divider}></div>
          <button className={styles.allSalesBtn}>All Sales</button>
        </div>
        
        <div className={styles.productsGrid}>
          {discountedProducts.slice(0, 4).map(product => {
            const discountPercent = Math.round((1 - product.discont_price / product.price) * 100);
            
            return (
              <div key={product.id} className={styles.productCard}>
                <div className={styles.productImageContainer}>
                  <img 
                    src={`http://localhost:3333${product.image}`}
                    alt={product.title}
                    className={styles.productImage}
                  />
                  <div className={styles.discountBadge}>-{discountPercent}%</div>
                </div>
                <div className={styles.productInfo}>
                  <h3 className={styles.productName}>{product.title}</h3>
                  <div className={styles.priceContainer}>
                    <span className={styles.currentPrice}>${product.discont_price}</span>
                    <span className={styles.oldPrice}>${product.price}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default HomePage;