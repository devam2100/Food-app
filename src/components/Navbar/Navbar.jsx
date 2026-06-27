import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import styles from './Navbar.module.css';

const Navbar = () => {
  const { totalItems, totalPrice } = useCart();
  const navigate = useNavigate();

  return (
    <header className={styles.navbar}>
      <div className={styles.inner}>
        <Link to="/" className={styles.logo} data-testid="logo">
          <span>🍔</span> FoodDash
        </Link>

        <p className={styles.tagline}>Fast • Fresh • Delivered</p>

        <button
          className={styles.cartBtn}
          onClick={() => navigate('/checkout')}
          disabled={totalItems === 0}
          data-testid="navbar-cart-btn"
        >
          <span className={styles.cartIcon}>🛒</span>
          <span className={styles.cartText}>
            <span className={styles.cartLabel}>My Cart</span>
            <span className={styles.cartPrice}>
              {totalItems > 0 ? `₹${totalPrice.toFixed(2)}` : 'Empty'}
            </span>
          </span>
          {totalItems > 0 && (
            <span className={styles.badge} data-testid="cart-count">{totalItems}</span>
          )}
        </button>
      </div>
    </header>
  );
};

export default Navbar;
