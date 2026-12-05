import { useState } from 'react';
import { Heart, ImageOff, PackageCheck, ShoppingCart, Trash2 } from 'lucide-react';

import { Button, IconCounter, QuantityControl } from '@/Shared/UI/index.ts';
import type { Product } from '../../model/types.ts';
import styles from './ProductTableCard.module.scss';

interface ProductTableCardProps {
  product: Product;
}

const ProductTableCard = ({ product }: ProductTableCardProps) => {
  const [selectedQuantity, setSelectedQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isInCart, setIsInCart] = useState(false);
  const isAvailable = product.quantity > 0;
  const compatibility = product.cars.length
    ? product.cars.map((car) => `${car.brand} ${car.model}`).join(', ')
    : 'Совместимость не указана';

  const handleCartToggle = () => {
    setIsInCart((added) => !added);
  };

  return (
    <article className={styles.productCard}>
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

        <IconCounter
          className={styles.productCardFavorite}
          icon={<Heart aria-hidden="true" />}
          aria-label={isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
          active={isFavorite}
          onClick={() => setIsFavorite((favorite) => !favorite)}
        />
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

        <div className={styles.productCardActions}>
          <QuantityControl
            value={selectedQuantity}
            min={1}
            max={product.quantity}
            disabled={!isAvailable}
            onChange={setSelectedQuantity}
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
