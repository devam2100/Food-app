import { useParams, Link, useNavigate } from 'react-router-dom';
import { useOrder } from '../../hooks/useOrder';
import OrderStatus from '../../components/Order/OrderStatus/OrderStatus';
import { SkeletonOrderStatus } from '../../components/common/Skeleton/Skeleton';
import styles from './OrderStatusPage.module.css';

const OrderStatusPage = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const { order, loading, error } = useOrder(orderId);

  if (loading) {
    return (
      <main className={styles.page}>
        <div className={styles.container}>
          <SkeletonOrderStatus />
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <div className={styles.errorState} data-testid="order-error">
        <span className={styles.icon}>😕</span>
        <h2>Order Not Found</h2>
        <p>{error}</p>
        <Link to="/">← Back to Menu</Link>
      </div>
    );
  }

  if (!order) return null;

  const isActive = order.status !== 'Delivered' && order.status !== 'Cancelled';

  return (
    <main className={styles.page} data-testid="order-status-page">
      <div className={styles.container}>

        <button className={styles.back} onClick={() => navigate('/')}>← Continue Shopping</button>

        <div>
          <h1 className={styles.title}>Track Your Order</h1>
          <p className={styles.subtitle}>Status refreshes every 5 seconds automatically</p>
        </div>

        {isActive && (
          <div className={styles.live} data-testid="polling-indicator">
            <span className={styles.dot} />
            Live tracking active
          </div>
        )}

        <OrderStatus order={order} />

        {order.status === 'Delivered' && (
          <div className={styles.deliveredBanner} data-testid="delivered-banner">
            <span className={styles.icon}>🎉</span>
            <div>
              <h3>Order Delivered!</h3>
              <p>Enjoy your meal! Thank you for ordering with FoodDash.</p>
            </div>
          </div>
        )}

        <Link to="/" className={styles.orderMoreBtn} data-testid="order-more-btn">
          🍔 Order More Food
        </Link>

      </div>
    </main>
  );
};

export default OrderStatusPage;
