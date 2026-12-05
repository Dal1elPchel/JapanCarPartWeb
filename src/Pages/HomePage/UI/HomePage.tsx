import styles from './HomePage.module.scss';

import { Aside } from '@/Widgets/aside/index.ts';
import { PartsCatalog } from '@/Widgets/PartsCatalog/index.ts';

const HomePage = () => {
  return (
    <main className={styles.homePage}>
      <Aside />
      <PartsCatalog />
    </main>
  );
};

export default HomePage;
