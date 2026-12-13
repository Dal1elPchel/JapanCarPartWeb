import { useState } from 'react';
import type { FormEvent } from 'react';
import { useQueries } from '@tanstack/react-query';
import {
  AlertCircle,
  CarFront,
  Check,
  ImageOff,
  LoaderCircle,
  Phone,
  Send,
  UserRound,
  X,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import { cartStore } from '@/Entities/CartProduct/model/CartStore.ts';
import { useAddOrder } from '@/Entities/Order/model/orderQuery.ts';
import { getProductByIdQueryOptions } from '@/Entities/Product/index.ts';
import { BackButton, Button, TextField } from '@/Shared/UI/index.ts';
import styles from './OrderPage.module.scss';

const OrderPage = () => {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [vin, setVin] = useState('');
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const addOrderMutation = useAddOrder();
  const cartItems = cartStore((state) => state.initialData);
  const toggleSelected = cartStore((state) => state.toggleSelected);
  const selectedItems = cartItems.filter((item) => item.isSelected);
  const productQueries = useQueries({
    queries: selectedItems.map(({ id }) => getProductByIdQueryOptions(id)),
  });
  const products = selectedItems.map((cartItem, index) => ({
    cartItem,
    product: productQueries[index]?.data,
    isLoading: productQueries[index]?.isPending ?? true,
    isError: productQueries[index]?.isError ?? false,
  }));
  const total = products.reduce(
    (sum, { cartItem, product }) => sum + (product?.price ?? 0) * cartItem.quantity,
    0,
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitAttempted(true);

    if (!fullName.trim() || !phone.trim()) {
      return;
    }

    addOrderMutation.mutate({
      clientName: fullName.trim(),
      clientPhoneNumber: phone.trim(),
      items: selectedItems.map(({ id, quantity }) => ({
        partId: id,
        partQuantity: quantity,
      })),
      ...(vin.trim() ? { vin: vin.trim() } : {}),
    });
  };

  if (addOrderMutation.isSuccess) {
    return (
      <main className={`${styles.orderPage} ${styles.successPage}`}>
        <section className={styles.successState} aria-live="polite">
          <div className={styles.successIcon}>
            <Check aria-hidden="true" />
          </div>
          <h1>Заявка успешно отправлена!</h1>
          <p>Связаться с продавцом можно по телефону: {phone}</p>
          <Button accent type="button" onClick={() => navigate('/')}>
            Вернуться в каталог
          </Button>
        </section>
      </main>
    );
  }

  return (
    <main className={styles.orderPage}>
      <div className={styles.pageHeading}>
        <BackButton onClick={() => navigate(-1)} />
        <h1>Оформление заявки</h1>
      </div>

      {selectedItems.length === 0 ? (
        <div className={styles.emptyState}>
          <AlertCircle aria-hidden="true" />
          <h2>В заявке пока нет товаров</h2>
          <p>Выберите товары в корзине, чтобы продолжить оформление.</p>
        </div>
      ) : (
        <div className={styles.orderLayout}>
          <section className={styles.contactPanel} aria-labelledby="contact-title">
            <h2 id="contact-title">Контактные данные</h2>
            <form
              className={styles.contactFields}
              id="order-contact-form"
              onSubmit={handleSubmit}
              noValidate
            >
              <div className={styles.contactField}>
                <UserRound aria-hidden="true" />
                <TextField
                  label="Имя и фамилия"
                  name="name"
                  placeholder="Иван Иванов"
                  value={fullName}
                  required
                  aria-invalid={submitAttempted && !fullName.trim()}
                  aria-describedby={submitAttempted && !fullName.trim() ? 'name-error' : undefined}
                  onChange={(event) => setFullName(event.currentTarget.value)}
                />
                {submitAttempted && !fullName.trim() && (
                  <p className={styles.fieldError} id="name-error" role="alert">
                    Это поле обязательно
                  </p>
                )}
              </div>
              <div className={styles.contactField}>
                <Phone aria-hidden="true" />
                <TextField
                  label="Телефон"
                  name="phone"
                  type="tel"
                  placeholder="+7 (999) 123-45-67"
                  value={phone}
                  required
                  aria-invalid={submitAttempted && !phone.trim()}
                  aria-describedby={submitAttempted && !phone.trim() ? 'phone-error' : undefined}
                  onChange={(event) => setPhone(event.currentTarget.value)}
                />
                {submitAttempted && !phone.trim() && (
                  <p className={styles.fieldError} id="phone-error" role="alert">
                    Это поле обязательно
                  </p>
                )}
              </div>
              <div className={styles.contactField}>
                <CarFront aria-hidden="true" />
                <TextField
                  label="VIN (необязательно)"
                  name="vin"
                  placeholder="Введите VIN автомобиля"
                  value={vin}
                  onChange={(event) => setVin(event.currentTarget.value)}
                />
              </div>
            </form>
          </section>

          <section className={styles.orderPanel} aria-labelledby="order-summary-title">
            <h2 id="order-summary-title">Ваш заказ</h2>
            <ul className={styles.orderItems}>
              {products.map(({ cartItem, product, isLoading, isError }) => (
                <li className={styles.orderItem} key={cartItem.id}>
                  <div className={styles.productImage}>
                    {product?.images[0] ? (
                      <img src={product.images[0]} alt={product.name} />
                    ) : (
                      <ImageOff aria-hidden="true" />
                    )}
                  </div>

                  <div className={styles.productInfo}>
                    {isLoading ? (
                      <p className={styles.loadingMessage}>
                        <LoaderCircle className={styles.loadingIcon} aria-hidden="true" />
                        Загружаем товар...
                      </p>
                    ) : isError || !product ? (
                      <p className={styles.errorMessage}>
                        Не удалось загрузить товар #{cartItem.id}
                      </p>
                    ) : (
                      <>
                        <h3>{product.name}</h3>
                        <p className={styles.availability}>
                          {product.quantity > 0
                            ? `В наличии · ${product.quantity} шт.`
                            : 'Нет в наличии'}
                        </p>
                      </>
                    )}
                    <span className={styles.quantity}>{cartItem.quantity} шт.</span>
                  </div>

                  <p className={styles.itemPrice}>
                    {product
                      ? `${(product.price * cartItem.quantity).toLocaleString('ru-RU')} ₽`
                      : '—'}
                  </p>

                  <button
                    className={styles.removeButton}
                    type="button"
                    aria-label={`Убрать ${product?.name ?? `товар ${cartItem.id}`} из заявки`}
                    title="Убрать из заявки"
                    onClick={() => toggleSelected(cartItem.id)}
                  >
                    <X aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>

            <div className={styles.orderTotal}>
              <span>Итого:</span>
              <strong>{total.toLocaleString('ru-RU')} ₽</strong>
            </div>

            <Button
              className={styles.submitButton}
              accent
              type="submit"
              form="order-contact-form"
              disabled={addOrderMutation.isPending}
              icon={<Send aria-hidden="true" />}
            >
              {addOrderMutation.isPending ? 'Отправляем заявку...' : 'Отправить заявку'}
            </Button>
            {addOrderMutation.isError && (
              <p className={styles.submitError} role="alert">
                Не удалось отправить заявку. Попробуйте ещё раз.
              </p>
            )}
          </section>
        </div>
      )}
    </main>
  );
};

export default OrderPage;
