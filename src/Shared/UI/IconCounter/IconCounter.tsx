import './IconCounter.scss';

import type { ButtonHTMLAttributes, ReactNode } from 'react';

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
      className={`ui-icon-counter${active ? ' is-active' : ''} ${className}`}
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
