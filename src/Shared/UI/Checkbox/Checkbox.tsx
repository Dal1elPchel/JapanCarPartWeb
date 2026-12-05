import { Check } from 'lucide-react';
import type { InputHTMLAttributes, ReactNode } from 'react';
import styles from './Checkbox.module.scss';

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: ReactNode;
}

const Checkbox = ({ label, ...props }: CheckboxProps) => {
  return (
    <label className={`${styles.choice} ${props.disabled ? styles.disabled : ''}`}>
      <input type="checkbox" {...props} />
      <span className={styles.mark}>
        <Check className={styles.check} aria-hidden="true" />
      </span>
      {label}
    </label>
  );
};

export default Checkbox;
