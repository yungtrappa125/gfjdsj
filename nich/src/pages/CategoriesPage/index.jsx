import React, { useRef, useState } from 'react';
import { useGetCategoriesQuery } from '../../store/api/productsApi';
import styles from './CategoriesPage.module.css';

const CategoriesPage = () => {
  const { data: categories, isLoading, error } = useGetCategoriesQuery();
  const [currentIndex, setCurrentIndex] = useState(0);
  const sliderRef = useRef(null);

  if (isLoading) return <div className={styles.loading}>Loading categories...</div>;
  if (error) return <div className={styles.error}>Error loading categories</div>;

  // Функции для слайдера
  const nextSlide = () => {
    if (currentIndex < categories.length - 4) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };


  return (
    <div className={styles.categoriesPage}>
      {/* Заголовок как на HomePage */}
      <section className={styles.categoriesHeader}>
        <div className={styles.headerContainer}>
          <h2 className={styles.categoriesTitle}>Categories</h2>
          <div className={styles.headerDivider}></div>
          <button className={styles.allCategoriesBtn}>All Categories</button>
        </div>
      </section>

      {/* Слайдер категорий */}
      <section className={styles.categoriesSlider}>
        <button 
          className={`${styles.sliderButton} ${styles.prevButton} ${currentIndex === 0 ? styles.disabled : ''}`}
          onClick={prevSlide}
          disabled={currentIndex === 0}
        >
          ‹
        </button>
        
        <div className={styles.sliderContainer} ref={sliderRef}>
          <div 
            className={styles.sliderTrack}
            style={{ transform: `translateX(-${currentIndex * 25}%)` }}
          >
            {categories.map(category => (
              <div key={category.id} className={styles.categoryCard}>
                <div className={styles.categoryImageContainer}>
                  <img 
                    src={`http://localhost:3333${category.image}`}
                    alt={category.title}
                    className={styles.categoryImage}
                  />
                </div>
                <div className={styles.categoryInfo}>
                  <h3 className={styles.categoryName}>{category.title}</h3>
                  <button className={styles.viewProductsBtn}>View Products</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button 
          className={`${styles.sliderButton} ${styles.nextButton} ${currentIndex >= categories.length - 4 ? styles.disabled : ''}`}
          onClick={nextSlide}
          disabled={currentIndex >= categories.length - 4}
        >
          ›
        </button>
      </section>

      {/* Счетчик слайдов */}
      <div className={styles.sliderCounter}>
        {currentIndex + 1} / {Math.max(1, categories.length - 3)}
      </div>
    </div>
  );
};

export default CategoriesPage;