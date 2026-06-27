import { useState } from 'react';
import { useCart } from '../../../context/CartContext';
import FoodDetailModal from '../FoodDetailModal/FoodDetailModal';
import styles from './MenuItem.module.css';

const MenuItem = ({ item }) => {
  const { addItem, isInCart, getItemQuantity, updateQuantity, removeItem } = useCart();
  const [showModal, setShowModal] = useState(false);
  const inCart = isInCart(item._id);
  const qty = getItemQuantity(item._id);

  return (
    <>
      <article className={styles.card} data-testid={`menu-item-${item._id}`}>

        {/* Clickable image → opens detail modal */}
        <div className={styles.imgWrap} onClick={() => setShowModal(true)} style={{ cursor: 'pointer' }}>
          <img
            src={item.image}
            alt={item.name}
            className={styles.img}
            loading="lazy"
            onError={e => { e.target.src = `https://placehold.co/400x260/fc8019/fff?text=${encodeURIComponent(item.name)}`; }}
          />
          <span className={styles.catTag}>{item.category}</span>
          <span className={styles.priceTag}>₹{item.price.toFixed(2)}</span>
          {!item.available && <div className={styles.unavailable}>Unavailable</div>}
        </div>

        {/* Body — name also clickable */}
        <div className={styles.body}>
          <h3
            className={styles.name}
            onClick={() => setShowModal(true)}
            style={{ cursor: 'pointer' }}
          >
            {item.name}
          </h3>
          <p className={styles.desc}>{item.description}</p>
          <div className={styles.meta}>
            <span className={styles.rating}>{'★'.repeat(Math.round(item.rating))} {item.rating.toFixed(1)}</span>
            <span className={styles.time}>🕐 {item.prepTime} min</span>
          </div>
        </div>

        {/* Add / Qty */}
        {!inCart ? (
          <button
            className={styles.addBtn}
            onClick={() => addItem(item)}
            disabled={!item.available}
            data-testid={`add-to-cart-${item._id}`}
          >
            {item.available ? '+ Add to Cart' : 'Unavailable'}
          </button>
        ) : (
          <div className={styles.qtyWrap} data-testid={`qty-control-${item._id}`}>
            <button
              className={styles.qtyBtn}
              onClick={() => qty === 1 ? removeItem(item._id) : updateQuantity(item._id, qty - 1)}
              data-testid={`qty-decrease-${item._id}`}
            >−</button>
            <span className={styles.qty} data-testid={`qty-value-${item._id}`}>{qty}</span>
            <button
              className={styles.qtyBtn}
              onClick={() => updateQuantity(item._id, qty + 1)}
              disabled={qty >= 10}
              data-testid={`qty-increase-${item._id}`}
            >+</button>
          </div>
        )}
      </article>

      {/* Detail Modal */}
      {showModal && <FoodDetailModal item={item} onClose={() => setShowModal(false)} />}
    </>
  );
};

export default MenuItem;
