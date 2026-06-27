import { useState } from 'react';
import MenuList from '../../components/Menu/MenuList/MenuList';
import CartSidebar from '../../components/Cart/CartSidebar/CartSidebar';
import { useCart } from '../../context/CartContext';
import styles from './Home.module.css';

const Home = () => {
  const [cartOpen, setCartOpen] = useState(false);
  const { totalItems, totalPrice } = useCart();

  return (
    <main className={styles.page} data-testid="home-page">
      <MenuList />

      {totalItems > 0 && (
        <div className={styles.floatingCart} data-testid="floating-cart">
          <button className={styles.floatingBtn} onClick={() => setCartOpen(true)} data-testid="open-cart-btn">
            🛒 {totalItems} item{totalItems !== 1 ? 's' : ''}
            <span className={styles.sep}>|</span>
            ₹{totalPrice.toFixed(2)}
            <span>→ View Cart</span>
          </button>
        </div>
      )}

      <CartSidebar isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </main>
  );
};

export default Home;
