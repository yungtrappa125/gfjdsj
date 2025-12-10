import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, updateQuantity, clearCart } from '../../store/slices/cartSlice';
import { useSendOrderMutation } from '../../store/api/productsApi';
import styles from './CartPage.module.css';

const CartPage = () => {
  const dispatch = useDispatch();
  const { items, total } = useSelector(state => state.cart);
  const [sendOrder, { isLoading,}] = useSendOrderMutation();

  const handleQuantityChange = (id, quantity) => {
    if (quantity > 0) {
      dispatch(updateQuantity({ id, quantity }));
    } else {
      dispatch(removeFromCart(id));
    }
  };

  const handleCheckout = async () => {
    const orderData = {
      products: items.map(item => ({
        id: item.id,
        quantity: item.quantity,
        price: item.price,
        title: item.title
      })),
      total,
      date: new Date().toISOString()
    };

    try {
      await sendOrder(orderData).unwrap();
      dispatch(clearCart());
      alert('Order placed successfully!');
    } catch (error) {
      alert('Error placing order');
    }
  };

  if (items.length === 0) {
    return (
      <div className={styles.cartPage}>
        <div className={styles.emptyCart}>
          <h2>Your cart is empty</h2>
          <p>Add some products to your cart</p>
          <a href="/products" className={styles.shopButton}>Go to Products</a>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.cartPage}>
      <h1 className={styles.pageTitle}>Shopping Cart</h1>
      
      <div className={styles.cartContainer}>
        <div className={styles.cartItems}>
          {items.map(item => (
            <div key={item.id} className={styles.cartItem}>
              <div className={styles.itemImage}>
                <img src={item.image} alt={item.title} />
              </div>
              <div className={styles.itemInfo}>
                <h3>{item.title}</h3>
                <p className={styles.itemPrice}>${item.price}</p>
              </div>
              <div className={styles.itemQuantity}>
                <button 
                  onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                  className={styles.quantityBtn}
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button 
                  onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                  className={styles.quantityBtn}
                >
                  +
                </button>
              </div>
              <div className={styles.itemTotal}>
                ${(item.price * item.quantity).toFixed(2)}
              </div>
              <button 
                onClick={() => dispatch(removeFromCart(item.id))}
                className={styles.removeBtn}
              >
                ×
              </button>
            </div>
          ))}
        </div>

        <div className={styles.cartSummary}>
          <h3>Order Summary</h3>
          <div className={styles.summaryRow}>
            <span>Items ({items.reduce((sum, item) => sum + item.quantity, 0)})</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <div className={styles.summaryRow}>
            <span>Shipping</span>
            <span>Free</span>
          </div>
          <div className={styles.summaryRow}>
            <span>Tax</span>
            <span>${(total * 0.1).toFixed(2)}</span>
          </div>
          <div className={styles.totalRow}>
            <span>Total</span>
            <span>${(total * 1.1).toFixed(2)}</span>
          </div>
          <button 
            className={styles.checkoutButton}
            onClick={handleCheckout}
            disabled={isLoading}
          >
            {isLoading ? 'Processing...' : 'Proceed to Checkout'}
          </button>
          <button 
            className={styles.clearButton}
            onClick={() => dispatch(clearCart())}
          >
            Clear Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;