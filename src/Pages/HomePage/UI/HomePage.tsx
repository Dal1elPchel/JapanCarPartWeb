import './HomePage.scss';

import { Aside } from '../../../Widgets/aside/index.ts';
import { PartsCatalog } from '../../../Widgets/PartsCatalog/index.ts';

const HomePage = () => {
  return (
    <main className="home-page">
      <Aside />
      <PartsCatalog />
    </main>
  );
};

export default HomePage;
