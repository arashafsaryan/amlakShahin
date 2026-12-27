'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Building2,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  List as ListIcon,
  RotateCcw
} from 'lucide-react';
import PropertyCard from '@/components/ui/PropertyCard';
import EmptyState from '@/components/ui/EmptyState';
import PropertyFilters from './PropertyFilters';
import { PROPERTIES } from '@/lib/data';
import {
  DEFAULT_FILTERS,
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
  const reduceMotion = useReducedMotion();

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

  const applyFilters = useCallback((patch, keepPage = false) => {
    setFilters((previous) => ({
      ...previous,
      ...patch,
      page: keepPage ? previous.page : 1
    }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters((previous) => ({
      ...DEFAULT_FILTERS,
      sort: previous.sort,
      view: previous.view
    }));
  }, []);

  // Links to /properties outside the explorer (header, footer, mobile menu) mean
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

  function goToPage(page) {
    if (page < 1 || page > totalPages || page === currentPage) return;
    setFilters((previous) => ({ ...previous, page }));
    document.getElementById('property-results')?.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'start'
    });
  }

  const pageItems = getPageItems(totalPages, currentPage);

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
            <Building2 size={15} aria-hidden="true" />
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
                onClick={() => applyFilters({ view: 'grid' }, true)}
              >
                <LayoutGrid size={17} aria-hidden="true" />
              </button>
              <button
                type="button"
                className={filters.view === 'list' ? styles.active : ''}
                aria-label="نمایش لیستی"
                aria-pressed={filters.view === 'list'}
                onClick={() => applyFilters({ view: 'list' }, true)}
              >
                <ListIcon size={17} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {items.length === 0 ? (
          <EmptyState
            title="ملکی با این مشخصات پیدا نشد"
            text="فیلترها را تغییر دهید یا همه‌ی فیلترها را حذف کنید تا دوباره همه‌ی املاک را ببینید."
          >
            <button type="button" className="btn btn-primary" onClick={resetFilters}>
              <RotateCcw size={16} aria-hidden="true" />
              حذف فیلترها
            </button>
          </EmptyState>
        ) : (
          <motion.div
            layout
            className={`${styles.cardsGrid} ${filters.view === 'list' ? styles.isList : ''}`}
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {items.map((property, index) => (
                <motion.div
                  key={property.id}
                  layout
                  className={styles.cardWrap}
                  initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                  transition={{
                    duration: 0.35,
                    delay: reduceMotion ? 0 : index * 0.035,
                    ease: EASE
                  }}
                >
                  <PropertyCard property={property} view={filters.view} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {items.length > 0 && totalPages > 1 && (
          <nav className={styles.pagination} aria-label="صفحه‌بندی املاک">
            <button
              type="button"
              className={styles.pageBtn}
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              aria-label="صفحه‌ی قبلی"
            >
              <ChevronRight size={16} aria-hidden="true" />
              قبلی
            </button>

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

            <button
              type="button"
              className={styles.pageBtn}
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
