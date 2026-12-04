import './Header.scss';

import { Heart, Settings, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';

import { IconCounter, SearchInput } from '../../../Shared/UI/index.ts';
import { NavItem } from '../NavItem/index.ts';

interface HeaderProps {
  activeNav?: 'home' | 'contacts';
  cartCount?: number;
  favoritesActive?: boolean;
  onHomeClick?: () => void;
  onContactsClick?: () => void;
  onSearch?: (value: string) => void;
  onFavoritesClick?: () => void;
  onCartClick?: () => void;
}

const Header = ({
  activeNav,
  cartCount,
  favoritesActive = false,
  onHomeClick,
  onContactsClick,
  onSearch,
  onFavoritesClick,
  onCartClick,
}: HeaderProps) => {
  return (
    <header className="app-header">
      <div className="app-header__inner">
        <Link className="app-header__brand" to="/" aria-label="RigthWheel — главная">
          <Settings aria-hidden="true" />
          <span>RigthWheel</span>
        </Link>

        <nav className="app-header__navigation" aria-label="Основная навигация">
          <NavItem active={activeNav === 'home'} onClick={onHomeClick}>
            Главная
          </NavItem>
          <NavItem active={activeNav === 'contacts'} onClick={onContactsClick}>
            Контакты
          </NavItem>
        </nav>

        <SearchInput
          className="app-header__search"
          placeholder="Поиск по названию, артикулу..."
          onSearch={onSearch}
        />

        <div className="app-header__actions">
          <IconCounter
            icon={<Heart aria-hidden="true" />}
            aria-label="Избранное"
            active={favoritesActive}
            onClick={onFavoritesClick}
          />
          <IconCounter
            icon={<ShoppingCart aria-hidden="true" />}
            count={cartCount}
            aria-label="Корзина"
            onClick={onCartClick}
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
