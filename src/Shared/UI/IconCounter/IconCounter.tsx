import type { ButtonHTMLAttributes, ReactNode } from 'react';
import styles from './IconCounter.module.scss';

interface IconCounterProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: ReactNode;
  count?: number;
  'aria-label': string;
  active?: boolean;
}

const IconCounter = ({
  icon,
  count,
  active,
  'aria-label': label,
  className = '',
  ...props
}: IconCounterProps) => {
  return (
    <button
      className={`${styles.iconCounter} ${active ? styles.active : ''} ${className}`}
      type="button"
      aria-label={label}
      aria-pressed={active === undefined ? undefined : active}
      {...props}
    >
      {icon}
      {count !== undefined && <span>{count}</span>}
    </button>
  );
};

export default IconCounter;
