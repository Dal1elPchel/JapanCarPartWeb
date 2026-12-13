import { useState } from 'react';
import type { KeyboardEvent, MouseEvent } from 'react';
import { Heart, ImageOff, PackageCheck, ShoppingCart, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import { cartStore } from '@/Entities/CartProduct/model/CartStore.ts';
import { Button, IconCounter, QuantityControl } from '@/Shared/UI/index.ts';
import type { Product } from '../../model/types.ts';
import styles from './ProductTableCard.module.scss';

interface ProductTableCardProps {
  product: Product;
}

const ProductTableCard = ({ product }: ProductTableCardProps) => {
  const navigate = useNavigate();
  const [quantityToAdd, setQuantityToAdd] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);
  const cartItem = cartStore((state) => state.initialData.find((item) => item.id === product.id));
  const addToCart = cartStore((state) => state.addToCart);
  const changeQuantity = cartStore((state) => state.changeQuantity);
  const deleteFromCart = cartStore((state) => state.deleteFromCart);
  const selectedQuantity = cartItem?.quantity ?? quantityToAdd;
  const isInCart = Boolean(cartItem);
  const isAvailable = product.quantity > 0;
  const compatibility = product.cars.length
    ? product.cars.map((car) => `${car.brand} ${car.model}`).join(', ')
    : 'Совместимость не указана';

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

  const openProduct = () => navigate(`/product/${product.id}`);

  const handleCardClick = (event: MouseEvent<HTMLElement>) => {
    if (
      event.target instanceof Element &&
      event.target.closest('button, input, label, select, textarea, a, [role="button"]')
    ) {
      return;
    }

    openProduct();
  };

  const handleCardKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.target === event.currentTarget && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      openProduct();
    }
  };

  return (
    <article
      className={styles.productCard}
      role="link"
      tabIndex={0}
      aria-label={`Открыть товар: ${product.name}`}
      onClick={handleCardClick}
      onKeyDown={handleCardKeyDown}
    >
      <div className={styles.productCardMedia}>
        {product.images[0] ? (
          <img className={styles.productCardImage} src={product.images[0]} alt={product.name} />
        ) : (
          <div
            className={styles.productCardPlaceholder}
            role="img"
            aria-label="Изображение отсутствует"
          >
            <ImageOff aria-hidden="true" />
          </div>
        )}

        <div onClick={(event) => event.stopPropagation()}>
          <IconCounter
            className={styles.productCardFavorite}
            icon={<Heart aria-hidden="true" />}
            aria-label={isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
            active={isFavorite}
            onClick={() => setIsFavorite((favorite) => !favorite)}
          />
        </div>
      </div>

      <div className={styles.productCardContent}>
        <h2 className={styles.productCardName}>{product.name}</h2>
        <p className={styles.productCardCompatibility} title={compatibility}>
          {compatibility}
        </p>
        <p className={styles.productCardPrice}>{product.price.toLocaleString('ru-RU')} ₽</p>
        <p
          className={`${styles.productCardAvailability} ${
            isAvailable
              ? styles.productCardAvailabilityInStock
              : styles.productCardAvailabilityOutOfStock
          }`}
        >
          <PackageCheck aria-hidden="true" />
          {isAvailable ? `В наличии: ${product.quantity} шт.` : 'Нет в наличии'}
        </p>

        <div className={styles.productCardActions} onClick={(event) => event.stopPropagation()}>
          <QuantityControl
            value={selectedQuantity}
            min={1}
            max={product.quantity}
            disabled={!isAvailable}
            onChange={handleQuantityChange}
          />
          <Button
            className={styles.productCardAddButton}
            accent={!isInCart}
            type="button"
            aria-label={`${isInCart ? 'Удалить из корзины' : 'Добавить в корзину'}: ${product.name}`}
            title={isInCart ? 'Удалить из корзины' : 'Добавить в корзину'}
            disabled={!isAvailable}
            icon={isInCart ? <Trash2 aria-hidden="true" /> : <ShoppingCart aria-hidden="true" />}
            onClick={handleCartToggle}
          >
            {isInCart ? `Удалить · ${selectedQuantity}` : 'В корзину'}
          </Button>
        </div>
      </div>
    </article>
  );
};

export default ProductTableCard;
