import { useId, useState } from 'react';

export function Input({
  label,
  id,
  name,
  type = 'text',
  as = 'input',
  error,
  hint,
  required = false,
  showPasswordToggle = false,
  className = '',
  children,
  ...props
}) {
  const generatedId = useId();
  const inputId = id || `${name || 'field'}-${generatedId}`;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  const [passwordVisible, setPasswordVisible] = useState(false);

  const isPasswordToggleEnabled = showPasswordToggle && type === 'password';
  const resolvedType = isPasswordToggleEnabled && passwordVisible ? 'text' : type;

  const describedBy = [error ? errorId : null, hint ? hintId : null]
    .filter(Boolean)
    .join(' ');

  const controlClass = [
    'form-control',
    error ? 'is-invalid' : '',
    isPasswordToggleEnabled ? 'has-toggle' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const commonProps = {
    id: inputId,
    name,
    className: controlClass,
    required,
    'aria-invalid': Boolean(error),
    'aria-describedby': describedBy || undefined,
    ...props,
  };

  return (
    <div className="form-field">
      {label && (
        <label className="form-label" htmlFor={inputId}>
          {label}
          {required && (
            <span className="required-mark" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}

      <div className="input-wrapper">
        {as === 'select' ? (
          <select {...commonProps}>{children}</select>
        ) : as === 'textarea' ? (
          <textarea {...commonProps} />
        ) : (
          <input type={resolvedType} {...commonProps} />
        )}

        {isPasswordToggleEnabled && (
          <button
            type="button"
            className="password-toggle-btn"
            onClick={() => setPasswordVisible((prev) => !prev)}
            aria-label={passwordVisible ? 'Hide password' : 'Show password'}
            aria-pressed={passwordVisible}
          >
            {passwordVisible ? 'Hide' : 'Show'}
          </button>
        )}
      </div>

      {hint && !error && (
        <span id={hintId} className="field-hint">
          {hint}
        </span>
      )}

      {error && (
        <span id={errorId} className="field-error" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}
