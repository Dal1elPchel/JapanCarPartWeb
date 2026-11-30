import './Aside.scss';

import { CarFront, CircleDollarSign, PackageCheck, Shapes } from 'lucide-react';
import { useState } from 'react';

import { Checkbox, Select, TextField } from '../../../Shared/UI/index.ts';
import { cars } from '../data/cars.ts';
import { categories } from '../data/categories.ts';

const MAX_PRICE = 100000;

const Aside = () => {
  const [selectedBrand, setSelectedBrand] = useState('');
  const [selectedModel, setSelectedModel] = useState('');
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE);

  const brands = [...new Set(cars.map((car) => car.brand))];
  const models = cars.filter((car) => car.brand === selectedBrand);
  const minPricePercent = (minPrice / MAX_PRICE) * 100;
  const maxPricePercent = (maxPrice / MAX_PRICE) * 100;
  const priceTrack = `linear-gradient(to right, var(--color-border) ${minPricePercent}%, var(--color-accent) ${minPricePercent}%, var(--color-accent) ${maxPricePercent}%, var(--color-border) ${maxPricePercent}%)`;

  return (
    <aside className="filters-sidebar" aria-label="Фильтры каталога">
      <div className="filters-sidebar__panel">
        <section className="filters-sidebar__section">
          <h2 className="filters-sidebar__title">
            <CarFront aria-hidden="true" />
            Подбор по автомобилю
          </h2>

          <div className="filters-sidebar__fields">
            <Select
              label="Марка"
              value={selectedBrand}
              onChange={(event) => {
                setSelectedBrand(event.target.value);
                setSelectedModel('');
              }}
              options={brands.map((brand) => ({ value: brand, label: brand }))}
            />

            <Select
              label="Модель"
              value={selectedModel}
              disabled={!selectedBrand}
              onChange={(event) => setSelectedModel(event.target.value)}
              options={models.map((car) => ({ value: car.model, label: car.model }))}
            />
          </div>
        </section>

        <section className="filters-sidebar__section">
          <h2 className="filters-sidebar__title">
            <Shapes aria-hidden="true" />
            Категории
          </h2>

          <div className="filters-sidebar__categories">
            {categories.map((category) => (
              <Checkbox key={category.id} label={category.name} />
            ))}
          </div>
        </section>

        <section className="filters-sidebar__section">
          <h2 className="filters-sidebar__title">
            <CircleDollarSign aria-hidden="true" />
            Цена, ₽
          </h2>

          <div className="filters-sidebar__price-fields">
            <TextField
              label="От"
              aria-label="Минимальная цена"
              type="number"
              min={0}
              max={maxPrice}
              placeholder="0"
              value={minPrice || ''}
              onChange={(event) => {
                const value = event.currentTarget.valueAsNumber;
                setMinPrice(Number.isNaN(value) ? 0 : Math.max(0, Math.min(value, maxPrice)));
              }}
            />
            <TextField
              label="До"
              aria-label="Максимальная цена"
              type="number"
              min={minPrice}
              max={MAX_PRICE}
              placeholder="100 000"
              value={maxPrice === MAX_PRICE ? '' : maxPrice}
              onChange={(event) => {
                const value = event.currentTarget.valueAsNumber;
                setMaxPrice(
                  Number.isNaN(value) ? MAX_PRICE : Math.min(MAX_PRICE, Math.max(value, minPrice)),
                );
              }}
            />
          </div>

          <div className="filters-sidebar__range" style={{ background: priceTrack }}>
            <input
              aria-label="Минимальная цена диапазона"
              type="range"
              min={0}
              max={MAX_PRICE}
              step={500}
              value={minPrice}
              onChange={(event) => setMinPrice(Math.min(Number(event.target.value), maxPrice))}
            />
            <input
              aria-label="Максимальная цена диапазона"
              type="range"
              min={0}
              max={MAX_PRICE}
              step={500}
              value={maxPrice}
              onChange={(event) => setMaxPrice(Math.max(Number(event.target.value), minPrice))}
            />
          </div>
        </section>

        <section className="filters-sidebar__section filters-sidebar__section--last">
          <h2 className="filters-sidebar__title">
            <PackageCheck aria-hidden="true" />
            Наличие
          </h2>
          <Checkbox label="В наличии" />
        </section>
      </div>
    </aside>
  );
};

export default Aside;
