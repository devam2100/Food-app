import styles from './CartSummary.module.css';

const DELIVERY_FEE = 2.99;

const CartSummary = ({ totalPrice, totalItems }) => {
  const delivery = DELIVERY_FEE;
  const grand = (totalPrice + delivery).toFixed(2);

  return (
    <div className={styles.wrap} data-testid="cart-summary">
      <div className={styles.row}>
        <span>Subtotal ({totalItems} item{totalItems !== 1 ? 's' : ''})</span>
        <span data-testid="subtotal">₹{totalPrice.toFixed(2)}</span>
      </div>

      <div className={styles.row}>
        <span>Delivery Fee</span>
        <span>₹{delivery.toFixed(2)}</span>
      </div>

      <div className={styles.divider} />

      <div className={styles.total}>
        <span>Total</span>
        <span data-testid="grand-total">₹{grand}</span>
      </div>
    </div>
  );
};

export default CartSummary;
