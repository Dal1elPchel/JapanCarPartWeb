import { useState } from 'react';
import { ChevronLeft, ChevronRight, ImageOff } from 'lucide-react';

import styles from './ProductGallery.module.scss';

interface ProductGalleryProps {
  images: string[];
  productName: string;
}

const ProductGallery = ({ images, productName }: ProductGalleryProps) => {
  const [activeImage, setActiveImage] = useState(0);
  const hasImages = images.length > 0;

  const showPreviousImage = () => {
    setActiveImage((current) => (current === 0 ? images.length - 1 : current - 1));
  };

  const showNextImage = () => {
    setActiveImage((current) => (current + 1) % images.length);
  };

  return (
    <section className={styles.productGallery} aria-label={`Фотографии: ${productName}`}>
      <div className={styles.mainImage}>
        {hasImages ? (
          <img src={images[activeImage]} alt={`${productName}, фото ${activeImage + 1}`} />
        ) : (
          <div className={styles.imagePlaceholder} role="img" aria-label="Фото товара отсутствует">
            <ImageOff aria-hidden="true" />
            <span>Фото товара отсутствует</span>
          </div>
        )}

        {images.length > 1 && (
          <>
            <button
              className={`${styles.arrow} ${styles.previous}`}
              type="button"
              aria-label="Предыдущее фото"
              onClick={showPreviousImage}
            >
              <ChevronLeft aria-hidden="true" />
            </button>
            <button
              className={`${styles.arrow} ${styles.next}`}
              type="button"
              aria-label="Следующее фото"
              onClick={showNextImage}
            >
              <ChevronRight aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {images.length > 1 && (
        <div className={styles.thumbnails} aria-label="Выбрать фото">
          {images.map((image, index) => (
            <button
              className={`${styles.thumbnail} ${index === activeImage ? styles.activeThumbnail : ''}`}
              key={`${image}-${index}`}
              type="button"
              aria-label={`Показать фото ${index + 1}`}
              aria-pressed={index === activeImage}
              onClick={() => setActiveImage(index)}
            >
              <img src={image} alt="" />
            </button>
          ))}
        </div>
      )}
    </section>
  );
};

export default ProductGallery;
