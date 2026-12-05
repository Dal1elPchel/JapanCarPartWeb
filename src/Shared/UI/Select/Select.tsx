import { ChevronDown } from 'lucide-react';
import type { SelectHTMLAttributes } from 'react';
import styles from './Select.module.scss';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  emptyOptionLabel?: string;
  options: { value: string; label: string }[];
}

const Select = ({
  label,
  options,
  emptyOptionLabel = 'Не выбран',
  className = '',
  ...props
}: SelectProps) => {
  return (
    <label
      className={`${styles.selectField} ${props.disabled ? styles.disabled : ''} ${className}`}
    >
      {label && <span>{label}</span>}
      <select {...props}>
        <option value="">{emptyOptionLabel}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown className={styles.selectIcon} aria-hidden="true" />
    </label>
  );
};

export default Select;
