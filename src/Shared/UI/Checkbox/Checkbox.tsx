import './Checkbox.scss';

import { Check } from 'lucide-react';
import type { InputHTMLAttributes, ReactNode } from 'react';

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: ReactNode;
}

const Checkbox = ({ label, ...props }: CheckboxProps) => {
  return (
    <label className={`ui-choice${props.disabled ? ' is-disabled' : ''}`}>
      <input type="checkbox" {...props} />
      <span className="ui-choice__mark">
        <Check className="ui-choice__check" aria-hidden="true" />
      </span>
      {label}
    </label>
  );
};

export default Checkbox;
