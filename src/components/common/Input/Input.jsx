import styles from './Input.module.css';

const Input = ({
  label,
  name,
  type = 'text',
  value,
  onChange,
  onBlur,
  placeholder,
  error,
  required = false,
  disabled = false,
  hint,
  as: Tag = 'input',
  rows = 3,
  className = '',
  'data-testid': testId,
}) => {
  const inputProps = {
    id: name,
    name,
    value,
    onChange,
    onBlur,
    placeholder,
    required,
    disabled,
    'aria-invalid': !!error,
    'aria-describedby': error ? `${name}-error` : hint ? `${name}-hint` : undefined,
    className: [styles.input, error ? styles.inputError : '', className].filter(Boolean).join(' '),
    'data-testid': testId || name,
  };

  return (
    <div className={styles.wrapper}>
      {label && (
        <label htmlFor={name} className={styles.label}>
          {label}
          {required && <span className={styles.required} aria-hidden="true"> *</span>}
        </label>
      )}

      {Tag === 'textarea' ? (
        <textarea {...inputProps} rows={rows} />
      ) : (
        <input {...inputProps} type={type} />
      )}

      {hint && !error && (
        <p id={`${name}-hint`} className={styles.hint}>{hint}</p>
      )}

      {error && (
        <p id={`${name}-error`} className={styles.error} role="alert">
          <span className={styles.errorIcon} aria-hidden="true">⚠</span> {error}
        </p>
      )}
    </div>
  );
};

export default Input;
