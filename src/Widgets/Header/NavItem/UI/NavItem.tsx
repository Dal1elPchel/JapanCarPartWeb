import './NavItem.scss';

import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface NavItemProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
  children: ReactNode;
}

const NavItem = ({ active = false, children, className = '', ...props }: NavItemProps) => {
  return (
    <button
      className={`header-nav-item${active ? ' is-active' : ''} ${className}`}
      type="button"
      aria-current={active ? 'page' : undefined}
      {...props}
    >
      {children}
    </button>
  );
};

export default NavItem;
