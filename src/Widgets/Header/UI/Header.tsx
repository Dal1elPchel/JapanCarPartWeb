import { Heart, Settings, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';

import { cartStore } from '@/Entities/CartProduct/model/CartStore.ts';
import { IconCounter, SearchInput } from '@/Shared/UI/index.ts';
import { NavItem } from '../NavItem/index.ts';
import styles from './Header.module.scss';

interface HeaderProps {
  activeNav?: 'home' | 'contacts';
  favoritesActive?: boolean;
  searchName: string;
  onHomeClick?: () => void;
  onContactsClick?: () => void;
  onSearchChange: (value: string) => void;
  onFavoritesClick?: () => void;
  onCartClick?: () => void;
}

const Header = ({
  activeNav,
  favoritesActive = false,
  searchName,
  onHomeClick,
  onContactsClick,
  onSearchChange,
  onFavoritesClick,
  onCartClick,
}: HeaderProps) => {
  const cartCount = cartStore((state) =>
    state.initialData.reduce((total, item) => total + item.quantity, 0),
  );

  return (
    <header className={styles.appHeader}>
      <div className={styles.appHeaderInner}>
        <Link className={styles.appHeaderBrand} to="/" aria-label="RightWheel — главная">
          <Settings aria-hidden="true" />
          <span>RightWheel</span>
        </Link>

        <nav className={styles.appHeaderNavigation} aria-label="Основная навигация">
          <NavItem active={activeNav === 'home'} onClick={onHomeClick}>
            Главная
          </NavItem>
          <NavItem active={activeNav === 'contacts'} onClick={onContactsClick}>
            Контакты
          </NavItem>
        </nav>

        <SearchInput
          className={styles.appHeaderSearch}
          placeholder="Поиск по названию..."
          value={searchName}
          onChange={(event) => onSearchChange(event.currentTarget.value)}
        />

        <div className={styles.appHeaderActions}>
          <IconCounter
            icon={<Heart aria-hidden="true" />}
            aria-label="Избранное"
            active={favoritesActive}
            onClick={onFavoritesClick}
          />
          <IconCounter
            icon={<ShoppingCart aria-hidden="true" />}
            count={cartCount > 0 ? cartCount : undefined}
            aria-label="Корзина"
            onClick={onCartClick}
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
