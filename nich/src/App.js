import React from 'react';
import { Routes, Route } from 'react-router-dom'; // ← ТОЛЬКО Routes и Route
import Header from './components/Header';
import HomePage from './pages/HomePage';
import Footer from './components/Contact';
import CategoriesPage from './pages/CategoriesPage';
import ProductsPage from './pages/ProductsPage';
import SalesPage from './pages/SalesPage';
import CartPage from './pages/CartPage';
import ProductDetailPage from './pages/ProductDetailPage'; // ← ДОБАВЬ ЭТОТ ИМПОРТ!

function App() {
  return (
    <div className="App">
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/categories" element={<CategoriesPage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/products/:id" element={<ProductDetailPage />} /> {/* ← КЛЮЧЕВОЙ МАРШРУТ! */}
        <Route path="/sales" element={<SalesPage />} />
        <Route path="/cart" element={<CartPage />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;