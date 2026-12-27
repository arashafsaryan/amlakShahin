export function photo(id) {
  return `/images/photos/${id}.jpg`;
}

export function getPropertyBadges(property) {
  const badges = [
    { label: property.tx, tone: property.tx === 'فروش' ? 'blue' : 'white' }
  ];
  if (property.featured) badges.push({ label: 'ویژه', tone: 'orange' });
  if (property.isNew) badges.push({ label: 'جدید', tone: 'green' });
  return badges;
}

export function priceCaption(tx) {
  return tx === 'اجاره' ? 'اجاره ماهانه' : 'قیمت فروش';
}

export function badgeClass(tone) {
  return `badge badge-${tone}`;
}

export function getSimilarProperties(properties, property, limit = 3) {
  const score = (candidate) => {
    let value = 0;
    if (candidate.type === property.type) value += 4;
    if (candidate.city === property.city) value += 3;
    if (candidate.tx === property.tx) value += 2;
    if (candidate.region === property.region) value += 1;
    return value;
  };
  return properties
    .filter((p) => p.id !== property.id)
    .sort((a, b) => score(b) - score(a) || b.id - a.id)
    .slice(0, limit);
}
