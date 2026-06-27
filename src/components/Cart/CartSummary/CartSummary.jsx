import styles from './CartSummary.module.css';

const DELIVERY_FEE = 2.99;
const FREE_THRESHOLD = 30;

const CartSummary = ({ totalPrice, totalItems }) => {
  const delivery = totalPrice >= FREE_THRESHOLD ? 0 : DELIVERY_FEE;
  const grand = (totalPrice + delivery).toFixed(2);
  const remaining = (FREE_THRESHOLD - totalPrice).toFixed(2);

  return (
    <div className={styles.wrap} data-testid="cart-summary">

      {totalPrice < FREE_THRESHOLD && (
        <div className={styles.banner}>
          🚚 Add <strong>₹{remaining}</strong> more for FREE delivery!
        </div>
      )}

      <div className={styles.row}>
        <span>Subtotal ({totalItems} item{totalItems !== 1 ? 's' : ''})</span>
        <span data-testid="subtotal">₹{totalPrice.toFixed(2)}</span>
      </div>

      <div className={styles.row}>
        <span>Delivery Fee</span>
        {delivery === 0
          ? <span className={styles.free}>FREE</span>
          : <span>₹{delivery.toFixed(2)}</span>
        }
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
