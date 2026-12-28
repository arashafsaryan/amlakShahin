'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Building2,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  List as ListIcon,
  RotateCcw,
  X
} from 'lucide-react';
import PropertyCard from '@/components/ui/PropertyCard';
import EmptyState from '@/components/ui/EmptyState';
import PropertyFilters from './PropertyFilters';
import { PROPERTIES } from '@/lib/data';
import {
  AREA_OPTIONS,
  DEFAULT_FILTERS,
  PRICE_GROUPS,
  ROOM_OPTIONS,
  SORT_OPTIONS,
  buildPropertyQuery,
  filterProperties,
  paginate
} from '@/lib/filters';
import { faNum } from '@/lib/format';
import styles from './PropertiesExplorer.module.css';

const EASE = [0.2, 0.7, 0.3, 1];

function getPageItems(totalPages, currentPage) {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }
  const items = [1];
  if (currentPage > 3) items.push('start-ellipsis');
  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);
  for (let page = start; page <= end; page += 1) items.push(page);
  if (currentPage < totalPages - 2) items.push('end-ellipsis');
  items.push(totalPages);
  return items;
}

export default function PropertiesExplorer({ initialFilters }) {
  const [filters, setFilters] = useState(initialFilters || DEFAULT_FILTERS);

  const matched = useMemo(() => filterProperties(PROPERTIES, filters), [filters]);
  const { items, total, totalPages, currentPage } = useMemo(
    () => paginate(matched, filters.page),
    [matched, filters.page]
  );

  useEffect(() => {
    const query = buildPropertyQuery({ ...filters, page: currentPage });
    const nextUrl = `/properties${query}`;
    if (`${window.location.pathname}${window.location.search}` !== nextUrl) {
      window.history.replaceState(null, '', nextUrl);
    }
  }, [filters, currentPage]);

  const applyFilters = useCallback((patch) => {
    setFilters((previous) => ({
      ...previous,
      ...patch,
      page: 1
    }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters((previous) => ({
      ...DEFAULT_FILTERS,
      sort: previous.sort,
      view: previous.view
    }));
  }, []);

  // Links to /properties outside the explorer (header, footer, bottom nav) mean
  // "show all properties". Reset local filter state before Next handles the link.
  useEffect(() => {
    function handleDocumentClick(event) {
      if (
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      const target = event.target instanceof Element ? event.target : null;
      const anchor = target ? target.closest('a[href]') : null;
      if (!anchor) return;
      if (anchor.getAttribute('href') === '/properties') {
        setFilters({ ...DEFAULT_FILTERS });
      }
    }

    document.addEventListener('click', handleDocumentClick, true);
    return () => document.removeEventListener('click', handleDocumentClick, true);
  }, []);

  const activeChips = useMemo(() => {
    const chips = [];
    if (filters.q.trim()) chips.push({ key: 'q', label: `جستجو: ${filters.q.trim()}` });
    if (filters.tx !== 'همه') chips.push({ key: 'tx', label: filters.tx });
    if (filters.type) chips.push({ key: 'type', label: filters.type });
    if (filters.city) chips.push({ key: 'city', label: filters.city });
    if (filters.region) chips.push({ key: 'region', label: filters.region });
    if (filters.hood) chips.push({ key: 'hood', label: filters.hood });
    if (filters.price) {
      const group = PRICE_GROUPS[filters.price.startsWith('rent:') ? 'rent' : 'sale'];
      const option = group.find((item) => item.value === filters.price);
      if (option) chips.push({ key: 'price', label: option.label });
    }
    if (filters.area) {
      const option = AREA_OPTIONS.find((item) => item.value === filters.area);
      if (option) chips.push({ key: 'area', label: option.label });
    }
    if (filters.rooms) {
      const option = ROOM_OPTIONS.find((item) => item.value === filters.rooms);
      if (option) chips.push({ key: 'rooms', label: `${option.label} خواب` });
    }
    return chips;
  }, [filters]);

  function removeChip(key) {
    if (key === 'city') applyFilters({ city: '', region: '', hood: '' });
    else if (key === 'region') applyFilters({ region: '', hood: '' });
    else if (key === 'tx') applyFilters({ tx: 'همه' });
    else applyFilters({ [key]: '' });
  }

  function goToPage(page) {
    if (page < 1 || page > totalPages || page === currentPage) return;
    setFilters((previous) => ({ ...previous, page }));
    const reduceMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById('property-results')?.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'start'
    });
  }

  const pageItems = getPageItems(totalPages, currentPage);
  const viewKey = `${currentPage}-${filters.sort}-${filters.view}-${filters.tx}-${filters.type}-${filters.city}-${filters.region}-${filters.hood}-${filters.price}-${filters.area}-${filters.rooms}-${filters.q}`;

  return (
    <section className={styles.section} aria-label="جستجو و نتایج املاک">
      <div className="container">
        <PropertyFilters
          filters={filters}
          onChange={(patch) => applyFilters(patch)}
          onReset={resetFilters}
        />

        <div className={styles.resultsBar} id="property-results">
          <div className={styles.resultsCount} role="status" aria-live="polite">
            <span className={styles.countIco}>
              <Building2 size={16} aria-hidden="true" />
            </span>
            <span>
              <strong>{faNum(total)}</strong> ملک پیدا شد
            </span>
          </div>

          <div className={styles.resultsTools}>
            <select
              className={`select select-sm ${styles.sortSelect}`}
              aria-label="مرتب‌سازی نتایج"
              value={filters.sort}
              onChange={(event) => applyFilters({ sort: event.target.value })}
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            <div className={styles.viewToggle} role="group" aria-label="حالت نمایش نتایج">
              <button
                type="button"
                className={filters.view === 'grid' ? styles.active : ''}
                aria-label="نمایش شبکه‌ای"
                aria-pressed={filters.view === 'grid'}
                onClick={() => setFilters((previous) => ({ ...previous, view: 'grid' }))}
              >
                <LayoutGrid size={17} aria-hidden="true" />
              </button>
              <button
                type="button"
                className={filters.view === 'list' ? styles.active : ''}
                aria-label="نمایش لیستی"
                aria-pressed={filters.view === 'list'}
                onClick={() => setFilters((previous) => ({ ...previous, view: 'list' }))}
              >
                <ListIcon size={17} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {activeChips.length > 0 && (
          <div className={styles.activeRow} aria-label="فیلترهای فعال">
            <span className={styles.activeTitle}>فیلترهای فعال:</span>
            <div className={styles.activeChips}>
              {activeChips.map((chip) => (
                <button
                  key={chip.key}
                  type="button"
                  className={styles.activeChip}
                  onClick={() => removeChip(chip.key)}
                  aria-label={`حذف فیلتر ${chip.label}`}
                >
                  <span>{chip.label}</span>
                  <X size={13} aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        )}

        {items.length === 0 ? (
          <div className={styles.emptyWrap}>
            <EmptyState
              title="ملکی با این مشخصات پیدا نشد"
              text="فیلترها را تغییر دهید یا همه‌ی فیلترها را حذف کنید تا دوباره همه‌ی املاک را ببینید."
            >
              <button type="button" className="btn btn-primary" onClick={resetFilters}>
                <RotateCcw size={16} aria-hidden="true" />
                حذف فیلترها
              </button>
            </EmptyState>
          </div>
        ) : (
          <div
            key={viewKey}
            className={`${styles.cardsGrid} ${filters.view === 'list' ? styles.isList : ''}`}
          >
            {items.map((property, index) => (
              <div
                key={property.id}
                className={styles.cardWrap}
                style={{ '--card-delay': `${Math.min(index, 8) * 45}ms` }}
              >
                <PropertyCard property={property} view={filters.view} />
              </div>
            ))}
          </div>
        )}

        {items.length > 0 && totalPages > 1 && (
          <nav className={styles.pagination} aria-label="صفحه‌بندی املاک">
            <button
              type="button"
              className={styles.pageNav}
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              aria-label="صفحه‌ی قبلی"
            >
              <ChevronRight size={16} aria-hidden="true" />
              قبلی
            </button>

            <div className={styles.pageNums}>
              {pageItems.map((item) =>
                typeof item === 'number' ? (
                  <button
                    key={item}
                    type="button"
                    className={`${styles.pageBtn} ${item === currentPage ? styles.current : ''}`}
                    onClick={() => goToPage(item)}
                    aria-label={`صفحه‌ی ${faNum(item)}`}
                    aria-current={item === currentPage ? 'page' : undefined}
                  >
                    {faNum(item)}
                  </button>
                ) : (
                  <span key={item} className={styles.ellipsis} aria-hidden="true">
                    …
                  </span>
                )
              )}
            </div>

            <button
              type="button"
              className={styles.pageNav}
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              aria-label="صفحه‌ی بعدی"
            >
              بعدی
              <ChevronLeft size={16} aria-hidden="true" />
            </button>
          </nav>
        )}
      </div>
    </section>
  );
}
