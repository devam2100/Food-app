import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import CheckoutForm from '../../components/Checkout/CheckoutForm/CheckoutForm';
import CartSummary from '../../components/Cart/CartSummary/CartSummary';
import CartItem from '../../components/Cart/CartItem/CartItem';
import { orderService } from '../../services/api';
import styles from './CheckoutPage.module.css';

const CheckoutPage = () => {
  const { items, totalItems, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  if (items.length === 0) {
    return (
      <div className={styles.empty} data-testid="empty-cart-page">
        <div className={styles.icon}>🛒</div>
        <h2>Your cart is empty</h2>
        <p>Add some items before checking out.</p>
        <Link to="/" className={styles.backLink}>← Browse Menu</Link>
      </div>
    );
  }

  const handlePlaceOrder = async (formData) => {
    setLoading(true);
    setError(null);
    try {
      const res = await orderService.place({
        customer: {
          name: formData.name.trim(),
          phone: formData.phone.trim(),
          address: formData.address.trim(),
        },
        items: items.map(i => ({ menuItemId: i._id, quantity: i.quantity })),
        deliveryInstructions: formData.deliveryInstructions || '',
      });
      clearCart();
      navigate(`/order/${res.data.orderId}`);
    } catch (e) {
      setError(e.message || 'Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className={styles.page} data-testid="checkout-page">
      <div className={styles.container}>
        <button className={styles.back} onClick={() => navigate('/')}>← Back to Menu</button>
        <h1 className={styles.title}>Checkout</h1>

        {error && <div className={styles.error} data-testid="checkout-error">⚠️ {error}</div>}

        <div className={styles.grid}>
          <div>
            <p className={styles.sectionTitle}>Delivery Details</p>
            <div className={styles.card}>
              <CheckoutForm onSubmit={handlePlaceOrder} loading={loading} />
            </div>
          </div>

          <aside className={styles.summary}>
            <p className={styles.sectionTitle}>Order Summary</p>
            <div className={styles.card}>
              <div className={styles.items}>
                {items.map(item => <CartItem key={item._id} item={item} />)}
              </div>
              <div className={styles.divider} />
              <CartSummary totalPrice={totalPrice} totalItems={totalItems} />
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
};

export default CheckoutPage;
