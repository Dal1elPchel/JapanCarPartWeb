import { Aside } from '../Widgets/aside/index.ts';
import { Header } from '../Widgets/Header/index.ts';

const App = () => {
  return (
    <>
      <Header />
      <main className="home-layout">
        <Aside />
      </main>
    </>
  );
};

export default App;
