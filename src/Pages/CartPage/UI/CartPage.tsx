import { useCallback, useState } from 'react';
import { Send } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import { BackButton, Button } from '@/Shared/UI/index.ts';
import { CartProductList } from '@/Widgets/CartProductList/index.ts';
import type { CartSummary } from '@/Widgets/CartProductList/index.ts';
import styles from './CartPage.module.scss';

const CartPage = () => {
  const navigate = useNavigate();
  const [summary, setSummary] = useState<CartSummary>({
    selectedQuantity: 0,
    selectedTotal: 0,
    itemCount: 0,
  });
  const updateSummary = useCallback((nextSummary: CartSummary) => {
    setSummary(nextSummary);
  }, []);

  return (
    <main className={styles.cartPage}>
      <div className={styles.pageHeading}>
        <BackButton onClick={() => navigate(-1)} />
        <h1>Корзина</h1>
      </div>

      <CartProductList onSummaryChange={updateSummary} />

      {summary.itemCount > 0 && (
        <section className={styles.cartSummary} aria-label="Итог заказа">
          <p className={styles.selectedCount}>
            Выбрано товаров: <strong>{summary.selectedQuantity}</strong>
          </p>
          <p className={styles.totalPrice}>
            Итого: <strong>{summary.selectedTotal.toLocaleString('ru-RU')} ₽</strong>
          </p>
          <Button
            className={styles.checkoutButton}
            accent
            type="button"
            icon={<Send aria-hidden="true" />}
            disabled={summary.selectedQuantity === 0}
            onClick={() => navigate("/order")}
          >
            Оформить заявку ({summary.selectedQuantity})
          </Button>
        </section>
      )}
    </main>
  );
};

export default CartPage;
