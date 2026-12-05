import { Minus, Plus } from 'lucide-react';
import styles from './QuantityControl.module.scss';

interface QuantityControlProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  disabled?: boolean;
}

const QuantityControl = ({
  value,
  onChange,
  min = 1,
  max,
  disabled = false,
}: QuantityControlProps) => {
  return (
    <div
      className={`${styles.quantity} ${disabled ? styles.disabled : ''}`}
      aria-label="Количество"
      aria-disabled={disabled}
    >
      <button
        type="button"
        aria-label="Уменьшить"
        disabled={disabled || value <= min}
        onClick={() => onChange(Math.max(min, value - 1))}
      >
        <Minus aria-hidden="true" />
      </button>
      <output>{value}</output>
      <button
        type="button"
        aria-label="Увеличить"
        disabled={disabled || (max !== undefined && value >= max)}
        onClick={() => onChange(max === undefined ? value + 1 : Math.min(max, value + 1))}
      >
        <Plus aria-hidden="true" />
      </button>
    </div>
  );
};

export default QuantityControl;
