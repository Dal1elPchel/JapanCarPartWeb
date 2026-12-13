import { useEffect } from 'react';
import { useQueries } from '@tanstack/react-query';
import { ImageOff, LoaderCircle, Trash2 } from 'lucide-react';

import { getProductByIdQueryOptions } from '@/Entities/Product/index.ts';
import { cartStore } from '@/Entities/CartProduct/model/CartStore.ts';
import { Button, Checkbox, QuantityControl } from '@/Shared/UI/index.ts';
import styles from './CartProductList.module.scss';

export interface CartSummary {
  selectedQuantity: number;
  selectedTotal: number;
  itemCount: number;
}

interface CartProductListProps {
  onSummaryChange: (summary: CartSummary) => void;
}

const CartProductList = ({ onSummaryChange }: CartProductListProps) => {
  const cartItems = cartStore((state) => state.initialData);
  const changeQuantity = cartStore((state) => state.changeQuantity);
  const deleteFromCart = cartStore((state) => state.deleteFromCart);
  const toggleSelected = cartStore((state) => state.toggleSelected);
  const deleteAllCart = cartStore((state) => state.deleteAllCart);

  const productQueries = useQueries({
    queries: cartItems.map(({ id }) => getProductByIdQueryOptions(id)),
  });

  const rows = cartItems.map((cartItem, index) => ({
    cartItem,
    product: productQueries[index]?.data,
    isLoading: productQueries[index]?.isPending ?? true,
    isError: productQueries[index]?.isError ?? false,
  }));

  const selectedSummary = rows.reduce<CartSummary>(
    (summary, { cartItem, product }) => {
      if (!cartItem.isSelected) {
        return summary;
      }

      return {
        selectedQuantity: summary.selectedQuantity + cartItem.quantity,
        selectedTotal: summary.selectedTotal + (product?.price ?? 0) * cartItem.quantity,
        itemCount: summary.itemCount,
      };
    },
    { selectedQuantity: 0, selectedTotal: 0, itemCount: rows.length },
  );

  useEffect(() => {
    onSummaryChange(selectedSummary);
  }, [
    onSummaryChange,
    selectedSummary.itemCount,
    selectedSummary.selectedQuantity,
    selectedSummary.selectedTotal,
  ]);

  return (
    <section className={styles.cartList} aria-label="Товары в корзине">
      <div className={styles.cartListToolbar}>
        <h2>Товары</h2>
        {cartItems.length > 0 && (
          <Button
            className={styles.clearButton}
            type="button"
            icon={<Trash2 aria-hidden="true" />}
            onClick={deleteAllCart}
          >
            Очистить корзину
          </Button>
        )}
      </div>

      {rows.length === 0 ? (
        <div className={styles.emptyState}>
          <ImageOff aria-hidden="true" />
          <p>Корзина пока пуста</p>
        </div>
      ) : (
        <ul className={styles.cartRows}>
          {rows.map(({ cartItem, product, isLoading, isError }) => (
            <li
              className={styles.cartRow}
              key={cartItem.id}
              aria-busy={isLoading}
              onClick={(event) => {
                if (
                  event.target instanceof Element &&
                  event.target.closest('button, input, label, select, textarea, a, [role="button"]')
                ) {
                  return;
                }

                toggleSelected(cartItem.id);
              }}
            >
              <div className={styles.selection}>
                <Checkbox
                  label=""
                  checked={cartItem.isSelected}
                  aria-label={`Выбрать товар ${product?.name ?? cartItem.id}`}
                  onChange={() => toggleSelected(cartItem.id)}
                />
              </div>

              <div className={styles.productImage}>
                {product?.images[0] ? (
                  <img src={product.images[0]} alt={product.name} />
                ) : (
                  <ImageOff aria-hidden="true" />
                )}
              </div>

              <div className={styles.productInfo}>
                {isLoading ? (
                  <p className={styles.rowMessage}>
                    <LoaderCircle className={styles.loadingIcon} aria-hidden="true" />
                    Загружаем товар...
                  </p>
                ) : isError || !product ? (
                  <p className={styles.rowError}>Не удалось загрузить товар #{cartItem.id}</p>
                ) : (
                  <>
                    <h3>{product.name}</h3>
                    <p
                      className={`${styles.stock} ${
                        product.quantity > 0 ? styles.inStock : styles.outOfStock
                      }`}
                    >
                      {product.quantity > 0
                        ? `В наличии · ${product.quantity} шт.`
                        : 'Нет в наличии'}
                    </p>
                  </>
                )}
              </div>

              <p className={styles.productPrice}>
                {product ? `${product.price.toLocaleString('ru-RU')} ₽` : '—'}
              </p>

              <QuantityControl
                value={cartItem.quantity}
                min={1}
                max={product?.quantity}
                disabled={!product || product.quantity <= 0}
                onChange={(quantity) => changeQuantity(cartItem.id, quantity)}
              />

              <button
                className={styles.removeButton}
                type="button"
                aria-label={`Удалить ${product?.name ?? `товар ${cartItem.id}`} из корзины`}
                onClick={() => deleteFromCart(cartItem.id)}
              >
                <Trash2 aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default CartProductList;
