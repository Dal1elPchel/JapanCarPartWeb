import './Radio.scss';

import type { InputHTMLAttributes, ReactNode } from 'react';

interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: ReactNode;
  name: string;
}

const Radio = ({ label, name, ...props }: RadioProps) => {
  return (
    <label className={`ui-choice ui-choice--radio${props.disabled ? ' is-disabled' : ''}`}>
      <input type="radio" name={name} {...props} />
      <span className="ui-choice__mark" />
      {label}
    </label>
  );
};

export default Radio;
