import styles from './Badge.module.css';

const STATUS_VARIANTS = {
  'Order Received': 'info',
  Preparing: 'warning',
  'Out for Delivery': 'primary',
  Delivered: 'success',
  Cancelled: 'error',
};

const Badge = ({ children, variant, status, size = 'md', dot = false }) => {
  const resolvedVariant = status ? STATUS_VARIANTS[status] || 'default' : variant || 'default';

  return (
    <span
      className={[styles.badge, styles[resolvedVariant], styles[size]].filter(Boolean).join(' ')}
    >
      {dot && <span className={styles.dot} aria-hidden="true" />}
      {children || status}
    </span>
  );
};

export default Badge;
