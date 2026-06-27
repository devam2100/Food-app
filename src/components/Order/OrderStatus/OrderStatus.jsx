import OrderTracker from '../OrderTracker/OrderTracker';
import styles from './OrderStatus.module.css';

const fmt = (d) => new Date(d).toLocaleString('en-IN', {
  day: '2-digit', month: 'short', year: 'numeric',
  hour: '2-digit', minute: '2-digit', hour12: true,
});

const BADGE = {
  'Order Received': styles.badge_received,
  'Preparing':       styles.badge_preparing,
  'Out for Delivery':styles.badge_delivery,
  'Delivered':       styles.badge_delivered,
  'Cancelled':       styles.badge_cancelled,
};

const DOT = { 'Order Received':'🔵', Preparing:'🟡', 'Out for Delivery':'🟠', Delivered:'🟢', Cancelled:'🔴' };

const OrderStatus = ({ order }) => {
  const latest = order.statusHistory?.[order.statusHistory.length - 1];

  return (
    <div className={styles.container} data-testid="order-status">

      {/* Header */}
      <div className={styles.header}>
        <div>
          <p className={styles.orderLabel}>Order ID</p>
          <h2 className={styles.orderId} data-testid="order-id">#{order.orderId}</h2>
          <p className={styles.orderDate}>{fmt(order.createdAt)}</p>
        </div>
        <span className={[styles.statusBadge, BADGE[order.status]].join(' ')}>
          {DOT[order.status]} {order.status}
        </span>
      </div>

      {/* Tracker */}
      <div className={styles.card}>
        <p className={styles.cardTitle}>Order Progress</p>
        <OrderTracker status={order.status} />
        {latest?.message && (
          <p className={styles.statusMsg} data-testid="status-message">💬 {latest.message}</p>
        )}
      </div>

      {/* ETA */}
      {order.status !== 'Delivered' && order.status !== 'Cancelled' && order.estimatedDeliveryTime && (
        <div className={styles.eta}>
          <span className={styles.etaIcon}>⏱️</span>
          <div>
            <p className={styles.etaLabel}>Estimated Delivery</p>
            <p className={styles.etaTime}>{fmt(order.estimatedDeliveryTime)}</p>
          </div>
        </div>
      )}

      {/* Items */}
      <div className={styles.card}>
        <p className={styles.cardTitle}>Items Ordered</p>
        <div className={styles.itemList}>
          {order.items.map((item, i) => (
            <div key={i} className={styles.item} data-testid="order-item">
              <div className={styles.itemLeft}>
                <span className={styles.itemName}>{item.name}</span>
                <span className={styles.itemQty}>× {item.quantity}</span>
              </div>
              <span className={styles.itemPrice}>₹{item.subtotal.toFixed(2)}</span>
            </div>
          ))}
          <div className={styles.totalRow}>
            <span className={styles.totalLabel}>Total Paid</span>
            <span className={styles.totalAmt} data-testid="order-total">₹{order.totalAmount.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Delivery Details */}
      <div className={styles.card}>
        <p className={styles.cardTitle}>Delivery Details</p>
        <div className={styles.detailGrid}>
          <div className={styles.detailItem}>
            <span className={styles.detailLabel}>Name</span>
            <span className={styles.detailValue}>{order.customer.name}</span>
          </div>
          <div className={styles.detailItem}>
            <span className={styles.detailLabel}>Phone</span>
            <span className={styles.detailValue}>{order.customer.phone}</span>
          </div>
          <div className={[styles.detailItem, styles.detailFull].join(' ')}>
            <span className={styles.detailLabel}>Address</span>
            <span className={styles.detailValue}>{order.customer.address}</span>
          </div>
          {order.deliveryInstructions && (
            <div className={[styles.detailItem, styles.detailFull].join(' ')}>
              <span className={styles.detailLabel}>Instructions</span>
              <span className={styles.detailValue}>{order.deliveryInstructions}</span>
            </div>
          )}
        </div>
      </div>

      {/* Timeline */}
      <div className={styles.card}>
        <p className={styles.cardTitle}>Status History</p>
        <ol className={styles.timeline}>
          {[...order.statusHistory].reverse().map((entry, i) => (
            <li key={i} className={styles.timelineItem}>
              <div className={styles.dot} />
              <div className={styles.tContent}>
                <span className={styles.tStatus}>{entry.status}</span>
                <span className={styles.tDate}>{fmt(entry.timestamp)}</span>
                {entry.message && <p className={styles.tMsg}>{entry.message}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>

    </div>
  );
};

export default OrderStatus;
