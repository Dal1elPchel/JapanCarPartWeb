import { LoaderCircle, ServerCrash } from 'lucide-react';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';

import { CartPage } from '@/Pages/CartPage/index.ts';
import { HomePage } from '@/Pages/HomePage/index.ts';
import { OrderPage } from '@/Pages/OrderPage/index.ts';
import { ProductPage } from '@/Pages/ProductPage/index.ts';
import { Header } from '@/Widgets/Header/index.ts';
import { useFilterStore } from '@/Widgets/aside/model/filterStore.ts';
import styles from './App.module.scss';
import useServerHealth from './useServerHealth.ts';

const App = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const searchName = useFilterStore((state) => state.searchName);
  const setSearchName = useFilterStore((state) => state.setSearchName);
  const { data, isError, isPending } = useServerHealth();

  if (isPending) {
    return (
      <main className={styles.stateScreen} aria-live="polite">
        <LoaderCircle className={`${styles.stateIcon} ${styles.loadingIcon}`} aria-hidden="true" />
        <h1 className={styles.stateTitle}>Подключаемся к серверу</h1>
        <p className={styles.stateMessage}>Загружаем каталог запчастей...</p>
      </main>
    );
  }

  if (isError || data.status !== 'ok') {
    return (
      <main className={styles.stateScreen} role="alert">
        <ServerCrash className={styles.stateIcon} aria-hidden="true" />
        <h1 className={styles.stateTitle}>Сервер временно недоступен</h1>
        <p className={styles.stateMessage}>
          Мы уже делаем всё, чтобы исправить ситуацию. Попробуйте обновить страницу позже.
        </p>
      </main>
    );
  }

  return (
    <>
      <Header
        activeNav={pathname === '/' ? 'home' : undefined}
        searchName={searchName}
        onSearchChange={setSearchName}
        onHomeClick={() => navigate('/')}
        onCartClick={() => navigate('/cart')}
      />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/order" element={<OrderPage />} />
      </Routes>
    </>
  );
};

export default App;
