import styles from './Skeleton.module.css';

const Skeleton = ({ width = '100%', height = '16px', radius = '6px', className = '' }) => (
  <div
    className={[styles.skeleton, className].join(' ')}
    style={{ width, height, borderRadius: radius }}
    aria-hidden="true"
  />
);

export const SkeletonText = ({ lines = 3, lastWidth = '60%' }) => (
  <div className={styles.textBlock}>
    {Array.from({ length: lines }).map((_, i) => (
      <Skeleton
        key={i}
        height="14px"
        width={i === lines - 1 ? lastWidth : '100%'}
        radius="4px"
      />
    ))}
  </div>
);

export const SkeletonCard = () => (
  <div className={styles.card}>
    <Skeleton height="200px" radius="12px 12px 0 0" />
    <div className={styles.cardBody}>
      <Skeleton height="18px" width="75%" radius="4px" />
      <Skeleton height="13px" width="100%" radius="4px" />
      <Skeleton height="13px" width="85%" radius="4px" />
      <div className={styles.cardMeta}>
        <Skeleton height="12px" width="80px" radius="4px" />
        <Skeleton height="12px" width="60px" radius="4px" />
      </div>
      <Skeleton height="40px" radius="0" />
    </div>
  </div>
);

export const SkeletonOrderStatus = () => (
  <div className={styles.orderPage}>
    {/* Header card */}
    <div className={styles.orderCard}>
      <div className={styles.orderHeader}>
        <div className={styles.orderHeaderLeft}>
          <Skeleton height="11px" width="70px" radius="4px" />
          <Skeleton height="26px" width="200px" radius="4px" />
          <Skeleton height="12px" width="120px" radius="4px" />
        </div>
        <Skeleton height="28px" width="120px" radius="99px" />
      </div>
    </div>

    {/* Tracker card */}
    <div className={styles.orderCard}>
      <Skeleton height="15px" width="130px" radius="4px" />
      <div className={styles.trackerRow}>
        {[1,2,3,4].map(i => (
          <div key={i} className={styles.trackerStep}>
            <Skeleton height="48px" width="48px" radius="50%" />
            <Skeleton height="10px" width="56px" radius="4px" />
          </div>
        ))}
      </div>
      <Skeleton height="40px" radius="8px" />
    </div>

    {/* Items card */}
    <div className={styles.orderCard}>
      <Skeleton height="15px" width="110px" radius="4px" />
      {[1,2].map(i => (
        <div key={i} className={styles.itemRow}>
          <Skeleton height="14px" width="55%" radius="4px" />
          <Skeleton height="14px" width="60px" radius="4px" />
        </div>
      ))}
      <div className={styles.totalRow}>
        <Skeleton height="16px" width="70px" radius="4px" />
        <Skeleton height="22px" width="80px" radius="4px" />
      </div>
    </div>

    {/* Details card */}
    <div className={styles.orderCard}>
      <Skeleton height="15px" width="140px" radius="4px" />
      <div className={styles.detailGrid}>
        {[1,2,3].map(i => (
          <div key={i} className={i === 3 ? styles.detailFull : styles.detailItem}>
            <Skeleton height="11px" width="50px" radius="4px" />
            <Skeleton height="14px" width={i === 3 ? '80%' : '90%'} radius="4px" />
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default Skeleton;
