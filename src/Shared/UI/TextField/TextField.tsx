import type { InputHTMLAttributes } from 'react';
import styles from './TextField.module.scss';

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  hint?: string;
}

const TextField = ({ label, hint, id, className = '', ...props }: TextFieldProps) => {
  const fieldId = id ?? props.name ?? label.toLowerCase().replaceAll(' ', '-');
  return (
    <label
      className={`${styles.textField} ${props.disabled ? styles.disabled : ''} ${className}`}
      htmlFor={fieldId}
    >
      <span>
        {label}
        {props.required && <b> *</b>}
      </span>
      <input id={fieldId} {...props} />
      {hint && <small>{hint}</small>}
    </label>
  );
};

export default TextField;
