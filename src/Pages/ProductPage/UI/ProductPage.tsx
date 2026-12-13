import { useState } from 'react';
import {
  AlertCircle,
  Heart,
  LoaderCircle,
  PackageCheck,
  ShoppingCart,
  Tag,
  Trash2,
} from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';

import { cartStore } from '@/Entities/CartProduct/model/CartStore.ts';
import { useGetProductById } from '@/Entities/Product/index.ts';
import { BackButton, Button, IconCounter, QuantityControl } from '@/Shared/UI/index.ts';
import { ProductGallery } from '@/Widgets/ProductGallery/index.ts';
import styles from './ProductPage.module.scss';

const ProductPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const productId = Number(id);
  const productQuery = useGetProductById(productId);
  const [quantityToAdd, setQuantityToAdd] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);
  const cartItem = cartStore((state) => state.initialData.find((item) => item.id === productId));
  const addToCart = cartStore((state) => state.addToCart);
  const changeQuantity = cartStore((state) => state.changeQuantity);
  const deleteFromCart = cartStore((state) => state.deleteFromCart);
  const quantity = cartItem?.quantity ?? quantityToAdd;
  const isInCart = Boolean(cartItem);

  if (!Number.isInteger(productId) || productId <= 0) {
    return (
      <main className={styles.productPage}>
        <BackButton onClick={() => navigate(-1)} />
        <div className={styles.statePanel}>
          <AlertCircle aria-hidden="true" />
          <h1>Товар не найден</h1>
        </div>
      </main>
    );
  }

  if (productQuery.isPending) {
    return (
      <main className={styles.productPage} aria-live="polite">
        <BackButton onClick={() => navigate(-1)} />
        <div className={styles.statePanel}>
          <LoaderCircle className={styles.loadingIcon} aria-hidden="true" />
          <p>Загружаем товар...</p>
        </div>
      </main>
    );
  }

  if (productQuery.isError || !productQuery.data) {
    return (
      <main className={styles.productPage} role="alert">
        <BackButton onClick={() => navigate(-1)} />
        <div className={styles.statePanel}>
          <AlertCircle aria-hidden="true" />
          <h1>Не удалось загрузить товар</h1>
          <p>Попробуйте вернуться в каталог и открыть товар ещё раз.</p>
        </div>
      </main>
    );
  }

  const product = productQuery.data;
  const isAvailable = product.quantity > 0;
  const categories = product.categories.map((category) => category.name).join(', ') || 'Не указаны';

  const handleQuantityChange = (nextQuantity: number) => {
    if (cartItem) {
      changeQuantity(product.id, nextQuantity);
      return;
    }

    setQuantityToAdd(nextQuantity);
  };

  const handleCartToggle = () => {
    if (cartItem) {
      deleteFromCart(product.id);
      return;
    }

    addToCart(product.id);

    if (quantityToAdd > 1) {
      changeQuantity(product.id, quantityToAdd);
    }
  };

  return (
    <main className={styles.productPage}>
      <div className={styles.pageTop}>
        <BackButton onClick={() => navigate(-1)} />
      </div>

      <section className={styles.productDetails}>
        <ProductGallery images={product.images} productName={product.name} />

        <div className={styles.productInfo}>
          <div className={styles.productHeading}>
            <p className={styles.productCategory}>
              <Tag aria-hidden="true" />
              {categories}
            </p>
            <h1>{product.name}</h1>
          </div>

          <p
            className={`${styles.availability} ${isAvailable ? styles.inStock : styles.outOfStock}`}
          >
            <PackageCheck aria-hidden="true" />
            {isAvailable ? `В наличии · ${product.quantity} шт.` : 'Нет в наличии'}
          </p>

          <p className={styles.price}>{product.price.toLocaleString('ru-RU')} ₽</p>

          <div className={styles.actions}>
            <QuantityControl
              value={quantity}
              min={1}
              max={product.quantity}
              disabled={!isAvailable}
              onChange={handleQuantityChange}
            />
            <Button
              className={styles.cartButton}
              accent={!isInCart}
              type="button"
              disabled={!isAvailable}
              icon={isInCart ? <Trash2 aria-hidden="true" /> : <ShoppingCart aria-hidden="true" />}
              onClick={handleCartToggle}
            >
              {isInCart ? `Убрать · ${quantity}` : 'В корзину'}
            </Button>
            <IconCounter
              className={styles.favoriteButton}
              icon={<Heart aria-hidden="true" />}
              aria-label={isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
              active={isFavorite}
              onClick={() => setIsFavorite((favorite) => !favorite)}
            />
          </div>

          <section className={styles.description} aria-labelledby="product-description">
            <h2 id="product-description">Описание</h2>
            <p>{product.description || 'Описание отсутствует.'}</p>
          </section>
        </div>
      </section>
    </main>
  );
};

export default ProductPage;
