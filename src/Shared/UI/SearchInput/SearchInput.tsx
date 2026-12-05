import { Search } from 'lucide-react';
import type { InputHTMLAttributes } from 'react';
import styles from './SearchInput.module.scss';

interface SearchInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  onSearch?: (value: string) => void;
}

const SearchInput = ({ onSearch, onChange, className = '', ...props }: SearchInputProps) => {
  return (
    <label className={`${styles.search} ${props.disabled ? styles.disabled : ''} ${className}`}>
      <Search aria-hidden="true" />
      <input
        type="search"
        {...props}
        onChange={onChange}
        onKeyDown={(event) => {
          if (event.key === 'Enter') onSearch?.(event.currentTarget.value);
        }}
      />
    </label>
  );
};

export default SearchInput;
