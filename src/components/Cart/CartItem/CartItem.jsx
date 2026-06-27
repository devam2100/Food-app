import { useCart } from '../../../context/CartContext';
import styles from './CartItem.module.css';

const CartItem = ({ item }) => {
  const { updateQuantity, removeItem } = useCart();

  return (
    <div className={styles.item} data-testid={`cart-item-${item._id}`}>
      <img
        src={item.image}
        alt={item.name}
        className={styles.img}
        onError={e => { e.target.src = `https://placehold.co/64x64/fc8019/fff?text=${item.name.charAt(0)}`; }}
      />

      <div className={styles.info}>
        <p className={styles.name}>{item.name}</p>
        <p className={styles.price}>₹{item.price.toFixed(2)} each</p>
      </div>

      <div className={styles.right}>
        <div className={styles.qtyRow}>
          <button
            className={styles.btn}
            onClick={() => updateQuantity(item._id, item.quantity - 1)}
            data-testid={`cart-decrease-${item._id}`}
          >−</button>
          <span className={styles.qty} data-testid={`cart-qty-${item._id}`}>{item.quantity}</span>
          <button
            className={styles.btn}
            onClick={() => updateQuantity(item._id, item.quantity + 1)}
            disabled={item.quantity >= 10}
            data-testid={`cart-increase-${item._id}`}
          >+</button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className={styles.subtotal}>₹{(item.price * item.quantity).toFixed(2)}</span>
          <button
            className={styles.remove}
            onClick={() => removeItem(item._id)}
            data-testid={`cart-remove-${item._id}`}
          >🗑</button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
