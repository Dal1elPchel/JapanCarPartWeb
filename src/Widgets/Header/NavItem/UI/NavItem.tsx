import type { ButtonHTMLAttributes, ReactNode } from 'react';
import styles from './NavItem.module.scss';

interface NavItemProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
  children: ReactNode;
}

const NavItem = ({ active = false, children, className = '', ...props }: NavItemProps) => {
  return (
    <button
      className={`${styles.navItem} ${active ? styles.active : ''} ${className}`}
      type="button"
      aria-current={active ? 'page' : undefined}
      {...props}
    >
      {children}
    </button>
  );
};

export default NavItem;
