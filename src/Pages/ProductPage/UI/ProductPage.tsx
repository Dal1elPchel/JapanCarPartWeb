import styles from './ProductPage.module.scss';

import { useParams } from 'react-router-dom';

const ProductPage = () => {
  const { id } = useParams();

  return (
    <main className={styles.productPage}>
      <h1>Товар</h1>
      {id && <p>Артикул: {id}</p>}
    </main>
  );
};

export default ProductPage;
