import './BackButton.scss';

import { ArrowLeft } from 'lucide-react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface BackButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children?: ReactNode;
}

const BackButton = ({ children = 'Назад', className = '', ...props }: BackButtonProps) => {
  return (
    <button type="button" className={`ui-back ${className}`} {...props}>
      <ArrowLeft aria-hidden="true" />
      {children}
    </button>
  );
};

export default BackButton;
