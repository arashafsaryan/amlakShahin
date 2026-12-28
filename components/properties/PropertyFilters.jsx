'use client';

import { useState } from 'react';
import { RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { CITIES, TYPES } from '@/lib/data';
import {
  AREA_OPTIONS,
  PRICE_GROUPS,
  ROOM_OPTIONS,
  TX_VALUES,
  getPriceMode,
  hoodsFor,
  regionsFor
} from '@/lib/filters';
import styles from './PropertyFilters.module.css';

export default function PropertyFilters({ filters, onChange, onReset }) {
  const [showAll, setShowAll] = useState(false);
  const regions = regionsFor(filters.city);
  const hoods = hoodsFor(filters.city, filters.region);

  const priceGroups =
    filters.tx === 'اجاره'
      ? [{ label: 'اجاره', options: PRICE_GROUPS.rent }]
      : filters.tx === 'فروش'
        ? [{ label: 'فروش', options: PRICE_GROUPS.sale }]
        : [
            { label: 'فروش', options: PRICE_GROUPS.sale },
            { label: 'اجاره', options: PRICE_GROUPS.rent }
          ];

  function handleTxChange(value) {
    const nextMode = value === 'فروش' ? 'sale' : value === 'اجاره' ? 'rent' : '';
    const priceMismatch =
      filters.price && nextMode && getPriceMode(filters.price) !== nextMode;
    onChange({ tx: value, price: priceMismatch ? '' : filters.price });
  }

  return (
    <form
      className={styles.filters}
      onSubmit={(event) => event.preventDefault()}
      aria-label="فیلتر املاک"
    >
      <div className={styles.filterHead}>
        <span className={styles.filterTitle}>
          <SlidersHorizontal size={16} aria-hidden="true" />
          فیلتر هوشمند املاک
        </span>
        <span className={styles.filtersNote}>فیلترها به‌صورت زنده اعمال می‌شوند.</span>
      </div>

      <div className={`${styles.filterGrid} ${showAll ? styles.expanded : ''}`}>
        <div className={`field ${styles.fieldSearch}`}>
          <label htmlFor="filter-q">جستجو</label>
          <div className={styles.inputIcon}>
            <Search size={18} aria-hidden="true" />
            <input
              id="filter-q"
              type="search"
              className="input"
              placeholder="عنوان ملک، محله، شهر یا ویژگی..."
              value={filters.q}
              onChange={(event) => onChange({ q: event.target.value })}
            />
          </div>
        </div>

        <div className="field">
          <label htmlFor="filter-tx">نوع معامله</label>
          <select
            id="filter-tx"
            className="select"
            value={filters.tx}
            onChange={(event) => handleTxChange(event.target.value)}
          >
            {TX_VALUES.map((option) => (
              <option key={option} value={option}>
                {option === 'همه' ? 'همه‌ی معاملات' : option}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="filter-type">نوع ملک</label>
          <select
            id="filter-type"
            className="select"
            value={filters.type}
            onChange={(event) => onChange({ type: event.target.value })}
          >
            <option value="">همه‌ی انواع</option>
            {TYPES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className={`field ${styles.extra}`}>
          <label htmlFor="filter-city">شهر</label>
          <select
            id="filter-city"
            className="select"
            value={filters.city}
            onChange={(event) => onChange({ city: event.target.value, region: '', hood: '' })}
          >
            <option value="">همه‌ی شهرها</option>
            {CITIES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className={`field ${styles.extra}`}>
          <label htmlFor="filter-region">منطقه</label>
          <select
            id="filter-region"
            className="select"
            value={filters.region}
            onChange={(event) => onChange({ region: event.target.value, hood: '' })}
          >
            <option value="">همه‌ی مناطق</option>
            {regions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className={`field ${styles.extra}`}>
          <label htmlFor="filter-hood">محله</label>
          <select
            id="filter-hood"
            className="select"
            value={filters.hood}
            onChange={(event) => onChange({ hood: event.target.value })}
          >
            <option value="">همه‌ی محله‌ها</option>
            {hoods.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className={`field ${styles.extra}`}>
          <label htmlFor="filter-price">محدوده قیمت</label>
          <select
            id="filter-price"
            className="select"
            value={filters.price}
            onChange={(event) => onChange({ price: event.target.value })}
          >
            <option value="">هر قیمتی</option>
            {priceGroups.map((group) => (
              <optgroup key={group.label} label={group.label}>
                {group.options.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>

        <div className={`field ${styles.extra}`}>
          <label htmlFor="filter-area">متراژ</label>
          <select
            id="filter-area"
            className="select"
            value={filters.area}
            onChange={(event) => onChange({ area: event.target.value })}
          >
            <option value="">هر متراژی</option>
            {AREA_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className={`field ${styles.extra}`}>
          <label htmlFor="filter-rooms">تعداد خواب</label>
          <select
            id="filter-rooms"
            className="select"
            value={filters.rooms}
            onChange={(event) => onChange({ rooms: event.target.value })}
          >
            <option value="">بدون محدودیت</option>
            {ROOM_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className={styles.filtersFoot}>
        <button type="button" className="btn btn-ghost btn-sm" onClick={onReset}>
          <RotateCcw size={15} aria-hidden="true" />
          حذف فیلترها
        </button>
        <button
          type="button"
          className={`btn btn-ghost btn-sm ${styles.moreBtn}`}
          onClick={() => setShowAll((value) => !value)}
          aria-expanded={showAll}
        >
          <SlidersHorizontal size={15} aria-hidden="true" />
          {showAll ? 'بستن فیلترهای بیشتر' : 'فیلترهای بیشتر'}
        </button>
      </div>
    </form>
  );
}
