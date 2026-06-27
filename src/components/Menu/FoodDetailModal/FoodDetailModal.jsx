import { useEffect } from 'react';
import { useCart } from '../../../context/CartContext';
import styles from './FoodDetailModal.module.css';

const FoodDetailModal = ({ item, onClose }) => {
  const { addItem, isInCart, getItemQuantity, updateQuantity, removeItem } = useCart();
  const inCart = isInCart(item._id);
  const qty = getItemQuantity(item._id);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const onKey = e => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <div className={styles.overlay} onClick={onClose} data-testid="food-modal-overlay">
      <div className={styles.modal} onClick={e => e.stopPropagation()} data-testid="food-modal">

        <button className={styles.closeBtn} onClick={onClose} aria-label="Close" data-testid="modal-close-btn">✕</button>

        <div className={styles.imgWrap}>
          <img
            src={item.image}
            alt={item.name}
            className={styles.img}
            onError={e => { e.target.src = `https://placehold.co/600x320/fc8019/fff?text=${encodeURIComponent(item.name)}`; }}
          />
          <span className={styles.catTag}>{item.category}</span>
          {!item.available && <div className={styles.unavailable}>Currently Unavailable</div>}
        </div>

        <div className={styles.body}>
          <div className={styles.topRow}>
            <h2 className={styles.name}>{item.name}</h2>
            <span className={styles.price}>₹{item.price.toFixed(2)}</span>
          </div>

          <div className={styles.meta}>
            <span className={styles.rating}>{'★'.repeat(Math.round(item.rating))} {item.rating.toFixed(1)}</span>
            <span className={styles.dot}>•</span>
            <span className={styles.time}>🕐 {item.prepTime} min prep</span>
            <span className={styles.dot}>•</span>
            <span className={item.available ? styles.avail : styles.unavailText}>
              {item.available ? '✓ Available' : '✕ Unavailable'}
            </span>
          </div>

          <p className={styles.desc}>{item.description}</p>

          {item.ingredients && item.ingredients.length > 0 && (
            <div className={styles.ingredientsBox}>
              <div className={styles.ingredientsHeader}>
                <span className={styles.ingredientsIcon}>🥦</span>
                <p className={styles.ingredientsTitle}>Ingredients</p>
                <span className={styles.ingredientsCount}>{item.ingredients.length} items</span>
              </div>
              <div className={styles.ingredientsList}>
                {item.ingredients.map((ing, i) => (
                  <span key={i} className={styles.ingredientTag}>
                    <span className={styles.ingredientDot} />
                    {ing}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className={styles.actions}>
            {!inCart ? (
              <button
                className={styles.addBtn}
                onClick={() => { addItem(item); onClose(); }}
                disabled={!item.available}
                data-testid="modal-add-btn"
              >
                + Add to Cart
              </button>
            ) : (
              <div className={styles.qtyRow}>
                <button
                  className={styles.qtyBtn}
                  onClick={() => qty === 1 ? removeItem(item._id) : updateQuantity(item._id, qty - 1)}
                >−</button>
                <span className={styles.qty}>{qty} in cart</span>
                <button
                  className={styles.qtyBtn}
                  onClick={() => updateQuantity(item._id, qty + 1)}
                  disabled={qty >= 10}
                >+</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodDetailModal;
