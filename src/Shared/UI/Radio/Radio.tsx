import type { InputHTMLAttributes, ReactNode } from 'react';
import styles from './Radio.module.scss';

interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: ReactNode;
  name: string;
}

const Radio = ({ label, name, ...props }: RadioProps) => {
  return (
    <label className={`${styles.choice} ${props.disabled ? styles.disabled : ''}`}>
      <input type="radio" name={name} {...props} />
      <span className={styles.mark} />
      {label}
    </label>
  );
};

export default Radio;
