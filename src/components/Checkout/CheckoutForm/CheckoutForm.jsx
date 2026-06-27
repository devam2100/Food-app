import { useState } from 'react';
import { validateCheckoutForm } from '../../../utils/validators';
import styles from './CheckoutForm.module.css';

const init = { name: '', phone: '', address: '', deliveryInstructions: '' };

const Field = ({ label, name, type = 'text', value, onChange, onBlur, placeholder, error, required, hint, as: Tag = 'input', rows }) => (
  <div className={styles.field}>
    <label className={styles.label}>
      {label} {required && <span className={styles.required}>*</span>}
    </label>
    {Tag === 'textarea' ? (
      <textarea
        name={name} value={value} onChange={onChange} onBlur={onBlur}
        placeholder={placeholder} rows={rows || 3}
        className={[styles.textarea, error ? styles.hasError : ''].join(' ')}
        data-testid={name}
      />
    ) : (
      <input
        type={type} name={name} value={value} onChange={onChange} onBlur={onBlur}
        placeholder={placeholder}
        className={[styles.input, error ? styles.hasError : ''].join(' ')}
        data-testid={name}
      />
    )}
    {hint && !error && <p className={styles.hint}>{hint}</p>}
    {error && <p className={styles.error}>⚠ {error}</p>}
  </div>
);

const CheckoutForm = ({ onSubmit, loading }) => {
  const [form, setForm] = useState(init);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const handle = e => {
    const { name, value } = e.target;
    setForm(p => ({ ...p, [name]: value }));
    if (touched[name]) {
      const { errors: errs } = validateCheckoutForm({ ...form, [name]: value });
      setErrors(errs);
    }
  };

  const blur = ev => {
    const { name } = ev.target;
    setTouched(p => ({ ...p, [name]: true }));
    const { errors: errs } = validateCheckoutForm({ ...form, [name]: ev.target.value });
    setErrors(errs);
  };

  const submit = e => {
    e.preventDefault();
    setTouched({ name: true, phone: true, address: true, deliveryInstructions: true });
    const { errors: errs, isValid } = validateCheckoutForm(form);
    setErrors(errs);
    if (isValid) onSubmit(form);
  };

  return (
    <form onSubmit={submit} noValidate data-testid="checkout-form" className={styles.form}>
      <div className={styles.section}>
        <p className={styles.sectionLabel}>👤 Personal Info</p>
        <Field label="Full Name" name="name" value={form.name} onChange={handle} onBlur={blur}
          placeholder="e.g. Rahul Sharma" error={touched.name ? errors.name : null} required />
        <Field label="Mobile Number" name="phone" type="tel" value={form.phone} onChange={handle} onBlur={blur}
          placeholder="e.g. 9876543210" hint="10-digit Indian number"
          error={touched.phone ? errors.phone : null} required />
      </div>

      <div className={styles.section}>
        <p className={styles.sectionLabel}>📍 Delivery Address</p>
        <Field label="Full Address" name="address" as="textarea" value={form.address} onChange={handle} onBlur={blur}
          placeholder="House No., Street, City, PIN code"
          error={touched.address ? errors.address : null} required />
        <Field label="Delivery Instructions" name="deliveryInstructions" as="textarea" rows={2}
          value={form.deliveryInstructions} onChange={handle} onBlur={blur}
          placeholder="e.g. Leave at door, Ring bell..."
          error={touched.deliveryInstructions ? errors.deliveryInstructions : null} />
      </div>

      <p className={styles.secure}>🔒 Your details are encrypted and 100% secure</p>

      <button type="submit" className={styles.submitBtn} disabled={loading} data-testid="place-order-btn">
        {loading ? <><span className={styles.spinner} /> Placing Order...</> : '🛍️ Place Order'}
      </button>
    </form>
  );
};

export default CheckoutForm;
