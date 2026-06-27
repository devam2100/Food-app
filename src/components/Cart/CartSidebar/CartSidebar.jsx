import { useNavigate } from 'react-router-dom';
import { useCart } from '../../../context/CartContext';
import CartItem from '../CartItem/CartItem';
import CartSummary from '../CartSummary/CartSummary';
import styles from './CartSidebar.module.css';

const CartSidebar = ({ isOpen, onClose }) => {
  const { items, totalItems, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => { onClose(); navigate('/checkout'); };

  return (
    <>
      {isOpen && <div className={styles.overlay} onClick={onClose} data-testid="cart-overlay" />}

      <aside className={[styles.sidebar, isOpen ? styles.open : ''].join(' ')} data-testid="cart-sidebar">
        <div className={styles.header}>
          <h2 className={styles.title}>
            🛒 Cart {totalItems > 0 && <span className={styles.count}>{totalItems}</span>}
          </h2>
          <button className={styles.closeBtn} onClick={onClose} data-testid="close-cart">✕</button>
        </div>

        {items.length === 0 ? (
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>🍽️</div>
            <h3>Your cart is empty</h3>
            <p>Add items from the menu to get started</p>
          </div>
        ) : (
          <>
            <div className={styles.items}>
              {items.map(item => <CartItem key={item._id} item={item} />)}
            </div>
            <div className={styles.footer}>
              <CartSummary totalPrice={totalPrice} totalItems={totalItems} />
              <button className={styles.checkoutBtn} onClick={handleCheckout} data-testid="checkout-btn">
                Proceed to Checkout →
              </button>
              <button className={styles.clearBtn} onClick={clearCart} data-testid="clear-cart-btn">
                Clear Cart
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
};

export default CartSidebar;
