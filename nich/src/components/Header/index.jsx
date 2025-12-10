import React from 'react';
import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import styles from './Header.module.css';
import leftImage from '../../assets/images/plant.png';
import cartIcon from '../../assets/images/icon.png';

const Header = () => {
  const cartItems = useSelector(state => state.cart.items);
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Функция для определения активного класса
  const getNavLinkClass = ({ isActive }) => 
    `${styles.navLink} ${isActive ? styles.active : ''}`;

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        {/* Левая картинка */}
        <div className={styles.sideImage}>
          <img src={leftImage} alt="Garden decoration" />
        </div>
        
        {/* Навигация по центру */}
        <nav className={styles.nav}>
          <NavLink 
            to="/" 
            className={getNavLinkClass}
            end // Добавляем end для точного совпадения с "/"
          >
            Main Page
          </NavLink>

          <NavLink 
            to="/categories" 
            className={getNavLinkClass}
          >
            Categories
          </NavLink>

          <NavLink 
            to="/products" 
            className={getNavLinkClass}
          >
            All products
          </NavLink>

          <NavLink 
            to="/sales" 
            className={getNavLinkClass}
          >
            All sales
          </NavLink>     
        </nav>
        
        {/* Правая картинка - ИКОНКА КОРЗИНЫ (кликабельная) */}
        <NavLink 
          to="/cart" 
          className={({ isActive }) => 
            `${styles.cartContainer} ${isActive ? styles.active : ''}`
          }
        >
          <div className={styles.cartIconWrapper}>
            <img src={cartIcon} alt="Shopping cart" className={styles.cartImage} />
            {totalItems > 0 && (
              <span className={styles.cartCount}>{totalItems}</span>
            )}
          </div>
        </NavLink>
      </div>
    </header>
  );
};

export default Header;