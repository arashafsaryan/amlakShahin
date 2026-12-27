import { PROPERTIES, TYPES, CITIES } from './data';
import { norm } from './format';

export const PAGE_SIZE = 6;

export const DEFAULT_FILTERS = Object.freeze({
  q: '',
  tx: 'همه',
  type: '',
  city: '',
  region: '',
  hood: '',
  price: '',
  area: '',
  rooms: '',
  sort: 'newest',
  view: 'grid',
  page: 1
});

export const TX_VALUES = ['همه', 'فروش', 'اجاره'];

export const PRICE_GROUPS = {
  sale: [
    { value: 'sale:0-2000000000', label: 'تا ۲ میلیارد تومان' },
    { value: 'sale:2000000000-5000000000', label: '۲ تا ۵ میلیارد تومان' },
    { value: 'sale:5000000000-10000000000', label: '۵ تا ۱۰ میلیارد تومان' },
    { value: 'sale:10000000000-20000000000', label: '۱۰ تا ۲۰ میلیارد تومان' },
    { value: 'sale:20000000000-', label: 'بیشتر از ۲۰ میلیارد تومان' }
  ],
  rent: [
    { value: 'rent:0-20000000', label: 'تا ۲۰ میلیون تومان' },
    { value: 'rent:20000000-50000000', label: '۲۰ تا ۵۰ میلیون تومان' },
    { value: 'rent:50000000-100000000', label: '۵۰ تا ۱۰۰ میلیون تومان' },
    { value: 'rent:100000000-200000000', label: '۱۰۰ تا ۲۰۰ میلیون تومان' },
    { value: 'rent:200000000-', label: 'بیشتر از ۲۰۰ میلیون تومان' }
  ]
};

export const AREA_OPTIONS = [
  { value: '0-100', label: 'تا ۱۰۰ متر' },
  { value: '100-200', label: '۱۰۰ تا ۲۰۰ متر' },
  { value: '200-300', label: '۲۰۰ تا ۳۰۰ متر' },
  { value: '300-500', label: '۳۰۰ تا ۵۰۰ متر' },
  { value: '500-', label: 'بیشتر از ۵۰۰ متر' }
];

export const ROOM_OPTIONS = [
  { value: '1', label: '۱ خواب' },
  { value: '2', label: '۲ خواب' },
  { value: '3', label: '۳ خواب' },
  { value: '4', label: '۴ خواب' },
  { value: '5+', label: '۵ خواب و بیشتر' }
];

export const SORT_OPTIONS = [
  { value: 'newest', label: 'جدیدترین' },
  { value: 'cheapest', label: 'ارزان‌ترین' },
  { value: 'expensive', label: 'گران‌ترین' },
  { value: 'area-desc', label: 'بزرگ‌ترین متراژ' }
];

export function regionsFor(city) {
  return Array.from(
    new Set(
      PROPERTIES.filter((p) => !city || p.city === city).map((p) => p.region)
    )
  );
}

export function hoodsFor(city, region) {
  return Array.from(
    new Set(
      PROPERTIES.filter(
        (p) => (!city || p.city === city) && (!region || p.region === region)
      ).map((p) => p.hood)
    )
  );
}

export function getPriceMode(priceKey) {
  const match = /^(sale|rent):/.exec(priceKey || '');
  return match ? match[1] : '';
}

function parseRange(key) {
  const match = /^(\d*)-(\d*)$/.exec(key || '');
  if (!match) return null;
  return {
    min: match[1] === '' ? null : Number(match[1]),
    max: match[2] === '' ? null : Number(match[2])
  };
}

function inRange(value, range) {
  if (!range) return true;
  if (range.min != null && value < range.min) return false;
  if (range.max != null && value >= range.max) return false;
  return true;
}

function matchesQuery(property, query) {
  const tokens = norm(query).split(/\s+/).filter(Boolean);
  if (!tokens.length) return true;
  const haystack = norm(
    [
      property.title,
      property.type,
      property.tx,
      property.city,
      property.region,
      property.hood,
      property.address,
      property.description,
      ...property.features
    ].join(' ')
  );
  return tokens.every((token) => haystack.includes(token));
}

export function filterProperties(list, filters) {
  const active = { ...DEFAULT_FILTERS, ...filters };
  const priceMode = getPriceMode(active.price);
  const priceRange = parseRange((active.price || '').split(':')[1] || '');
  const areaRange = parseRange(active.area);

  const filtered = list.filter((p) => {
    if (!matchesQuery(p, active.q)) return false;
    if (active.tx !== 'همه' && p.tx !== active.tx) return false;
    if (priceMode === 'sale' && p.tx !== 'فروش') return false;
    if (priceMode === 'rent' && p.tx !== 'اجاره') return false;
    if (active.type && p.type !== active.type) return false;
    if (active.city && p.city !== active.city) return false;
    if (active.region && p.region !== active.region) return false;
    if (active.hood && p.hood !== active.hood) return false;
    if (active.price && !inRange(p.price, priceRange)) return false;
    if (active.area && !inRange(p.area, areaRange)) return false;
    if (active.rooms === '5+' && p.rooms < 5) return false;
    if (active.rooms && active.rooms !== '5+' && p.rooms !== Number(active.rooms)) return false;
    return true;
  });

  const sorted = [...filtered];
  switch (active.sort) {
    case 'cheapest':
      sorted.sort((a, b) => a.price - b.price || a.id - b.id);
      break;
    case 'expensive':
      sorted.sort((a, b) => b.price - a.price || a.id - b.id);
      break;
    case 'area-desc':
      sorted.sort((a, b) => b.area - a.area || a.id - b.id);
      break;
    default:
      sorted.sort((a, b) => {
        if (a.isNew !== b.isNew) return Number(b.isNew) - Number(a.isNew);
        if (a.year !== b.year) return b.year - a.year;
        return b.id - a.id;
      });
  }
  return sorted;
}

export function paginate(list, page = 1, pageSize = PAGE_SIZE) {
  const total = list.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const currentPage = Math.min(Math.max(1, Number(page) || 1), totalPages);
  const start = (currentPage - 1) * pageSize;
  return {
    total,
    totalPages,
    currentPage,
    items: list.slice(start, start + pageSize)
  };
}

export function filtersFromSearchParams(searchParams = {}) {
  const read = (key) => {
    const value = searchParams[key];
    return Array.isArray(value) ? value[0] : value;
  };
  const filters = { ...DEFAULT_FILTERS };

  const q = read('q');
  if (q) filters.q = String(q).slice(0, 80);

  const tx = read('tx');
  if (tx && TX_VALUES.includes(tx)) filters.tx = tx;

  const type = read('type');
  if (type && TYPES.includes(type)) filters.type = type;

  const city = read('city');
  if (city && CITIES.includes(city)) filters.city = city;

  const region = read('region');
  if (region && regionsFor(filters.city).includes(region)) filters.region = region;

  const hood = read('hood');
  if (hood && hoodsFor(filters.city, filters.region).includes(hood)) filters.hood = hood;

  const price = read('price');
  if (price && /^(sale|rent):(\d*)-(\d*)$/.test(price)) filters.price = price;

  const area = read('area');
  if (area && AREA_OPTIONS.some((option) => option.value === area)) filters.area = area;

  const rooms = read('rooms');
  if (rooms && (ROOM_OPTIONS.some((option) => option.value === rooms))) filters.rooms = rooms;

  const sort = read('sort');
  if (sort && SORT_OPTIONS.some((option) => option.value === sort)) filters.sort = sort;

  const view = read('view');
  if (view === 'list' || view === 'grid') filters.view = view;

  const page = Number(read('page'));
  if (Number.isFinite(page) && page >= 1) filters.page = Math.floor(page);

  return filters;
}

export function buildPropertyQuery(filters) {
  const active = { ...DEFAULT_FILTERS, ...filters };
  const params = new URLSearchParams();
  const add = (key, value) => {
    if (value !== '' && value != null && value !== DEFAULT_FILTERS[key]) {
      params.set(key, String(value));
    }
  };

  add('q', active.q);
  add('tx', active.tx);
  add('type', active.type);
  add('city', active.city);
  add('region', active.region);
  add('hood', active.hood);
  add('price', active.price);
  add('area', active.area);
  add('rooms', active.rooms);
  add('sort', active.sort);
  add('view', active.view);
  if (active.page > 1) params.set('page', String(active.page));

  const query = params.toString();
  return query ? `?${query}` : '';
}

export function categoryCount(type) {
  return PROPERTIES.filter((p) => p.type === type).length;
}
