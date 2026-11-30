import './TextField.scss';

import type { InputHTMLAttributes } from 'react';

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  hint?: string;
}

const TextField = ({ label, hint, id, ...props }: TextFieldProps) => {
  const fieldId = id ?? props.name ?? label.toLowerCase().replaceAll(' ', '-');
  return (
    <label
      className={`ui-field ui-field--text${props.disabled ? ' is-disabled' : ''}`}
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
