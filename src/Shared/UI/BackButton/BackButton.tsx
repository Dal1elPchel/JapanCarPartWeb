import { ArrowLeft } from 'lucide-react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import styles from './BackButton.module.scss';

interface BackButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children?: ReactNode;
}

const BackButton = ({ children = 'Назад', className = '', ...props }: BackButtonProps) => {
  return (
    <button type="button" className={`${styles.backButton} ${className}`} {...props}>
      <ArrowLeft aria-hidden="true" />
      {children}
    </button>
  );
};

export default BackButton;
