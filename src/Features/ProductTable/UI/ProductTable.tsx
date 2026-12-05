import { ProductTableCard } from '@/Entities/Product/index.ts';
import { productsMock } from '@/Entities/Product/mocks.ts';
import styles from './ProductTable.module.scss';

const ProductTable = () => {
  return (
    <section className={styles.productTable} aria-label="Карточки запчастей и пагинация">
      <div className={styles.productTableGrid}>
        {productsMock.map((product) => (
          <ProductTableCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default ProductTable;
