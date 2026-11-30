import './Button.scss';

import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  accent?: boolean;
  icon?: ReactNode;
  children: ReactNode;
}

const Button = ({ accent = false, icon, children, className = '', ...props }: ButtonProps) => {
  return (
    <button className={`ui-button${accent ? ' ui-button--accent' : ''} ${className}`} {...props}>
      {icon}
      {children}
    </button>
  );
};

export default Button;
