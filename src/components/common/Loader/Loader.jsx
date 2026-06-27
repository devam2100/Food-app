import styles from './Loader.module.css';

const Loader = ({ size = 'md', text = 'Loading...', fullPage = false }) => {
  if (fullPage) {
    return (
      <div className={styles.fullPage} role="status" aria-live="polite">
        <div className={[styles.spinner, styles[size]].join(' ')} />
        {text && <p className={styles.text}>{text}</p>}
      </div>
    );
  }

  return (
    <div className={styles.inline} role="status" aria-live="polite">
      <div className={[styles.spinner, styles[size]].join(' ')} />
      {text && <p className={styles.text}>{text}</p>}
    </div>
  );
};

export default Loader;
