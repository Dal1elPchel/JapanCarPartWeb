import type { ButtonHTMLAttributes, ReactNode } from 'react';
import styles from './Button.module.scss';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  accent?: boolean;
  icon?: ReactNode;
  children: ReactNode;
}

const Button = ({ accent = false, icon, children, className = '', ...props }: ButtonProps) => {
  return (
    <button className={`${styles.button} ${accent ? styles.accent : ''} ${className}`} {...props}>
      {icon}
      {children}
    </button>
  );
};

export default Button;
