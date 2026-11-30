import './Select.scss';

import { ChevronDown } from 'lucide-react';
import type { SelectHTMLAttributes } from 'react';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  emptyOptionLabel?: string;
  options: { value: string; label: string }[];
}

const Select = ({ label, options, emptyOptionLabel = 'Не выбран', ...props }: SelectProps) => {
  return (
    <label className={`ui-field--select${props.disabled ? ' is-disabled' : ''}`}>
      {label && <span>{label}</span>}
      <select {...props}>
        <option value="">{emptyOptionLabel}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown className="ui-field--select__icon" aria-hidden="true" />
    </label>
  );
};

export default Select;
