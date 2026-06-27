import styles from './OrderTracker.module.css';

const STEPS = [
  { key: 'Order Received',   label: 'Order Received',   icon: '✅', desc: 'Confirmed'  },
  { key: 'Preparing',        label: 'Preparing',        icon: '👨‍🍳', desc: 'In Kitchen'  },
  { key: 'Out for Delivery', label: 'Out for Delivery', icon: '🛵', desc: 'On the Way'  },
  { key: 'Delivered',        label: 'Delivered',        icon: '🎉', desc: 'Enjoy!'      },
];

const INDEX = { 'Order Received': 0, Preparing: 1, 'Out for Delivery': 2, Delivered: 3 };

const OrderTracker = ({ status }) => {
  if (status === 'Cancelled') {
    return (
      <div className={styles.cancelled} data-testid="order-tracker-cancelled">
        <span className={styles.cancelIcon}>❌</span>
        <div>
          <p className={styles.cancelTitle}>Order Cancelled</p>
          <p className={styles.cancelMsg}>Your order has been cancelled.</p>
        </div>
      </div>
    );
  }

  const current = INDEX[status] ?? 0;

  return (
    <div className={styles.tracker} data-testid="order-tracker">
      {STEPS.map((step, i) => {
        const done   = i < current;
        const active = i === current;

        return (
          <div key={step.key} className={styles.stepWrap}>
            <div className={[styles.step, done ? styles.done : '', active ? styles.active : ''].join(' ')}
              data-testid={`step-${step.key.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className={styles.iconBox}>
                <span className={styles.icon}>{step.icon}</span>
                {active && <span className={styles.pulse} />}
              </div>
              <p className={styles.label}>{step.label}</p>
              <p className={styles.desc}>{step.desc}</p>
            </div>

            {i < STEPS.length - 1 && (
              <div className={[styles.line, i < current ? styles.filled : ''].join(' ')} />
            )}
          </div>
        );
      })}
    </div>
  );
};

export default OrderTracker;
