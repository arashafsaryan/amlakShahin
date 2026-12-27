'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Sparkles } from 'lucide-react';
import { CITIES, PROPERTIES, TYPES } from '@/lib/data';
import { PRICE_GROUPS } from '@/lib/filters';
import { toFa } from '@/lib/format';
import styles from './SearchBar.module.css';

export default function SearchBar() {
  const router = useRouter();
  const [tx, setTx] = useState('فروش');
  const [type, setType] = useState('');
  const [city, setCity] = useState('');
  const [price, setPrice] = useState('');

  const priceList = PRICE_GROUPS[tx === 'اجاره' ? 'rent' : 'sale'];

  function changeTx(nextTx) {
    setTx(nextTx);
    setPrice('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    const params = new URLSearchParams();
    params.set('tx', tx);
    if (type) params.set('type', type);
    if (city) params.set('city', city);
    if (price) params.set('price', price);
    router.push(`/properties?${params.toString()}`);
  }

  return (
    <form className={styles.searchCard} onSubmit={handleSubmit} aria-label="جستجوی سریع ملک">
      <div className={styles.searchTop}>
        <div className={styles.txTabs} role="group" aria-label="نوع معامله">
          {['فروش', 'اجاره'].map((option) => (
            <button
              key={option}
              type="button"
              className={`${styles.txTab} ${tx === option ? styles.active : ''}`}
              aria-pressed={tx === option}
              onClick={() => changeTx(option)}
            >
              {option}
            </button>
          ))}
        </div>
        <span className={styles.searchHint}>
          <Sparkles size={14} aria-hidden="true" />
          جستجوی هوشمند در {toFa(PROPERTIES.length)} ملک فعال
        </span>
      </div>

      <div className={styles.searchGrid}>
        <div className="field">
          <label htmlFor="quick-type">نوع ملک</label>
          <select
            id="quick-type"
            className="select"
            value={type}
            onChange={(event) => setType(event.target.value)}
          >
            <option value="">همه‌ی انواع ملک</option>
            {TYPES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="quick-city">شهر</label>
          <select
            id="quick-city"
            className="select"
            value={city}
            onChange={(event) => setCity(event.target.value)}
          >
            <option value="">همه‌ی شهرها</option>
            {CITIES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="quick-price">محدوده قیمت</label>
          <select
            id="quick-price"
            className="select"
            value={price}
            onChange={(event) => setPrice(event.target.value)}
          >
            <option value="">هر قیمتی</option>
            {priceList.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        <button type="submit" className={`btn btn-primary ${styles.searchBtn}`}>
          <Search size={18} aria-hidden="true" />
          جستجوی ملک
        </button>
      </div>
    </form>
  );
}
